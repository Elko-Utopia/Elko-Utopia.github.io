const W=`html[data-portfolio-arcade] {
  --bar: 0px;
  --gap: 8px;
  --screen-width: min(100vw, calc(100vh * 4 / 3));
  color-scheme: normal;
  background: transparent;
}

html[data-portfolio-arcade] body,
html[data-portfolio-arcade] body #wrap {
  background: transparent;
}

html[data-arcade-controls] {
  --bar: 46px;
  --gap: 8px;
  --control-size: clamp(48px, min(28vw, 24vh), 240px);
  --avail-h: max(80px, calc(100vh - var(--bar) - var(--control-size) - 2 * var(--gap)));
  --screen-width: min(100vw, calc(var(--avail-h) * 4 / 3));
}

html[data-portfolio-arcade] body #wrap .game-player {
  display: grid;
  grid-template: var(--bar) minmax(0, 1fr) / minmax(0, 1fr);
  grid-template-areas: "top" "screen";
  place-items: center;
  row-gap: 0;
  column-gap: 0;
  position: relative;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  min-width: 0;
  min-height: 0;
  border: 0;
  background: transparent;
}

html[data-portfolio-arcade] body #wrap .game-embed {
  grid-area: screen;
  position: static;
  left: auto;
  top: auto;
  right: auto;
  bottom: auto;
  transform: none;
  display: block;
  box-sizing: border-box;
  width: var(--screen-width);
  height: calc(var(--screen-width) * 3 / 4);
  max-width: 100%;
  max-height: 100%;
  min-width: 0;
  min-height: 0;
  aspect-ratio: 4 / 3;
  clip-path: none;
  border-radius: 0;
  overflow: hidden;
  margin: 0;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #000;
}

html[data-portfolio-arcade] body #wrap #game-screen {
  position: static;
  box-sizing: border-box;
  height: 100%;
  width: 100%;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  object-fit: fill;
  object-position: center;
  image-rendering: pixelated;
  background: #000;
}

html[data-portfolio-arcade] body #wrap :is(.game-player-background, .game-player-msft, .game-joystick, .game-buttons, .game-sys-button-group) {
  display: none;
}

html[data-arcade-controls] body #wrap .game-sys-button-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  position: absolute;
  z-index: 21;
  flex-direction: row;
  gap: 6px;
  top: max(10px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  bottom: auto;
  right: auto;
  width: auto;
  max-width: none;
  height: auto;
  margin: 0;
}

html[data-portfolio-arcade] body #safari-mute-button-outer,
html[data-arcade-controls] body #wrap .game-menu-button {
  display: none;
}

html[data-arcade-controls] body #wrap .game-sys-button {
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
  cursor: pointer;
  font-family: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-layout-edit {
  display: grid;
  place-items: center;
  padding: 0;
}

html[data-arcade-controls] body #wrap .game-sys-button[hidden],
html[data-arcade-controls] body #wrap .arcade-edit-bar[hidden] {
  display: none;
}

html[data-arcade-controls] body #wrap .arcade-layout-edit::before {
  content: '';
  display: block;
  width: 0.85em;
  height: 0.25em;
  background: currentColor;
  clip-path: polygon(0 50%, 22% 0, 100% 0, 100% 100%, 22% 100%);
  transform: rotate(-45deg);
}

/* Edit mode toolbar: clear primary "Done & Save", neutral "Cancel", separated two-step "Reset default" */
html[data-arcade-controls] body #wrap .arcade-editing {
  --edit-accent: #4f8bff;
  --edit-danger: #ef4444;
  --sim-button-stroke: var(--edit-accent);
}

html[data-arcade-controls] body #wrap .arcade-editing::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid var(--edit-accent);
  pointer-events: none;
  z-index: 20;
}

html[data-arcade-controls] body #wrap .arcade-editing :is(.game-pause-button, .game-reset-button, .arcade-layout-edit) {
  display: none;
}

html[data-arcade-controls] body #wrap .arcade-edit-bar {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-edit-done {
  background: #2563eb;
  border-color: rgba(147, 197, 253, 0.5);
  color: #ffffff;
  font-weight: 600;
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-edit-done:hover {
  background: #1d4ed8;
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-edit-cancel:hover {
  background: rgba(42, 47, 56, 0.96);
}

html[data-arcade-controls] body #wrap .arcade-edit-sep {
  display: inline-block;
  flex-shrink: 0;
  width: 1px;
  height: 20px;
  margin-inline: 6px;
  background: rgba(255, 255, 255, 0.24);
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-edit-reset {
  background: rgba(26, 29, 34, 0.65);
  border-color: rgba(255, 255, 255, 0.12);
  color: rgba(238, 242, 248, 0.72);
  font-size: 12.5px;
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-edit-reset:hover {
  color: #fca5a5;
  border-color: rgba(239, 68, 68, 0.45);
}

html[data-arcade-controls] body #wrap .game-sys-button.arcade-edit-reset[data-confirm='1'] {
  background: rgba(220, 38, 38, 0.92);
  border-color: rgba(254, 202, 202, 0.65);
  color: #ffffff;
  font-weight: 600;
}

html[data-arcade-controls] body #wrap .arcade-editing :is(.button-a, .button-b, .game-joystick) {
  cursor: grab;
}

html[data-arcade-controls] body #wrap .game-player {
  grid-template: var(--bar) minmax(0, 1fr) calc(var(--control-size) + var(--gap) * 2) / minmax(0, 1fr) minmax(0, 1fr);
  grid-template-areas: "top top" "screen screen" "directions actions";
}

html[data-arcade-controls] body #wrap :is(.game-joystick, .game-buttons) {
  display: block;
  position: static;
  left: auto;
  top: auto;
  right: auto;
  bottom: auto;
  inset: auto;
  transform: none;
  width: var(--control-size);
  height: var(--control-size);
  max-width: none;
  max-height: none;
  min-width: 0;
  min-height: 0;
  margin: 0;
  opacity: 1;
  touch-action: none;
}

html[data-arcade-controls] body #wrap .game-joystick {
  grid-area: directions;
  border-radius: 50%;
  -webkit-mask-image: radial-gradient(circle closest-side, #000 99%, transparent);
  mask-image: radial-gradient(circle closest-side, #000 99%, transparent);
  z-index: 2;
  pointer-events: auto;
}

html[data-arcade-controls] body #wrap :is(.game-joystick, .game-joystick-svg) {
  background: transparent;
  -webkit-tap-highlight-color: transparent;
}

html[data-arcade-controls] body #wrap .game-joystick * {
  -webkit-tap-highlight-color: transparent;
}

html[data-arcade-controls] body #wrap .game-buttons {
  grid-area: actions;
  overflow: visible;
  pointer-events: none;
  z-index: 3;
}

html[data-arcade-controls] body #wrap .game-button-svg {
  overflow: visible;
  pointer-events: none;
}

html[data-arcade-controls] body #wrap .game-button-svg circle {
  pointer-events: auto;
  fill: rgba(24, 27, 32, 0.86);
  stroke: rgba(255, 255, 255, 0.24);
  stroke-width: 2px;
  transition: fill 120ms ease, stroke 120ms ease;
}

html[data-arcade-controls] body #wrap .game-button-svg circle:is(.pressed, :active) {
  fill: rgba(110, 136, 255, 0.28);
  stroke: #6e88ff;
}

html[data-arcade-controls] body #wrap .game-button-svg text {
  pointer-events: none;
  fill: #f1f5f9;
  font-family: 'JetBrains Mono', 'Inter', sans-serif;
  font-weight: 600;
}

html[data-arcade-controls] body #wrap .game-joystick-svg > circle:first-of-type {
  fill: rgba(24, 27, 32, 0.78);
  stroke: rgba(255, 255, 255, 0.2);
  stroke-width: 2px;
}

html[data-arcade-controls] body #wrap .game-joystick-svg :is(circle:not(:first-of-type), path, rect) {
  fill: rgba(42, 47, 56, 0.92);
  stroke: rgba(255, 255, 255, 0.28);
  stroke-width: 1.75px;
}

html[data-arcade-controls] body #wrap .arcade-editing .game-button-svg circle,
html[data-arcade-controls] body #wrap .arcade-editing .game-joystick-svg circle {
  stroke: #4f8bff;
}

html[data-arcade-controls] body #wrap :is(.game-joystick-svg, .game-button-svg) {
  width: 100%;
  height: 100%;
}

/* Right-side page controls live in the host, outside the simulator iframe. */
@media (max-width: 639px) {
  html[data-arcade-controls]:has(.arcade-editing) {
    --bar: 86px;
  }
  html[data-arcade-controls] body #wrap .game-sys-button-group {
    max-width: calc(100% - 176px);
  }
}
@media (max-width: 520px) {
  html[data-arcade-controls] {
    --bar: 86px;
  }
}

/* Only switch to side rails when viewport is meaningfully wider than 4:3 and >= 640px wide */
@media (min-aspect-ratio: 135/100) and (min-width: 640px) {
  html[data-arcade-controls] {
    --control-size: clamp(56px, min(15vw, 32vh), 240px);
    --rail: calc(max(112px, var(--control-size)) + 16px);
    --screen-width: min(calc(100vw - 2 * var(--rail) - 16px), calc((100vh - var(--bar) - var(--gap)) * 4 / 3));
  }
  html[data-arcade-controls] body #wrap .game-player {
    grid-template: var(--bar) minmax(0, 1fr) / var(--rail) minmax(0, 1fr) var(--rail);
    grid-template-areas: "top top top" "directions screen actions";
    column-gap: 8px;
  }
}
`;function H(F){return F?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",editLayout:"编辑按键位置",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function $(F,w,p,q){if(F.querySelector(".arcade-layout-edit"))return;const h=F.closest(".game-player"),D=h.querySelector(".game-button-svg"),g=h.querySelector(".game-joystick"),x=["a","b"].map(e=>{const r=D.querySelector(".button-"+e),s=D.querySelector(".label-"+e);return{name:e,circle:r,label:s,x:r.cx.baseVal.value,y:r.cy.baseVal.value}}),N=x.map((e,r)=>[x[1-r].x,x[1-r].y]),m=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)"),C=()=>m.matches?"wide":"stacked",A=e=>{const r={};if(!e||typeof e!="object")return r;for(const s of["a","b","directions"])Array.isArray(e[s])&&e[s].length===2&&Number.isFinite(e[s][0])&&Number.isFinite(e[s][1])&&(r[s]=[e[s][0],e[s][1]]);return r};let f={wide:{},stacked:{}};q&&q.version===2&&q.modes&&(f.wide=A(q.modes.wide),f.stacked=A(q.modes.stacked));let _=C(),b=f[_],v=!1,B=null,a=null,u;const z=e=>parent.postMessage(e,p);function k(e,r,s){const d=document.createElement("button");return d.type="button",d.className="game-sys-button no-select"+(s?" "+s:""),d.textContent=e,d.onclick=r,d}function E(){a&&(clearTimeout(a),a=null),S.dataset.confirm="0",S.textContent=w.resetLayout}function l(){f[_]=A(b),z({type:"portfolio-arcade:layout",layout:{version:2,modes:f}})}function o(e){v=!!e,E(),!v&&u&&(h.hasPointerCapture(u.id)&&h.releasePointerCapture(u.id),u=void 0),M.setAttribute("aria-expanded",String(v)),y.hidden=!v,h.classList.toggle("arcade-editing",v)}const M=k("",()=>{v||(B=A(b),o(!0))},"arcade-layout-edit");M.title=w.editLayout,M.setAttribute("aria-label",w.editLayout),M.setAttribute("aria-expanded","false");const y=document.createElement("div");y.className="arcade-edit-bar",y.hidden=!0,y.setAttribute("role","region"),y.setAttribute("aria-label",w.editLayout);const T=k("✓ "+w.doneLayout,()=>{B=null,l(),o(!1)},"arcade-edit-done"),R=k(w.cancelLayout,()=>{B&&(b=A(B),f[_]=b,n()),B=null,o(!1)},"arcade-edit-cancel"),P=document.createElement("span");P.className="arcade-edit-sep",P.setAttribute("aria-hidden","true");const S=k(w.resetLayout,()=>{if(S.dataset.confirm!=="1"){S.dataset.confirm="1",S.textContent=w.confirmResetLayout,a&&clearTimeout(a),a=setTimeout(E,3500);return}E(),b={},f[_]=b,n(),l()},"arcade-edit-reset");S.dataset.confirm="0",y.append(T,R,P,S),F.append(M,y);function n(){const e=h.getBoundingClientRect(),r=D.getScreenCTM()?.inverse();if(!r)return;const s=d=>new DOMPoint(e.left+d[0]*e.width,e.top+d[1]*e.height);if(x.forEach((d,L)=>{const V=b[d.name],O=V&&s(V).matrixTransform(r),[t,c]=O?[O.x,O.y]:N[L],I=`translate(${t-d.x} ${c-d.y})`;d.circle.setAttribute("transform",I),d.label.setAttribute("transform",I)}),g.style.translate="",b.directions){const d=s(b.directions),L=g.getBoundingClientRect();g.style.translate=`${d.x-L.left-L.width/2}px ${d.y-L.top-L.height/2}px`}}h.addEventListener("pointerdown",e=>{if(!v||u||e.button!==0)return;const r=x.find(L=>e.target===L.circle||e.target===L.label),s=r?.circle??(g.contains(e.target)?g:null);if(!s)return;E(),e.preventDefault(),e.stopImmediatePropagation();const d=s.getBoundingClientRect();u={id:e.pointerId,name:r?.name??"directions",x:e.clientX-(d.left+d.width/2),y:e.clientY-(d.top+d.height/2),halfWidth:d.width/2,halfHeight:d.height/2},h.setPointerCapture(u.id)},!0),h.addEventListener("pointermove",e=>{if(!v||e.pointerId!==u?.id)return;e.stopImmediatePropagation();const r=h.getBoundingClientRect(),s=F.getBoundingClientRect().bottom-r.top,d=(O,t,c)=>Math.min(Math.max(O,t),c),L=d(e.clientX-u.x-r.left,u.halfWidth,r.width-u.halfWidth),V=d(e.clientY-u.y-r.top,s+u.halfHeight,r.height-u.halfHeight);b[u.name]=[L/r.width,V/r.height],n()},!0);const i=e=>{e.pointerId===u?.id&&(e.stopImmediatePropagation(),u=void 0,l())};h.addEventListener("pointerup",i,!0),h.addEventListener("pointercancel",i,!0),window.addEventListener("keydown",e=>{v&&(e.key==="Escape"?(e.preventDefault(),R.click()):e.key==="Enter"&&(e.preventDefault(),T.click()))}),window.addEventListener("resize",()=>{const e=C();e!==_&&(v&&(B&&(b=A(B),f[_]=b),B=null,o(!1)),_=e,b=f[_]),n()}),n()}function G(F,w,p,q,h,D){const g=document.documentElement;if(g.dataset.portfolioArcade="",g.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const a=document.createElement("style");a.id="portfolio-arcade-style",a.textContent=F,document.head.append(a)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let M=function(n){let i=u.get(n);return i||(i=n.createGain(),i.gain.value=l(),E.call(i,n.destination),u.set(n,i),z.add(n)),i},y=function(){if(a.paused||a.muted||a.volume<=0)return;z.forEach(i=>{i.state==="suspended"&&i.resume?.().catch(()=>{})});const n=globalThis.pxsim?.AudioContextManager?.context?.();n&&n.state==="suspended"&&n.resume?.().catch(()=>{})},T=function(){z.forEach(i=>{i.state==="running"&&i.suspend?.().catch(()=>{})});const n=globalThis.pxsim?.AudioContextManager?.context?.();n&&n.state==="running"&&n.suspend?.().catch(()=>{})},R=function(n){a.paused=!!n,a.paused?T():y()},P=function(){const n=globalThis.pxsim;for(const i of[...k]){try{n?.music?._sequencerStop?.(i)}catch{}try{n?.music?._sequencerDispose?.(i)}catch{}}k.clear();try{n?.music?.stopPlaying?.()}catch{}try{n?.codal?.music?.__stopSoundExpressions?.()}catch{}try{n?.AudioContextManager?.stopAll?.()}catch{}try{n?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},S=function(n,i){typeof n=="number"&&Number.isFinite(n)&&(a.volume=Math.max(0,Math.min(1,n))),typeof i=="boolean"&&(a.muted=i);const e=l();z.forEach(r=>{const s=u.get(r);s&&s.gain.setTargetAtTime(e,r.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(a.muted||a.volume<=0),!a.paused&&e>0&&y()};var A=M,f=y,_=T,b=R,v=P,B=S;const a={volume:.8,muted:!1,paused:!1},u=new WeakMap,z=new Set,k=new Set,E=globalThis.AudioNode?.prototype?.connect,l=()=>a.muted?0:Math.max(0,Math.min(1,a.volume)),o=globalThis.pxsim?.music;if(o&&!o.__portfolioSequencerPatched){if(o.__portfolioSequencerPatched=!0,typeof o._createSequencer=="function"){const n=o._createSequencer;o._createSequencer=function(...i){const e=n.apply(this,i);return k.add(e),e}}if(typeof o._sequencerDispose=="function"){const n=o._sequencerDispose;o._sequencerDispose=function(i,...e){return k.delete(i),n.call(this,i,...e)}}}E&&(globalThis.AudioNode.prototype.connect=function(i,...e){const r=this?.context;if(r&&i===r.destination){const s=M(r);if(this!==s)return E.call(this,s,...e),i}return E.call(this,i,...e)}),globalThis.addEventListener("message",n=>{n.origin===p&&n.data?.type==="portfolio-arcade:audio"&&S(n.data.volume,n.data.muted)}),globalThis.addEventListener("pointerdown",y,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",y,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:S,setPaused:R,suspendContexts:T,stopAllAudio:P,state:a}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(h?.volume??.8,!!h?.muted);const x=document.querySelector(".game-sys-button-group");D(x,w,p,q);const N=x.querySelector(".game-reset-button");let m=x.querySelector(".game-pause-button");m||(m=document.createElement("button"),m.type="button",m.className="game-sys-button game-pause-button no-select",x.prepend(m)),N.title=w.reset;const C=a=>{m.textContent=a?w.resume:w.pause,m.setAttribute("aria-pressed",String(a))};C(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),C(!1)},N&&!N.dataset.portfolioAudioReset&&(N.dataset.portfolioAudioReset="1",N.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),m.onclick=()=>{const a=globalThis.pxsim?.runtime;!a?.running||a.dead||(a.pausedOnBreakpoint?(a.resumeAllPausedScheduled(),a.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(a.pauseScheduled(),a.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),C(a.pausedOnBreakpoint))}}class K extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const w=this.lifecycle=new AbortController,{signal:p}=w,q=this.querySelector("[data-start]"),h=this.querySelector("[data-screen]"),D=this.querySelector("[data-status]"),g=H(document.documentElement.lang.startsWith("zh")),x=this.querySelector("[data-fullscreen]"),N=this.querySelector("[data-back]"),m=this.querySelector("[data-audio]"),C=this.querySelector("[data-audio-toggle]"),A=this.querySelector("[data-audio-popover-mute]"),f=this.querySelector("[data-volume]"),_=this.querySelector("[data-volume-value]"),b=()=>{const t=document.referrer?new URL(document.referrer):null,c=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");t?.origin===location.origin&&history.length>1?history.back():location.assign(c)};N.addEventListener("click",b,{signal:p});const v=()=>{const t=document.fullscreenElement===this||document.webkitFullscreenElement===this;x.textContent=t?g.exitFullscreen:g.fullscreen,x.setAttribute("aria-pressed",String(t))},B=this.requestFullscreen||this.webkitRequestFullscreen;x.disabled=!B||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,x.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await B.call(this)}catch(t){console.warn("Fullscreen unavailable",t)}v(),o?.focus()},{signal:p}),document.addEventListener("fullscreenchange",v,{signal:p}),document.addEventListener("webkitfullscreenchange",v,{signal:p});const a="portfolio-arcade:"+this.dataset.game,u="portfolio-arcade-layout",z="portfolio-arcade-audio",k=Object.create(null);let E=null;const l={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(k,JSON.parse(localStorage.getItem(a))),E=JSON.parse(localStorage.getItem(u));const t=JSON.parse(localStorage.getItem(z));if(t&&typeof t.volume=="number"&&Number.isFinite(t.volume)){const c=Math.max(.05,Math.min(1,t.volume));l.volume=c,l.lastVolume=c}}catch{}let o,M,y,T,R,P;const S=t=>o?.contentWindow?.postMessage(t,T.origin),n=t=>{D.textContent=t,D.hidden=!t},i=()=>window.matchMedia("(max-width: 639px)").matches,e=()=>{try{localStorage.setItem(z,JSON.stringify({volume:l.lastVolume}))}catch{}},r=()=>{if(!o||!T)return;const t=l.muted||l.volume<=0;S({type:"mute",mute:t}),S({type:"portfolio-arcade:audio",volume:l.volume,muted:t})},s=()=>{if(!m)return;const t=l.muted||l.volume<=0,c=t?0:Math.round(l.volume*100),I=t?"muted":c<=50?"low":"high",j=t?g.unmute:g.mute;if(m.dataset.audioState=I,f&&(f.value=String(c),f.setAttribute("aria-label",g.volume),f.setAttribute("aria-valuetext",c+"%")),_&&(_.textContent=c+"%"),C){const J=i(),U=J?g.soundControls:j;C.title=U,C.setAttribute("aria-label",U),C.setAttribute("aria-pressed",String(J?m.classList.contains("is-open"):t))}A&&(A.title=j,A.setAttribute("aria-label",j),A.setAttribute("aria-pressed",String(t)))},d=()=>{l.muted||l.volume<=0?(l.muted=!1,l.volume<=0&&(l.volume=l.lastVolume||.8)):l.muted=!0,s(),r()};C&&C.addEventListener("click",()=>{i()?(m.classList.toggle("is-open"),s()):(d(),o?.focus())},{signal:p}),A&&A.addEventListener("click",()=>{d()},{signal:p}),f&&(f.addEventListener("input",()=>{const t=Math.max(0,Math.min(100,Number(f.value)||0));l.volume=t/100,t>0?(l.muted=!1,l.lastVolume=l.volume,e()):l.muted=!0,s(),r()},{signal:p}),f.addEventListener("change",()=>{o?.focus()},{signal:p})),document.addEventListener("pointerdown",t=>{m?.classList.contains("is-open")&&!m.contains(t.target)&&(m.classList.remove("is-open"),s())},{signal:p}),window.addEventListener("resize",()=>{!i()&&m?.classList.contains("is-open")&&m.classList.remove("is-open"),s()},{signal:p}),s();function L(){const t={volume:l.volume,muted:l.muted||l.volume<=0},c=[W,g,location.origin,E,t].map(I=>JSON.stringify(I)).join(",");S({type:"run",mute:t.muted,code:"(function(context) { ("+G.toString()+")("+c+", "+$.toString()+"); const factory = "+y+`
; return factory(context); })`,cdnUrl:M.cdnUrl,version:M.target,options:{theme:"green",player:""},storedState:k,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+a})}function V(){clearTimeout(P),R?.abort(),o?.remove(),o=void 0,q.textContent=g.retry,q.hidden=!1,n(g.error)}const O=async()=>{q.hidden=!0,n(g.loading),R=new AbortController,P=setTimeout(V,25e3);try{const t=await fetch(this.dataset.build,{signal:R.signal});if(!t.ok)throw new Error("Missing compiled game");const c=await t.text(),I=c.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!I)throw new Error("Missing MakeCode metadata");if(M=JSON.parse(I[1]),T=new URL(M.simUrl),T.origin!=="https://trg-arcade.userpxt.io")throw new Error("Unexpected MakeCode origin");y=c,o=document.createElement("iframe"),o.title=this.dataset.title,o.allow="autoplay; gamepad; fullscreen 'none'",o.sandbox="allow-scripts allow-same-origin",o.setAttribute("allowtransparency","true"),o.style.colorScheme="normal",o.style.background="transparent",o.style.opacity="0",o.style.transition="opacity 180ms ease",o.src=T.href,h.replaceChildren(o)}catch(t){!p.aborted&&t.name!=="AbortError"&&V()}};q.addEventListener("click",O,{signal:p}),window.addEventListener("message",t=>{if(!o||t.source!==o.contentWindow||t.origin!==T.origin)return;const c=t.data;if(c?.type==="ready")L();else if(c?.type==="status"&&c.state==="running")clearTimeout(P),n(""),o.style.opacity="1",r(),o.focus();else if(c?.type==="simulator"&&c.command==="restart")L();else if(c?.type==="portfolio-arcade:layout"){E=c.layout;try{localStorage.setItem(u,JSON.stringify(E))}catch{}}else if(c?.type==="portfolio-arcade:back")b();else if(c?.type==="simulator"&&c.command==="setstate"){c.stateValue==null?delete k[c.stateKey]:k[c.stateKey]=c.stateValue;try{localStorage.setItem(a,JSON.stringify(k))}catch{}}},{signal:p}),p.addEventListener("abort",()=>{clearTimeout(P),R?.abort(),o?.remove()},{once:!0}),O()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",K);
