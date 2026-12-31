import {vp9QualityArgs} from './recording-quality.js';
// Bounded WebM export from the original capture, not the lossy MP4 proxy.
// IVF carries lossless VP9 frames; Ogg carries independently encoded Opus batches.
const te=new TextEncoder(), dv=b=>new DataView(b.buffer,b.byteOffset,b.byteLength);
const concat=parts=>{const b=new Uint8Array(parts.reduce((n,x)=>n+x.length,0));let p=0;for(const x of parts){b.set(x,p);p+=x.length;}return b;};
function integer(n,min=1){let v=BigInt(n),len=min;while(v>=1n<<BigInt(len*8))len++;const b=new Uint8Array(len);for(let i=len-1;i>=0;i--){b[i]=Number(v&255n);v>>=8n;}return b;}
function vint(n){let l=1;const v=BigInt(n);while(v>=(1n<<BigInt(l*7))-1n)l++;return integer(v|(1n<<BigInt(l*7)),l);}
function elm(id,...parts){return concat([integer(id),vint(parts.reduce((n,x)=>n+x.length,0)),...parts]);}
const uint=(id,n)=>elm(id,integer(n)),str=(id,s)=>elm(id,te.encode(s));
function flt(id,n){const b=new Uint8Array(8);dv(b).setFloat64(0,n);return elm(id,b);}
function signed(id,n){const b=new Uint8Array(8);dv(b).setBigInt64(0,BigInt(n));return elm(id,b);}
const ascii=(b,p,n)=>String.fromCharCode(...b.subarray(p,p+n));
export function webmVideoArgs(meta){const {width,height,scale,fps}=meta;return ['-f','rawvideo','-pix_fmt','rgba','-s',`${width}x${height}`,'-framerate',String(fps),'-i','batch.rgba','-vf',`format=${meta.pixelExact||!meta.quality||meta.quality==='lossless'?'gbrp':'yuv420p'},scale=${width*scale}:${height*scale}:flags=neighbor`,'-an','-c:v','libvpx-vp9',...vp9QualityArgs(meta),...(meta.pixelExact?['-colorspace','rgb','-color_range','pc']:[]),'-deadline','realtime','-cpu-used','6','-threads','1','-lag-in-frames','0','-auto-alt-ref','0','-g',String(fps*2+1),'-f','ivf','batch.ivf'];}
export function webmAudioArgs(meta,count,start=0){const samples=Math.round((start+count)*48000/meta.fps)-Math.round(start*48000/meta.fps);return ['-f','f32le','-ar',String(meta.sampleRate),'-ac','1','-i','batch.pcm','-af',`aresample=48000,apad,atrim=end_sample=${samples}`,'-ar','48000','-c:a','libopus','-application','lowdelay','-frame_duration','5','-b:a',(meta.audioKbps||192)+'k','-vbr','on','-f','opus','batch.opus'];}
export function parseIVF(b,count){const v=dv(b);if(ascii(b,0,4)!=='DKIF'||ascii(b,8,4)!=='VP90'||v.getUint16(6,true)!==32)throw Error('Invalid VP9 IVF');const out=[];for(let p=32;p<b.length;){if(p+12>b.length)throw Error('Truncated IVF');const n=v.getUint32(p,true),ts=Number(v.getBigUint64(p+4,true));p+=12;if(!n||p+n>b.length||ts!==out.length)throw Error('Invalid IVF packet');out.push(b.subarray(p,p+n));p+=n;}if(out.length!==count)throw Error('VP9 frame count mismatch');return out;}
export function parseOpus(b){const v=dv(b),packets=[];let parts=[],end=0;for(let p=0;p<b.length;){if(p+27>b.length||ascii(b,p,4)!=='OggS')throw Error('Invalid Ogg page');const n=b[p+26],head=p+27+n;if(head>b.length)throw Error('Truncated Ogg page');const granule=v.getBigUint64(p+6,true);if(granule!==0xffffffffffffffffn)end=Number(granule);let at=head;for(let j=0;j<n;j++){const len=b[p+27+j];if(at+len>b.length)throw Error('Truncated Ogg packet');parts.push(b.subarray(at,at+len));at+=len;if(len<255){packets.push(concat(parts));parts=[];}}p=at;}const [header,tags,...audio]=packets;if(parts.length||!header||ascii(header,0,8)!=='OpusHead'||ascii(tags,0,8)!=='OpusTags'||header[9]!==1||!audio.length)throw Error('Invalid Opus stream');const delay=dv(header).getUint16(10,true);return {header,delay,end,audio};}
const ns=s=>Math.round(s*1e9/48000),us=s=>Math.round(s*1e6/48000);
export function newWebmMux(meta,write){let frames=meta.resumeFrames||0,pos=0,head=null,cues=[];const hasAudio=!!meta.sampleRate;
  async function init(opus){head=opus?.header||null;const ebml=elm(0x1a45dfa3,uint(0x4286,1),uint(0x42f7,1),uint(0x42f2,4),uint(0x42f3,8),str(0x4282,'webm'),uint(0x4287,4),uint(0x4285,2));
    const info=elm(0x1549a966,uint(0x2ad7b1,1000),flt(0x4489,(meta.rawFrames||0)/meta.fps*1e6),str(0x4d80,'Boss Rush recorder'),str(0x5741,'Boss Rush recorder'));
    const video=elm(0xae,uint(0xd7,1),uint(0x73c5,1),uint(0x83,1),uint(0x9c,0),str(0x86,'V_VP9'),uint(0x23e383,Math.round(1e9/meta.fps)),elm(0xe0,uint(0xb0,meta.width*meta.scale),uint(0xba,meta.height*meta.scale)));
    const audio=opus?elm(0xae,uint(0xd7,2),uint(0x73c5,2),uint(0x83,2),uint(0x9c,0),str(0x86,'A_OPUS'),elm(0x63a2,head),uint(0x56aa,ns(opus.delay)),uint(0x56bb,80000000),elm(0xe1,flt(0xb5,48000),uint(0x9f,1))):null;
    const tracks=elm(0x1654ae6b,video,...(audio?[audio]:[]));await write(concat([ebml,integer(0x18538067),new Uint8Array([1,255,255,255,255,255,255,255]),info,tracks]));pos=info.length+tracks.length;
  }
  return {async append(ivf,ogg,count){if(!Number.isInteger(count)||count<=0||(meta.rawFrames&&frames+count>meta.rawFrames))throw Error('Invalid WebM batch');const video=parseIVF(ivf,count),opus=hasAudio?parseOpus(ogg):null;if(!frames)await init(opus);else if(opus){if(head&&!head.every((b,i)=>b===opus.header[i]))throw Error('Opus configuration changed');head=opus.header;}
    const packets=video.map((data,i)=>({track:1,pts:Math.round((frames+i)*1e6/meta.fps),data,key:i===0}));
    if(opus){const expected=Math.round((frames+count)*48000/meta.fps)-Math.round(frames*48000/meta.fps);const duration=240;const tail=opus.audio.length*duration-opus.end;if(opus.end-opus.delay!==expected||tail<0||tail>=duration||opus.delay>=duration)throw Error('Opus sample count mismatch');
      for(let i=0;i<opus.audio.length;i++){const first=i===0,last=i===opus.audio.length-1;packets.push({track:2,pts:us(Math.round(frames*48000/meta.fps)+i*duration),data:opus.audio[i],pad:first&&frames?-ns(opus.delay):last?ns(tail):0,duration:us(duration)});}}
    packets.sort((a,b)=>a.pts-b.pts||a.track-b.track);
    for(let i=0;i<packets.length;){const base=packets[i].pts,parts=[uint(0xe7,base)],clusterPos=pos;let key;
      do{const p=packets[i++],h=new Uint8Array(4);h[0]=0x80|p.track;dv(h).setInt16(1,p.pts-base);if(p.track===1){h[3]=p.key?0x80:0;if(p.key)key=p.pts;parts.push(elm(0xa3,h,p.data));}else if(p.pad){parts.push(elm(0xa0,elm(0xa1,h,p.data),uint(0x9b,p.duration),signed(0x75a2,p.pad)));}else{h[3]=0x80;parts.push(elm(0xa3,h,p.data));}}while(i<packets.length&&packets[i].pts-base<=30000);
      const c=elm(0x1f43b675,...parts);await write(c);pos+=c.length;if(meta.rawFrames&&key!==undefined)cues.push(elm(0xbb,uint(0xb3,key),elm(0xb7,uint(0xf7,1),uint(0xf1,clusterPos))));}
    frames+=count;return frames;
  },async finish(){if(meta.rawFrames){if(frames!==meta.rawFrames)throw Error('Incomplete WebM recording');await write(elm(0x1c53bb6b,...cues));}}};
}
