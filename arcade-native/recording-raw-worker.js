import {openRawStore} from './recording-raw.js';
let store,busy=false,closed=false;
self.onmessage=async({data})=>{if(closed)return;try{if(busy)throw new Error('Overlapping raw capture write');busy=true;
  if(data.type==='start'){store=await openRawStore(data);postMessage({type:'ready'});}
  else if(data.type==='batch'&&store){try{postMessage({type:'raw-committed',...await store.append(data)});}catch(error){postMessage({type:'retry',operation:data.type,message:String(error)});}}
  else if(data.type==='prune'&&store){try{postMessage({type:'pruned',...await store.prune(data.frames)});}catch(error){postMessage({type:'retry',operation:data.type,message:String(error)});}}
  else if(data.type==='finish'&&store){store.close();closed=true;postMessage({type:'done'});}
  else throw new Error('Unexpected raw capture command');
}catch(error){store?.close();closed=true;postMessage({type:'error',message:String(error)});}finally{busy=false;}};
