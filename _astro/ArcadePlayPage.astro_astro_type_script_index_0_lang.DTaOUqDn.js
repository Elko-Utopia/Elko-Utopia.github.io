const $=`html[data-portfolio-arcade] {
  --vh-full: 100vh;
  --bar: 0px;
  --gap: 8px;
  --screen-width: min(100vw, calc(var(--vh-full) * 4 / 3));
  color-scheme: normal;
  background: transparent;
}

@supports (height: 100dvh) {
  html[data-portfolio-arcade] {
    --vh-full: 100dvh;
  }
}

html[data-portfolio-arcade] body,
html[data-portfolio-arcade] body #wrap {
  background: transparent;
}

html[data-arcade-controls] {
  --bar: 46px;
  --gap: 8px;
  --control-size: clamp(48px, min(28vw, 24vh), 240px);
  --avail-h: max(80px, calc(var(--vh-full) - var(--bar) - var(--control-size) - 2 * var(--gap)));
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
    --screen-width: min(calc(100vw - 2 * var(--rail) - 16px), calc((var(--vh-full) - var(--bar) - var(--gap)) * 4 / 3));
  }
  html[data-arcade-controls] body #wrap .game-player {
    grid-template: var(--bar) minmax(0, 1fr) / var(--rail) minmax(0, 1fr) var(--rail);
    grid-template-areas: "top top top" "directions screen actions";
    column-gap: 8px;
  }
}
`;function G(F){return F?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",editLayout:"编辑按键位置",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function K(F,v,p,q){if(F.querySelector(".arcade-layout-edit"))return;const y=F.closest(".game-player"),I=y.querySelector(".game-button-svg"),g=y.querySelector(".game-joystick"),x=["a","b"].map(e=>{const r=I.querySelector(".button-"+e),d=I.querySelector(".label-"+e);return{name:e,circle:r,label:d,x:r.cx.baseVal.value,y:r.cy.baseVal.value}}),N=x.map((e,r)=>[x[1-r].x,x[1-r].y]),m=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)"),T=()=>m.matches?"wide":"stacked",E=e=>{const r={};if(!e||typeof e!="object")return r;for(const d of["a","b","directions"])Array.isArray(e[d])&&e[d].length===2&&Number.isFinite(e[d][0])&&Number.isFinite(e[d][1])&&(r[d]=[e[d][0],e[d][1]]);return r};let f={wide:{},stacked:{}};q&&q.version===2&&q.modes&&(f.wide=E(q.modes.wide),f.stacked=E(q.modes.stacked));let _=T(),w=f[_],k=!1,B=null,a=null,u;const z=e=>parent.postMessage(e,p);function S(e,r,d){const c=document.createElement("button");return c.type="button",c.className="game-sys-button no-select"+(d?" "+d:""),c.textContent=e,c.onclick=r,c}function L(){a&&(clearTimeout(a),a=null),A.dataset.confirm="0",A.textContent=v.resetLayout}function s(){f[_]=E(w),z({type:"portfolio-arcade:layout",layout:{version:2,modes:f}})}function o(e){k=!!e,L(),!k&&u&&(y.hasPointerCapture(u.id)&&y.releasePointerCapture(u.id),u=void 0),C.setAttribute("aria-expanded",String(k)),h.hidden=!k,y.classList.toggle("arcade-editing",k)}const C=S("",()=>{k||(B=E(w),o(!0))},"arcade-layout-edit");C.title=v.editLayout,C.setAttribute("aria-label",v.editLayout),C.setAttribute("aria-expanded","false");const h=document.createElement("div");h.className="arcade-edit-bar",h.hidden=!0,h.setAttribute("role","region"),h.setAttribute("aria-label",v.editLayout);const M=S("✓ "+v.doneLayout,()=>{B=null,s(),o(!1)},"arcade-edit-done"),R=S(v.cancelLayout,()=>{B&&(w=E(B),f[_]=w,t()),B=null,o(!1)},"arcade-edit-cancel"),P=document.createElement("span");P.className="arcade-edit-sep",P.setAttribute("aria-hidden","true");const A=S(v.resetLayout,()=>{if(A.dataset.confirm!=="1"){A.dataset.confirm="1",A.textContent=v.confirmResetLayout,a&&clearTimeout(a),a=setTimeout(L,3500);return}L(),w={},f[_]=w,t(),s()},"arcade-edit-reset");A.dataset.confirm="0",h.append(M,R,P,A),F.append(C,h);function t(){const e=y.getBoundingClientRect(),r=I.getScreenCTM()?.inverse();if(!r)return;const d=c=>new DOMPoint(e.left+c[0]*e.width,e.top+c[1]*e.height);if(x.forEach((c,b)=>{const O=w[c.name],D=O&&d(O).matrixTransform(r),[V,j]=D?[D.x,D.y]:N[b],n=`translate(${V-c.x} ${j-c.y})`;c.circle.setAttribute("transform",n),c.label.setAttribute("transform",n)}),g.style.translate="",w.directions){const c=d(w.directions),b=g.getBoundingClientRect();g.style.translate=`${c.x-b.left-b.width/2}px ${c.y-b.top-b.height/2}px`}}y.addEventListener("pointerdown",e=>{if(!k||u||e.button!==0)return;const r=x.find(b=>e.target===b.circle||e.target===b.label),d=r?.circle??(g.contains(e.target)?g:null);if(!d)return;L(),e.preventDefault(),e.stopImmediatePropagation();const c=d.getBoundingClientRect();u={id:e.pointerId,name:r?.name??"directions",x:e.clientX-(c.left+c.width/2),y:e.clientY-(c.top+c.height/2),halfWidth:c.width/2,halfHeight:c.height/2},y.setPointerCapture(u.id)},!0),y.addEventListener("pointermove",e=>{if(!k||e.pointerId!==u?.id)return;e.stopImmediatePropagation();const r=y.getBoundingClientRect(),d=F.getBoundingClientRect().bottom-r.top,c=(D,V,j)=>Math.min(Math.max(D,V),j),b=c(e.clientX-u.x-r.left,u.halfWidth,r.width-u.halfWidth),O=c(e.clientY-u.y-r.top,d+u.halfHeight,r.height-u.halfHeight);w[u.name]=[b/r.width,O/r.height],t()},!0);const i=e=>{e.pointerId===u?.id&&(e.stopImmediatePropagation(),u=void 0,s())};y.addEventListener("pointerup",i,!0),y.addEventListener("pointercancel",i,!0),window.addEventListener("keydown",e=>{k&&(e.key==="Escape"?(e.preventDefault(),R.click()):e.key==="Enter"&&(e.preventDefault(),M.click()))}),window.addEventListener("resize",()=>{const e=T();e!==_&&(k&&(B&&(w=E(B),f[_]=w),B=null,o(!1)),_=e,w=f[_]),t()}),t()}function X(F,v,p,q,y,I){const g=document.documentElement;if(g.dataset.portfolioArcade="",g.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const a=document.createElement("style");a.id="portfolio-arcade-style",a.textContent=F,document.head.append(a)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let C=function(t){let i=u.get(t);return i||(i=t.createGain(),i.gain.value=s(),L.call(i,t.destination),u.set(t,i),z.add(t)),i},h=function(){if(a.paused||a.muted||a.volume<=0)return;z.forEach(i=>{i.state==="suspended"&&i.resume?.().catch(()=>{})});const t=globalThis.pxsim?.AudioContextManager?.context?.();t&&t.state==="suspended"&&t.resume?.().catch(()=>{})},M=function(){z.forEach(i=>{i.state==="running"&&i.suspend?.().catch(()=>{})});const t=globalThis.pxsim?.AudioContextManager?.context?.();t&&t.state==="running"&&t.suspend?.().catch(()=>{})},R=function(t){a.paused=!!t,a.paused?M():h()},P=function(){const t=globalThis.pxsim;for(const i of[...S]){try{t?.music?._sequencerStop?.(i)}catch{}try{t?.music?._sequencerDispose?.(i)}catch{}}S.clear();try{t?.music?.stopPlaying?.()}catch{}try{t?.codal?.music?.__stopSoundExpressions?.()}catch{}try{t?.AudioContextManager?.stopAll?.()}catch{}try{t?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},A=function(t,i){typeof t=="number"&&Number.isFinite(t)&&(a.volume=Math.max(0,Math.min(1,t))),typeof i=="boolean"&&(a.muted=i);const e=s();z.forEach(r=>{const d=u.get(r);d&&d.gain.setTargetAtTime(e,r.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(a.muted||a.volume<=0),!a.paused&&e>0&&h()};var E=C,f=h,_=M,w=R,k=P,B=A;const a={volume:.8,muted:!1,paused:!1},u=new WeakMap,z=new Set,S=new Set,L=globalThis.AudioNode?.prototype?.connect,s=()=>a.muted?0:Math.max(0,Math.min(1,a.volume)),o=globalThis.pxsim?.music;if(o&&!o.__portfolioSequencerPatched){if(o.__portfolioSequencerPatched=!0,typeof o._createSequencer=="function"){const t=o._createSequencer;o._createSequencer=function(...i){const e=t.apply(this,i);return S.add(e),e}}if(typeof o._sequencerDispose=="function"){const t=o._sequencerDispose;o._sequencerDispose=function(i,...e){return S.delete(i),t.call(this,i,...e)}}}L&&(globalThis.AudioNode.prototype.connect=function(i,...e){const r=this?.context;if(r&&i===r.destination){const d=C(r);if(this!==d)return L.call(this,d,...e),i}return L.call(this,i,...e)}),globalThis.addEventListener("message",t=>{t.origin===p&&t.data?.type==="portfolio-arcade:audio"&&A(t.data.volume,t.data.muted)}),globalThis.addEventListener("pointerdown",h,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",h,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:A,setPaused:R,suspendContexts:M,stopAllAudio:P,state:a}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(y?.volume??.8,!!y?.muted);const x=document.querySelector(".game-sys-button-group");I(x,v,p,q);const N=x.querySelector(".game-reset-button");let m=x.querySelector(".game-pause-button");m||(m=document.createElement("button"),m.type="button",m.className="game-sys-button game-pause-button no-select",x.prepend(m)),N.title=v.reset;const T=a=>{m.textContent=a?v.resume:v.pause,m.setAttribute("aria-pressed",String(a))};T(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),T(!1)},N&&!N.dataset.portfolioAudioReset&&(N.dataset.portfolioAudioReset="1",N.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),m.onclick=()=>{const a=globalThis.pxsim?.runtime;!a?.running||a.dead||(a.pausedOnBreakpoint?(a.resumeAllPausedScheduled(),a.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(a.pauseScheduled(),a.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),T(a.pausedOnBreakpoint))}}class Y extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const v=this.lifecycle=new AbortController,{signal:p}=v,q=this.querySelector("[data-start]"),y=this.querySelector("[data-screen]"),I=this.querySelector("[data-status]"),g=G(document.documentElement.lang.startsWith("zh")),x=this.querySelector("[data-fullscreen]"),N=this.querySelector("[data-back]"),m=this.querySelector("[data-audio]"),T=this.querySelector("[data-audio-toggle]"),E=this.querySelector("[data-audio-popover-mute]"),f=this.querySelector("[data-volume]"),_=this.querySelector("[data-volume-value]"),w=()=>{const n=document.referrer?new URL(document.referrer):null,l=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");n?.origin===location.origin&&history.length>1?history.back():location.assign(l)};N.addEventListener("click",w,{signal:p});const k=()=>{const n=document.fullscreenElement===this||document.webkitFullscreenElement===this;x.textContent=n?g.exitFullscreen:g.fullscreen,x.setAttribute("aria-pressed",String(n))},B=this.requestFullscreen||this.webkitRequestFullscreen;x.disabled=!B||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,x.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await B.call(this)}catch(n){console.warn("Fullscreen unavailable",n)}k(),o?.focus()},{signal:p}),document.addEventListener("fullscreenchange",k,{signal:p}),document.addEventListener("webkitfullscreenchange",k,{signal:p});const a="portfolio-arcade:"+this.dataset.game,u="portfolio-arcade-layout",z="portfolio-arcade-audio",S=Object.create(null);let L=null;const s={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(S,JSON.parse(localStorage.getItem(a))),L=JSON.parse(localStorage.getItem(u));const n=JSON.parse(localStorage.getItem(z));if(n&&typeof n.volume=="number"&&Number.isFinite(n.volume)){const l=Math.max(.05,Math.min(1,n.volume));s.volume=l,s.lastVolume=l}}catch{}let o,C,h,M,R,P,A=!1;const t=n=>o?.contentWindow?.postMessage(n,M.origin),i=()=>{A&&h&&C&&D()},e=n=>{I.textContent=n,I.hidden=!n},r=()=>window.matchMedia("(max-width: 639px)").matches,d=()=>{try{localStorage.setItem(z,JSON.stringify({volume:s.lastVolume}))}catch{}},c=()=>{if(!o||!M)return;const n=s.muted||s.volume<=0;t({type:"mute",mute:n}),t({type:"portfolio-arcade:audio",volume:s.volume,muted:n})},b=()=>{if(!m)return;const n=s.muted||s.volume<=0,l=n?0:Math.round(s.volume*100),J=n?"muted":l<=50?"low":"high",U=n?g.unmute:g.mute;if(m.dataset.audioState=J,f&&(f.value=String(l),f.setAttribute("aria-label",g.volume),f.setAttribute("aria-valuetext",l+"%")),_&&(_.textContent=l+"%"),T){const W=r(),H=W?g.soundControls:U;T.title=H,T.setAttribute("aria-label",H),T.setAttribute("aria-pressed",String(W?m.classList.contains("is-open"):n))}E&&(E.title=U,E.setAttribute("aria-label",U),E.setAttribute("aria-pressed",String(n)))},O=()=>{s.muted||s.volume<=0?(s.muted=!1,s.volume<=0&&(s.volume=s.lastVolume||.8)):s.muted=!0,b(),c()};T&&T.addEventListener("click",()=>{r()?(m.classList.toggle("is-open"),b()):(O(),o?.focus())},{signal:p}),E&&E.addEventListener("click",()=>{O()},{signal:p}),f&&(f.addEventListener("input",()=>{const n=Math.max(0,Math.min(100,Number(f.value)||0));s.volume=n/100,n>0?(s.muted=!1,s.lastVolume=s.volume,d()):s.muted=!0,b(),c()},{signal:p}),f.addEventListener("change",()=>{o?.focus()},{signal:p})),document.addEventListener("pointerdown",n=>{m?.classList.contains("is-open")&&!m.contains(n.target)&&(m.classList.remove("is-open"),b())},{signal:p}),window.addEventListener("resize",()=>{!r()&&m?.classList.contains("is-open")&&m.classList.remove("is-open"),b()},{signal:p}),b();function D(){const n={volume:s.volume,muted:s.muted||s.volume<=0},l=[$,g,location.origin,L,n].map(J=>JSON.stringify(J)).join(",");t({type:"run",mute:n.muted,code:"(function(context) { ("+X.toString()+")("+l+", "+K.toString()+"); const factory = "+h+`
; return factory(context); })`,cdnUrl:C.cdnUrl,version:C.target,options:{theme:"green",player:""},storedState:S,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+a})}function V(){clearTimeout(P),R?.abort(),o?.remove(),o=void 0,q.textContent=g.retry,q.hidden=!1,e(g.error)}const j=async()=>{q.hidden=!0,e(g.loading),A=!1,h=void 0,C=void 0,R=new AbortController,P=setTimeout(V,25e3);try{if(M=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),M.origin!==location.origin)throw new Error("Unexpected simulator origin");o=document.createElement("iframe"),o.title=this.dataset.title,o.allow="autoplay; gamepad; fullscreen 'none'",o.setAttribute("allowtransparency","true"),o.style.colorScheme="normal",o.style.background="transparent",o.style.opacity="0",o.style.transition="opacity 180ms ease",o.src=M.href,y.replaceChildren(o);const n=await fetch(this.dataset.build,{signal:R.signal});if(!n.ok)throw new Error("Missing compiled game");const l=await n.text(),J=l.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!J)throw new Error("Missing MakeCode metadata");C=JSON.parse(J[1]),h=l,i()}catch(n){!p.aborted&&n.name!=="AbortError"&&V()}};q.addEventListener("click",j,{signal:p}),window.addEventListener("message",n=>{if(!o||n.source!==o.contentWindow||n.origin!==M.origin)return;const l=n.data;if(l?.type==="ready")A=!0,i();else if(l?.type==="status"&&l.state==="running")clearTimeout(P),e(""),o.style.opacity="1",c(),o.focus();else if(l?.type==="simulator"&&l.command==="restart")D();else if(l?.type==="portfolio-arcade:layout"){L=l.layout;try{localStorage.setItem(u,JSON.stringify(L))}catch{}}else if(l?.type==="portfolio-arcade:back")w();else if(l?.type==="simulator"&&l.command==="setstate"){l.stateValue==null?delete S[l.stateKey]:S[l.stateKey]=l.stateValue;try{localStorage.setItem(a,JSON.stringify(S))}catch{}}},{signal:p}),p.addEventListener("abort",()=>{clearTimeout(P),R?.abort(),o?.remove()},{once:!0}),j()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",Y);
