import{t as De}from"./arcade-audio-entry.jD_oi4_D.js";const ze="/_astro/recording-pcm.tgqcACD8.js";function je(n,e,t){const s="boss-rush-recording-options",r=[1,2,3,4],o=[24,60,120];let i=1,a=60;try{const w=JSON.parse(localStorage.getItem(s));r.includes(w?.scale)&&(i=w.scale),o.includes(w?.fps)&&(a=w.fps)}catch{}const c=t?"录制设置":"Recording settings",d=document.createElement("button");d.type="button",d.className="record-options",d.setAttribute("aria-label",c),d.setAttribute("aria-expanded","false"),d.setAttribute("aria-controls","record-settings"),d.innerHTML=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
    <path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>
  </svg>`;const l=document.createElement("div");l.id="record-settings",l.hidden=!0,l.setAttribute("role","group"),l.setAttribute("aria-label",c),l.innerHTML=`<header><strong>${c}</strong><span>MP4</span></header>
    <fieldset><legend>${t?"放大倍率":"Scale"}</legend><small></small><div data-scale></div></fieldset>
    <fieldset><legend>${t?"录制帧率":"Frame rate"} (FPS)</legend><div data-fps></div></fieldset>`,n.append(d,l);const f=l.querySelector("small"),m=l.querySelector("[data-scale]"),v=l.querySelector("[data-fps]");function p(){f.textContent=e.width*i+" × "+e.height*i,d.title=c+" · "+i+"× · "+a+" FPS";for(const w of[m,v]){const k=w===m?i:a;for(const B of w.children)B.setAttribute("aria-pressed",String(+B.value===k))}}for(const w of[m,v])for(const k of w===m?r:o){const B=document.createElement("button");B.type="button",B.value=String(k),B.textContent=k+(w===m?"×":""),B.onclick=()=>{w===m?i=k:a=k,p();try{localStorage.setItem(s,JSON.stringify({scale:i,fps:a}))}catch{}},w.append(B)}p();const u=w=>{l.hidden=!w,d.setAttribute("aria-expanded",String(w))};d.onclick=()=>u(l.hidden);const h=new AbortController,{signal:g}=h,y=w=>{!l.hidden&&!n.contains(w.target)&&u(!1)};return document.addEventListener("pointerdown",y,{capture:!0,signal:g}),document.addEventListener("focusin",y,{signal:g}),document.addEventListener("keydown",w=>{!l.hidden&&w.key==="Escape"&&(w.preventDefault(),u(!1),d.focus())},{signal:g}),{lock(w){u(!1),d.disabled=w},get selected(){return{scale:i,fps:a}},dispose(){h.abort(),l.remove(),d.remove()}}}function Ue(n,e,t,s){const r=n.querySelector("[data-recording-controls]");if(!r)return null;const o=document.documentElement.lang.startsWith("zh"),i=o?"录制":"Record",a=o?"停止录制并下载视频":"Stop recording and download",c=document.createElement("button");c.type="button",c.dataset.recording="idle",c.textContent=i,r.append(c);const d=je(r,t.screen,o);let l;function f(h){l=null,cancelAnimationFrame(h.frame),clearInterval(h.timer),h.disconnect?.(),h.worker?.terminate(),d.lock(!1),c.disabled=!1,c.dataset.recording="idle",c.textContent=i,c.removeAttribute("aria-label"),c.removeAttribute("title")}function m(h,g){h===l&&(console.error("[Arcade MP4]",g),f(h),s(o?"MP4 编码失败，请重试。":"MP4 encoding failed. Try again."))}function v(h){const g=URL.createObjectURL(new Blob([h],{type:"video/mp4"})),y=document.createElement("a");y.href=g,y.download=n.dataset.game+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".mp4",document.body.append(y),y.click(),y.remove(),setTimeout(()=>URL.revokeObjectURL(g),3e4)}function p(h,g){const{worker:y,fps:w}=h,k=performance.now();let B=0;function S(){const x=1+Math.floor((performance.now()-k)*w/1e3);if(x>B&&h.pending<w*4){const C=t.screen.data.slice();y.postMessage({type:"frame",indices:C,endFrame:x},[C.buffer]),B=x,h.pending++}h.frame=requestAnimationFrame(S)}h.disconnect=g?.connect(x=>{if(h!==l)return;const C=Math.round((performance.now()-k)*g.sampleRate/1e3)-x.length;y.postMessage({type:"audio",samples:x,offset:C},[x.buffer])}),S(),c.disabled=!1,c.dataset.recording="active",c.setAttribute("aria-label",a),c.title=a,c.textContent="0:00",h.timer=setInterval(()=>{const x=Math.floor((performance.now()-k)/1e3);c.textContent=Math.floor(x/60)+":"+String(x%60).padStart(2,"0")},1e3)}async function u(h){if(c.dataset.recording!=="active")return;c.disabled=!0,c.dataset.recording="encoding",c.textContent=o?"导出中":"Saving",cancelAnimationFrame(h.frame),clearInterval(h.timer);const g=h.disconnect;h.disconnect=null;try{await g?.(),h===l&&h.worker.postMessage({type:"finish"})}catch(y){m(h,y)}}return c.addEventListener("click",async()=>{if(e.focus(),l)return u(l);s("");const h=l={...d.selected,pending:0};d.lock(!0),c.dataset.recording="loading",c.textContent=o?"准备中":"Loading",c.disabled=!0;try{const g=h.worker=new Worker(new URL("/_astro/recording-worker-D9DmERnU.js",import.meta.url),{type:"module"});g.onerror=w=>m(h,w.message);const y=await t.audio.prepareRecording(ze);if(l!==h)return;g.onmessage=({data:w})=>{if(l===h)try{switch(w.type){case"ready":p(h,y);break;case"consumed":h.pending--;break;case"limit":s(o?"已达到录制大小限制，正在导出。":"Recording size limit reached. Saving."),u(h);break;case"done":v(w.bytes),f(h);break;case"error":m(h,w.message);break}}catch(k){m(h,k)}},g.postMessage({type:"start",scale:h.scale,fps:h.fps,width:t.screen.width,height:t.screen.height,sampleRate:y?.sampleRate})}catch(g){m(h,g)}}),()=>{l&&f(l),d.dispose(),c.remove()}}var Q=(n=>(n[n.Sine=0]="Sine",n[n.Sawtooth=1]="Sawtooth",n[n.Triangle=2]="Triangle",n[n.Square=3]="Square",n[n.Noise=4]="Noise",n))(Q||{}),ce=(n=>(n[n.Linear=0]="Linear",n[n.Curve=1]="Curve",n[n.Logarithmic=2]="Logarithmic",n))(ce||{}),ee=(n=>(n[n.None=0]="None",n[n.Vibrato=1]="Vibrato",n[n.Tremolo=2]="Tremolo",n[n.Warble=3]="Warble",n))(ee||{}),Be=(n=>(n[n.UntilDone=0]="UntilDone",n[n.InBackground=1]="InBackground",n[n.LoopingInBackground=2]="LoopingInBackground",n))(Be||{});const Ge=[31,33,35,37,39,41,44,46,49,52,55,58,62,65,69,73,78,82,87,92,98,104,110,117,123,131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988,1047,1109,1175,1245,1319,1397,1480,1568,1661,1760,1865,1976,2093,2217,2349,2489,2637,2794,2960,3136,3322,3520,3729,3951,4186,4435,4699,4978,5274,5588,5920,6272,6645,7040,7459,7902];function V(n,e){return n[e]|n[e+1]<<8}function He(n,e){return{waveform:n[e],ampEnvelope:{attack:V(n,e+1),decay:V(n,e+3),sustain:V(n,e+5),release:V(n,e+7),amplitude:V(n,e+9)},pitchEnvelope:{attack:V(n,e+11),decay:V(n,e+13),sustain:V(n,e+15),release:V(n,e+17),amplitude:V(n,e+19)},ampLFO:{frequency:n[e+21],amplitude:V(n,e+22)},pitchLFO:{frequency:n[e+24],amplitude:V(n,e+25)},octave:n[e+27]}}function We(n,e){const t=[],s=n[e];for(let r=0;r<s;r++){const o=e+5+7*r;t.push({waveform:n[o],frequency:V(n,o+1),volume:V(n,o+3),duration:V(n,o+5)})}return{startFrequency:V(n,e+1),startVolume:V(n,e+3),steps:t}}function be(n,e,t,s){const r=[],o=n[e+4];for(let i=0;i<o;i++){const a=n[e+5+i];r.push({note:s?a:(63&a)+12*(t-2)})}return{startTick:V(n,e),endTick:V(n,e+2),notes:r}}function Ke(n,e){if(n[e+1]){const t={id:n[e],instrument:{waveform:0,octave:4,ampEnvelope:{attack:0,decay:0,sustain:0,release:0,amplitude:0}},notes:[],drums:[]},s=V(n,e+2);let r=e+4;for(;r<e+4+s;){const a=We(n,r);t.drums.push(a),r+=5+7*a.steps.length}const o=V(n,r);r+=2;const i=e+4+s+o;for(;r<i;){const a=be(n,r,0,!0);t.notes.push(a),r+=5+a.notes.length}return[t,r]}else{const t=He(n,e+4),s={id:n[e],instrument:t,notes:[]},r=e+4+V(n,e+2),o=V(n,r);let i=r+2;const a=i+o;for(;i<a;){const c=be(n,i,t.octave,!1);s.notes.push(c),i+=5+c.notes.length}return[s,i]}}function ve(n){const e={beatsPerMinute:V(n,1)||120,beatsPerMeasure:n[3]||4,ticksPerBeat:n[4]||4,measures:n[5]||1,tracks:[]},t=n[6];let s=7;for(let o=0;o<t;o++){const[i,a]=Ke(n,s);e.tracks.push(i),s=a}const r=new Set;for(;s<n.length;){const o=n[s],i=e.tracks.find(a=>a.id===o&&!r.has(a))||e.tracks.find(a=>a.id===o);if(!i)break;r.add(i);for(let a=0;a<i.notes.length;a++)i.notes[a].velocity=n[s+a+1];s+=i.notes.length+1}return e}function fe(n,e,t){if(e>t){const s=fe(n,t,t),r=e-t;return r>n.release?0:n.release>0?s-s/n.release*r:0}if(e<n.attack)return n.attack>0?n.amplitude/n.attack*e:n.amplitude;if(e<n.attack+n.decay){const s=n.sustain/1024*n.amplitude;return n.decay>0?n.amplitude-(n.amplitude-s)/n.decay*(e-n.attack):s}return n.sustain/1024*n.amplitude}function Ee(n,e){return Math.cos(e/1e3*n.frequency*2*Math.PI)*n.amplitude}function we(n,e,t,s){let r=0;return n.ampEnvelope.amplitude&&(r+=fe(n.ampEnvelope,t,e)),n.ampLFO?.amplitude&&(r+=Ee(n.ampLFO,t)),Math.max(0,Math.min(r,n.ampEnvelope.amplitude))/1024*s|0}function xe(n,e,t,s){let r=0;return n.pitchEnvelope?.amplitude&&(r+=fe(n.pitchEnvelope,s,t)),n.pitchLFO?.amplitude&&(r+=Ee(n.pitchLFO,s)),Math.max(e+r,0)|0}function ie(n,e,t,s){const r=n.attack+n.decay;return e<n.attack?n.attack:e<r&&r<t?r:e<t?t:e<t+n.release?Math.min(s,t+n.release):s}function Xe(n,e,t,s=100){const r=t+n.ampEnvelope.release;if(r<=0)return[];const o=n.ampLFO?.amplitude?Math.max(500/n.ampLFO.frequency,50):50,i=n.pitchLFO?.amplitude?Math.max(500/n.pitchLFO.frequency,50):50,a=[0];let c=n.ampEnvelope.attack,d=n.pitchEnvelope?.amplitude?n.pitchEnvelope.attack:r,l=n.pitchLFO?.amplitude?i:r,f=n.ampLFO?.amplitude?o:r,m=0;for(;m<r&&(c<=d&&c<=l&&c<=f?(m=c,a.push(c),c=ie(n.ampEnvelope,m,t,r)):d<=l&&d<=f&&d<r?(m=d,a.push(d),d=n.pitchEnvelope?ie(n.pitchEnvelope,m,t,r):r):l<=f&&l<r?(m=l,a.push(l),l+=i):f<r?(m=f,a.push(f),f+=o):m<t?(m=t,a.push(t)):(m=r,a.push(r)),!(m>=r));){for(;c<=m&&c<r;)c=ie(n.ampEnvelope,m,t,r);for(;d<=m&&d<r&&n.pitchEnvelope;)d=ie(n.pitchEnvelope,m,t,r);for(;f<=m;)f+=o;for(;l<=m;)l+=i}const v=[];let p=we(n,t,0,s),u=xe(n,e,t,0),h=0;for(let g=1;g<a.length;g++){const y=a[g];if(y-h<5)continue;const w=we(n,t,y,s),k=xe(n,e,t,y);v.push({waveform:n.waveform,startFreq:u,endFreq:k,durationMs:y-h,startVol:255*p>>6,endVol:255*w>>6}),p=w,u=k,h=y}return p>0&&v.push({waveform:n.waveform,startFreq:u,endFreq:u,durationMs:10,startVol:255*p>>6,endVol:0}),v}function Je(n,e=100){if(!n.steps.length)return[];const t=a=>a/1024*e|0,s=[];let r=n.startVolume,o=n.startFrequency;for(const a of n.steps)a.duration>0&&s.push({waveform:a.waveform,startFreq:o,endFreq:a.frequency,durationMs:a.duration,startVol:255*t(r)>>6,endVol:255*t(a.volume)>>6}),r=a.volume,o=a.frequency;const i=n.steps[n.steps.length-1].waveform;return s.push({waveform:i,startFreq:o,endFreq:o,durationMs:10,startVol:255*t(r)>>6,endVol:0}),s}const Ye={1:"triangle",2:"sawtooth",3:"sine"},$e={0:3,1:2,2:1,3:15,4:18};function ue(n){return Math.max(20,Math.min(18e3,n||220))}class Ze{ctx=null;masterGain=null;lfsrNoiseBuf=null;whiteNoiseBuf=null;pulseBufs=new Map;cycleBufs=new Map;hostVolume=.8;hostMuted=!1;hostPaused=!1;musicVolume=1;activeSongTimer=null;activeNodes=new Set;songGeneration=0;songNodes=new Set;api={PlaybackMode:Be,createSong:e=>({kind:"song",buf:e,song:ve(e)}),sequencer:{_SimulatorSequencer:this.makeSimulatorSequencer(),_stopAllSongs:()=>this.stopSongs()},playInstructions:(e,t)=>{const s=this.ensureContext();if(!s||s.state!=="running"||this.hostPaused||this.hostMuted)return;const r=new DataView(t.buffer,t.byteOffset,t.byteLength),o=[];for(let i=0;i+12<=r.byteLength;i+=12)o.push({waveform:r.getUint8(i),startFreq:r.getUint16(i+2,!0),durationMs:r.getUint16(i+4,!0),startVol:r.getUint16(i+6,!0),endVol:r.getUint16(i+8,!0),endFreq:r.getUint16(i+10,!0)});this.scheduleInstructions(o,s.currentTime+Math.max(0,e)/1e3+.004,!1,!0)},soundToInstructionBuffer:(e,t,s,r,o,i,a,c)=>{const d=this.renderSfx({kind:"sfx",wave:e,startFreq:t,endFreq:s,startVol:r,endVol:o,durationMs:i,effect:a,curve:c}),l=new Uint8Array(d.length*12),f=new DataView(l.buffer);return d.forEach((m,v)=>{const p=v*12;f.setUint8(p,m.waveform),f.setUint16(p+2,m.startFreq,!0),f.setUint16(p+4,Math.max(1,Math.round(m.durationMs)),!0),f.setUint16(p+6,m.startVol,!0),f.setUint16(p+8,m.endVol,!0),f.setUint16(p+10,m.endFreq,!0)}),l},createSoundEffect:(e,t,s,r,o,i,a=0,c=0)=>({kind:"sfx",wave:e,startFreq:t,endFreq:s,startVol:r,endVol:o,durationMs:i,effect:a,curve:c}),setVolume:e=>{this.musicVolume=Math.max(0,Math.min(1,(Number(e)||0)/255))},stopAllSounds:()=>{this.stopAll()},play:(e,t=1)=>{if(e){if(e.kind==="sfx"){const s=this.playSfx(e);return t===0?new Promise(r=>setTimeout(r,s)):void 0}if(e.kind==="song")return this.playSong(e.song,t)}}};makeSimulatorSequencer(){const e=this;return class{play(s,r){e.playSong(ve(s),r?2:1)}setVolume(s){e.api.setVolume(s)}}}setHostAudio(e,t){typeof e=="number"&&Number.isFinite(e)&&(this.hostVolume=Math.max(0,Math.min(1,e))),this.hostMuted=!!t,this.syncGain()}setPaused(e){this.hostPaused=!!e,this.ctx&&(this.hostPaused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.hostMuted&&this.hostVolume>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}startAudio(e){!this.ctx&&e?this.ensureContext(e):e&&e.close().catch(()=>{}),this.resumeOnGesture()}async prepareRecording(e){const t=this.ensureContext(),s=this.masterGain;return Ce(t,s,e)}resumeOnGesture(){const e=this.ensureContext();e&&!this.hostPaused&&!this.hostMuted&&this.hostVolume>0&&e.state==="suspended"&&e.resume().catch(()=>{})}stopSongs(){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);for(const e of this.songNodes){try{e.stop?.()}catch{}try{e.disconnect()}catch{}this.activeNodes.delete(e)}this.songNodes.clear()}stopAll(){this.stopSongs();for(const e of this.activeNodes){try{e.stop?.()}catch{}try{e.disconnect()}catch{}}this.activeNodes.clear()}dispose(){this.stopAll(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.lfsrNoiseBuf=null,this.whiteNoiseBuf=null,this.pulseBufs.clear(),this.cycleBufs.clear())}effectiveGain(){return this.hostMuted?0:this.hostVolume}syncGain(){if(!this.ctx||!this.masterGain)return;const e=this.effectiveGain();this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.015),!this.hostPaused&&e>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}ensureContext(e){return typeof AudioContext>"u"?null:(this.ctx||(this.ctx=e??new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain(),this.masterGain.connect(this.ctx.destination)),this.ctx)}getLfsrNoiseBuffer(e){if(!this.lfsrNoiseBuf){const s=e.createBuffer(1,131072,e.sampleRate),r=s.getChannelData(0);let o=251771520;for(let i=0;i<131072;i+=4)o^=o<<13,o^=o>>17,o^=o<<5,o&32768?(r[i]=1,r[i+1]=1,r[i+2]=-1,r[i+3]=-1):(r[i]=0,r[i+1]=0,r[i+2]=0,r[i+3]=0);this.lfsrNoiseBuf=s}return this.lfsrNoiseBuf}getWhiteNoiseBuffer(e){if(!this.whiteNoiseBuf){const s=e.createBuffer(1,1e5,e.sampleRate),r=s.getChannelData(0);let o=251771520;for(let i=0;i<1e5;i++)o^=o<<13,o^=o>>17,o^=o<<5,r[i]=(o&1023)/512-1;this.whiteNoiseBuf=s}return this.whiteNoiseBuf}getPulseBuffer(e,t){let s=this.pulseBufs.get(t);if(!s){s=e.createBuffer(1,1024,e.sampleRate);const o=s.getChannelData(0),i=t/100*1024;for(let a=0;a<1024;a++)o[a]=a<i?1:-1;this.pulseBufs.set(t,s)}return s}getCycleBuffer(e,t){let s=this.cycleBufs.get(t);if(!s){s=e.createBuffer(1,1024,e.sampleRate);const o=s.getChannelData(0),i=[770763591,3356908179],c=[15,31,63][t-4]??15;for(let d=0;d<1024;d+=4){const l=d>>2&c;!!(i[l>>5]&1<<(31&l))?(o[d]=1,o[d+1]=1,o[d+2]=-1,o[d+3]=-1):(o[d]=0,o[d+1]=0,o[d+2]=0,o[d+3]=0)}this.cycleBufs.set(t,s)}return s}createMakeCodeSource(e,t,s){const r=Ye[t];if(r){const a=e.createOscillator();return a.type=r,a.frequency.value=ue(s),a}let o=null;if(t===4?o=this.getLfsrNoiseBuffer(e):t===5?o=this.getWhiteNoiseBuffer(e):t>=11&&t<=15?o=this.getPulseBuffer(e,10*(t-10)):t>=16&&t<=18&&(o=this.getCycleBuffer(e,t-16+4)),!o)return null;const i=e.createBufferSource();return i.buffer=o,i.loop=!0,t===4||t>=16&&t<=18?i.playbackRate.value=Math.max(.01,s/(e.sampleRate/4)):t!==5&&(i.playbackRate.value=Math.max(.01,s/(e.sampleRate/1024))),i}scheduleInstructions(e,t,s=!1,r=!1){const o=this.ctx,i=this.masterGain;if(!o||!i||!e.length||this.activeNodes.size>48)return;const a=new Map,c=new Map;let d=t,l=0;for(let m=0;m<e.length;m++){const v=e[m],p=v.durationMs/1e3,u=v.waveform;if(u===0||p<=0){d+=p;continue}const h=u>=11&&u<=15,g=k=>Math.max(0,k/1024/4*(h?.5:1)*(r?1:this.musicVolume));let y=a.get(u),w=c.get(u);if(!y||!w){const k=this.createMakeCodeSource(o,u,v.startFreq);if(!k){d+=p;continue}y=k,w=o.createGain(),w.gain.value=0,y.connect(w),w.connect(i),y.start(t),a.set(u,y),c.set(u,w)}if(l&&l!==u&&c.get(l)?.gain.setTargetAtTime(0,d,.015),y instanceof OscillatorNode)y.frequency.setValueAtTime(ue(v.startFreq),d),y.frequency.linearRampToValueAtTime(ue(v.endFreq),d+p);else if(u===4||u>=16&&u<=18){const k=o.sampleRate/4;y.playbackRate.setValueAtTime(Math.max(.01,v.startFreq/k),d),y.playbackRate.linearRampToValueAtTime(Math.max(.01,v.endFreq/k),d+p)}else if(u!==5){const k=o.sampleRate/1024;y.playbackRate.setValueAtTime(Math.max(.01,v.startFreq/k),d),y.playbackRate.linearRampToValueAtTime(Math.max(.01,v.endFreq/k),d+p)}w.gain.setValueAtTime(g(v.startVol),d),w.gain.linearRampToValueAtTime(g(v.endVol),d+p),l=u,d+=p}const f=d+.03;for(const[m,v]of a){const p=c.get(m);p.gain.setTargetAtTime(0,d,.01),this.activeNodes.add(v),s&&this.songNodes.add(v),v.onended=()=>{this.activeNodes.delete(v),this.songNodes.delete(v);try{v.disconnect()}catch{}try{p.disconnect()}catch{}};try{v.stop(f)}catch{}}}renderSfx(e){const t=Math.max(10,e.durationMs||80),s=$e[e.wave]??3,r=e.effect===0&&e.curve===0?1:Math.max(4,Math.min(20,Math.round(t/15))),o=[],i=t/r;for(let a=0;a<r;a++){const c=a/r,d=(a+1)/r,l=g=>e.curve===1?Math.sin(g*(Math.PI/2)):e.curve===2?Math.log(1+9*g)/Math.log(10):g,f=g=>e.startFreq+(e.endFreq-e.startFreq)*l(g),m=g=>e.startVol+(e.endVol-e.startVol)*g;let v=f(c),p=f(d),u=m(c),h=m(d);if(e.effect===1||e.effect===3){const g=e.effect===3?.14:.06;v*=1+Math.sin(c*Math.PI*6)*g,p*=1+Math.sin(d*Math.PI*6)*g}e.effect===2&&(u*=.65+.35*Math.cos(c*Math.PI*6),h*=.65+.35*Math.cos(d*Math.PI*6)),o.push({waveform:s,startFreq:v,endFreq:p,durationMs:i,startVol:u,endVol:h})}return o}playSfx(e){const t=Math.max(10,e.durationMs||80),s=this.ensureContext();return s?.state==="running"&&!this.hostMuted&&this.hostVolume>0&&this.scheduleInstructions(this.renderSfx(e),s.currentTime+.004),t}playSong(e,t){this.stopSongs();const s=this.ensureContext();if(!s||!this.masterGain)return;const r=this.songGeneration,o=t===2,i=6e4/(e.beatsPerMinute||120)/(e.ticksPerBeat||4),a=Math.max(1,e.measures*e.beatsPerMeasure*e.ticksPerBeat),c=new Array(e.tracks.length).fill(0);let d=0,l=s.currentTime+.02;const f=()=>{if(r!==this.songGeneration||!this.ctx||!this.masterGain)return;if(this.ctx.state!=="running"||this.hostPaused){l=this.ctx.currentTime+.03;return}const m=this.ctx.currentTime+.14;for(;l<m;){for(let v=0;v<e.tracks.length;v++){const p=e.tracks[v],u=p.notes;let h=c[v];for(;h<u.length&&u[h].startTick<d;)h++;for(;h<u.length&&u[h].startTick===d;){const g=u[h],y=(g.velocity??128)/128,w=Math.max(20,(g.endTick-g.startTick)*i),k=100*y;for(const B of g.notes)if(p.drums){const S=p.drums[B.note];S&&this.scheduleInstructions(Je(S,k),l,!0)}else{const S=Ge[B.note]??440;this.scheduleInstructions(Xe(p.instrument,S,w,k),l,!0)}h++}c[v]=h}if(d++,l+=i/1e3,d>=a)if(o)d=0,c.fill(0);else{this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);return}}};if(this.activeSongTimer=window.setInterval(f,40),f(),t===0)return new Promise(m=>setTimeout(m,a*i))}}async function Ce(n,e,t){return!n||!e?null:(n.audioWorklet&&await n.audioWorklet.addModule(t),{sampleRate:n.sampleRate,connect(s){if(!n.audioWorklet){const i=n.createScriptProcessor(2048,1,1);return i.onaudioprocess=a=>s(a.inputBuffer.getChannelData(0).slice()),e.connect(i),i.connect(n.destination),()=>{i.onaudioprocess=null,e.disconnect(i),i.disconnect()}}const r=new AudioWorkletNode(n,"boss-rush-pcm",{channelCount:1,channelCountMode:"explicit",outputChannelCount:[1]});let o;return r.port.onmessage=({data:i})=>i?s(i):o?.(),e.connect(r),r.connect(n.destination),async()=>{e.disconnect(r),await new Promise(i=>{o=i,r.port.postMessage("flush"),setTimeout(i,150)}),r.port.close(),r.disconnect()}}})}function Qe(n){const e=n.contentWindow,t=n.contentDocument,s=t.querySelector("#game-screen"),r=t.querySelector(".game-pause-button"),o=t.querySelector(".game-reset-button"),i=t.querySelector(".arcade-layout-edit");for(const u of[r,o,i])u.style.display="none";const a=()=>e.pxsim.runtime?.board?.screenState,c=a()?.width||160,d=a()?.height||120,l=()=>r.getAttribute("aria-pressed")==="true",f={screen:{width:c,height:d,get data(){const u=a()?.screen;return u?.length===c*d?u:new Uint32Array(c*d)}},audio:{prepareRecording(u){const h=e.__portfolioAudioBridge.recordingGain();return h?Ce(h.context,h,u):null}},renderedFrames:0};let m,v;function p(){const u=a()?.lastImageFlushTime;u&&u!==m&&!l()&&f.renderedFrames++,m=u,v=requestAnimationFrame(p)}return p(),{canvas:s,runtime:f,editBtn:i,frame:n,isPaused:l,togglePause:()=>r.click(),reset:()=>o.click(),disposeMetrics:()=>cancelAnimationFrame(v)}}function et(n,e,t,s){const{canvas:r,frame:o,runtime:i,editBtn:a,isPaused:c}=e,d=n.querySelector("[data-run-tools]"),l=n.querySelector("[data-view-tools]"),f=n.querySelector(".arcade-bottom-actions"),m=matchMedia("(min-width: 640px) and (min-aspect-ratio: 135/100)"),v=(I,z)=>{const A=document.createElement("button");return A.type="button",A.className=I,A.textContent=z,A},p=v("game-pause-button",t.pause),u=v("game-reset-button",t.reset),h=v("arcade-layout-edit",document.documentElement.lang.startsWith("zh")?"布局":"Layout");h.title=t.editLayout,h.setAttribute("aria-label",t.editLayout);const g=()=>{const I=c();p.getAttribute("aria-pressed")!==String(I)&&(p.textContent=I?t.resume:t.pause,p.setAttribute("aria-pressed",String(I)))};p.onclick=()=>{e.togglePause(),g()},u.onclick=()=>{e.reset(),g()},h.onclick=()=>a.click();const y=()=>h.setAttribute("aria-expanded",a.getAttribute("aria-expanded")),w=new MutationObserver(y);w.observe(a,{attributes:!0,attributeFilter:["aria-expanded"]}),y(),g(),d.append(p,u),l.prepend(h);const k=document.createElement("div");k.className="arcade-stats",k.innerHTML="<span><b>–</b> FPS</span>";const B=k.querySelector("b");let S;if(i.getBulletCount){const I=document.createElement("span");S=document.createElement("b"),I.append(t.bullets+" ",S),k.append(I)}const x=r.closest("#wrap"),C=()=>{x.toggleAttribute("data-side-rails",m.matches),m.matches?l.append(k):f.insertBefore(k,f.lastElementChild)};C(),m.addEventListener("change",C);let P=performance.now(),T=i.renderedFrames;const _=setInterval(()=>{const I=performance.now(),z=i.renderedFrames;g(),B.textContent=c()?"0":Math.round(Math.max(0,z-T)*1e3/Math.max(1,I-P)),S&&(S.textContent=i.getBulletCount()??"–"),P=I,T=z},500),H=()=>{const I=r.getBoundingClientRect(),z=n.getBoundingClientRect();if(!I.width||!z.width)return;const A=o?.getBoundingClientRect(),F=A?.left??0,N=A?.top??0,W=Math.min(I.left+F-z.left,z.right-I.right-F);n.style.setProperty("--game-gutter",Math.max(0,W)+"px"),n.style.setProperty("--game-top",Math.max(0,I.top+N-z.top)+"px"),n.style.setProperty("--game-bottom-gap",Math.max(0,z.bottom-I.bottom-N)+"px")},D=new ResizeObserver(H);D.observe(r),D.observe(n.querySelector("[data-screen]")),n.dataset.alignedTools="",H();const K=Ue(n,r,i,s);return()=>{D.disconnect(),w.disconnect(),m.removeEventListener("change",C),clearInterval(_),e.disposeMetrics?.(),K?.();for(const I of[p,u,h,k])I.remove();delete n.dataset.alignedTools;for(const I of["--game-gutter","--game-top","--game-bottom-gap"])n.style.removeProperty(I)}}const Pe=`/* Shared by the native player and the same-origin simulator frame. */\r
:is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player {\r
  --bar: 12px;\r
  --control-size: clamp(80px, min(32vw, 24vh), 200px);\r
  --bottom-space: calc(var(--control-size) * var(--pad-scale, 1) + 16px + env(safe-area-inset-bottom));\r
  --screen-width: min(100vw, calc((var(--vh-full) - var(--bar) - var(--bottom-space)) * 4 / 3));\r
  grid-template: var(--bar) minmax(0, 1fr) var(--bottom-space) / 1fr 1fr;\r
  grid-template-areas: "top top" "screen screen" "directions actions";\r
}\r
\r
:is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-embed {\r
  grid-area: screen;\r
  border: 0;\r
}\r
\r
@media (max-aspect-ratio: 6/5) and (max-width: 520px) {\r
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player {\r
    --bar: 12px;\r
  }\r
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-sys-button-group {\r
    max-width: calc(100% - 216px);\r
  }\r
}\r
\r
@media (max-aspect-ratio: 6/5) and (max-width: 639px) {\r
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap:has(.arcade-debug-hud:not([hidden])) .game-player {\r
    --bar: 12px;\r
  }\r
}\r
\r
@media (min-aspect-ratio: 6/5) {\r
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player {\r
    --base-rail: clamp(102px, 12vw, 210px);\r
    --rail: max(var(--base-rail), calc(var(--control-size) * var(--joy-scale, 1) + 8px));\r
    --control-size: min(calc(var(--base-rail) - 12px), 34vh);\r
    --screen-width: min(calc(100vw - 2 * var(--rail) - env(safe-area-inset-left) - env(safe-area-inset-right)), calc(var(--vh-full) * 4 / 3));\r
    padding-inline: env(safe-area-inset-left) env(safe-area-inset-right);\r
    box-sizing: border-box;\r
    grid-template: minmax(0, 1fr) / 1fr var(--screen-width) 1fr;\r
    grid-template-areas: "directions screen actions";\r
    column-gap: 0;\r
  }\r
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player:not(.arcade-editing) .game-sys-button-group {\r
    flex-direction: column;\r
    align-items: flex-start;\r
    max-width: none;\r
  }\r
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player :is(.game-joystick, .game-buttons) {\r
    align-self: end;\r
    margin-bottom: max(env(safe-area-inset-bottom), min(12vh, max(8px, calc(100vh - 166px - var(--control-size)))));\r
  }\r
}\r
\r
#wrap .arcade-size-panel:not([hidden]) {\r
  position: absolute;\r
  left: 50%;\r
  transform: translateX(-50%);\r
  z-index: 24;\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  box-sizing: border-box;\r
  width: min(310px, 92%);\r
  padding: 4px 12px;\r
  color: #f1f5f9;\r
  background: #181c24f5;\r
  border: 1px solid #ffffff38;\r
  border-radius: 10px;\r
  font: 500 13px/1.2 system-ui, sans-serif;\r
  white-space: nowrap;\r
}\r
#wrap .arcade-size-panel input {\r
  min-width: 0;\r
  flex: 1;\r
  height: 36px;\r
  margin: 0;\r
  touch-action: none;\r
  accent-color: #70a5ff;\r
  cursor: pointer;\r
}\r
#wrap .arcade-size-panel output {\r
  min-width: 4ch;\r
  text-align: right;\r
  font-variant-numeric: tabular-nums;\r
}\r
`,Te=`.arcade-native-wrap {\r
  --vh-full: calc(100vh - var(--arcade-toolbar-space, 0px) - var(--arcade-footer-space, 0px));\r
  --bar: 12px;\r
  --gap: 8px;\r
  --control-size: clamp(60px, min(32vw, var(--vh-full) * 0.25), 240px);\r
  --avail-h: max(80px, calc(var(--vh-full) - var(--bar) - var(--control-size) - 2 * var(--gap)));\r
  --screen-width: min(100vw, calc(var(--avail-h) * 4 / 3));\r
  --sim-button-fill: rgba(24, 27, 32, 0.86);\r
  --sim-button-stroke: rgba(255, 255, 255, 0.24);\r
  --sim-dpad-fill: rgba(24, 27, 32, 0.78);\r
  --sim-text-color: #f1f5f9;\r
  --sim-joystick-handle-stroke: rgba(255, 255, 255, 0.28);\r
  position: relative;\r
  width: 100%;\r
  height: 100%;\r
  overflow: hidden;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-touch-callout: none;\r
}\r
\r
@supports (height: 100dvh) {\r
  .arcade-native-wrap {\r
    --vh-full: calc(100dvh - var(--arcade-toolbar-space, 0px) - var(--arcade-footer-space, 0px));\r
  }\r
}\r
\r
.arcade-native-wrap .game-player {\r
  display: grid;\r
  grid-template: var(--bar) minmax(0, 1fr) calc(var(--control-size) + var(--gap) * 2) / minmax(0, 1fr) minmax(0, 1fr);\r
  grid-template-areas: "top top" "screen screen" "directions actions";\r
  place-items: center;\r
  row-gap: 0;\r
  column-gap: 0;\r
  position: relative;\r
  width: 100%;\r
  height: 100%;\r
  min-width: 0;\r
  min-height: 0;\r
  background: transparent;\r
}\r
\r
.arcade-native-wrap .game-embed {\r
  grid-area: screen;\r
  display: block;\r
  box-sizing: border-box;\r
  width: var(--screen-width);\r
  height: calc(var(--screen-width) * 3 / 4);\r
  max-width: 100%;\r
  max-height: 100%;\r
  min-width: 0;\r
  min-height: 0;\r
  aspect-ratio: 4 / 3;\r
  overflow: hidden;\r
  border: 1px solid rgba(255, 255, 255, 0.14);\r
  background: #000000;\r
}\r
\r
.arcade-native-wrap #game-screen {\r
  display: block;\r
  box-sizing: border-box;\r
  width: 100%;\r
  height: 100%;\r
  min-width: 0;\r
  min-height: 0;\r
  border: 0;\r
  outline: none;\r
  object-fit: fill;\r
  image-rendering: pixelated;\r
  background: #000000;\r
}\r
\r
.arcade-native-wrap .game-sys-button-group {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  position: absolute;\r
  z-index: 21;\r
  flex-direction: row;\r
  gap: 6px;\r
  top: max(10px, env(safe-area-inset-top));\r
  left: max(10px, env(safe-area-inset-left));\r
  max-width: none;\r
}\r
\r
.arcade-native-wrap .game-sys-button {\r
  box-sizing: border-box;\r
  min-width: 36px;\r
  min-height: 36px;\r
  height: 36px;\r
  margin: 0;\r
  padding: 0 12px;\r
  border: 1px solid rgba(255, 255, 255, 0.16);\r
  border-radius: 8px;\r
  background: rgba(26, 29, 34, 0.9);\r
  color: #eef2f8;\r
  cursor: pointer;\r
  font-family: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\r
  font-size: 13.5px;\r
  font-weight: 500;\r
  line-height: 1;\r
  white-space: nowrap;\r
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;\r
}\r
\r
.arcade-native-wrap .game-sys-button:hover {\r
  background: rgba(42, 47, 56, 0.96);\r
  border-color: rgba(255, 255, 255, 0.28);\r
}\r
\r
.arcade-native-wrap .game-reset-button {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  padding: 0 10px;\r
}\r
\r
.arcade-native-wrap .game-reset-icon {\r
  display: block;\r
  width: 15px;\r
  height: 15px;\r
  pointer-events: none;\r
}\r
\r
.arcade-native-wrap .game-sys-button.arcade-layout-edit {\r
  display: grid;\r
  place-items: center;\r
  padding: 0;\r
}\r
\r
.arcade-native-wrap .game-sys-button[hidden],\r
.arcade-native-wrap .arcade-edit-bar[hidden],\r
.arcade-native-wrap .arcade-debug-hud[hidden] {\r
  display: none;\r
}\r
\r
.arcade-native-wrap .arcade-layout-edit::before {\r
  content: '';\r
  display: block;\r
  width: 0.85em;\r
  height: 0.25em;\r
  background: currentColor;\r
  clip-path: polygon(0 50%, 22% 0, 100% 0, 100% 100%, 22% 100%);\r
  transform: rotate(-45deg);\r
}\r
\r
.arcade-native-wrap .arcade-editing {\r
  --edit-accent: #4f8bff;\r
  --sim-button-stroke: var(--edit-accent);\r
}\r
\r
.arcade-native-wrap .arcade-editing::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border: 2px solid var(--edit-accent);\r
  pointer-events: none;\r
  z-index: 20;\r
}\r
\r
.arcade-native-wrap .arcade-editing :is(.game-pause-button, .game-reset-button, .arcade-layout-edit) {\r
  display: none;\r
}\r
\r
.arcade-native-wrap .arcade-edit-bar {\r
  display: inline-flex;\r
  align-items: center;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.arcade-native-wrap .game-sys-button.arcade-edit-done {\r
  background: #2563eb;\r
  border-color: rgba(147, 197, 253, 0.5);\r
  color: #ffffff;\r
  font-weight: 600;\r
}\r
\r
.arcade-native-wrap .game-sys-button.arcade-edit-done:hover {\r
  background: #1d4ed8;\r
}\r
\r
.arcade-native-wrap .arcade-edit-sep {\r
  display: inline-block;\r
  flex-shrink: 0;\r
  width: 1px;\r
  height: 20px;\r
  margin-inline: 6px;\r
  background: rgba(255, 255, 255, 0.24);\r
}\r
\r
.arcade-native-wrap .game-sys-button.arcade-edit-reset {\r
  background: rgba(26, 29, 34, 0.65);\r
  border-color: rgba(255, 255, 255, 0.12);\r
  color: rgba(238, 242, 248, 0.72);\r
  font-size: 12.5px;\r
}\r
\r
.arcade-native-wrap .game-sys-button.arcade-edit-reset:hover {\r
  color: #fca5a5;\r
  border-color: rgba(239, 68, 68, 0.45);\r
}\r
\r
.arcade-native-wrap .game-sys-button.arcade-edit-reset[data-confirm='1'] {\r
  background: rgba(220, 38, 38, 0.92);\r
  border-color: rgba(254, 202, 202, 0.65);\r
  color: #ffffff;\r
  font-weight: 600;\r
}\r
\r
.arcade-native-wrap .arcade-editing :is(.button-a, .button-b, .game-joystick) {\r
  cursor: grab;\r
}\r
\r
.arcade-native-wrap :is(.game-joystick, .game-buttons) {\r
  display: block;\r
  width: var(--control-size);\r
  height: var(--control-size);\r
  min-width: 0;\r
  min-height: 0;\r
  margin: 0;\r
  touch-action: none;\r
}\r
\r
.arcade-native-wrap .game-joystick {\r
  grid-area: directions;\r
  border-radius: 50%;\r
  -webkit-mask-image: radial-gradient(circle closest-side, #000 99%, transparent);\r
  mask-image: radial-gradient(circle closest-side, #000 99%, transparent);\r
  z-index: 2;\r
  cursor: pointer;\r
}\r
\r
.arcade-native-wrap .game-buttons {\r
  grid-area: actions;\r
  overflow: visible;\r
  pointer-events: none;\r
  z-index: 3;\r
}\r
\r
.arcade-native-wrap .game-button-svg,\r
.arcade-native-wrap .game-joystick-svg {\r
  width: 100%;\r
  height: 100%;\r
  touch-action: none;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
\r
.arcade-native-wrap .game-button-svg {\r
  overflow: visible;\r
  pointer-events: none;\r
}\r
\r
.arcade-native-wrap .game-button-svg circle {\r
  pointer-events: auto;\r
  cursor: pointer;\r
  fill: rgba(24, 27, 32, 0.86);\r
  stroke: rgba(255, 255, 255, 0.24);\r
  stroke-width: 2px;\r
  transition: fill 120ms ease, stroke 120ms ease;\r
}\r
\r
.arcade-native-wrap .game-button-svg circle:is(.pressed, :active) {\r
  fill: rgba(110, 136, 255, 0.28);\r
  stroke: #6e88ff;\r
}\r
\r
.arcade-native-wrap .game-button-svg text {\r
  pointer-events: none;\r
  fill: #f1f5f9;\r
  font-family: 'JetBrains Mono', 'Inter', sans-serif;\r
  font-weight: 600;\r
}\r
\r
.arcade-native-wrap .game-joystick-svg > circle:first-of-type {\r
  fill: rgba(24, 27, 32, 0.78);\r
  stroke: rgba(255, 255, 255, 0.2);\r
  stroke-width: 2px;\r
}\r
\r
.arcade-native-wrap .game-joystick-svg :is(circle:not(:first-of-type), path, rect) {\r
  fill: rgba(42, 47, 56, 0.92);\r
  stroke: rgba(255, 255, 255, 0.28);\r
  stroke-width: 1.75px;\r
}\r
\r
.arcade-native-wrap .game-joystick-svg .dpad-up.active,\r
.arcade-native-wrap .game-joystick-svg .dpad-down.active,\r
.arcade-native-wrap .game-joystick-svg .dpad-left.active,\r
.arcade-native-wrap .game-joystick-svg .dpad-right.active {\r
  fill: rgba(110, 136, 255, 0.45);\r
  stroke: #6e88ff;\r
}\r
\r
.arcade-native-wrap .arcade-editing .game-button-svg circle,\r
.arcade-native-wrap .arcade-editing .game-joystick-svg circle {\r
  stroke: #4f8bff;\r
}\r
\r
@media (max-width: 639px) {\r
  .arcade-native-wrap:has(.arcade-editing),\r
  .arcade-native-wrap:has(.arcade-debug-hud:not([hidden])) {\r
    --bar: 46px;\r
  }\r
  .arcade-native-wrap .game-sys-button-group {\r
    max-width: calc(100% - 176px);\r
  }\r
}\r
\r
@media (max-width: 520px) {\r
  .arcade-native-wrap {\r
    --bar: 46px;\r
  }\r
}\r
\r
/* Use the host's breakpoint even when the iframe is shorter than the page. */\r
.arcade-native-wrap[data-side-rails] {\r
  --bar: 0px;\r
  --control-size: clamp(64px, min(16vw, 32vh), 240px);\r
  --rail: calc(max(112px, var(--control-size)) + 16px);\r
  --screen-width: min(calc(100vw - 2 * var(--rail) - 16px), calc(var(--vh-full) * 4 / 3));\r
}\r
:where(.arcade-native-wrap)[data-side-rails] .game-player {\r
  grid-template: var(--bar) minmax(0, 1fr) / var(--rail) minmax(0, 1fr) var(--rail);\r
  grid-template-areas: "top top top" "directions screen actions";\r
  column-gap: 8px;\r
}\r
\r
.arcade-native-wrap .game-sys-button { position: relative; }\r
.arcade-native-wrap .game-sys-button::after {\r
  content: "";\r
  position: absolute;\r
  inset: -5px -4px;\r
}\r
\r
.arcade-native-wrap .arcade-debug-hud {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  box-sizing: border-box;\r
  height: 36px;\r
  padding: 0 10px;\r
  border: 1px solid #83e0c84d;\r
  border-radius: 8px;\r
  background: #081416de;\r
  color: #adfce3;\r
  font: 600 12px/1 ui-monospace, monospace;\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
  pointer-events: none;\r
}\r
.arcade-native-wrap .arcade-debug-toggle[aria-pressed="true"] {\r
  background: #175349;\r
  border-color: #65cdb3;\r
}\r
.arcade-native-wrap .arcade-editing .arcade-debug-toggle,\r
.arcade-native-wrap .arcade-editing .arcade-debug-hud {\r
  display: none;\r
}\r
@media (max-width: 639px) {\r
  .arcade-native-wrap .game-player:not(.arcade-editing) .game-sys-button {\r
    padding-inline: 4px;\r
    font-size: 12px;\r
  }\r
}\r
@media (min-aspect-ratio: 6/5) {\r
  arcade-player[data-game-fullscreen] #wrap.arcade-native-wrap .game-player:not(.arcade-editing) .game-sys-button-group {\r
    display: grid;\r
    grid-template-columns: 36px 36px;\r
    align-items: center;\r
  }\r
  .arcade-native-wrap :is(.game-pause-button, .arcade-debug-toggle) {\r
    grid-column: 1 / -1;\r
    padding-inline: 4px;\r
  }\r
  arcade-player[data-game-fullscreen] #wrap.arcade-native-wrap .game-player:not(.arcade-editing) .arcade-debug-hud:not([hidden]) {\r
    grid-column: 1 / -1;\r
    display: flex;\r
    flex-direction: column;\r
    align-items: flex-start;\r
    gap: 3px;\r
    height: auto;\r
    width: 100%;\r
    padding: 6px 8px;\r
    font-size: 11px;\r
    line-height: 1.2;\r
  }\r
  arcade-player[data-game-fullscreen] #wrap.arcade-native-wrap .game-player:not(.arcade-editing) .arcade-debug-sep {\r
    display: none;\r
  }\r
}\r
\r
arcade-player .boss-saves {\r
  box-sizing: border-box; width: min(410px, 92vw); max-height: 90dvh;\r
  padding: 22px; border-radius: 16px; border: 1px solid var(--arcade-border);\r
  color: var(--arcade-ink); background: #1b1e25;\r
  box-shadow: 0 18px 80px #0006; font: 14px/1.55 var(--arcade-font);\r
  text-align: left; overflow: auto;\r
}\r
html[data-theme="light"] arcade-player .boss-saves { background: #fff; }\r
arcade-player .boss-saves::backdrop { background: #080b12ab; }\r
.boss-saves header, .boss-saves .save-actions { display: flex; gap: 10px; align-items: center; justify-content: space-between; }\r
.boss-saves h2 { margin: 0; font: 650 19px/1.3 var(--arcade-font); }\r
.boss-saves p { margin: 14px 0; }\r
.boss-saves [data-summary] { font-weight: 600; padding: 12px; background: #829dc31a; border-radius: 8px; }\r
.boss-saves [data-close] { padding: 0; width: 36px; font-size: 21px; }\r
.boss-saves .save-actions button { flex: 1; min-height: 42px; }\r
.boss-saves button:disabled { opacity: .45; cursor: default; }\r
.boss-saves [data-message] { white-space: pre-line; }\r
.boss-saves [data-message]:empty, .boss-saves [hidden] { display: none; }\r
arcade-player .boss-saves [data-apply]:not([hidden]) { width: 100%; background: #b72f38; color: white; }\r
`,tt=`/* The same controls and playfield CSS runs in both documents. Only reset
   elements supplied by the MakeCode simulator inside its iframe. */
#wrap.arcade-native-wrap {
  display: block;
  background: transparent;
}
#wrap :is(.game-player-background, .game-player-msft, .game-menu-button) {
  display: none;
}
#wrap :is(.game-embed, .game-joystick, .game-buttons) {
  position: static;
  inset: auto;
  transform: none;
  opacity: 1;
}
#wrap .game-joystick { pointer-events: auto; }
#wrap .game-sys-button-group { justify-content: flex-start; }
`;function nt(n){return n?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",debug:"调试模式",bullets:"子弹",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",controlSize:"大小",joystick:"摇杆",editLayout:"编辑按键位置和大小",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",debug:"Debug",bullets:"Bullets",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",controlSize:"size",joystick:"Joystick",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function Le(n,e,t,s,r){if(n.querySelector(".arcade-layout-edit"))return;const o=n.closest(".game-player"),i=o.querySelector(".game-button-svg"),a=o.querySelector(".game-joystick"),c=["a","b"].map(b=>{const E=i.querySelector(".button-"+b),L=i.querySelector(".label-"+b);return{name:b,circle:E,label:L,x:E.cx.baseVal.value,y:E.cy.baseVal.value}}),d=c.map((b,E)=>[c[1-E].x,c[1-E].y]),l=b=>{const E={};if(!b||typeof b!="object")return E;for(const L of["a","b","directions"])Array.isArray(b[L])&&b[L].length===2&&Number.isFinite(b[L][0])&&Number.isFinite(b[L][1])&&(E[L]=[b[L][0],b[L][1]]);if(b.sizes){E.sizes={};for(const L of["a","b","directions"]){const q=b.sizes[L];Number.isFinite(q)&&(E.sizes[L]=Math.max(70,Math.min(150,q)))}}return E};let f=l(s?.positions);if(s?.version===2&&s.modes){const b=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)").matches?"wide":"stacked",E=b==="wide"?"stacked":"wide",L=l(s.modes[E]),q=l(s.modes[b]);f={...L,...q,sizes:{...L.sizes,...q.sizes}}}let m=!1,v=null,p=null,u;const h=b=>{typeof r=="function"?r(b):parent.postMessage(b,t)};function g(b,E,L){const q=document.createElement("button");return q.type="button",q.className="game-sys-button no-select"+(L?" "+L:""),q.textContent=b,q.onclick=E,q}function y(){p&&(clearTimeout(p),p=null),T.dataset.confirm="0",T.textContent=e.resetLayout}function w(){h({type:"portfolio-arcade:layout",layout:{version:3,positions:l(f)}})}function k(b){m=!!b,y(),!m&&u&&(o.hasPointerCapture(u.id)&&o.releasePointerCapture(u.id),u=void 0),B.setAttribute("aria-expanded",String(m)),S.hidden=!m,_.hidden=!0,o.classList.toggle("arcade-editing",m),G()}const B=g("",()=>{m||(v=l(f),k(!0))},"arcade-layout-edit");B.title=e.editLayout,B.setAttribute("aria-label",e.editLayout),B.setAttribute("aria-expanded","false");const S=document.createElement("div");S.className="arcade-edit-bar",S.hidden=!0,S.setAttribute("role","region"),S.setAttribute("aria-label",e.editLayout);const x=g("✓ "+e.doneLayout,()=>{v=null,w(),k(!1)},"arcade-edit-done"),C=g(e.cancelLayout,()=>{v&&(f=l(v),G()),v=null,k(!1)},"arcade-edit-cancel"),P=document.createElement("span");P.className="arcade-edit-sep",P.setAttribute("aria-hidden","true");const T=g(e.resetLayout,()=>{if(T.dataset.confirm!=="1"){T.dataset.confirm="1",T.textContent=e.confirmResetLayout,p&&clearTimeout(p),p=setTimeout(y,3500);return}y(),f={},_.hidden=!0,G()},"arcade-edit-reset");T.dataset.confirm="0",S.append(x,C,P,T),n.append(B,S);const _=document.createElement("label");_.className="arcade-size-panel",_.hidden=!0;const H=document.createElement("span"),D=document.createElement("input");Object.assign(D,{type:"range",min:"70",max:"150",step:"5"});const K=document.createElement("output");_.append(H,D,K),o.append(_);let I;const z=b=>f.sizes?.[b]??100;function A(b){I=b;const E=b==="directions"?e.joystick:b.toUpperCase();H.textContent=E+" "+e.controlSize,D.setAttribute("aria-label",H.textContent),D.value=String(z(b)),K.value=D.value+"%",_.hidden=!1,_.style.top=n.getBoundingClientRect().bottom-o.getBoundingClientRect().top+10+"px"}D.addEventListener("input",()=>{y(),f.sizes??={},f.sizes[I]=D.valueAsNumber,K.value=D.value+"%",G()});const F=new Map;function N(b,E){let L=null;for(const{circle:q}of c){const U=q.getBoundingClientRect(),Y=U.width/2;if(!Y)continue;const Z=U.left+Y,J=U.top+U.height/2,M=Math.hypot(Z-b,J-E)-Y;M<=Math.min(20,Math.max(10,Y*.45))&&(!L||M<L.gap)&&(L={circle:q,cx:Z,cy:J,gap:M})}return L}function W(b,E,L){E.circle.dispatchEvent(new PointerEvent(L,{bubbles:!0,pointerId:b.pointerId,pointerType:b.pointerType,clientX:E.cx,clientY:E.cy,buttons:b.buttons}))}o.addEventListener("pointerdown",b=>{if(m||b.button!==0||i.contains(b.target)||n.contains(b.target)||a.contains(b.target))return;const E=N(b.clientX,b.clientY);E&&(b.preventDefault(),b.stopPropagation(),E.circle.setPointerCapture(b.pointerId),F.set(b.pointerId,E),W(b,E,"pointerdown"))},!0),o.addEventListener("pointermove",b=>{if(!F.get(b.pointerId)||!b.isTrusted)return;const L=N(b.clientX,b.clientY);L&&(b.stopPropagation(),W(b,L,"pointermove"))},!0);for(const b of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(b,E=>{const L=F.get(E.pointerId);L&&(F.delete(E.pointerId),b!=="pointerup"&&W(E,L,"pointerup"))},!0);const j=o.querySelector(".game-embed");function G(){const b=z("directions")/100;a.style.scale=String(b),o.style.setProperty("--joy-scale",String(Math.max(1,b)));const E=O=>O.circle.r.baseVal.value*z(O.name)/100,L=Math.max(0,E(c[0])+E(c[1])-19);o.style.setProperty("--pad-scale",String(Math.max(1,b,(16+2*L+E(c[0])+E(c[1]))/40)));const q=o.getBoundingClientRect(),U=i.getScreenCTM()?.inverse();if(!U||!q.width||!q.height)return;const Y=(O,$,re)=>Math.max($,Math.min(re,O)),Z=O=>new DOMPoint(q.left+O[0]*q.width,q.top+O[1]*q.height);c.forEach((O,$)=>{const re=f[O.name],ae=re&&Z(re).matrixTransform(U),qe=z(O.name)/100,se=E(O)+1,[Ne,_e]=d[$],Oe=ae?ae.x:Math.max(se,Math.min(40-se,Ne)),Ve=ae?ae.y:Y(_e+($?-L:L),q.top*U.d+U.f+se,q.bottom*U.d+U.f-se),ye=`translate(${Oe} ${Ve}) scale(${qe}) translate(${-O.x} ${-O.y})`;O.circle.setAttribute("transform",ye),O.label.setAttribute("transform",ye)}),a.style.translate="";const J=a.getBoundingClientRect(),M=J.width/2;if(!f.directions)return;const R=Z(f.directions);a.style.translate=`${R.x-J.left-M}px ${R.y-J.top-J.height/2}px`}o.addEventListener("pointerdown",b=>{if(!m||u||b.button!==0)return;const E=c.find(U=>b.target===U.circle||b.target===U.label),L=E?.circle??(a.contains(b.target)?a:null);if(!L)return;y(),b.preventDefault(),b.stopImmediatePropagation(),A(E?.name??"directions");const q=L.getBoundingClientRect();u={id:b.pointerId,name:E?.name??"directions",x:b.clientX-(q.left+q.width/2),y:b.clientY-(q.top+q.height/2)},o.setPointerCapture(u.id)},!0),o.addEventListener("pointermove",b=>{if(!m||b.pointerId!==u?.id)return;b.stopImmediatePropagation();const E=o.getBoundingClientRect();if(!E.width||!E.height)return;const L=Math.min(E.width,Math.max(0,b.clientX-u.x-E.left)),q=Math.min(E.height,Math.max(0,b.clientY-u.y-E.top));f[u.name]=[L/E.width,q/E.height],G()},!0);const X=b=>{b.pointerId===u?.id&&(b.stopImmediatePropagation(),u=void 0)};o.addEventListener("pointerup",X,!0),o.addEventListener("pointercancel",X,!0),window.addEventListener("keydown",b=>{m&&(b.key==="Escape"?(b.preventDefault(),C.click()):b.key==="Enter"&&(b.preventDefault(),x.click()))}),j&&new ResizeObserver(G).observe(j),document.addEventListener("fullscreenchange",G),window.addEventListener("resize",G),G(),s?.version===2&&w()}const rt="arcade.boss-rush.touhou.",le="stage.v1",Re="classic.best.v1",Fe="lifetime.v1",at="menu.return.v1",de=[7,0,2].map(n=>"stage.resume.v2."+n),te=[le,Re,Fe,...de,...de.map(n=>n+".backup")];for(let n=0;n<7;n++)te.push("stage.stats.v1."+n);for(let n=0;n<=16;n++)for(let e=0;e<4;e++)te.push("challenge.v1."+n+"."+e);function ge(n,e){const t=n?.records;if(n?.game!=="boss-rush"||n.format!==1||!t||typeof t!="object"||Array.isArray(t)||!Object.keys(t).length)throw Error("format");for(const[s,r]of Object.entries(t)){if(!te.includes(s)||!Array.isArray(r)||!r.every(h=>Number.isInteger(h)&&h>=0&&h<=2147483647))throw Error("record");const o=de.find(h=>s===h||s===h+".backup");if(s!==le&&!o){if(r.length!==(s===Fe?22:3))throw Error("length");if(s.startsWith("challenge.")&&r[1]>r[0])throw Error("wins");continue}const[i,a,c,d,l,f,m,v]=r,p=8+v,u=p+(i>=2?10:0);if(![1,2,3].includes(i)||o&&o!=="stage.resume.v2."+m||a<2||c<1||l<=d||f!==1||![0,2,7].includes(m)||r.length<9||r.length>74||v<1||v>(m===0?6:m===2?3:2)||u>r.length||r.slice(p,u).some(h=>h>(i===2?100:20))||r.slice(8,p).some(h=>h>9)||(m===0?!e.canResumeRogue(r,u):r.length!==u))throw Error("checkpoint")}return t}function ke(n){const e={};for(const s of te){const r=n.storedRecord("touhou."+s);r!==null&&(e[s]=r)}if(!Object.keys(e).length)return null;const t={game:"boss-rush",format:1,savedAt:new Date().toISOString(),records:e};return ge(t,n),t}function st(n,e,t){const s=ge(n,e),r=[];for(const a of[...te,at]){const c=rt+a,d=t.getItem(c),l=Object.hasOwn(s,a)?JSON.stringify(s[a]):null;d!==l&&r.push({key:c,previous:d,value:l})}const o=(a,c)=>c===null?t.removeItem(a):t.setItem(a,c),i=[];try{for(const a of r)o(a.key,a.value),i.push(a)}catch(a){for(const c of i.reverse())o(c.key,c.previous);throw a}e.reloadImportedRecords()}function it(n,e,t,s){const r=n.closest("arcade-player"),o=r.querySelector("[data-save-controls]"),i=document.documentElement.lang.startsWith("zh"),a=(B,S)=>i?B:S,c=document.createElement("button");c.type="button",c.dataset.saves="",c.textContent=a("存档","Saves"),c.setAttribute("aria-haspopup","dialog"),o.append(c);const d=document.createElement("dialog");d.className="boss-saves",d.setAttribute("aria-labelledby","boss-save-title"),d.innerHTML=`
    <header><h2 id="boss-save-title">${a("游戏存档","Game saves")}</h2>
    <button type="button" data-close aria-label="${a("关闭","Close")}">×</button></header>
    <p data-summary></p>
    <p>${a("仅保存在这个浏览器。导出包含最近的关卡起点、最高分和统计记录，不包含当前战斗画面。","Stored in this browser. Backups include the latest stage checkpoint, high score and records. Live combat is not saved.")}</p>
    <div class="save-actions"><button type="button" data-export>${a("导出存档","Export save")}</button>
    <button type="button" data-import>${a("导入存档","Import save")}</button></div>
    <input type="file" accept=".json,application/json" hidden>
    <p data-message role="status"></p>
    <button type="button" data-apply hidden>${a("确认覆盖并重启游戏","Replace saves and restart")}</button>`,r.append(d);const l=B=>d.querySelector(B),f=l("input"),m=l("[data-apply]"),v=l("[data-export]");let p,u,h=0;const g=B=>{if(!B)return a("本机暂无存档","No local save yet");const S=de.map(C=>B.records[C]??B.records[C+".backup"]).filter(Boolean);return B.records[le]&&S.push(B.records[le]),(S.map(C=>({0:a("肉鸽","Rogue"),2:a("首领","Boss"),7:a("经典","Classic")})[C[6]]+a(" · 第 "+C[1]+" 关"," · Stage "+C[1])).join(" / ")||a("仅有记录","Records only"))+a("　经典最高分 "," · Classic best ")+(B.records[Re]?.[0]??0)},y=B=>{l("[data-message]").textContent=B};function w(){h++,f.value="",u=null,m.hidden=!0,y("")}c.onclick=()=>{w(),p=e.isPaused(),e.clearAllInputs(),e.setPaused(!0);try{const B=ke(e);l("[data-summary]").textContent=g(B),v.disabled=!B}catch{l("[data-summary]").textContent=a("本机存档异常，无法导出。","Local records cannot be exported."),v.disabled=!0}d.showModal()},l("[data-close]").onclick=()=>d.close(),d.onclose=()=>{w(),e.clearAllInputs(),e.setPaused(p),c.focus()},v.onclick=()=>{try{const B=ke(e);if(!B)throw Error("empty");const S=URL.createObjectURL(new Blob([JSON.stringify(B)],{type:"application/json"})),x=document.createElement("a");x.href=S,x.download="Boss-Rush-"+B.savedAt.slice(0,19).replaceAll(":","-")+".json",x.click(),setTimeout(()=>URL.revokeObjectURL(S),3e4)}catch{y(a("导出失败，请检查本机记录。","Export failed. Check local records."))}},l("[data-import]").onclick=()=>{w(),f.click()},f.onchange=async()=>{const B=f.files[0],S=++h;if(B)try{if(B.size>65536)throw Error("size");const x=JSON.parse(await B.text());if(S!==h||!d.open)return;ge(x,e),u=x,y(a("文件内容　","File · ")+g(x)+`
`+a("将替换本机全部游戏记录并结束当前对局。建议先导出原存档。","This replaces all local Boss Rush records and ends this run. Export your current save first.")),m.hidden=!1}catch{if(S!==h)return;w(),y(a("文件无效或版本不兼容。本机存档未改动。","Invalid or incompatible save. Nothing was changed."))}},m.onclick=()=>{if(u)try{st(u,e,window.localStorage),p=!1,s(),d.close()}catch{y(a("导入失败，请检查浏览器存储权限和剩余空间。","Import failed. Check browser storage permissions and space."))}};const k=()=>{d.onclose=null,d.remove(),c.remove()};return t.addEventListener("abort",k,{once:!0}),k}const ot=new Uint32Array([4278190080,4294967295,4280361471,4291073023,4281696767,4278843135,4288912420,4283620472,4289543936,4294963847,4291047054,4288644004,4285284444,4291087845,4282205841,4278190080]),oe="20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a00250013090412190026000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e0400002c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000320019151512000033000911150b000034000c0a091f080035001715151509003600081416150800370011090503010038000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a00003e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e111111000044001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f110000004a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e000050001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f111100005c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e100062001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f000068001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e006e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a0200007400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c12000079001214080402007a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b19000019010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b0302005b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000",Ie=new Map;for(let n=0;n+15<oe.length;n+=16){const e=parseInt(oe.slice(n,n+2),16),t=parseInt(oe.slice(n+2,n+4),16),s=e|t<<8,r=new Uint8Array(6);for(let o=0;o<6;o++)r[o]=parseInt(oe.slice(n+4+o*2,n+6+o*2),16);Ie.set(s,r)}const me={charWidth:6,charHeight:5,glyphs:Ie};class ne{width;height;data;constructor(e,t,s){this.width=Math.max(0,e|0),this.height=Math.max(0,t|0),this.data=s??new Uint8Array(this.width*this.height)}setPixel(e,t,s){e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height&&(this.data[e+t*this.width]=s&15)}getPixel(e,t){return e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height?this.data[e+t*this.width]:0}fill(e){this.data.fill(e&15)}fillRect(e,t,s,r,o){if(e|=0,t|=0,s|=0,r|=0,s<=0||r<=0||e>=this.width||t>=this.height||e+s<=0||t+r<=0)return;let i=e+s-1,a=t+r-1;e<0&&(e=0),t<0&&(t=0),i>=this.width&&(i=this.width-1),a>=this.height&&(a=this.height-1);const c=i-e+1;let d=a-t+1,l=e+t*this.width;const f=o&15;for(;d-- >0;)this.data.fill(f,l,l+c),l+=this.width}drawRect(e,t,s,r,o){e|=0,t|=0,s|=0,r|=0,!(s<=0||r<=0)&&(this.fillRect(e,t,s,1,o),r>1&&(this.fillRect(e,t+r-1,s,1,o),r>2&&(this.fillRect(e,t+1,1,r-2,o),s>1&&this.fillRect(e+s-1,t+1,1,r-2,o))))}drawLine(e,t,s,r,o){e|=0,t|=0,s|=0,r|=0;const i=o&15,a=Math.abs(s-e),c=e<s?1:-1,d=-Math.abs(r-t),l=t<r?1:-1;let f=a+d;const m=this.width,v=this.height,p=this.data;for(;e>=0&&e<m&&t>=0&&t<v&&(p[e+t*m]=i),!(e===s&&t===r);){const u=f<<1;u>=d&&(f+=d,e+=c),u<=a&&(f+=a,t+=l)}}drawImage(e,t,s){this.blitCore(e,t,s,!0,!1)}drawTransparentImage(e,t,s){this.blitCore(e,t,s,!1,!1)}overlapsWith(e,t,s){return this.blitCore(e,t,s,!1,!0)}blitCore(e,t,s,r,o){if(!e)return!1;t|=0,s|=0;const i=e.width,a=e.height,c=this.width,d=this.height;if(t+i<=0||t>=c||s+a<=0||s>=d)return!1;const l=t<0?-t:0,f=t+i>c?c-t:i,m=s<0?-s:0,v=s+a>d?d-s:a,p=f-l;if(p<=0||v<=m)return!1;const u=e.data,h=this.data;for(let g=m;g<v;g++){let y=g*i+l,w=(s+g)*c+(t+l);if(o){for(let k=0;k<p;k++,y++,w++)if(u[y]&&h[w])return!0}else if(r)h.set(u.subarray(y,y+p),w);else for(let k=0;k<p;k++,y++,w++){const B=u[y];B&&(h[w]=B)}}return!1}clone(){return new ne(this.width,this.height,new Uint8Array(this.data))}print(e,t,s,r=1,o=me){t|=0,s|=0;const i=(r||1)&15,a=t,c=this.width,d=this.height,l=this.data,f=String(e??"");for(let m=0;m<f.length;m++){const v=f.charCodeAt(m);if(v===10){s+=o.charHeight+2,t=a;continue}if(v<32)continue;const p=o.glyphs.get(v);if(p)for(let u=0;u<p.length;u++){const h=t+u;if(h<0||h>=c)continue;const g=p[u];if(g){for(let y=0;y<o.charHeight;y++)if(g&1<<y){const w=s+y;w>=0&&w<d&&(l[h+w*c]=i)}}}t+=o.charWidth}}printCenter(e,t,s=1,r=me){const o=String(e??""),i=o.length*r.charWidth;this.print(o,(this.width-i)/2,t,s,r)}}function Se(n,e){return new ne(n,e)}const Ae=new WeakMap;function ct(n,...e){if(e.length===0){const a=Ae.get(n);if(a)return a.clone()}let t=n[0];for(let a=0;a<e.length;a++)t+=String(e[a])+n[a+1];const s=[];for(const a of t.split(/\r?\n/)){const c=a.trim();if(!c)continue;const d=[];for(let l=0;l<c.length;l++){const f=c[l];if(!(f===" "||f==="	"))if(f===".")d.push(0);else{const m=parseInt(f,16);d.push(Number.isNaN(m)?0:m&15)}}d.length>0&&s.push(d)}const r=s.length,o=s.reduce((a,c)=>Math.max(a,c.length),0),i=new ne(o,r);for(let a=0;a<r;a++){const c=s[a],d=a*o;for(let l=0;l<c.length;l++)i.data[d+l]=c[l]}return e.length===0?(Ae.set(n,i),i.clone()):i}function lt(n,...e){let t=n[0];for(let i=0;i<e.length;i++)t+=String(e[i])+n[i+1];const s=t.replace(/\s+/g,""),r=s.length>>1,o=new Uint8Array(r);for(let i=0;i<r;i++)o[i]=parseInt(s.slice(i*2,i*2+2),16)||0;return o}class Me{isResetAbort=!0}function dt(){const n=Array.prototype;n.removeAt||Object.defineProperty(Array.prototype,"removeAt",{value:function(t){if(t>=0&&t<this.length)return this.splice(t,1)[0]},configurable:!0,writable:!0}),n.get||Object.defineProperty(Array.prototype,"get",{value:function(t){return this[t]},configurable:!0,writable:!0})}class he{x=80;y=60;vx=0;vy=0;ax=0;ay=0;z=0;scale=1;lifespan=0;data={};_image;_kind;_flags=0;_destroyed=!1;rt;constructor(e,t,s){this.rt=e,this._image=t,this._kind=s}get image(){return this._image}set image(e){this._image=e}get width(){return this._image?this._image.width:0}get height(){return this._image?this._image.height:0}get left(){return this.x-this.width/2}set left(e){this.x=e+this.width/2}get right(){return this.x+this.width/2}set right(e){this.x=e-this.width/2}get top(){return this.y-this.height/2}set top(e){this.y=e+this.height/2}get bottom(){return this.y+this.height/2}set bottom(e){this.y=e-this.height/2}get flags(){return this._flags}setPosition(e,t){this.x=e,this.y=t}setVelocity(e,t){this.vx=e,this.vy=t}setImage(e){this._image=e}setFlag(e,t){t?this._flags|=e:this._flags&=~e}hasFlag(e){return(this._flags&e)!==0}setStayInScreen(e){this.setFlag(16,e)}kind(){return this._kind}setKind(e){this._kind=e}overlapsWith(e){if(!e||this._destroyed||e.isDestroyed()||!this._image||!e._image||this===e)return!1;const t=Math.trunc(e.left-this.left),s=Math.trunc(e.top-this.top);return this._image.overlapsWith(e._image,t,s)}startEffect(e,t=500){this.rt.spawnEffect(this,e,t)}isDestroyed(){return this._destroyed}destroy(e,t=250){this._destroyed||(e&&this.rt.spawnEffect(this,e,t),this._destroyed=!0,this.rt.handleSpriteDestroyed(this))}}class ut{screen=Se(160,120);audio=new Ze;canvas;ctx;frameImg;frameU32;factory=null;generation=0;paused=!1;disposed=!1;runtimeMs=0;bgColor=15;camX=0;camY=0;shakeAmp=0;shakeRemainMs=0;allSprites=[];particles=[];pendingPauses=[];updateHandlers=[];paintHandlers=[];createdHandlers=new Map;destroyedHandlers=new Map;overlapHandlers=[];controlledSprites=[];bulletBatch;nextKindId=10;spriteKindObj={};keyState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};virtualState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};gamepadState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};prevPressed={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};buttonListeners={A:{pressed:[],released:[]},B:{pressed:[],released:[]},up:{pressed:[],released:[]},down:{pressed:[],released:[]},left:{pressed:[],released:[]},right:{pressed:[],released:[]}};rafId=null;lastRafTime=0;resetPending=!1;onUiButtonChange;perfFrameDeltas=[];perfWorkSamples=[];lastRenderStamp=0;frameCounter=0;constructor(e,t){dt(),this.canvas=e,this.canvas.width=160,this.canvas.height=120;const s=this.canvas.getContext("2d",{alpha:!1});if(!s)throw new Error("Unable to acquire 2D context");this.ctx=s,this.frameImg=s.createImageData(160,120),this.frameU32=new Uint32Array(this.frameImg.data.buffer),this.onUiButtonChange=t,this.initSpriteKinds()}initSpriteKinds(){this.nextKindId=10,this.spriteKindObj={Player:1,Projectile:2,Food:3,Enemy:4,create:()=>++this.nextKindId}}makeButtonApi(e){return{isPressed:()=>this.isButtonPressed(e),onEvent:(t,s)=>{t===1?this.buttonListeners[e].pressed.push(s):t===2&&this.buttonListeners[e].released.push(s)}}}isButtonPressed(e){return!!(this.keyState[e]||this.virtualState[e]||this.gamepadState[e])}setVirtualButton(e,t){this.virtualState[e]!==t&&(this.virtualState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}setKeyboardButton(e,t){this.keyState[e]!==t&&(this.keyState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}clearAllInputs(){["A","B","up","down","left","right"].forEach(e=>{this.keyState[e]=!1,this.virtualState[e]=!1,this.gamepadState[e]=!1,this.syncButtonEdge(e)})}syncButtonEdge(e){const t=this.isButtonPressed(e),s=this.prevPressed[e];if(t===s||(this.prevPressed[e]=t,this.onUiButtonChange?.(e,t),this.paused))return;const r=t?this.buttonListeners[e].pressed:this.buttonListeners[e].released;for(let o=0;o<r.length;o++)r[o]()}pollGamepad(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return;const e=navigator.getGamepads();if(!e)return;let t=!1,s=!1,r=!1,o=!1,i=!1,a=!1;for(let d=0;d<e.length;d++){const l=e[d];!l||!l.buttons||(l.buttons[0]?.pressed&&(t=!0),l.buttons[1]?.pressed&&(s=!0),(l.buttons[12]?.pressed||(l.axes[1]??0)<-.5)&&(r=!0),(l.buttons[13]?.pressed||(l.axes[1]??0)>.5)&&(o=!0),(l.buttons[14]?.pressed||(l.axes[0]??0)<-.5)&&(i=!0),(l.buttons[15]?.pressed||(l.axes[0]??0)>.5)&&(a=!0))}const c={A:t,B:s,up:r,down:o,left:i,right:a};["A","B","up","down","left","right"].forEach(d=>{this.gamepadState[d]!==c[d]&&(this.gamepadState[d]=c[d],this.syncButtonEdge(d))})}resetStateForReboot(){this.generation++;const e=this.generation,t=this.pendingPauses;this.pendingPauses=[];for(const s of t)s.generation!==e&&s.reject(new Me);this.audio.stopAll(),this.bulletBatch=void 0,this.runtimeMs=0,this.bgColor=15,this.camX=0,this.camY=0,this.shakeAmp=0,this.shakeRemainMs=0,this.allSprites=[],this.particles=[],this.updateHandlers=[],this.paintHandlers=[],this.createdHandlers.clear(),this.destroyedHandlers.clear(),this.overlapHandlers=[],this.controlledSprites=[];for(const s of["A","B","up","down","left","right"])this.buttonListeners[s].pressed=[],this.buttonListeners[s].released=[];this.initSpriteKinds(),this.screen.fill(this.bgColor)}transientSettings=new Map;rogueValidator;canResumeRogue(e,t){return this.rogueValidator?.(e,t)===!0}storedRecord(e){return this.arcadeSettings().readNumberArray(e)}reloadImportedRecords(){this.transientSettings.clear(),this.clearAllInputs(),this.reset()}arcadeSettings(){const e=r=>"arcade.boss-rush."+r,t=r=>{try{const o=this.transientSettings.has(r)?this.transientSettings.get(r):globalThis.localStorage?.getItem(e(r));if(!o||o.length>4096)return null;const i=JSON.parse(o);return Array.isArray(i)&&i.every(Number.isFinite)?i:null}catch{return null}},s=(r,o)=>{try{o===null?globalThis.localStorage.removeItem(e(r)):globalThis.localStorage.setItem(e(r),o),this.transientSettings.delete(r)}catch{this.transientSettings.set(r,o)}};return{exists:r=>t(r)!==null,readNumberArray:t,writeNumberArray:(r,o)=>s(r,JSON.stringify(o)),remove:r=>s(r,null)}}buildEnv(){const e=Object.create(Math);e.idiv=(i,a)=>(i|0)/(a|0)|0;const t=i=>{const a=this.generation,c=Math.max(0,Number(i)||0);return new Promise((d,l)=>{this.pendingPauses.push({remainMs:c,generation:a,resolve:d,reject:l})})},s=i=>{try{const a=i();a&&typeof a.catch=="function"&&a.catch(c=>{c&&c.isResetAbort||console.error("[NativeArcade runInParallel]",c)})}catch(a){if(a&&a.isResetAbort)return;console.error("[NativeArcade runInParallel]",a)}},r={UInt8LE:2,UInt16LE:4};return{settings:this.arcadeSettings(),registerRogueValidator:i=>{this.rogueValidator=i},Math:e,randint:(i,a)=>{const c=Math.ceil(i),d=Math.floor(a);return c>=d?c:c+Math.floor(Math.random()*(d-c+1))},img:ct,hex:lt,pause:t,screen:this.screen,Image:ne,Sprite:he,SpriteFlag:{Ghost:1,AutoDestroy:2,Invisible:4,RelativeToCamera:8,StayInScreen:16,DestroyOnWall:32,ShowPhysics:64},ControllerButtonEvent:{Pressed:1,Released:2},WaveShape:{Sine:Q.Sine,Sawtooth:Q.Sawtooth,Triangle:Q.Triangle,Square:Q.Square,Noise:Q.Noise},InterpolationCurve:{Linear:ce.Linear,Curve:ce.Curve,Logarithmic:ce.Logarithmic},SoundExpressionEffect:{None:ee.None,Vibrato:ee.Vibrato,Tremolo:ee.Tremolo,Warble:ee.Warble},SpriteKind:this.spriteKindObj,registerBulletBatch:i=>{this.bulletBatch=i},image:{create:Se,font5:me,width:()=>this.screen.width,height:()=>this.screen.height},scene:{setBackgroundColor:i=>{this.bgColor=i&15},centerCameraAt:(i,a)=>{this.camX=Math.round(i-80),this.camY=Math.round(a-60)},cameraShake:(i=4,a=500)=>{this.shakeAmp=Math.max(this.shakeAmp,Number(i)||0),this.shakeRemainMs=Math.max(this.shakeRemainMs,Number(a)||0)}},effects:{disintegrate:{kind:"disintegrate"},ashes:{kind:"ashes"}},sprites:{create:(i,a=0)=>{const c=new he(this,i,a);this.allSprites.push(c);const d=this.createdHandlers.get(a);if(d)for(let l=0;l<d.length;l++)d[l](c);return c},createProjectileFromSprite:(i,a,c,d)=>{const l=this.spriteKindObj.Projectile||2,f=new he(this,i,l);f.setPosition(a?a.x:80,a?a.y:60),f.setVelocity(c,d),f.setFlag(2,!0),this.allSprites.push(f);const m=this.createdHandlers.get(l);if(m)for(let v=0;v<m.length;v++)m[v](f);return f},allOfKind:i=>this.allSprites.filter(a=>!a.isDestroyed()&&a.kind()===i),onCreated:(i,a)=>{let c=this.createdHandlers.get(i);c||(c=[],this.createdHandlers.set(i,c)),c.push(a)},onDestroyed:(i,a)=>{let c=this.destroyedHandlers.get(i);c||(c=[],this.destroyedHandlers.set(i,c)),c.push(a)},onOverlap:(i,a,c)=>{this.overlapHandlers.push({a:i,b:a,cb:c})}},controller:{A:this.makeButtonApi("A"),B:this.makeButtonApi("B"),up:this.makeButtonApi("up"),down:this.makeButtonApi("down"),left:this.makeButtonApi("left"),right:this.makeButtonApi("right"),moveSprite:(i,a=100,c=100)=>{const d=this.controlledSprites.find(l=>l.sprite===i);d&&(d.vx&&!a&&(i.vx=0),d.vy&&!c&&(i.vy=0),this.controlledSprites.splice(this.controlledSprites.indexOf(d),1)),i&&(a||c)&&this.controlledSprites.push({sprite:i,vx:a,vy:c})}},music:this.audio.api,NumberFormat:r,control:{deviceDalVersion:()=>"sim",createBuffer:i=>{const a=new Uint8Array(i),c=new DataView(a.buffer);return Object.assign(a,{setNumber(d,l,f){if(d===r.UInt8LE)c.setUint8(l,f);else if(d===r.UInt16LE)c.setUint16(l,f,!0);else throw new RangeError("Unsupported MakeCode number format: "+d)}})},runInParallel:s},game:{runtime:()=>Math.round(this.runtimeMs),onUpdate:i=>{this.updateHandlers.push(i)},onPaint:i=>{this.paintHandlers.push(i)},reset:()=>{this.resetPending=!0}}}}handleSpriteDestroyed(e){const t=this.allSprites.indexOf(e);t>=0&&this.allSprites.splice(t,1);const s=this.controlledSprites.findIndex(o=>o.sprite===e);s>=0&&this.controlledSprites.splice(s,1);const r=this.destroyedHandlers.get(e.kind());if(r)for(let o=0;o<r.length;o++)r[o](e)}spawnEffect(e,t,s){const r=e.image,o=t.kind==="disintegrate"?16:8,i=Math.max(40,s||150);for(let a=0;a<o;a++){let c=1;if(r&&r.width>0&&r.height>0)for(let f=0;f<4;f++){const m=Math.floor(Math.random()*r.width),v=Math.floor(Math.random()*r.height),p=r.getPixel(m,v);if(p){c=p;break}}const d=t.kind==="disintegrate"?45+Math.random()*55:20+Math.random()*35,l=Math.random()*Math.PI*2;this.particles.push({x:e.left+Math.random()*Math.max(1,e.width),y:e.top+Math.random()*Math.max(1,e.height),vx:Math.cos(l)*d,vy:Math.sin(l)*d,color:c,remainMs:i*(.5+Math.random()*.6)})}}start(e){if(this.factory=e,this.boot(),this.rafId===null){this.lastRafTime=performance.now(),this.lastRenderStamp=this.lastRafTime;const t=s=>{this.disposed||(this.rafId=requestAnimationFrame(t),this.onAnimationFrame(s))};this.rafId=requestAnimationFrame(t)}}boot(){if(this.resetStateForReboot(),!!this.factory)try{const e=this.factory(this.buildEnv());e&&typeof e.catch=="function"&&e.catch(t=>{t&&t.isResetAbort||console.error("[NativeArcade mountGame]",t)})}catch(e){if(e&&e.isResetAbort)return;console.error("[NativeArcade mountGame]",e)}}reset(){this.paused=!1,this.audio.setPaused(!1),this.resetPending=!1,this.boot()}setPaused(e){this.paused=!!e,this.audio.setPaused(this.paused),this.paused||(this.lastRafTime=performance.now())}isPaused(){return this.paused}onAnimationFrame(e){if(this.paused){this.lastRafTime=e;return}const t=e-this.lastRafTime;this.lastRafTime=e;const s=Math.min(50,Math.max(0,t));if(s<=0)return;const r=performance.now();this.stepFrame(s);const o=performance.now();this.lastRenderStamp>0&&(this.perfFrameDeltas.push(o-this.lastRenderStamp),this.perfFrameDeltas.length>240&&this.perfFrameDeltas.shift()),this.lastRenderStamp=o,this.perfWorkSamples.push(o-r),this.perfWorkSamples.length>240&&this.perfWorkSamples.shift(),this.frameCounter++,this.resetPending&&(this.resetPending=!1,this.boot())}stepFrame(e){this.runtimeMs+=e;const t=e/1e3;if(this.pollGamepad(),this.pendingPauses.length>0){const p=this.generation,u=[];let h=0;for(let g=0;g<this.pendingPauses.length;g++){const y=this.pendingPauses[g];y.generation===p&&(y.remainMs-=e,y.remainMs<=0?u.push(y):this.pendingPauses[h++]=y)}this.pendingPauses.length=h;for(let g=0;g<u.length;g++)u[g].resolve()}for(let p=0;p<this.controlledSprites.length;p++){const{sprite:u,vx:h,vy:g}=this.controlledSprites[p];if(u.isDestroyed())continue;let y=0,w=0;this.isButtonPressed("left")&&(y-=1),this.isButtonPressed("right")&&(y+=1),this.isButtonPressed("up")&&(w-=1),this.isButtonPressed("down")&&(w+=1);const k=h&&g&&y&&w?Math.trunc(256*Math.SQRT1_2):256;h&&(u.vx=Math.imul(y*k,h)/256),g&&(u.vy=Math.imul(w*k,g)/256)}const s=this.camX,r=this.camY;for(let p=this.allSprites.length-1;p>=0;p--){const u=this.allSprites[p];if(!u.isDestroyed()){if(u.ax&&(u.vx+=u.ax*t),u.ay&&(u.vy+=u.ay*t),u.vx&&(u.x+=u.vx*t),u.vy&&(u.y+=u.vy*t),u.hasFlag(16)){const h=u.hasFlag(8)?0:s,g=u.hasFlag(8)?0:r,y=u.width/2,w=u.height/2;u.x<h+y?u.x=h+y:u.x>h+160-y&&(u.x=h+160-y),u.y<g+w?u.y=g+w:u.y>g+120-w&&(u.y=g+120-w)}if(u.lifespan>0&&(u.lifespan-=e,u.lifespan<=0)){u.destroy();continue}if(u.hasFlag(2)){const h=u.hasFlag(8)?0:s,g=u.hasFlag(8)?0:r;if(u.right<h||u.left>h+160||u.bottom<g||u.top>g+120){u.destroy();continue}}}}for(let p=0;p<this.updateHandlers.length;p++)this.updateHandlers[p]();for(let p=0;p<this.overlapHandlers.length;p++){const{a:u,b:h,cb:g}=this.overlapHandlers[p],y=this.allSprites;for(let w=0;w<y.length;w++){const k=y[w];if(!(k.isDestroyed()||k.kind()!==u||k.hasFlag(1)))for(let B=0;B<y.length;B++){const S=y[B];if(!(S===k||S.isDestroyed()||S.kind()!==h||S.hasFlag(1))&&!(k.right<=S.left||k.left>=S.right||k.bottom<=S.top||k.top>=S.bottom)&&(k.overlapsWith(S)&&g(k,S),k.isDestroyed()))break}}}this.screen.fill(this.bgColor);let o=0,i=0;if(this.shakeRemainMs>0){this.shakeRemainMs-=e;const p=this.shakeAmp;o=Math.round((Math.random()*2-1)*p),i=Math.round((Math.random()*2-1)*p),this.shakeRemainMs<=0&&(this.shakeAmp=0,this.shakeRemainMs=0)}const a=this.allSprites.filter(p=>!p.isDestroyed()&&!p.hasFlag(4)&&p.image).sort((p,u)=>p.z-u.z),c=this.camX+o,d=this.camY+i;let l=0;for(;l<a.length&&a[l].z<-20;){const p=a[l++],u=p.hasFlag(8),h=Math.floor(p.left-(u?0:c)),g=Math.floor(p.top-(u?0:d));this.screen.drawTransparentImage(p.image,h,g)}for(let p=0;p<this.paintHandlers.length;p++)this.paintHandlers[p]();for(;l<a.length;){const p=a[l++],u=p.hasFlag(8),h=Math.floor(p.left-(u?0:c)),g=Math.floor(p.top-(u?0:d));this.screen.drawTransparentImage(p.image,h,g)}if(this.particles.length>0){let p=0;for(let u=0;u<this.particles.length;u++){const h=this.particles[u];h.remainMs-=e,!(h.remainMs<=0)&&(h.x+=h.vx*t,h.y+=h.vy*t,this.screen.setPixel(Math.round(h.x-c),Math.round(h.y-d),h.color),this.particles[p++]=h)}this.particles.length=p}const f=this.screen.data,m=this.frameU32,v=f.length;for(let p=0;p<v;p++)m[p]=ot[f[p]&15];this.ctx.putImageData(this.frameImg,0,0)}get renderedFrames(){return this.frameCounter}getBulletCount(){const{PlayerBullet:e,BossBullet:t,RasterBulletBatch:s}=this.spriteKindObj;if(s&&!this.bulletBatch)return null;let r=0;for(const o of this.allSprites){const i=o.kind();(i===e||i===t)&&r++}return this.bulletBatch&&(r+=this.bulletBatch.activeCount()-this.bulletBatch.collisionProxyCount()),r}getPerfStats(){const e=this.perfFrameDeltas,t=this.perfWorkSamples,s=[...e].sort((c,d)=>c-d),r=e.length?e.reduce((c,d)=>c+d,0)/e.length:0,o=s.length?s[Math.min(s.length-1,Math.floor(s.length*.95))]:0,i=s.length?s[s.length-1]:0,a=t.length?t.reduce((c,d)=>c+d,0)/t.length:0;return{frameCounter:this.frameCounter,fps:r>0?Number((1e3/r).toFixed(2)):0,meanDeltaMs:Number(r.toFixed(2)),p95DeltaMs:Number(o.toFixed(2)),maxDeltaMs:Number(i.toFixed(2)),avgWorkMs:Number(a.toFixed(2)),spriteCount:this.allSprites.length}}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.generation++;const e=this.pendingPauses;this.pendingPauses=[];for(const t of e)t.reject(new Me);this.audio.dispose(),this.allSprites=[],this.particles=[]}}function ht(){if(document.getElementById("portfolio-arcade-native-style"))return;const n=document.createElement("style");n.id="portfolio-arcade-native-style",n.textContent=Te+Pe,document.head.append(n)}const pe={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"A",KeyJ:"A",Space:"A",Enter:"A",KeyX:"B",KeyK:"B",ShiftLeft:"B",ShiftRight:"B"};async function pt({screen:n,nativeUrl:e,gameId:t,title:s,text:r,layout:o,onSaveLayout:i,audio:a,signal:c,onStatus:d,onReady:l}){ht(),d(r.loading);const f=document.createElement("div");f.id="wrap",f.className="arcade-native-wrap",f.innerHTML=`
    <div class="game-player">
      <div class="game-embed">
        <canvas id="game-screen" width="160" height="120" tabindex="0" role="application" aria-label=""></canvas>
      </div>
      <div class="game-sys-button-group">
      </div>
      <div id="game-buttons-container" class="game-buttons">
        <svg xmlns="http://www.w3.org/2000/svg" class="game-button-svg" viewBox="0 0 40 40" width="200px" height="200px">
          <circle class="button-b" cx="13" cy="28" r="9" />
          <text class="label-b no-select" x="13" y="28" text-anchor="middle" dy="2.5" font-size="8">X</text>
          <circle class="button-a" cx="28" cy="12.5" r="9" />
          <text class="label-a no-select" x="28" y="12.5" text-anchor="middle" dy="2.5" font-size="8">Z</text>
        </svg>
      </div>
      <div id="joystick-container" class="game-joystick">
        <svg xmlns="http://www.w3.org/2000/svg" class="game-joystick-svg" viewBox="0 0 40 40" width="200px" height="200px">
          <circle class="joystick-background" cx="20" cy="20" r="16" />
          <rect class="dpad-up" x="16" y="6" width="8" height="12" rx="2" />
          <rect class="dpad-down" x="16" y="22" width="8" height="12" rx="2" />
          <rect class="dpad-right" x="22" y="16" width="12" height="8" ry="2" />
          <rect class="dpad-left" x="6" y="16" width="12" height="8" ry="2" />
          <circle cx="20" cy="20" r="6" />
          <circle class="joystick-handle" cx="20" cy="20" r="6" />
        </svg>
      </div>
    </div>
  `;const m=f.querySelector("#game-screen");m.setAttribute("aria-label",s||"Game");const v=f.querySelector(".game-sys-button-group"),p=f.querySelector(".button-a"),u=f.querySelector(".button-b"),h=f.querySelector(".game-joystick"),g=f.querySelector(".dpad-up"),y=f.querySelector(".dpad-down"),w=f.querySelector(".dpad-left"),k=f.querySelector(".dpad-right"),B=f.querySelector(".joystick-handle"),S=new ut(m,(A,F)=>{A==="A"?p.classList.toggle("pressed",F):A==="B"?u.classList.toggle("pressed",F):A==="up"?g.classList.toggle("active",F):A==="down"?y.classList.toggle("active",F):A==="left"?w.classList.toggle("active",F):A==="right"&&k.classList.toggle("active",F)});n.__nativeRuntime=S;const x=new Set;window.addEventListener("keydown",A=>{if(f.querySelector(".arcade-editing")||A.target?.closest?.(".boss-saves, .arcade-page-actions, .arcade-bottom-actions")||A.metaKey||A.ctrlKey||A.altKey)return;const F=A.target?.tagName;if(F==="INPUT"||F==="TEXTAREA")return;const N=pe[A.code];N&&(A.preventDefault(),x.add(A.code),S.setKeyboardButton(N,!0))},{signal:c}),window.addEventListener("keyup",A=>{const F=pe[A.code];if(F){x.delete(A.code);for(const N of x)if(pe[N]===F)return;S.setKeyboardButton(F,!1)}},{signal:c}),window.addEventListener("blur",()=>{x.clear(),P=null,S.clearAllInputs(),T(0,0)},{signal:c});function C(A,F){let N=null;const W=()=>{N!==null&&(N=null,S.setVirtualButton(F,!1))};A.addEventListener("pointerdown",j=>{f.querySelector(".arcade-editing")||(j.preventDefault(),N=j.pointerId,A.setPointerCapture?.(j.pointerId),S.setVirtualButton(F,!0))},{signal:c}),A.addEventListener("pointerup",j=>{j.pointerId===N&&W()},{signal:c}),A.addEventListener("lostpointercapture",j=>{j.pointerId===N&&W()},{signal:c}),A.addEventListener("pointercancel",j=>{j.pointerId===N&&W()},{signal:c})}C(p,"A"),C(u,"B");let P=null;const T=(A,F)=>{S.setVirtualButton("left",A<-.28),S.setVirtualButton("right",A>.28),S.setVirtualButton("up",F<-.28),S.setVirtualButton("down",F>.28),B&&(B.setAttribute("cx",String(20+A*6)),B.setAttribute("cy",String(20+F*6)))},_=A=>{const F=h.getBoundingClientRect(),N=F.left+F.width/2,W=F.top+F.height/2,j=Math.max(1,Math.min(F.width,F.height)*.4);let G=(A.clientX-N)/j,X=(A.clientY-W)/j;const b=Math.hypot(G,X);b>1&&(G/=b,X/=b),T(G,X)};h.addEventListener("pointerdown",A=>{P!==null||f.querySelector(".arcade-editing")||(A.preventDefault(),P=A.pointerId,h.setPointerCapture?.(A.pointerId),_(A))},{signal:c}),h.addEventListener("pointermove",A=>{A.pointerId===P&&_(A)},{signal:c});const H=A=>{A.pointerId===P&&(P=null,T(0,0))};h.addEventListener("pointerup",H,{signal:c}),h.addEventListener("pointercancel",H,{signal:c}),h.addEventListener("lostpointercapture",H,{signal:c}),n.replaceChildren(f),Le(v,r,location.origin,o,A=>{A?.type==="portfolio-arcade:layout"&&i(A.layout)});const D=v.querySelector(".arcade-layout-edit");D.style.display="none";const K=()=>S.audio.resumeOnGesture();for(const A of["pointerdown","pointerup","keydown","click"])window.addEventListener(A,K,{capture:!0,passive:!0,signal:c});const I=await import(e);if(c.aborted)return S.dispose(),null;S.audio.setHostAudio(a.volume,a.muted||a.volume<=0),S.audio.startAudio(De()),S.start(I.mountGame);const z=t==="boss-rush"?it(n,S,c,()=>{x.clear()}):null;return d(""),l?.(),m.focus(),{canvas:m,runtime:S,editBtn:D,isPaused:()=>S.isPaused(),togglePause:()=>S.setPaused(!S.isPaused()),reset:()=>{x.clear(),S.audio.resumeOnGesture(),S.reset()},syncAudio:(A,F)=>S.audio.setHostAudio(A,F),focus:()=>m.focus(),dispose:()=>{z?.(),S.dispose(),n.__nativeRuntime=null,f.remove()}}}function mt(n,e,t,s,r,o){if(document.getElementById("wrap").classList.add("arcade-native-wrap"),document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const l=document.createElement("style");l.id="portfolio-arcade-style",l.textContent=n,document.head.append(l)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let g=function(x){let C=f.get(x);return C||(C=x.createGain(),C.gain.value=u(),p.call(C,x.destination),f.set(x,C),m.add(x)),C},y=function(){if(l.paused||l.muted||l.volume<=0)return;m.forEach(C=>{C.state==="suspended"&&C.resume?.().catch(()=>{})});const x=globalThis.pxsim?.AudioContextManager?.context?.();x&&x.state==="suspended"&&x.resume?.().catch(()=>{})},w=function(){m.forEach(C=>{C.state==="running"&&C.suspend?.().catch(()=>{})});const x=globalThis.pxsim?.AudioContextManager?.context?.();x&&x.state==="running"&&x.suspend?.().catch(()=>{})},k=function(x){l.paused=!!x,l.paused?w():y()},B=function(){const x=globalThis.pxsim;for(const C of[...v]){try{x?.music?._sequencerStop?.(C)}catch{}try{x?.music?._sequencerDispose?.(C)}catch{}}v.clear();try{x?.music?.stopPlaying?.()}catch{}try{x?.codal?.music?.__stopSoundExpressions?.()}catch{}try{x?.AudioContextManager?.stopAll?.()}catch{}try{x?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},S=function(x,C){typeof x=="number"&&Number.isFinite(x)&&(l.volume=Math.max(0,Math.min(1,x))),typeof C=="boolean"&&(l.muted=C);const P=u();m.forEach(T=>{const _=f.get(T);_&&_.gain.setTargetAtTime(P,T.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(l.muted||l.volume<=0),!l.paused&&P>0&&y()};const l={volume:.8,muted:!1,paused:!1},f=new WeakMap,m=new Set,v=new Set,p=globalThis.AudioNode?.prototype?.connect,u=()=>l.muted?0:Math.max(0,Math.min(1,l.volume)),h=globalThis.pxsim?.music;if(h&&!h.__portfolioSequencerPatched){if(h.__portfolioSequencerPatched=!0,typeof h._createSequencer=="function"){const x=h._createSequencer;h._createSequencer=function(...C){const P=x.apply(this,C);return v.add(P),P}}if(typeof h._sequencerDispose=="function"){const x=h._sequencerDispose;h._sequencerDispose=function(C,...P){return v.delete(C),x.call(this,C,...P)}}}p&&(globalThis.AudioNode.prototype.connect=function(C,...P){const T=this?.context;if(T&&C===T.destination){const _=g(T);if(this!==_)return p.call(this,_,...P),C}return p.call(this,C,...P)}),globalThis.addEventListener("message",x=>{x.origin===t&&x.data?.type==="portfolio-arcade:audio"&&S(x.data.volume,x.data.muted)}),globalThis.addEventListener("pointerdown",y,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",y,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:S,setPaused:k,suspendContexts:w,stopAllAudio:B,state:l,recordingGain(){const x=globalThis.pxsim?.AudioContextManager?.context?.()||m.values().next().value;return x?g(x):null}}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(r?.volume??.8,!!r?.muted);const i=document.querySelector(".game-sys-button-group");o(i,e,t,s);const a=i.querySelector(".game-reset-button");let c=i.querySelector(".game-pause-button");c||(c=document.createElement("button"),c.type="button",c.className="game-sys-button game-pause-button no-select",i.prepend(c)),a.title=e.reset;const d=l=>{c.textContent=l?e.resume:e.pause,c.setAttribute("aria-pressed",String(l))};d(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),d(!1)},a&&!a.dataset.portfolioAudioReset&&(a.dataset.portfolioAudioReset="1",a.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),c.onclick=()=>{const l=globalThis.pxsim?.runtime;!l?.running||l.dead||(l.pausedOnBreakpoint?(l.resumeAllPausedScheduled(),l.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(l.pauseScheduled(),l.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),d(l.pausedOnBreakpoint))}}class ft extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const e=this.lifecycle=new AbortController,{signal:t}=e,s=this.querySelector("[data-start]"),r=this.querySelector("[data-screen]"),o=this.querySelector("[data-status]"),i=nt(document.documentElement.lang.startsWith("zh")),a=this.querySelector("[data-fullscreen]"),c=this.querySelector("[data-back]"),d=this.querySelector("[data-tools]"),l=this.querySelector("[data-audio]"),f=this.querySelector("[data-audio-toggle]"),m=this.querySelector("[data-volume]"),v=this.querySelector("[data-volume-value]");let p,u;const h=M=>{p?.(),p=et(this,M,i,X),u=M.canvas};d.addEventListener("click",M=>{!M.target.closest("button")||M.target.closest("[data-audio]")||this.querySelector("dialog[open]")||F()},{signal:t});const g=()=>{const M=document.referrer?new URL(document.referrer):null,R=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush-2/":this.dataset.game==="boss-rush-1"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/"),O=M?.origin===location.origin;history.length>1&&(history.state?.index>0||O)?history.back():O&&M.href!==location.href?location.assign(M.href):location.assign(R)};c.addEventListener("click",g,{signal:t});const y=()=>{const M=document.fullscreenElement===this||document.webkitFullscreenElement===this;this.toggleAttribute("data-game-fullscreen",M),T?.contentDocument?.documentElement.toggleAttribute("data-game-fullscreen",M),L();const R=M?i.exitFullscreen:i.fullscreen;a.textContent=M?document.documentElement.lang.startsWith("zh")?"退出":"Window":i.fullscreen,a.title=R,a.setAttribute("aria-label",R),a.setAttribute("aria-pressed",String(M))},w=this.requestFullscreen||this.webkitRequestFullscreen;a.disabled=!w||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,a.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await w.call(this)}catch(M){console.warn("Fullscreen unavailable",M)}y(),A?A.focus():T?.focus()},{signal:t}),document.addEventListener("fullscreenchange",y,{signal:t}),document.addEventListener("webkitfullscreenchange",y,{signal:t});const k="portfolio-arcade:"+this.dataset.game,B=this.dataset.engine==="native"?"portfolio-arcade-layout-native":"portfolio-arcade-layout",S="portfolio-arcade-audio",x=Object.create(null);let C=null;const P={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(x,JSON.parse(localStorage.getItem(k))),C=JSON.parse(localStorage.getItem(B));const M=JSON.parse(localStorage.getItem(S));if(M&&typeof M.volume=="number"&&Number.isFinite(M.volume)){const R=Math.max(.05,Math.min(1,M.volume));P.volume=R,P.lastVolume=R}}catch{}let T,_,H,D,K,I,z=!1,A=null;const F=()=>{A?A.focus():T?.focus()},N=this.querySelector("#makecode-about");this.querySelector(".makecode-info").addEventListener("click",()=>N.showModal(),{signal:t}),N.addEventListener("click",M=>{if(M.target!==N)return;const R=N.getBoundingClientRect();(M.clientX<R.left||M.clientX>R.right||M.clientY<R.top||M.clientY>R.bottom)&&N.close()},{signal:t}),N.addEventListener("close",F,{signal:t});const W=this.dataset.engine==="native"&&!!this.dataset.native,j=M=>T?.contentWindow?.postMessage(M,D.origin),G=()=>{z&&H&&_&&U()},X=M=>{o.textContent=M,o.hidden=!M},b=()=>{try{localStorage.setItem(S,JSON.stringify({volume:P.lastVolume}))}catch{}},E=()=>{const M=P.muted||P.volume<=0;if(A){A.syncAudio(P.volume,M);return}!T||!D||(j({type:"mute",mute:M}),j({type:"portfolio-arcade:audio",volume:P.volume,muted:M}))};if(!W){const M=()=>T?.contentWindow?.__portfolioAudioBridge?.applyAudio(P.volume,P.muted);for(const R of["pointerdown","pointerup","keydown","click"])window.addEventListener(R,M,{capture:!0,passive:!0,signal:t})}const L=()=>{if(!l)return;const M=P.muted||P.volume<=0,R=M?0:Math.round(P.volume*100),O=M?"muted":R<=50?"low":"high",$=M?i.unmute:i.mute;l.dataset.audioState=O,m&&(m.value=String(R),m.setAttribute("aria-label",i.volume),m.setAttribute("aria-valuetext",R+"%")),v&&(v.textContent=R+"%"),f&&(f.title=$,f.setAttribute("aria-label",$),f.setAttribute("aria-pressed",String(M)))},q=()=>{P.muted||P.volume<=0?(P.muted=!1,P.volume<=0&&(P.volume=P.lastVolume||.8)):P.muted=!0,L(),E()};f?.addEventListener("click",q,{signal:t}),m&&(m.addEventListener("input",()=>{const M=Math.max(0,Math.min(100,Number(m.value)||0));P.volume=M/100,M>0?(P.muted=!1,P.lastVolume=P.volume,b()):P.muted=!0,L(),E()},{signal:t}),m.addEventListener("change",()=>{F()},{signal:t})),L();function U(){const M={volume:P.volume,muted:P.muted||P.volume<=0},R=[Te+tt+Pe,i,location.origin,C,M].map(O=>JSON.stringify(O)).join(",");j({type:"run",mute:M.muted,code:"(function(context) { ("+mt.toString()+")("+R+", "+Le.toString()+"); const factory = "+H+`
; return factory(context); })`,cdnUrl:_.cdnUrl,version:_.target,options:{theme:"green",player:""},storedState:x,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+k})}function Y(){clearTimeout(I),K?.abort(),J(),s.textContent=i.retry,s.hidden=!1,X(i.error)}const Z=async()=>{s.hidden=!0,X(i.loading),z=!1,H=void 0,_=void 0,K=new AbortController,I=setTimeout(Y,25e3);try{if(W){A?.dispose(),A=null,A=await pt({screen:r,gameId:this.dataset.game,nativeUrl:new URL(this.dataset.native,location.href).href,title:this.dataset.title,text:i,layout:C,onSaveLayout:$=>{C=$;try{localStorage.setItem(B,JSON.stringify(C))}catch{}},audio:P,signal:t,onStatus:X,onReady:()=>{clearTimeout(I),E()}}),A&&h(A),clearTimeout(I);return}if(D=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),D.origin!==location.origin)throw new Error("Unexpected simulator origin");T=document.createElement("iframe"),T.title=this.dataset.title,T.allow="autoplay; gamepad; fullscreen 'none'",T.setAttribute("allowtransparency","true"),T.style.colorScheme="normal",T.style.background="transparent",T.style.opacity="0",T.style.transition="opacity 180ms ease",T.src=D.href,r.replaceChildren(T);const M=await fetch(this.dataset.build,{signal:K.signal});if(!M.ok)throw new Error("Missing compiled game");const R=await M.text(),O=R.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!O)throw new Error("Missing MakeCode metadata");_=JSON.parse(O[1]),H=R,G()}catch(M){!t.aborted&&M.name!=="AbortError"&&Y()}};s.addEventListener("click",Z,{signal:t}),window.addEventListener("message",M=>{if(!T||M.source!==T.contentWindow||M.origin!==D.origin)return;const R=M.data;if(R?.type==="ready")z=!0,G();else if(R?.type==="status"&&R.state==="running")clearTimeout(I),X(""),y(),T.style.opacity="1",u!==T.contentDocument.querySelector("#game-screen")&&h(Qe(T)),E(),T.focus();else if(R?.type==="simulator"&&R.command==="restart")U();else if(R?.type==="portfolio-arcade:layout"){C=R.layout;try{localStorage.setItem(B,JSON.stringify(C))}catch{}}else if(R?.type==="portfolio-arcade:back")g();else if(R?.type==="simulator"&&R.command==="setstate"){R.stateValue==null?delete x[R.stateKey]:x[R.stateKey]=R.stateValue;try{localStorage.setItem(k,JSON.stringify(x))}catch{}}},{signal:t});function J(){p?.(),p=null,u=null,A?.dispose(),A=null,T?.remove(),T=void 0}t.addEventListener("abort",()=>{clearTimeout(I),K?.abort(),J()},{once:!0}),Z()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",ft);
