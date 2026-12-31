import {openRawStore} from './recording-raw.js';
let store,busy=false,closed=false;
self.onmessage=async({data})=>{if(closed)return;try{if(busy)throw new Error('Overlapping raw capture write');busy=true;
  if(data.type==='start'){store=await openRawStore(data);postMessage({type:'ready'});}
  else if(data.type==='batch'&&store){postMessage({type:'raw-committed',...await store.append(data)});}
  else if(data.type==='prune'&&store){postMessage({type:'pruned',...await store.prune(data.frames)});}
  else if(data.type==='finish'&&store){store.close();closed=true;postMessage({type:'done'});}
  else throw new Error('Unexpected raw capture command');
}catch(error){store?.close();closed=true;postMessage({type:'error',message:String(error)});}finally{busy=false;}};
