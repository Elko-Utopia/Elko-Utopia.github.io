// Check the first encoded frame against the same palette-resolved framebuffer
// that entered the real encoder. Called before the first commit of each worker.
export function assertExactFrame(actual, rgba, width, height, scale) {
  const w=width*scale,h=height*scale;
  if(actual.length!==w*h*3)throw Error('Encoded pixel verification: wrong frame size');
  const source=new Uint8Array(rgba.buffer,rgba.byteOffset,rgba.byteLength);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(Math.floor(y/scale)*width+Math.floor(x/scale))*4,j=(y*w+x)*3;
    if(actual[j]!==source[i]||actual[j+1]!==source[i+1]||actual[j+2]!==source[i+2])throw Error('Encoded pixel verification failed at '+x+','+y);
  }
}

// Pick an actual non-uniform frame (startup frames may be all black).
// A uniform batch is still checked, but does not satisfy the one-time test.
export function representativeFrame(rgba,width,height){
  const size=width*height;
  for(let offset=0;offset<rgba.length;offset+=size){
    const first=rgba[offset];
    for(let i=offset+1;i<offset+size;i++)if(rgba[i]!==first)return {index:offset/size,pixels:rgba.subarray(offset,offset+size),varied:true};
  }
  return {index:0,pixels:rgba.subarray(0,size),varied:false};
}
