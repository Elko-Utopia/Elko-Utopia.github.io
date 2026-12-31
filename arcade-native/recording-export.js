import {flatMp4} from './recording-flat-mp4.js';
// Export committed recordings without decoding/re-encoding. Only one 2-second
// group of MP4 fragments is read at once. The MKV sink writes directly to OPFS.
import {parseFragment} from './recording-mp4.js';
export const RECORDING_FORMATS = ['mp4', 'mkv', 'mov', 'webm'];
const te = new TextEncoder();
const mime = {mp4:'video/mp4',mkv:'video/x-matroska',mov:'video/quicktime',webm:'video/webm'};
const view = b => new DataView(b.buffer,b.byteOffset,b.byteLength);
const typeAt = (b,p) => String.fromCharCode(...b.subarray(p,p+4));
const concat = parts => {const b=new Uint8Array(parts.reduce((n,x)=>n+x.length,0));let p=0;for(const x of parts){b.set(x,p);p+=x.length;}return b;};
const u32 = (b,p) => view(b).getUint32(p);
function childBoxes(b,start=8) {
  const out=[]; for(let p=start;p<b.length;){const n=u32(b,p);if(n<8||p+n>b.length)throw new Error('Invalid MP4 header');out.push({type:typeAt(b,p+4),b:b.subarray(p,p+n)});p+=n;}return out;
}
function child(b,t,start=8){const x=childBoxes(b,start).find(x=>x.type===t);if(!x)throw new Error('Missing MP4 '+t);return x.b;}
async function readBox(blob,offset){
  const h=new Uint8Array(await blob.slice(offset,offset+8).arrayBuffer());
  if(h.length!==8)throw new Error('Incomplete MP4 header');const n=u32(h,0);
  if(n<8||n>64*1024*1024||offset+n>blob.size)throw new Error('Invalid MP4 box length');
  return {type:typeAt(h,4),b:new Uint8Array(await blob.slice(offset,offset+n).arrayBuffer()),end:offset+n};
}
function descriptor(b,p,end,tag){
  while(p<end){const id=b[p++];let n=0,k=0,v;do{if(p>=end||++k>4)throw new Error('Invalid AAC descriptor');v=b[p++];n=n*128+(v&127);}while(v&128);
    const stop=p+n;if(stop>end)throw new Error('Truncated AAC descriptor');if(id===tag)return b.subarray(p,stop);
    if(id===3){let q=p+3;const f=b[p+2];if(f&128)q+=2;if(f&64)q+=1+b[q];if(f&32)q+=2;const x=descriptor(b,q,stop,tag);if(x)return x;}
    if(id===4){const x=descriptor(b,p+13,stop,tag);if(x)return x;}p=stop;
  }return null;
}
function tracks(moov){
  const out=[];for(const {type,b} of childBoxes(moov)){if(type!=='trak')continue;
    const mdia=child(b,'mdia'),mdhd=child(mdia,'mdhd'),hdlr=child(mdia,'hdlr');
    const kind=typeAt(hdlr,16),scale=u32(mdhd,mdhd[8]===1?28:20);
    const tkhd=child(b,'tkhd'),id=u32(tkhd,tkhd[8]===1?28:20);
    const stsd=child(child(child(mdia,'minf'),'stbl'),'stsd');
    const entry=kind==='vide'?childBoxes(stsd,16).find(x=>x.type==='avc1'||x.type==='vp09')?.b:child(stsd,'mp4a',16);if(!entry)throw Error('Missing video sample entry');
    if(kind==='vide'){const vp9=typeAt(entry,4)==='vp09';out.push({id,kind,scale,videoCodec:vp9?'vp9':'h264',codec:vp9?null:child(entry,'avcC',86).subarray(8),width:view(entry).getUint16(32),height:view(entry).getUint16(34)});}
    else if(kind==='soun'){
      const esds=child(entry,'esds',36),codec=descriptor(esds,12,esds.length,5);
      if(!codec)throw new Error('Missing AAC codec configuration');out.push({id,kind,scale,codec,channels:view(entry).getUint16(24),rate:u32(entry,32)/65536});
    }else throw new Error('Unsupported recording track');
  }return out;
}
function integer(n,min=1){let value=BigInt(n),len=min;while(value>=1n<<BigInt(len*8))len++;const b=new Uint8Array(len);for(let i=len-1;i>=0;i--){b[i]=Number(value&255n);value>>=8n;}return b;}
function vint(n){let len=1;const v=BigInt(n);while(v>=(1n<<BigInt(len*7))-1n)len++;return integer(v|(1n<<BigInt(len*7)),len);}
function elm(id,...parts){const size=parts.reduce((n,p)=>n+p.length,0);return concat([integer(id),vint(size),...parts]);}
const uint=(id,n)=>elm(id,integer(n));
const str=(id,s)=>elm(id,te.encode(s));
function flt(id,n){const b=new Uint8Array(8);view(b).setFloat64(0,n);return elm(id,b);}
function signed(id,n){const b=new Uint8Array(8);view(b).setBigInt64(0,BigInt(n));return elm(id,b);}
const ebml=()=>elm(0x1a45dfa3,uint(0x4286,1),uint(0x42f7,1),uint(0x42f2,4),uint(0x42f3,8),str(0x4282,'matroska'),uint(0x4287,4),uint(0x4285,2));
function header(ts,entry){
  const info=elm(0x1549a966,uint(0x2ad7b1,1000),flt(0x4489,entry.frames/entry.fps*1e6),str(0x4d80,'Boss Rush recorder'),str(0x5741,'Boss Rush recorder'));
  const track=elm(0x1654ae6b,...ts.map(t=>elm(0xae,uint(0xd7,t.id),uint(0x73c5,t.id),uint(0x83,t.kind==='vide'?1:2),uint(0x9c,0),str(0x86,t.kind==='vide'?(t.videoCodec==='vp9'?'V_VP9':'V_MPEG4/ISO/AVC'):'A_AAC'),...(t.codec?[elm(0x63a2,t.codec)]:[]),...(t.kind==='vide'?[uint(0x23e383,Math.round(1e9/entry.fps)),elm(0xe0,uint(0xb0,t.width),uint(0xba,t.height))]:[elm(0xe1,flt(0xb5,t.rate),uint(0x9f,t.channels))]))));
  return {prefix:concat([ebml(),integer(0x18538067),new Uint8Array([0x01,255,255,255,255,255,255,255])]),info,track};
}
function packets(fragment,t){let ticks=fragment.base,offset=0;return fragment.samples.map(s=>{
  const pts=Math.round(ticks*1e6/t.scale),duration=Math.round((ticks+s.d)*1e6/t.scale)-pts;
  const p={t,pts,duration,d:s.d,key:!(s.f&0x10000),data:fragment.payload.subarray(offset,offset+s.s)};ticks+=s.d;offset+=s.s;return p;
});}
function makeBlock(p,base){
  const h=new Uint8Array(4);h[0]=0x80|p.t.id;view(h).setInt16(1,p.pts-base);
  if(p.t.kind==='vide'){h[3]=p.key?0x80:0;return elm(0xa3,h,p.data);}
  // AAC's final packet of each independently encoded batch is shorter on the
  // MP4 timeline. Preserve its declared duration and trim encoder padding.
  const pad=Math.max(0,Math.round((1024-p.d)*1e9/p.t.scale));
  return elm(0xa0,elm(0xa1,h,p.data),uint(0x9b,p.duration),...(pad?[signed(0x75a2,pad)]:[]));
}
export async function remuxMatroska(entry,write,progress=()=>{}){
  const blob=entry.blob;let offset=0;const ftyp=await readBox(blob,offset);offset=ftyp.end;const moov=await readBox(blob,offset);offset=moov.end;
  if(ftyp.type!=='ftyp'||moov.type!=='moov')throw new Error('Unexpected MP4 initialization');
  const ts=tracks(moov.b),video=ts.find(t=>t.kind==='vide'),audio=ts.find(t=>t.kind==='soun');if(!video||ts.length!==(audio?2:1)||ts.some(t=>t.id<1||t.id>126))throw new Error('Invalid recording tracks');
  const h=header(ts,entry);await write(h.prefix);await write(h.info);await write(h.track);let pos=h.info.length+h.track.length;const cues=[];let frames=0;
  while(offset<blob.size){
    const all=[];
    for(const t of [video,...(audio?[audio]:[])]){
      const m=await readBox(blob,offset);offset=m.end;const d=await readBox(blob,offset);offset=d.end;
      if(m.type!=='moof'||d.type!=='mdat')throw new Error('Invalid recording fragment');const f=parseFragment(m.b,d.b,true);if(f.track!==t.id)throw new Error('Track order changed');
      if(t===video)frames+=f.samples.length;all.push(...packets(f,t));
    }
    all.sort((a,b)=>a.pts-b.pts||a.t.id-b.t.id);
    const group=[];
    for(let i=0;i<all.length;){const base=all[i].pts,parts=[uint(0xe7,base)],clusterPos=pos;let key;
      do{const p=all[i++];if(p.t===video&&p.key)key=p.pts;parts.push(makeBlock(p,base));}while(i<all.length&&all[i].pts-base<=30000);
      const c=elm(0x1f43b675,...parts);group.push(c);pos+=c.length;if(key!==undefined)cues.push(elm(0xbb,uint(0xb3,key),elm(0xb7,uint(0xf7,video.id),uint(0xf1,clusterPos))));
    }
    await write(concat(group));
    progress(offset/blob.size);
  }
  if(frames!==entry.frames)throw new Error('Export frame count mismatch');
  if(cues.length)await write(elm(0x1c53bb6b,...cues));
}
// MOV and MP4 are both ISO/QuickTime box containers. This produces fragmented
// QuickTime MOV; all moov/moof/mdat bytes (codec data and timing) are untouched.
export async function fragmentedMov(blob){
  const first=await readBox(blob,0);if(first.type!=='ftyp')throw new Error('Invalid MP4');
  const b=new Uint8Array(20);view(b).setUint32(0,20);b.set(te.encode('ftypqt  '),4);b.set(te.encode('qt  '),16);
  return new Blob([b,blob.slice(first.end)],{type:mime.mov});
}
// The WebM path is separate: H.264/AAC are not WebM codecs. Acquire the raw
// archive lock and run a bounded worker; never transcode the existing proxy.
export async function exportWebm(entry,progress=()=>{}){
  if(!entry.rawFrames)throw Error('WebM requires an original frame/audio backup');
  if(!navigator.locks)throw Error('Safe recording locks unavailable');
  // A raw worker may have just closed and posted done before its lock release
  // becomes visible. Wait briefly rather than falsely rejecting a completed capture.
  const wait=new AbortController();const lockTimer=setTimeout(()=>wait.abort(),5000);
  try{return await navigator.locks.request('arcade-recording-raw:'+entry.id,{signal:wait.signal},async lock=>{
    clearTimeout(lockTimer);if(!lock)throw Error('Recording is still active');
    const dir=await (await navigator.storage.getDirectory()).getDirectoryHandle('arcade-recording-exports',{create:true});
    const outputName=entry.id+'-'+crypto.randomUUID()+'.webm';
    const worker=new Worker(new URL('./recording-webm-worker.js',import.meta.url),{type:'module'});
    let timer,complete=false,frames=0;
    try{
      progress(0);
      const bytes=await new Promise((resolve,reject)=>{
        const deadline=()=>{clearTimeout(timer);timer=setTimeout(()=>reject(Error('WebM encoding timed out; source backup retained')),180000);};
        worker.onerror=e=>reject(Error(e.message||'WebM worker failed'));worker.onmessageerror=()=>reject(Error('Invalid WebM worker response'));
        worker.onmessage=({data})=>{try{
          if(data.type==='progress'){if(!Number.isSafeInteger(data.frames)||data.frames<frames||data.frames>entry.rawFrames)throw Error('Invalid WebM progress');frames=data.frames;progress(Math.min(99,Math.floor(frames/entry.rawFrames*100)));deadline();}
          else if(data.type==='done'){if(data.frames!==entry.rawFrames||frames!==entry.rawFrames||!Number.isSafeInteger(data.bytes)||data.bytes<=0)throw Error('Incomplete WebM export');resolve(data.bytes);}
          else throw Error(data.message||'WebM encoder failed');
        }catch(e){reject(e);}};
        // Explicitly send metadata only, never a session-length blob.
        const {id,rawFrames,width,height,scale,fps,sampleRate,quality,pixelExact,videoKbps,audioKbps}=entry;deadline();worker.postMessage({id,rawFrames,width,height,scale,fps,sampleRate,quality,pixelExact,videoKbps,audioKbps,outputName});
      });
      const file=await (await dir.getFileHandle(outputName)).getFile();if(file.size!==bytes)throw Error('WebM output length mismatch');
      complete=true;progress(100);return file.slice(0,file.size,mime.webm);
    }finally{clearTimeout(timer);worker.terminate();if(!complete)try{await dir.removeEntry(outputName);}catch{}}
  });}finally{clearTimeout(lockTimer);}
}
// Patch only the fixed 8-byte Duration in the live WebM header on export.
// Do not modify the journaled media or load the complete recording into RAM.
export async function finalizedWebm(entry) {
  const blob=entry.blob,head=new Uint8Array(await blob.slice(0,4096).arrayBuffer());
  function field(at,id=false){const first=head[at];if(!first)throw Error('Invalid EBML header');let n=1;while(n<=8&&!(first&(1<<(8-n))))n++;if(n>8||at+n>head.length)throw Error('Truncated EBML field');let value=BigInt(id?first:first&((1<<(8-n))-1));for(let i=1;i<n;i++)value=(value<<8n)|BigInt(head[at+i]);return {n,value};}
  function element(at){const id=field(at,true),size=field(at+id.n),start=at+id.n+size.n;return {id:Number(id.value),start,end:start+Number(size.value)};}
  const ebml=element(0),segment=element(ebml.end);if(ebml.id!==0x1a45dfa3||segment.id!==0x18538067)throw Error('Invalid WebM header');
  for(let p=segment.start;p<head.length;){const el=element(p);if(el.id===0x1549a966){for(let q=el.start;q<el.end;){const item=element(q);if(item.id===0x4489&&item.end-item.start===8){const d=new Uint8Array(8);view(d).setFloat64(0,entry.frames/entry.fps*1e6);return new Blob([blob.slice(0,item.start),d,blob.slice(item.end)],{type:mime.webm});}q=item.end;}break;}p=el.end;}
  return blob; // pre-existing live header without duration remains playable
}
// VP9/Opus are valid Matroska codecs. Update the small EBML header's DocType,
// keeping the segment and all packet/cluster data identical. Cue offsets are
// segment-relative, so moving the segment start does not invalidate them.
export async function webmAsMatroska(entry){
  const blob=await finalizedWebm(entry),head=new Uint8Array(await blob.slice(0,4096).arrayBuffer());
  if(view(head).getUint32(0)!==0x1a45dfa3||!(head[4]&0x80))throw Error('Unsupported WebM EBML header');
  const length=head[4]&0x7f,end=5+length;
  // This recorder writes a short, single-byte-sized EBML header. Find the
  // actual DocType element rather than replacing arbitrary payload strings.
  for(let at=5;at<end;){let idLen=1;while(idLen<=4&&!(head[at]&(1<<(8-idLen))))idLen++;if(idLen>4)throw Error('Invalid EBML id');
    const sizeAt=at+idLen;if(!(head[sizeAt]&0x80))throw Error('Unsupported EBML child size');const n=head[sizeAt]&127,p=sizeAt+1;
    if(p+n>end)throw Error('Invalid EBML child');
    if(idLen===2&&head[at]===0x42&&head[at+1]===0x82&&n===4&&typeAt(head,p)==='webm'){
      const type=te.encode('matroska'),header=new Uint8Array(end+4);if(length+4>=127)throw Error('EBML header too long');
      header.set(head.subarray(0,sizeAt));header[4]=0x80|(length+4);header[sizeAt]=0x80|type.length;header.set(type,p);header.set(head.subarray(p+n,end),p+type.length);
      return new Blob([header,blob.slice(end)],{type:mime.mkv});
    }at=p+n;
  }throw Error('WebM DocType not found');
}
export async function deleteRecordingExports(id){
  let dir;try{dir=await (await navigator.storage.getDirectory()).getDirectoryHandle('arcade-recording-exports');}catch(e){if(e.name==='NotFoundError')return;throw e;}
  const names=[];for await(const [name] of dir.entries())if(name.startsWith(id+'-')&&/^(?:\d+|[0-9a-f-]{36})\.(?:mkv|webm)$/.test(name.slice(id.length+1)))names.push(name);
  for(const name of names)await dir.removeEntry(name);
}
export async function exportRecording(entry,format,progress=()=>{}){
  if(!RECORDING_FORMATS.includes(format))throw new Error('Unsupported export format');
  if(format==='webm'){if(entry.codec==='webm'&&entry.blob){progress(0);const blob=await finalizedWebm(entry);progress(100);return blob;}return exportWebm(entry,progress);}
  if(entry.codec==='webm'){if(format==='mkv'){progress(0);const blob=await webmAsMatroska(entry);progress(100);return blob;}throw Error('This format requires the complete original source archive');}
  progress(0);
  if(format==='mov'&&entry.videoCodec==='vp9')throw Error('MOV requires the original source to encode RGB AVC');
  if(format==='mp4'||format==='mov')return flatMp4(entry,format,progress);
  // A uniquely named temporary output keeps the canonical recording intact.
  const root=await navigator.storage.getDirectory(),dir=await root.getDirectoryHandle('arcade-recording-exports',{create:true});
  const name=entry.id+'-'+entry.frames+'.mkv';const h=await dir.getFileHandle(name,{create:true});
  const existing=await h.getFile();if(existing.size){progress(100);return existing.slice(0,existing.size,mime.mkv);}
  let w;
  try{
    w=await h.createWritable();await remuxMatroska(entry,b=>w.write(b),fraction=>progress(Math.min(99,Math.floor(fraction*100))));
    await w.close();w=null;const file=await h.getFile();progress(100);return file.slice(0,file.size,mime.mkv);
  }catch(e){try{await w?.abort();}catch{}try{await dir.removeEntry(name);}catch{}throw e;}
}
