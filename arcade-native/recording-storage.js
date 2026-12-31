// Origin-private disk storage. A journal is flushed only AFTER the media bytes.
// On interruption, download exactly the last complete, committed MP4 prefix.
const DIRECTORY = 'arcade-recordings-v2';
const MAGIC = 0x42525232;
const ENTRY_BYTES = 24;
const lockName = id => 'arcade-recording:' + id;
async function root(create = false) {
  if (!globalThis.navigator?.storage?.getDirectory) throw new Error('Browser recording storage unavailable');
  const origin = await navigator.storage.getDirectory();
  return origin.getDirectoryHandle(DIRECTORY, {create});
}
export function journalEntry(sequence, bytes, frames) {
  const b = new Uint8Array(ENTRY_BYTES), v = new DataView(b.buffer);
  v.setUint32(0, MAGIC); v.setUint32(4, sequence); v.setBigUint64(8, BigInt(bytes)); v.setUint32(16, frames);
  v.setUint32(20, (MAGIC ^ sequence ^ v.getUint32(8) ^ v.getUint32(12) ^ frames) >>> 0);
  return b;
}
export function lastCommit(buffer, fileSize) {
  const v = new DataView(buffer), last = {sequence: 0, bytes: 0, frames: 0};
  for (let p = 0; p + ENTRY_BYTES <= v.byteLength; p += ENTRY_BYTES) {
    const magic = v.getUint32(p), sequence = v.getUint32(p + 4), bytes = Number(v.getBigUint64(p + 8)), frames = v.getUint32(p + 16);
    const check = (magic ^ sequence ^ v.getUint32(p + 8) ^ v.getUint32(p + 12) ^ frames) >>> 0;
    if (magic !== MAGIC || check !== v.getUint32(p + 20) || sequence !== last.sequence + 1 || !Number.isSafeInteger(bytes) || bytes <= last.bytes || bytes > fileSize || frames <= last.frames) break;
    Object.assign(last, {sequence, bytes, frames});
  }
  return last;
}
function writeAll(handle, bytes, at) {
  for (let offset = 0; offset < bytes.length;) {
    const n = handle.write(bytes.subarray(offset), {at: at + offset});
    if (!Number.isInteger(n) || n <= 0 || n > bytes.length - offset) throw new Error('Incomplete recording disk write');
    offset += n;
  }
}
async function access(dir, name) {
  const h = await dir.getFileHandle(name, {create: true});
  return h.createSyncAccessHandle();
}
export async function createRecordingStore(meta, resume = false) {
  const parent = await root(true), dir = await parent.getDirectoryHandle(meta.id, {create: true});
  let media, journal, metadata, release;
  let bytes = 0, sequence = 0, frames = 0, closed = false;
  function close() {
    if (closed) return;
    closed = true;
    for (const handle of [media, journal, metadata]) { try { handle?.close(); } catch {} }
    release?.();
  }
  try {
    // Holding a lock prevents another tab from deleting an active recording.
    if (navigator.locks) {
      await new Promise((resolve, reject) => {
        navigator.locks.request(lockName(meta.id), {ifAvailable: true}, lock => {
          if (!lock) throw new Error('Recording session already in use');
          return new Promise(done => {release = done; resolve();});
        }).catch(reject);
      });
    }
    if (resume) {
      const prior=await readEntry(dir);
      if(!prior)throw new Error('No committed recording to resume');
      bytes=prior.bytes;sequence=prior.sequence;frames=prior.frames;
    } else {
    metadata = await access(dir, 'meta.json');
    const encoded = new TextEncoder().encode(JSON.stringify(meta));
    if (metadata.getSize()) throw new Error('Recording session already exists');
    writeAll(metadata, encoded, 0); metadata.flush(); metadata.close(); metadata = null;
    }
    media = await access(dir, meta.codec==='webm'?'recording.webm':'recording.mp4'); journal = await access(dir, 'commits.bin');
    if(resume){media.truncate(bytes);media.flush();journal.truncate(sequence*ENTRY_BYTES);journal.flush();}
    else if (media.getSize() || journal.getSize()) throw new Error('Recording files already exist');
    return {
      append(parts, endFrame) {
        if (closed || !Number.isSafeInteger(endFrame) || endFrame <= frames || endFrame > 0xffffffff) throw new Error('Invalid recording commit');
        let end = bytes;
        for (const part of parts) { writeAll(media, part, end); end += part.length; }
        media.flush();
        writeAll(journal, journalEntry(sequence + 1, end, endFrame), sequence * ENTRY_BYTES);
        journal.flush();
        bytes = end; frames = endFrame; sequence++;
        return {bytes, frames, sequence};
      },
      close,
    };
  } catch (error) { close(); throw error; }
}
async function readEntry(dir) {
  const get = async name => (await dir.getFileHandle(name)).getFile();
  const meta = JSON.parse(await (await get('meta.json')).text());
  const file = await get(meta.codec==='webm'?'recording.webm':'recording.mp4');
  const journal = await get('commits.bin');
  const commit = lastCommit(await journal.arrayBuffer(), file.size);
  if (!commit.bytes || ![24, 60, 120].includes(meta.fps)) return null;
  return {...meta, ...commit, blob: file.slice(0, commit.bytes, meta.codec==='webm'?'video/webm':'video/mp4')};
}
export async function getRecording(id) {
  const dir = await (await root()).getDirectoryHandle(id);
  return readEntry(dir);
}
export async function listRecordings(game, exclude) {
  let parent;
  try { parent = await root(); } catch (error) { if (error.name === 'NotFoundError') return []; throw error; }
  const result = [];
  for await (const [id, dir] of parent.entries()) {
    if (dir.kind !== 'directory' || id === exclude) continue;
    try {
      const meta = JSON.parse(await (await (await dir.getFileHandle('meta.json')).getFile()).text());
      if (meta.game !== game) continue;
      const file = await (await dir.getFileHandle(meta.codec==='webm'?'recording.webm':'recording.mp4')).getFile();
      const journal = await (await dir.getFileHandle('commits.bin')).getFile();
      const commit = lastCommit(await journal.arrayBuffer(), file.size);
      // Don't retain File objects for every backup in the menu.
      if (commit.bytes) result.push({...meta, ...commit, id});
    } catch { /* In-progress or incomplete session: don't alter it. */ }
  }
  return result.sort((a, b) => b.created - a.created);
}
export async function deleteRecording(id) {
  const remove = async () => (await root()).removeEntry(id, {recursive: true});
  if (!navigator.locks) throw new Error('Safe deletion unavailable in this browser');
  return navigator.locks.request(lockName(id), {ifAvailable: true}, lock => {
    if (!lock) throw new Error('Recording still active in another tab');
    return remove();
  });
}
