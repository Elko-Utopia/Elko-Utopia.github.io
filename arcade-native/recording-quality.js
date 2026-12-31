// New recordings default to a compact, quality-controlled committed video.
// Missing settings in old archives retain their original encoder arguments.
export const QUALITY_PRESETS = ['economy','balanced','high','bitrate','lossless'];
export const AUDIO_RATES = [64,96,128,192,256];
export const STORAGE_LIMITS = [128,256,512,1024,2048];
export function recordingQuality(settings={}) {
  const quality=QUALITY_PRESETS.includes(settings.quality)?settings.quality:'balanced';
  const videoKbps=Number.isInteger(settings.videoKbps)&&settings.videoKbps>=100&&settings.videoKbps<=50000?settings.videoKbps:2000;
  const audioKbps=AUDIO_RATES.includes(settings.audioKbps)?settings.audioKbps:128;
  const limitMiB=STORAGE_LIMITS.includes(settings.limitMiB)?settings.limitMiB:512;
  return {quality,videoKbps,audioKbps,limitMiB,archiveRaw:settings.archiveRaw===true};
}
// Preserve RGB-lossless profiles for non-MP4 recordings and historical recovery.
export function pixelExactQuality(settings={}) {return {...recordingQuality(settings),quality:'lossless',pixelExact:true};}
export const codecForFormat = format => format==='webm'?'webm':'mp4';
export const videoCodecForFormat = format => format==='mp4'?'h264':format==='mov'?'h264rgb':'vp9';
// Restore only the original MP4 encoder profile, not its capture/storage pipeline.
// Never apply this to an existing recording being resumed.
export function qualityForFormat(format,settings={}) {
  return format==='mp4'?{...recordingQuality(settings),quality:'high',pixelExact:false,audioKbps:128}:pixelExactQuality(settings);
}
export function h264QualityArgs(meta) {
  if(meta.pixelExact)return ['-crf','0','-pix_fmt','rgb24'];
  if(!meta.quality)return ['-crf','15','-pix_fmt','yuv420p']; // legacy recovery
  const q=recordingQuality(meta);
  if(q.quality==='lossless')return ['-crf','0','-pix_fmt','yuv444p']; // lossless in encoded color space
  if(q.quality==='bitrate')return ['-b:v',q.videoKbps+'k','-maxrate',q.videoKbps+'k','-bufsize',q.videoKbps*2+'k','-pix_fmt','yuv420p'];
  return ['-crf',String({economy:30,balanced:23,high:15}[q.quality]),'-pix_fmt','yuv420p'];
}
export function h264VideoArgs(meta) {
  const {width,height,scale}=meta;
  const resize=meta.pixelExact?['-vf',`format=rgb24,scale=${width*scale}:${height*scale}:flags=neighbor`]:scale===1?[]:['-vf',`scale=${width*scale}:${height*scale}:flags=neighbor`];
  return [...resize,'-c:v',meta.pixelExact?'libx264rgb':'libx264','-preset','ultrafast',...h264QualityArgs(meta)];
}
export function vp9QualityArgs(meta) {
  if(meta.pixelExact||!meta.quality||meta.quality==='lossless')return ['-lossless','1','-pix_fmt','gbrp'];
  const q=recordingQuality(meta);
  if(q.quality==='bitrate')return ['-b:v',q.videoKbps+'k','-pix_fmt','yuv420p'];
  return ['-b:v','0','-crf',String({economy:40,balanced:32,high:24}[q.quality]),'-pix_fmt','yuv420p'];
}
// VP9 RGB avoids the RGB-AVC hardware/browser colour interpretation issue.
// MOV retains RGB-AVC; old committed AVC archives retain their codec.
export function mp4VideoArgs(meta) {
  if(meta.videoCodec!=='vp9')return h264VideoArgs(meta);
  return ['-vf',`format=gbrp,scale=${meta.width*meta.scale}:${meta.height*meta.scale}:flags=neighbor`,'-c:v','libvpx-vp9','-lossless','1','-pix_fmt','gbrp','-deadline','realtime','-cpu-used','6','-lag-in-frames','0','-auto-alt-ref','0','-colorspace','rgb','-color_range','pc'];
}
export function canDirectExport(entry,format) {
  if(entry.codec==='webm')return format==='webm'||format==='mkv';
  return format==='mp4'||format==='mkv'||(format==='mov'&&entry.videoCodec!=='vp9');
}
export function canExportFormat(entry,format) {
  return canDirectExport(entry,format) || (entry.rawStart===0 && entry.rawFrames>0 && entry.rawFrames>=(entry.frames||0));
}
// Bound disk backlog by actual bytes, not by an arbitrary recording duration.
// Leave room for the final capture queue; the total budget is checked separately.
export const MAX_PENDING_RAW_BYTES=64*1024*1024;
