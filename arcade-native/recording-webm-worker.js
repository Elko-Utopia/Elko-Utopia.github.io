// Export only from committed raw captures. The source is never opened for write.
import createFFmpegCore from '@ffmpeg/core';
import wasmPath from '@ffmpeg/core/wasm?url';
import {PALETTE_U32} from './image';
import {assertExactFrame,representativeFrame} from './recording-pixel-check.js';
import {readRawBatch} from './recording-raw.js';
import {newWebmMux,webmVideoArgs,webmAudioArgs} from './recording-webm.js';
let started=false;
self.onmessage=async({data:meta})=>{
  if(started)return;started=true;let handle,dir,filename=meta.outputName,core,lastError='',position=0;
  const unlink=name=>{try{core.FS.unlink(name);}catch{}};
  const run=args=>{lastError='';const result=core.exec('-hide_banner','-loglevel','error',...args);core.reset();if(result!==0)throw Error(lastError||'WebM encoding failed '+result);};
  try{
    if(!Number.isSafeInteger(meta.rawFrames)||meta.rawFrames<=0||![24,60,120].includes(meta.fps)||![1,2,3,4].includes(meta.scale)||meta.width<=0||meta.height<=0||meta.width*meta.height>65536||!/^[-\w]+\.webm$/.test(filename))throw Error('Invalid WebM export metadata');
    dir=await (await navigator.storage.getDirectory()).getDirectoryHandle('arcade-recording-exports',{create:true});
    handle=await (await dir.getFileHandle(filename,{create:true})).createSyncAccessHandle();if(handle.getSize())throw Error('Output already exists');
    const wasmURL=new URL(wasmPath,self.location.href).href;core=await createFFmpegCore({mainScriptUrlOrBlob:'#'+btoa(JSON.stringify({wasmURL}))});core.setLogger(({message})=>{lastError=message;});
    const mux=newWebmMux(meta,bytes=>{for(let p=0;p<bytes.length;){const n=handle.write(bytes.subarray(p),{at:position});if(!n)throw Error('Incomplete WebM disk write');p+=n;position+=n;}});
    let frames=0,verified=false;postMessage({type:'progress',frames});
    while(frames<meta.rawFrames){
      const {pixels,pcm,count}=await readRawBatch(meta.id,meta,frames);
      if(frames+count>meta.rawFrames)throw Error('WebM source length changed');
      let rgba=pixels;if(!(pixels instanceof Uint32Array)){rgba=new Uint32Array(pixels.length);for(let i=0;i<pixels.length;i++)rgba[i]=PALETTE_U32[pixels[i]&15];}
      try{
        core.FS.writeFile('batch.rgba',new Uint8Array(rgba.buffer,rgba.byteOffset,rgba.byteLength));run(webmVideoArgs(meta));
        if(meta.pixelExact&&!verified){const frame=representativeFrame(rgba,meta.width,meta.height);try{run(['-threads','1','-i','batch.ivf','-map','0:v:0','-vf',`select=eq(n\\,${frame.index})`,'-vsync','0','-frames:v','1','-threads','1','-pix_fmt','rgb24','-f','rawvideo','verify.rgb']);assertExactFrame(core.FS.readFile('verify.rgb'),frame.pixels,meta.width,meta.height,meta.scale);verified=frame.varied;}finally{unlink('verify.rgb');}}
        if(meta.sampleRate){if(!(pcm instanceof Float32Array))throw Error('Missing source audio');core.FS.writeFile('batch.pcm',new Uint8Array(pcm.buffer,pcm.byteOffset,pcm.byteLength));run(webmAudioArgs(meta,count,frames));}
        frames=await mux.append(core.FS.readFile('batch.ivf'),meta.sampleRate?core.FS.readFile('batch.opus'):null,count);handle.flush();postMessage({type:'progress',frames});
      }finally{for(const f of ['batch.rgba','batch.pcm','batch.ivf','batch.opus'])unlink(f);}
    }
    await mux.finish();handle.flush();handle.close();handle=null;postMessage({type:'done',frames,bytes:position});
  }catch(error){try{handle?.close();}catch{}postMessage({type:'error',message:String(error)});}
};
