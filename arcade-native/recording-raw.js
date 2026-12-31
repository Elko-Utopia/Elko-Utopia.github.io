// The capture archive is independent of FFmpeg. A completed raw batch survives
// an encoder failure and can be replayed later. Never overwrite the source.
const DIR='arcade-recording-raw-v1', MAGIC=0x42525241, HEADER=64;
const lockName=id=>'arcade-recording-raw:'+id;
const text=new TextEncoder();
const view=b=>new DataView(b.buffer,b.byteOffset,b.byteLength);
async function root(create=false){return (await navigator.storage.getDirectory()).getDirectoryHandle(DIR,{create});}
async function directory(id,create=false){return (await root(create)).getDirectoryHandle(id,{create});}
async function file(dir,name){return (await dir.getFileHandle(name)).getFile();}
async function write(dir,name,parts){
  const h=await (await dir.getFileHandle(name,{create:true})).createSyncAccessHandle();
  try{if(h.getSize())throw new Error('Raw recording already exists');let pos=0;for(const part of parts){for(let at=0;at<part.length;){const n=h.write(part.subarray(at),{at:pos});if(n<=0||n>part.length-at)throw new Error('Incomplete raw disk write');at+=n;pos+=n;}}h.flush();}finally{h.close();}
}
const name=start=>String(start).padStart(12,'0')+'.raw';
export async function openRawStore(meta){
  let release;const dir=await directory(meta.id,true);
  if(!navigator.locks)throw new Error('Safe recording locks unavailable');
  await new Promise((resolve,reject)=>navigator.locks.request(lockName(meta.id),{ifAvailable:true},lock=>{if(!lock)throw new Error('Recording already active');return new Promise(done=>{release=done;resolve();});}).catch(reject));
  try{await write(dir,'meta.json',[text.encode(JSON.stringify(meta))]);}catch(e){release();throw e;}
  let frames=0,bytes=0,closed=false;
  return {async append(batch){
    if(closed||batch.startFrame!==frames)throw new Error('Raw batch out of sequence');
    const {pixels,pcm,count}=batch;const p=new Uint8Array(pixels.buffer,pixels.byteOffset,pixels.byteLength),a=pcm?new Uint8Array(pcm.buffer,pcm.byteOffset,pcm.byteLength):new Uint8Array();
    if(!Number.isInteger(count)||count<=0||count>meta.fps*2||pixels.length!==meta.width*meta.height*count||![1,4].includes(pixels.BYTES_PER_ELEMENT))throw new Error('Invalid raw batch');
    const expected=meta.sampleRate?Math.round((frames+count)*meta.sampleRate/meta.fps)-Math.round(frames*meta.sampleRate/meta.fps):0;
    if(a.length!==expected*4)throw new Error('Invalid raw PCM');
    // Gzip is lossless and bounded to one small batch. Fall back to raw bytes
    // if compression is unsupported or provides no benefit.
    const raw=new Blob([p,a]);let payload=new Uint8Array(await raw.arrayBuffer()),compressed=0;
    if(typeof CompressionStream==='function'){try{
      const z=new Uint8Array(await new Response(raw.stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
      if(z.length<payload.length){payload=z;compressed=1;}
    }catch{/* Store original bytes if compression fails. */}}
    const header=new Uint8Array(HEADER),v=view(header);v.setUint32(0,MAGIC);v.setUint32(4,frames);v.setUint32(8,count);v.setUint32(12,p.length);v.setUint32(16,a.length);v.setUint32(20,pixels.BYTES_PER_ELEMENT);v.setUint32(24,compressed);v.setUint32(28,payload.length);header.set(new Uint8Array(await crypto.subtle.digest('SHA-256',payload)),32);
    try{await write(dir,name(frames),[header,payload]);}
    catch(error){
      // Remove only the unacknowledged file; retry the same batch.
      try{await dir.removeEntry(name(frames));}catch{}
      throw error;
    }
    frames+=count;bytes+=HEADER+payload.length;return {frames,bytes};
  },async prune(endFrame){
    if(meta.archiveRaw!==false)return {frames,bytes};
    if(!Number.isSafeInteger(endFrame)||endFrame<0||endFrame>frames)throw new Error('Invalid prune watermark');
    const files=[];for await(const [n,h] of dir.entries())if(h.kind==='file'&&/^\d{12}\.raw$/.test(n))files.push(n);files.sort();
    for(const n of files){const start=Number(n.slice(0,12));if(start>=endFrame)break;const f=await file(dir,n),h=await batchHeader(f,meta,start);if(start+h.count>endFrame)break;await dir.removeEntry(n);bytes-=f.size;}
    return {frames,bytes};
  },close(){if(!closed){closed=true;release();}}};
}
async function batchHeader(f,meta,start){
  const b=new Uint8Array(await f.slice(0,HEADER).arrayBuffer());if(b.length!==HEADER)throw new Error('Truncated raw header');const v=view(b);
  const count=v.getUint32(8),pixels=v.getUint32(12),audio=v.getUint32(16),size=v.getUint32(20),compressed=v.getUint32(24),length=v.getUint32(28);
  const expected=meta.sampleRate?Math.round((start+count)*meta.sampleRate/meta.fps)-Math.round(start*meta.sampleRate/meta.fps):0;
  if(v.getUint32(0)!==MAGIC||v.getUint32(4)!==start||!count||count>meta.fps*2||![1,4].includes(size)||pixels!==count*meta.width*meta.height*size||audio!==expected*4||compressed>1||f.size!==HEADER+length||!length||(!compressed&&length!==pixels+audio))throw new Error('Incomplete raw recording batch');
  return {startFrame:start,count,pixels,audio,size,compressed,length,hash:b.subarray(32,64)};
}
export async function readRawBatch(id,meta,start){
  const f=await file(await directory(id),name(start)),h=await batchHeader(f,meta,start);
  const stored=await f.slice(HEADER).arrayBuffer();const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',stored));
  if(!hash.every((b,i)=>b===h.hash[i]))throw new Error('Raw recording checksum mismatch');
  const stream=new Blob([stored]).stream();const raw=h.compressed?await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():stored;
  if(raw.byteLength!==h.pixels+h.audio)throw new Error('Raw recording checksum/size mismatch');
  return {startFrame:start,count:h.count,pixels:h.size===4?new Uint32Array(raw,0,h.pixels/4):new Uint8Array(raw,0,h.pixels),pcm:h.audio?new Float32Array(raw.slice(h.pixels)):null};
}
async function rawEntry(dir){
  const meta=JSON.parse(await (await file(dir,'meta.json')).text());let frames=0,bytes=0,rawStart=0;
  // Read only headers, not the actual media. Stop at the first torn/gapped batch.
  const files=[];for await(const [n,h] of dir.entries())if(h.kind==='file'&&/^\d{12}\.raw$/.test(n))files.push(n);files.sort();
  if(meta.archiveRaw===false&&files.length)frames=rawStart=Number(files[0].slice(0,12));
  for(const n of files){if(n!==name(frames))break;try{const f=await file(dir,n),h=await batchHeader(f,meta,frames);frames+=h.count;bytes+=f.size;}catch{break;}}
  return {...meta,rawStart,rawFrames:frames,rawBytes:bytes};
}
export async function listRawRecordings(game,exclude){let r;try{r=await root();}catch(e){if(e.name==='NotFoundError')return [];throw e;}const out=[];
  for await(const [id,dir] of r.entries())if(dir.kind==='directory'&&id!==exclude){try{const entry=await rawEntry(dir);if(entry.game===game&&entry.rawFrames>entry.rawStart)out.push(entry);}catch{}}
  return out;
}
export async function deleteRawRecording(id,beforeRemove=()=>{}){const remove=async()=>{await beforeRemove();try{await (await root()).removeEntry(id,{recursive:true});}catch(e){if(e.name!=='NotFoundError')throw e;}};
  if(!navigator.locks)throw new Error('Safe deletion unavailable');return navigator.locks.request(lockName(id),{ifAvailable:true},lock=>{if(!lock)throw new Error('Recording still active');return remove();});
}
