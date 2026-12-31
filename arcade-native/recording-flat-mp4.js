// Restore the original recorder's ordinary, indexed MP4 download without
// remuxing the entire recording in WASM. The durable fragmented source stays
// untouched. Only sample tables and small headers are allocated in JS.
import {parseFragment} from './recording-mp4.js';
const dv=b=>new DataView(b.buffer,b.byteOffset,b.byteLength);
const u32=(b,p)=>dv(b).getUint32(p);
const name=(b,p)=>String.fromCharCode(...b.subarray(p,p+4));
function wordArray(a){const b=new Uint8Array(a.length*4);a.forEach((x,i)=>{if(!Number.isInteger(x)||x<0||x>0xffffffff)throw Error('MP4 table overflow');dv(b).setUint32(i*4,x);});return b;}
const words=(...a)=>wordArray(a);
function box(t,...parts){const n=8+parts.reduce((s,p)=>s+p.length,0),b=new Uint8Array(n);dv(b).setUint32(0,n);for(let i=0;i<4;i++)b[4+i]=t.charCodeAt(i);let at=8;for(const p of parts){b.set(p,at);at+=p.length;}return b;}
function children(b){const a=[];for(let p=8;p<b.length;){const n=u32(b,p);if(n<8||p+n>b.length)throw Error('Invalid MP4 index');a.push(b.subarray(p,p+n));p+=n;}return a;}
const type=b=>name(b,4);
function child(b,t){const a=children(b).find(x=>type(x)===t);if(!a)throw Error('Missing MP4 '+t);return a;}
function replace(b,changes){return box(type(b),...children(b).flatMap(x=>Object.hasOwn(changes,type(x))?(changes[type(x)]?[changes[type(x)]]:[]):[x]));}
function duration(b,n,track=false){const c=b.slice(),v=dv(c),wide=c[8]===1,offset=track?(wide?36:28):(wide?32:24);if(wide)v.setBigUint64(offset,BigInt(n));else {if(n>0xffffffff)throw Error('MP4 duration too large');v.setUint32(offset,n);}return c;}
async function header(blob,p){const a=new Uint8Array(await blob.slice(p,p+8).arrayBuffer());if(a.length!==8)throw Error('Incomplete MP4 header');const n=u32(a,0);if(n<8||p+n>blob.size)throw Error('Invalid MP4 box size');return {type:name(a,4),start:p,end:p+n,n};}
const read=async(blob,h)=>new Uint8Array(await blob.slice(h.start,h.end).arrayBuffer());
function table(t,base){const chunks=t.chunks,timing=[],sizes=[],keys=[];let ns=0;for(const c of chunks){for(const s of c.samples){ns++;sizes.push(s.s);if(!(s.f&0x10000))keys.push(ns);const last=timing[timing.length-1];if(last&&last[1]===s.d)last[0]++;else timing.push([1,s.d]);}}
 const map=[];for(let i=0;i<chunks.length;i++)if(!i||chunks[i].samples.length!==chunks[i-1].samples.length)map.push([i+1,chunks[i].samples.length,1]);
 const offsets=new Uint8Array(8+chunks.length*8);dv(offsets).setUint32(4,chunks.length);chunks.forEach((c,i)=>dv(offsets).setBigUint64(8+8*i,BigInt(base+c.offset)));
 const stbl=child(child(child(t.trak,'mdia'),'minf'),'stbl');
 return box('stbl',child(stbl,'stsd'),box('stts',wordArray([0,timing.length].concat(timing.flat()))),box('stsc',wordArray([0,map.length].concat(map.flat()))),box('stsz',wordArray([0,0,sizes.length].concat(sizes))),box('co64',offsets),...(t.video?[box('stss',wordArray([0,keys.length].concat(keys)))]:[]));
}
export async function flatMp4(entry,format='mp4',progress=()=>{}){
 const blob=entry.blob;let p=0;const f=await header(blob,p);p=f.end;const m=await header(blob,p);p=m.end;if(f.type!=='ftyp'||m.type!=='moov'||f.n>4096||m.n>4*1024*1024)throw Error('Invalid recording initialization');
 const moov=await read(blob,m),mvhd=child(moov,'mvhd'),movieScale=u32(mvhd,mvhd[8]===1?28:20);const tracks=children(moov).filter(b=>type(b)==='trak').map(trak=>{const tkhd=child(trak,'tkhd'),mdia=child(trak,'mdia'),mdhd=child(mdia,'mdhd');return {trak,id:u32(tkhd,tkhd[8]===1?28:20),scale:u32(mdhd,mdhd[8]===1?28:20),video:name(child(mdia,'hdlr'),16)==='vide',chunks:[],ticks:0,frames:0};});
 const payloads=[];let bytes=0;while(p<blob.size){const a=await header(blob,p);p=a.end;const b=await header(blob,p);p=b.end;if(a.type!=='moof'||b.type!=='mdat'||a.n>1024*1024||b.n>64*1024*1024)throw Error('Invalid committed recording fragment');
 const data=parseFragment(await read(blob,a),null,true,b.n-8),t=tracks.find(x=>x.id===data.track);if(!t||data.base!==t.ticks)throw Error('Discontinuous recording timestamps');t.chunks.push({samples:data.samples,offset:bytes});t.ticks+=data.samples.reduce((s,x)=>s+x.d,0);t.frames+=data.samples.length;bytes+=b.n-8;payloads.push(blob.slice(b.start+8,b.end));progress(Math.min(95,Math.floor(p/blob.size*95)));}
 if(tracks.find(t=>t.video)?.frames!==entry.frames)throw Error('Export frame count mismatch');
 const movieTicks=Math.max(...tracks.map(t=>Math.round(t.ticks*movieScale/t.scale)));
 const make=base=>box('moov',duration(mvhd,movieTicks),...tracks.map(t=>{const mdia=child(t.trak,'mdia'),minf=child(mdia,'minf');return replace(t.trak,{tkhd:duration(child(t.trak,'tkhd'),Math.round(t.ticks*movieScale/t.scale),true),mdia:replace(mdia,{mdhd:duration(child(mdia,'mdhd'),t.ticks),minf:replace(minf,{stbl:table(t,base)})})});}),...children(moov).filter(b=>!['mvhd','trak','mvex'].includes(type(b))));
 const ftyp=format==='mov'?box('ftyp',new TextEncoder().encode('qt  '),words(0),new TextEncoder().encode('qt  ')):await read(blob,f);const mh=new Uint8Array(16);dv(mh).setUint32(0,1);mh.set(new TextEncoder().encode('mdat'),4);dv(mh).setBigUint64(8,BigInt(bytes)+16n);const index=make(ftyp.length+make(0).length+mh.length);const out=new Blob([ftyp,index,mh,...payloads],{type:format==='mov'?'video/quicktime':'video/mp4'});progress(100);return out;
}
