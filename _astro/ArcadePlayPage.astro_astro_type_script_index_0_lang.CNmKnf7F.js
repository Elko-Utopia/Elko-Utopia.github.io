const U=`html[data-portfolio-arcade] {
  --bar: 0px;
  --screen-width: min(100vw, calc(100vh * 4 / 3));
  color-scheme: normal;
  background: transparent !important;
}

html[data-portfolio-arcade] body,
html[data-portfolio-arcade] #wrap {
  background: transparent !important;
}

html[data-arcade-controls] {
  --bar: 46px;
  --screen-width: min(100vw, calc((100vh - var(--bar)) * 4 / 3));
}

html[data-portfolio-arcade] #wrap .game-player {
  display: grid !important;
  grid-template: var(--bar) minmax(0, 1fr) / minmax(0, 1fr);
  grid-template-areas: "top" "screen";
  place-items: center;
  position: relative;
  margin: 0;
  padding: 0;
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
  border: 0;
  background: transparent !important;
}

html[data-portfolio-arcade] #wrap .game-embed {
  grid-area: screen;
  position: static !important;
  display: block;
  box-sizing: border-box;
  width: var(--screen-width) !important;
  height: calc(var(--screen-width) * 3 / 4) !important;
  max-width: 100% !important;
  max-height: 100% !important;
  aspect-ratio: 4 / 3;
  clip-path: none !important;
  border-radius: 0 !important;
  overflow: hidden;
  margin: 0 !important;
  padding: 0 !important;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #000;
}

html[data-portfolio-arcade] #wrap #game-screen {
  position: static !important;
  box-sizing: border-box;
  height: 100% !important;
  width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 0;
  border-radius: 0;
  object-fit: fill;
  object-position: center;
  image-rendering: pixelated;
  background: #000;
}

html[data-portfolio-arcade] #wrap :is(.game-player-background, .game-player-msft, .game-joystick, .game-buttons, .game-sys-button-group) {
  display: none !important;
}

html[data-arcade-controls] #wrap .game-sys-button-group {
  display: flex !important;
  flex-wrap: wrap;
  position: absolute;
  z-index: 21;
  flex-direction: row;
  gap: 6px;
  top: max(10px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  bottom: auto;
  right: auto;
  width: auto;
  height: auto;
  margin: 0;
}

html[data-portfolio-arcade] #safari-mute-button-outer,
html[data-arcade-controls] #wrap .game-menu-button { display: none !important; }

html[data-arcade-controls] #wrap .game-sys-button {
  box-sizing: border-box;
  min-width: 36px;
  height: 36px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 8px;
  background: rgba(26, 29, 34, 0.9);
  color: #eef2f8;
  opacity: 1;
  font-family: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
}

html[data-arcade-controls] #wrap .game-sys-button.arcade-layout-edit {
  display: grid;
  place-items: center;
  padding: 0;
}

html[data-arcade-controls] #wrap .game-sys-button[hidden] {
  display: none !important;
}

html[data-arcade-controls] .arcade-layout-edit::before {
  content: '';
  display: block;
  width: 0.85em;
  height: 0.25em;
  background: currentColor;
  clip-path: polygon(0 50%, 22% 0, 100% 0, 100% 100%, 22% 100%);
  transform: rotate(-45deg);
}

html[data-arcade-controls] #wrap .arcade-editing {
  --edit-accent: #ef4444;
  --sim-button-stroke: var(--edit-accent);
}

html[data-arcade-controls] #wrap .arcade-editing::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid var(--edit-accent);
  pointer-events: none;
  z-index: 20;
}

html[data-arcade-controls] #wrap .arcade-editing .game-sys-button {
  border-color: var(--edit-accent);
}

html[data-arcade-controls] .arcade-editing :is(.button-a, .button-b, .game-joystick) {
  cursor: grab;
}

html[data-arcade-controls] {
  --control-size: clamp(48px, min(28vw, 24vh), 320px);
  --screen-width: min(100vw, calc((100vh - var(--bar) - var(--control-size) - 8px) * 4 / 3));
}

html[data-arcade-controls] #wrap .game-player {
  grid-template: var(--bar) minmax(0, 1fr) calc(var(--control-size) + 8px) / minmax(0, 1fr) minmax(0, 1fr);
  grid-template-areas: "top top" "screen screen" "directions actions";
}

html[data-arcade-controls] #wrap :is(.game-joystick, .game-buttons) {
  display: block !important;
  position: static !important;
  width: var(--control-size) !important;
  height: var(--control-size) !important;
  max-width: none !important;
  max-height: none !important;
  margin: 0;
  opacity: 1;
  touch-action: none;
}

html[data-arcade-controls] .game-joystick {
  grid-area: directions;
  border-radius: 50%;
  -webkit-mask-image: radial-gradient(circle closest-side, #000 99%, transparent);
  mask-image: radial-gradient(circle closest-side, #000 99%, transparent);
}
html[data-arcade-controls] :is(.game-joystick, .game-joystick-svg) {
  background: transparent !important;
  -webkit-tap-highlight-color: transparent;
}
html[data-arcade-controls] .game-joystick * { -webkit-tap-highlight-color: transparent; }
html[data-arcade-controls] .game-buttons { grid-area: actions; overflow: visible; pointer-events: none; z-index: 3; }
html[data-arcade-controls] #wrap .game-button-svg { overflow: visible; pointer-events: none; }
html[data-arcade-controls] #wrap .game-button-svg circle { pointer-events: auto; fill: rgba(24, 27, 32, 0.86) !important; stroke: rgba(255, 255, 255, 0.24) !important; stroke-width: 2px !important; transition: fill 120ms ease, stroke 120ms ease; }
html[data-arcade-controls] #wrap .game-button-svg circle:is(.pressed, :active) { fill: rgba(110, 136, 255, 0.28) !important; stroke: #6e88ff !important; }
html[data-arcade-controls] #wrap .game-button-svg text { pointer-events: none; fill: #f1f5f9 !important; font-family: 'JetBrains Mono', 'Inter', sans-serif !important; font-weight: 600 !important; }
html[data-arcade-controls] #wrap .game-joystick { z-index: 2; pointer-events: auto; }
html[data-arcade-controls] #wrap .game-joystick-svg > circle:first-of-type { fill: rgba(24, 27, 32, 0.78) !important; stroke: rgba(255, 255, 255, 0.2) !important; stroke-width: 2px !important; }
html[data-arcade-controls] #wrap .game-joystick-svg :is(circle:not(:first-of-type), path, rect) { fill: rgba(42, 47, 56, 0.92) !important; stroke: rgba(255, 255, 255, 0.28) !important; stroke-width: 1.75px !important; }
html[data-arcade-controls] #wrap .arcade-editing .game-button-svg circle,
html[data-arcade-controls] #wrap .arcade-editing .game-joystick-svg circle { stroke: #ef4444 !important; }
html[data-arcade-controls] :is(.game-joystick-svg, .game-button-svg) { width: 100%; height: 100%; }

@media (orientation: landscape) {
  html[data-arcade-controls] {
    --control-size: clamp(48px, min(16vw, 34vh), 320px);
    --rail: calc(max(112px, var(--control-size)) + 8px);
    --screen-width: min(calc(100vw - 2 * var(--rail)), calc(100vh * 4 / 3));
  }
  html[data-arcade-controls] #wrap .game-player {
    grid-template: minmax(0, 1fr) / var(--rail) minmax(0, 1fr) var(--rail);
    grid-template-areas: "directions screen actions";
  }
}

/* Right-side page controls live in the host, outside the simulator iframe. */
@media (max-width: 520px) {
  html[data-arcade-controls] { --bar: 86px; }
  html[data-arcade-controls] #wrap .game-sys-button-group { max-width: calc(100% - 176px); }
}
@media (orientation: landscape) {
  html[data-arcade-controls] #wrap .game-player { grid-template-rows: var(--bar) minmax(0, 1fr); grid-template-areas: "top top top" "directions screen actions"; }
  html[data-arcade-controls] { --screen-width: min(calc(100vw - 2 * var(--rail)), calc((100vh - var(--bar)) * 4 / 3)); }
}
`;function H(T){return T?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",editLayout:"编辑按键位置",resetLayout:"恢复默认位置",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",editLayout:"Edit button positions",resetLayout:"Reset positions",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function $(T,L,u,B){if(T.querySelector(".arcade-layout-edit"))return;const p=T.closest(".game-player"),F=p.querySelector(".game-button-svg"),m=p.querySelector(".game-joystick"),f=["a","b"].map(n=>{const t=F.querySelector(".button-"+n),a=F.querySelector(".label-"+n);return{name:n,circle:t,label:a,x:t.cx.baseVal.value,y:t.cy.baseVal.value}}),_=f.map((n,t)=>[f[1-t].x,f[1-t].y]);let c=B?.positions??{};const x=n=>parent.postMessage(n,u);function C(n,t){const a=document.createElement("button");return a.type="button",a.className="game-sys-button no-select",a.textContent=n,a.onclick=t,a}const h=C("",()=>{w.hidden=!w.hidden,w.hidden&&e&&(p.hasPointerCapture(e.id)&&p.releasePointerCapture(e.id),e=void 0,j()),h.setAttribute("aria-expanded",String(!w.hidden)),p.classList.toggle("arcade-editing",!w.hidden)});h.classList.add("arcade-layout-edit"),h.title=L.editLayout,h.setAttribute("aria-label",L.editLayout),h.setAttribute("aria-expanded","false");const w=C(L.resetLayout,()=>{c={},q(),j()});w.hidden=!0,T.append(h,w);function j(){x({type:"portfolio-arcade:layout",layout:{positions:c}})}function z(){c={},q(),j()}function q(){const n=p.getBoundingClientRect(),t=F.getScreenCTM()?.inverse();if(!t)return;const a=i=>new DOMPoint(n.left+i[0]*n.width,n.top+i[1]*n.height);if(f.forEach((i,d)=>{const g=c[i.name],v=g&&a(g).matrixTransform(t),[A,E]=v?[v.x,v.y]:_[d],o=`translate(${A-i.x} ${E-i.y})`;i.circle.setAttribute("transform",o),i.label.setAttribute("transform",o)}),m.style.translate="",c.directions){const i=a(c.directions),d=m.getBoundingClientRect();m.style.translate=`${i.x-d.left-d.width/2}px ${i.y-d.top-d.height/2}px`}}let e;p.addEventListener("pointerdown",n=>{if(w.hidden||e||n.button!==0)return;const t=f.find(d=>n.target===d.circle||n.target===d.label),a=t?.circle??(m.contains(n.target)?m:null);if(!a)return;n.preventDefault(),n.stopImmediatePropagation();const i=a.getBoundingClientRect();e={id:n.pointerId,name:t?.name??"directions",x:n.clientX-(i.left+i.width/2),y:n.clientY-(i.top+i.height/2),halfWidth:i.width/2,halfHeight:i.height/2},p.setPointerCapture(e.id)},!0),p.addEventListener("pointermove",n=>{if(w.hidden||n.pointerId!==e?.id)return;n.stopImmediatePropagation();const t=p.getBoundingClientRect(),a=T.getBoundingClientRect().bottom-t.top,i=(v,A,E)=>Math.min(Math.max(v,A),E),d=i(n.clientX-e.x-t.left,e.halfWidth,t.width-e.halfWidth),g=i(n.clientY-e.y-t.top,a+e.halfHeight,t.height-e.halfHeight);c[e.name]=[d/t.width,g/t.height],q()},!0);const P=n=>{n.pointerId===e?.id&&(n.stopImmediatePropagation(),e=void 0,j())};p.addEventListener("pointerup",P,!0),p.addEventListener("pointercancel",P,!0);let b={w:window.innerWidth,h:window.innerHeight},y=!1;screen.orientation?.addEventListener&&screen.orientation.addEventListener("change",()=>{y=!0}),window.addEventListener("resize",()=>{const n=window.innerWidth,t=window.innerHeight,a=b.w<b.h,i=n>t,d=Math.abs(n-b.w)>=120&&Math.abs(t-b.h)>=80||Math.abs(n-b.w)>=240;if(Object.keys(c).length>0&&a&&i&&(y||d)){y=!1,b={w:n,h:t},z();return}y=!1,b={w:n,h:t},q()}),q()}function G(T,L,u,B,p,F){const m=document.documentElement;if(m.dataset.portfolioArcade="",m.dataset.arcadeControls="",!document.getElementById("portfolio-arcade-style")){const e=document.createElement("style");e.id="portfolio-arcade-style",e.textContent=T,document.head.append(e)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let i=function(o){let s=P.get(o);return s||(s=o.createGain(),s.gain.value=t(),n.call(s,o.destination),P.set(o,s),b.add(o)),s},d=function(){if(e.paused||e.muted||e.volume<=0)return;b.forEach(s=>{s.state==="suspended"&&s.resume?.().catch(()=>{})});const o=globalThis.pxsim?.AudioContextManager?.context?.();o&&o.state==="suspended"&&o.resume?.().catch(()=>{})},g=function(){b.forEach(s=>{s.state==="running"&&s.suspend?.().catch(()=>{})});const o=globalThis.pxsim?.AudioContextManager?.context?.();o&&o.state==="running"&&o.suspend?.().catch(()=>{})},v=function(o){e.paused=!!o,e.paused?g():d()},A=function(){const o=globalThis.pxsim;for(const s of[...y]){try{o?.music?._sequencerStop?.(s)}catch{}try{o?.music?._sequencerDispose?.(s)}catch{}}y.clear();try{o?.music?.stopPlaying?.()}catch{}try{o?.codal?.music?.__stopSoundExpressions?.()}catch{}try{o?.AudioContextManager?.stopAll?.()}catch{}try{o?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},E=function(o,s){typeof o=="number"&&Number.isFinite(o)&&(e.volume=Math.max(0,Math.min(1,o))),typeof s=="boolean"&&(e.muted=s);const k=t();b.forEach(M=>{const S=P.get(M);S&&S.gain.setTargetAtTime(k,M.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(e.muted||e.volume<=0),!e.paused&&k>0&&d()};var C=i,h=d,w=g,j=v,z=A,q=E;const e={volume:.8,muted:!1,paused:!1},P=new WeakMap,b=new Set,y=new Set,n=globalThis.AudioNode?.prototype?.connect,t=()=>e.muted?0:Math.max(0,Math.min(1,e.volume)),a=globalThis.pxsim?.music;if(a&&!a.__portfolioSequencerPatched){if(a.__portfolioSequencerPatched=!0,typeof a._createSequencer=="function"){const o=a._createSequencer;a._createSequencer=function(...s){const k=o.apply(this,s);return y.add(k),k}}if(typeof a._sequencerDispose=="function"){const o=a._sequencerDispose;a._sequencerDispose=function(s,...k){return y.delete(s),o.call(this,s,...k)}}}n&&(globalThis.AudioNode.prototype.connect=function(s,...k){const M=this?.context;if(M&&s===M.destination){const S=i(M);if(this!==S)return n.call(this,S,...k),s}return n.call(this,s,...k)}),globalThis.addEventListener("message",o=>{o.origin===u&&o.data?.type==="portfolio-arcade:audio"&&E(o.data.volume,o.data.muted)}),globalThis.addEventListener("pointerdown",d,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",d,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:E,setPaused:v,suspendContexts:g,stopAllAudio:A,state:e}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(p?.volume??.8,!!p?.muted);const f=document.querySelector(".game-sys-button-group");F(f,L,u,B);const _=f.querySelector(".game-reset-button");let c=f.querySelector(".game-pause-button");c||(c=document.createElement("button"),c.type="button",c.className="game-sys-button game-pause-button no-select",f.prepend(c)),_.title=L.reset;const x=e=>{c.textContent=e?L.resume:L.pause,c.setAttribute("aria-pressed",String(e))};x(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),x(!1)},_&&!_.dataset.portfolioAudioReset&&(_.dataset.portfolioAudioReset="1",_.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),c.onclick=()=>{const e=globalThis.pxsim?.runtime;!e?.running||e.dead||(e.pausedOnBreakpoint?(e.resumeAllPausedScheduled(),e.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(e.pauseScheduled(),e.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),x(e.pausedOnBreakpoint))}}class K extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const L=this.lifecycle=new AbortController,{signal:u}=L,B=this.querySelector("[data-start]"),p=this.querySelector("[data-screen]"),F=this.querySelector("[data-status]"),m=H(document.documentElement.lang.startsWith("zh")),f=this.querySelector("[data-fullscreen]"),_=this.querySelector("[data-back]"),c=this.querySelector("[data-audio]"),x=this.querySelector("[data-audio-toggle]"),C=this.querySelector("[data-audio-popover-mute]"),h=this.querySelector("[data-volume]"),w=this.querySelector("[data-volume-value]"),j=()=>{const r=document.referrer?new URL(document.referrer):null,l=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");r?.origin===location.origin&&history.length>1?history.back():location.assign(l)};_.addEventListener("click",j,{signal:u});const z=()=>{const r=document.fullscreenElement===this||document.webkitFullscreenElement===this;f.textContent=r?m.exitFullscreen:m.fullscreen,f.setAttribute("aria-pressed",String(r))},q=this.requestFullscreen||this.webkitRequestFullscreen;f.disabled=!q||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,f.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await q.call(this)}catch(r){console.warn("Fullscreen unavailable",r)}z(),a?.focus()},{signal:u}),document.addEventListener("fullscreenchange",z,{signal:u}),document.addEventListener("webkitfullscreenchange",z,{signal:u});const e="portfolio-arcade:"+this.dataset.game,P="portfolio-arcade-layout",b="portfolio-arcade-audio",y=Object.create(null);let n=null;const t={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(y,JSON.parse(localStorage.getItem(e))),n=JSON.parse(localStorage.getItem(P));const r=JSON.parse(localStorage.getItem(b));if(r&&typeof r.volume=="number"&&Number.isFinite(r.volume)){const l=Math.max(.05,Math.min(1,r.volume));t.volume=l,t.lastVolume=l}}catch{}let a,i,d,g,v,A;const E=r=>a?.contentWindow?.postMessage(r,g.origin),o=r=>{F.textContent=r,F.hidden=!r},s=()=>window.matchMedia("(max-width: 639px)").matches,k=()=>{try{localStorage.setItem(b,JSON.stringify({volume:t.lastVolume}))}catch{}},M=()=>{if(!a||!g)return;const r=t.muted||t.volume<=0;E({type:"mute",mute:r}),E({type:"portfolio-arcade:audio",volume:t.volume,muted:r})},S=()=>{if(!c)return;const r=t.muted||t.volume<=0,l=r?0:Math.round(t.volume*100),I=r?"muted":l<=50?"low":"high",N=r?m.unmute:m.mute;if(c.dataset.audioState=I,h&&(h.value=String(l),h.setAttribute("aria-label",m.volume),h.setAttribute("aria-valuetext",l+"%")),w&&(w.textContent=l+"%"),x){const D=s(),J=D?m.soundControls:N;x.title=J,x.setAttribute("aria-label",J),x.setAttribute("aria-pressed",String(D?c.classList.contains("is-open"):r))}C&&(C.title=N,C.setAttribute("aria-label",N),C.setAttribute("aria-pressed",String(r)))},R=()=>{t.muted||t.volume<=0?(t.muted=!1,t.volume<=0&&(t.volume=t.lastVolume||.8)):t.muted=!0,S(),M()};x&&x.addEventListener("click",()=>{s()?(c.classList.toggle("is-open"),S()):(R(),a?.focus())},{signal:u}),C&&C.addEventListener("click",()=>{R()},{signal:u}),h&&(h.addEventListener("input",()=>{const r=Math.max(0,Math.min(100,Number(h.value)||0));t.volume=r/100,r>0?(t.muted=!1,t.lastVolume=t.volume,k()):t.muted=!0,S(),M()},{signal:u}),h.addEventListener("change",()=>{a?.focus()},{signal:u})),document.addEventListener("pointerdown",r=>{c?.classList.contains("is-open")&&!c.contains(r.target)&&(c.classList.remove("is-open"),S())},{signal:u}),window.addEventListener("resize",()=>{!s()&&c?.classList.contains("is-open")&&c.classList.remove("is-open"),S()},{signal:u}),S();function O(){const r={volume:t.volume,muted:t.muted||t.volume<=0},l=[U,m,location.origin,n,r].map(I=>JSON.stringify(I)).join(",");E({type:"run",mute:r.muted,code:"(function(context) { ("+G.toString()+")("+l+", "+$.toString()+"); const factory = "+d+`
; return factory(context); })`,cdnUrl:i.cdnUrl,version:i.target,options:{theme:"green",player:""},storedState:y,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+e})}function V(){clearTimeout(A),v?.abort(),a?.remove(),a=void 0,B.textContent=m.retry,B.hidden=!1,o(m.error)}const W=async()=>{B.hidden=!0,o(m.loading),v=new AbortController,A=setTimeout(V,25e3);try{const r=await fetch(this.dataset.build,{signal:v.signal});if(!r.ok)throw new Error("Missing compiled game");const l=await r.text(),I=l.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!I)throw new Error("Missing MakeCode metadata");if(i=JSON.parse(I[1]),g=new URL(i.simUrl),g.origin!=="https://trg-arcade.userpxt.io")throw new Error("Unexpected MakeCode origin");g.searchParams.set("noExtraPadding","1"),d=l,a=document.createElement("iframe"),a.title=this.dataset.title,a.allow="autoplay; gamepad; fullscreen 'none'",a.sandbox="allow-scripts allow-same-origin",a.setAttribute("allowtransparency","true"),a.style.colorScheme="normal",a.style.background="transparent",a.style.opacity="0",a.style.transition="opacity 180ms ease",a.src=g.href,p.replaceChildren(a)}catch(r){!u.aborted&&r.name!=="AbortError"&&V()}};B.addEventListener("click",W,{signal:u}),window.addEventListener("message",r=>{if(!a||r.source!==a.contentWindow||r.origin!==g.origin)return;const l=r.data;if(l?.type==="ready")O();else if(l?.type==="status"&&l.state==="running")clearTimeout(A),o(""),a.style.opacity="1",M(),a.focus();else if(l?.type==="simulator"&&l.command==="restart")O();else if(l?.type==="portfolio-arcade:layout"){n=l.layout;try{localStorage.setItem(P,JSON.stringify(n))}catch{}}else if(l?.type==="portfolio-arcade:back")j();else if(l?.type==="simulator"&&l.command==="setstate"){l.stateValue==null?delete y[l.stateKey]:y[l.stateKey]=l.stateValue;try{localStorage.setItem(e,JSON.stringify(y))}catch{}}},{signal:u}),u.addEventListener("abort",()=>{clearTimeout(A),v?.abort(),a?.remove()},{once:!0}),W()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",K);
