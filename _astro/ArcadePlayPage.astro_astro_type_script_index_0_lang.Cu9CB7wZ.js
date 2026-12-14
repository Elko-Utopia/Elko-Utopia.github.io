const yt=`html[data-portfolio-arcade] {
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
`;function bt(n){return n?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",editLayout:"编辑按键位置",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function pt(n,t,e,a,o){if(n.querySelector(".arcade-layout-edit"))return;const i=n.closest(".game-player"),r=i.querySelector(".game-button-svg"),s=i.querySelector(".game-joystick"),p=["a","b"].map(w=>{const T=r.querySelector(".button-"+w),E=r.querySelector(".label-"+w);return{name:w,circle:T,label:E,x:T.cx.baseVal.value,y:T.cy.baseVal.value}}),c=p.map((w,T)=>[p[1-T].x,p[1-T].y]),l=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)"),b=()=>l.matches?"wide":"stacked",g=w=>{const T={};if(!w||typeof w!="object")return T;for(const E of["a","b","directions"])Array.isArray(w[E])&&w[E].length===2&&Number.isFinite(w[E][0])&&Number.isFinite(w[E][1])&&(T[E]=[w[E][0],w[E][1]]);return T};let h={wide:{},stacked:{}};a&&a.version===2&&a.modes&&(h.wide=g(a.modes.wide),h.stacked=g(a.modes.stacked));let d=b(),f=h[d],y=!1,u=null,v=null,k;const C=w=>{typeof o=="function"?o(w):parent.postMessage(w,e)};function P(w,T,E){const L=document.createElement("button");return L.type="button",L.className="game-sys-button no-select"+(E?" "+E:""),L.textContent=w,L.onclick=T,L}function B(){v&&(clearTimeout(v),v=null),x.dataset.confirm="0",x.textContent=t.resetLayout}function S(){h[d]=g(f),C({type:"portfolio-arcade:layout",layout:{version:2,modes:h}})}function _(w){y=!!w,B(),!y&&k&&(i.hasPointerCapture(k.id)&&i.releasePointerCapture(k.id),k=void 0),N.setAttribute("aria-expanded",String(y)),R.hidden=!y,i.classList.toggle("arcade-editing",y)}const N=P("",()=>{y||(u=g(f),_(!0))},"arcade-layout-edit");N.title=t.editLayout,N.setAttribute("aria-label",t.editLayout),N.setAttribute("aria-expanded","false");const R=document.createElement("div");R.className="arcade-edit-bar",R.hidden=!0,R.setAttribute("role","region"),R.setAttribute("aria-label",t.editLayout);const j=P("✓ "+t.doneLayout,()=>{u=null,S(),_(!1)},"arcade-edit-done"),V=P(t.cancelLayout,()=>{u&&(f=g(u),h[d]=f,m()),u=null,_(!1)},"arcade-edit-cancel"),O=document.createElement("span");O.className="arcade-edit-sep",O.setAttribute("aria-hidden","true");const x=P(t.resetLayout,()=>{if(x.dataset.confirm!=="1"){x.dataset.confirm="1",x.textContent=t.confirmResetLayout,v&&clearTimeout(v),v=setTimeout(B,3500);return}B(),f={},h[d]=f,m(),S()},"arcade-edit-reset");x.dataset.confirm="0",R.append(j,V,O,x),n.append(N,R);function m(){const w=i.getBoundingClientRect(),T=r.getScreenCTM()?.inverse();if(!T)return;const E=L=>new DOMPoint(w.left+L[0]*w.width,w.top+L[1]*w.height);if(p.forEach((L,I)=>{const D=f[L.name],H=D&&E(D).matrixTransform(T),[G,z]=H?[H.x,H.y]:c[I],W=`translate(${G-L.x} ${z-L.y})`;L.circle.setAttribute("transform",W),L.label.setAttribute("transform",W)}),s.style.translate="",f.directions){const L=E(f.directions),I=s.getBoundingClientRect();s.style.translate=`${L.x-I.left-I.width/2}px ${L.y-I.top-I.height/2}px`}}i.addEventListener("pointerdown",w=>{if(!y||k||w.button!==0)return;const T=p.find(I=>w.target===I.circle||w.target===I.label),E=T?.circle??(s.contains(w.target)?s:null);if(!E)return;B(),w.preventDefault(),w.stopImmediatePropagation();const L=E.getBoundingClientRect();k={id:w.pointerId,name:T?.name??"directions",x:w.clientX-(L.left+L.width/2),y:w.clientY-(L.top+L.height/2),halfWidth:L.width/2,halfHeight:L.height/2},i.setPointerCapture(k.id)},!0),i.addEventListener("pointermove",w=>{if(!y||w.pointerId!==k?.id)return;w.stopImmediatePropagation();const T=i.getBoundingClientRect(),E=n.getBoundingClientRect().bottom-T.top,L=(H,G,z)=>Math.min(Math.max(H,G),z),I=L(w.clientX-k.x-T.left,k.halfWidth,T.width-k.halfWidth),D=L(w.clientY-k.y-T.top,E+k.halfHeight,T.height-k.halfHeight);f[k.name]=[I/T.width,D/T.height],m()},!0);const A=w=>{w.pointerId===k?.id&&(w.stopImmediatePropagation(),k=void 0,S())};i.addEventListener("pointerup",A,!0),i.addEventListener("pointercancel",A,!0),window.addEventListener("keydown",w=>{y&&(w.key==="Escape"?(w.preventDefault(),V.click()):w.key==="Enter"&&(w.preventDefault(),j.click()))}),window.addEventListener("resize",()=>{const w=b();w!==d&&(y&&(u&&(f=g(u),h[d]=f),u=null,_(!1)),d=w,f=h[d]),m()}),m()}const vt=`.arcade-native-wrap {
  --vh-full: 100vh;
  --bar: 46px;
  --gap: 8px;
  --control-size: clamp(48px, min(28vw, 24vh), 240px);
  --avail-h: max(80px, calc(var(--vh-full) - var(--bar) - var(--control-size) - 2 * var(--gap)));
  --screen-width: min(100vw, calc(var(--avail-h) * 4 / 3));
  --sim-button-fill: rgba(24, 27, 32, 0.86);
  --sim-button-stroke: rgba(255, 255, 255, 0.24);
  --sim-dpad-fill: rgba(24, 27, 32, 0.78);
  --sim-text-color: #f1f5f9;
  --sim-joystick-handle-stroke: rgba(255, 255, 255, 0.28);
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

@supports (height: 100dvh) {
  .arcade-native-wrap {
    --vh-full: 100dvh;
  }
}

.arcade-native-wrap .game-player {
  display: grid;
  grid-template: var(--bar) minmax(0, 1fr) calc(var(--control-size) + var(--gap) * 2) / minmax(0, 1fr) minmax(0, 1fr);
  grid-template-areas: "top top" "screen screen" "directions actions";
  place-items: center;
  row-gap: 0;
  column-gap: 0;
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  background: transparent;
}

.arcade-native-wrap .game-embed {
  grid-area: screen;
  display: block;
  box-sizing: border-box;
  width: var(--screen-width);
  height: calc(var(--screen-width) * 3 / 4);
  max-width: 100%;
  max-height: 100%;
  min-width: 0;
  min-height: 0;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #000000;
}

.arcade-native-wrap #game-screen {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border: 0;
  outline: none;
  object-fit: fill;
  image-rendering: pixelated;
  background: #000000;
}

.arcade-native-wrap .game-sys-button-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  position: absolute;
  z-index: 21;
  flex-direction: row;
  gap: 6px;
  top: max(10px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  max-width: none;
}

.arcade-native-wrap .game-sys-button {
  box-sizing: border-box;
  min-width: 36px;
  min-height: 36px;
  height: 36px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 8px;
  background: rgba(26, 29, 34, 0.9);
  color: #eef2f8;
  cursor: pointer;
  font-family: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}

.arcade-native-wrap .game-sys-button:hover {
  background: rgba(42, 47, 56, 0.96);
  border-color: rgba(255, 255, 255, 0.28);
}

.arcade-native-wrap .game-reset-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
}

.arcade-native-wrap .game-reset-icon {
  display: block;
  width: 15px;
  height: 15px;
  pointer-events: none;
}

.arcade-native-wrap .game-sys-button.arcade-layout-edit {
  display: grid;
  place-items: center;
  padding: 0;
}

.arcade-native-wrap .game-sys-button[hidden],
.arcade-native-wrap .arcade-edit-bar[hidden] {
  display: none;
}

.arcade-native-wrap .arcade-layout-edit::before {
  content: '';
  display: block;
  width: 0.85em;
  height: 0.25em;
  background: currentColor;
  clip-path: polygon(0 50%, 22% 0, 100% 0, 100% 100%, 22% 100%);
  transform: rotate(-45deg);
}

.arcade-native-wrap .arcade-editing {
  --edit-accent: #4f8bff;
  --sim-button-stroke: var(--edit-accent);
}

.arcade-native-wrap .arcade-editing::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid var(--edit-accent);
  pointer-events: none;
  z-index: 20;
}

.arcade-native-wrap .arcade-editing :is(.game-pause-button, .game-reset-button, .arcade-layout-edit) {
  display: none;
}

.arcade-native-wrap .arcade-edit-bar {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.arcade-native-wrap .game-sys-button.arcade-edit-done {
  background: #2563eb;
  border-color: rgba(147, 197, 253, 0.5);
  color: #ffffff;
  font-weight: 600;
}

.arcade-native-wrap .game-sys-button.arcade-edit-done:hover {
  background: #1d4ed8;
}

.arcade-native-wrap .arcade-edit-sep {
  display: inline-block;
  flex-shrink: 0;
  width: 1px;
  height: 20px;
  margin-inline: 6px;
  background: rgba(255, 255, 255, 0.24);
}

.arcade-native-wrap .game-sys-button.arcade-edit-reset {
  background: rgba(26, 29, 34, 0.65);
  border-color: rgba(255, 255, 255, 0.12);
  color: rgba(238, 242, 248, 0.72);
  font-size: 12.5px;
}

.arcade-native-wrap .game-sys-button.arcade-edit-reset:hover {
  color: #fca5a5;
  border-color: rgba(239, 68, 68, 0.45);
}

.arcade-native-wrap .game-sys-button.arcade-edit-reset[data-confirm='1'] {
  background: rgba(220, 38, 38, 0.92);
  border-color: rgba(254, 202, 202, 0.65);
  color: #ffffff;
  font-weight: 600;
}

.arcade-native-wrap .arcade-editing :is(.button-a, .button-b, .game-joystick) {
  cursor: grab;
}

.arcade-native-wrap :is(.game-joystick, .game-buttons) {
  display: block;
  width: var(--control-size);
  height: var(--control-size);
  min-width: 0;
  min-height: 0;
  margin: 0;
  touch-action: none;
}

.arcade-native-wrap .game-joystick {
  grid-area: directions;
  border-radius: 50%;
  -webkit-mask-image: radial-gradient(circle closest-side, #000 99%, transparent);
  mask-image: radial-gradient(circle closest-side, #000 99%, transparent);
  z-index: 2;
  cursor: pointer;
}

.arcade-native-wrap .game-buttons {
  grid-area: actions;
  overflow: visible;
  pointer-events: none;
  z-index: 3;
}

.arcade-native-wrap .game-button-svg,
.arcade-native-wrap .game-joystick-svg {
  width: 100%;
  height: 100%;
  touch-action: none;
  -webkit-tap-highlight-color: transparent;
}

.arcade-native-wrap .game-button-svg {
  overflow: visible;
  pointer-events: none;
}

.arcade-native-wrap .game-button-svg circle {
  pointer-events: auto;
  cursor: pointer;
  fill: rgba(24, 27, 32, 0.86);
  stroke: rgba(255, 255, 255, 0.24);
  stroke-width: 2px;
  transition: fill 120ms ease, stroke 120ms ease;
}

.arcade-native-wrap .game-button-svg circle:is(.pressed, :active) {
  fill: rgba(110, 136, 255, 0.28);
  stroke: #6e88ff;
}

.arcade-native-wrap .game-button-svg text {
  pointer-events: none;
  fill: #f1f5f9;
  font-family: 'JetBrains Mono', 'Inter', sans-serif;
  font-weight: 600;
}

.arcade-native-wrap .game-joystick-svg > circle:first-of-type {
  fill: rgba(24, 27, 32, 0.78);
  stroke: rgba(255, 255, 255, 0.2);
  stroke-width: 2px;
}

.arcade-native-wrap .game-joystick-svg :is(circle:not(:first-of-type), path, rect) {
  fill: rgba(42, 47, 56, 0.92);
  stroke: rgba(255, 255, 255, 0.28);
  stroke-width: 1.75px;
}

.arcade-native-wrap .game-joystick-svg .dpad-up.active,
.arcade-native-wrap .game-joystick-svg .dpad-down.active,
.arcade-native-wrap .game-joystick-svg .dpad-left.active,
.arcade-native-wrap .game-joystick-svg .dpad-right.active {
  fill: rgba(110, 136, 255, 0.45);
  stroke: #6e88ff;
}

.arcade-native-wrap .arcade-editing .game-button-svg circle,
.arcade-native-wrap .arcade-editing .game-joystick-svg circle {
  stroke: #4f8bff;
}

@media (max-width: 639px) {
  .arcade-native-wrap:has(.arcade-editing) {
    --bar: 86px;
  }
  .arcade-native-wrap .game-sys-button-group {
    max-width: calc(100% - 176px);
  }
}

@media (max-width: 520px) {
  .arcade-native-wrap {
    --bar: 86px;
  }
}

@media (min-aspect-ratio: 135/100) and (min-width: 640px) {
  .arcade-native-wrap {
    --control-size: clamp(56px, min(15vw, 32vh), 240px);
    --rail: calc(max(112px, var(--control-size)) + 16px);
    --screen-width: min(calc(100vw - 2 * var(--rail) - 16px), calc((var(--vh-full) - var(--bar) - var(--gap)) * 4 / 3));
  }
  .arcade-native-wrap .game-player {
    grid-template: var(--bar) minmax(0, 1fr) / var(--rail) minmax(0, 1fr) var(--rail);
    grid-template-areas: "top top top" "directions screen actions";
    column-gap: 8px;
  }
}
`,wt=new Uint32Array([4278190080,4294967295,4280361471,4291073023,4281696767,4278843135,4288912420,4283620472,4289543936,4294963847,4291047054,4288644004,4285284444,4291087845,4282205841,4278190080]),$="20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a00250013090412190026000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e0400002c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000320019151512000033000911150b000034000c0a091f080035001715151509003600081416150800370011090503010038000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a00003e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e111111000044001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f110000004a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e000050001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f111100005c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e100062001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f000068001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e006e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a0200007400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c12000079001214080402007a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b19000019010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b0302005b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000",mt=new Map;for(let n=0;n+15<$.length;n+=16){const t=parseInt($.slice(n,n+2),16),e=parseInt($.slice(n+2,n+4),16),a=t|e<<8,o=new Uint8Array(6);for(let i=0;i<6;i++)o[i]=parseInt($.slice(n+4+i*2,n+6+i*2),16);mt.set(a,o)}const nt={charWidth:6,charHeight:5,glyphs:mt};class Y{width;height;data;constructor(t,e,a){this.width=Math.max(0,t|0),this.height=Math.max(0,e|0),this.data=a??new Uint8Array(this.width*this.height)}setPixel(t,e,a){t|=0,e|=0,t>=0&&t<this.width&&e>=0&&e<this.height&&(this.data[t+e*this.width]=a&15)}getPixel(t,e){return t|=0,e|=0,t>=0&&t<this.width&&e>=0&&e<this.height?this.data[t+e*this.width]:0}fill(t){this.data.fill(t&15)}fillRect(t,e,a,o,i){if(t|=0,e|=0,a|=0,o|=0,a<=0||o<=0||t>=this.width||e>=this.height||t+a<=0||e+o<=0)return;let r=t+a-1,s=e+o-1;t<0&&(t=0),e<0&&(e=0),r>=this.width&&(r=this.width-1),s>=this.height&&(s=this.height-1);const p=r-t+1;let c=s-e+1,l=t+e*this.width;const b=i&15;for(;c-- >0;)this.data.fill(b,l,l+p),l+=this.width}drawRect(t,e,a,o,i){t|=0,e|=0,a|=0,o|=0,!(a<=0||o<=0)&&(this.fillRect(t,e,a,1,i),o>1&&(this.fillRect(t,e+o-1,a,1,i),o>2&&(this.fillRect(t,e+1,1,o-2,i),a>1&&this.fillRect(t+a-1,e+1,1,o-2,i))))}drawLine(t,e,a,o,i){t|=0,e|=0,a|=0,o|=0;const r=i&15,s=Math.abs(a-t),p=t<a?1:-1,c=-Math.abs(o-e),l=e<o?1:-1;let b=s+c;const g=this.width,h=this.height,d=this.data;for(;t>=0&&t<g&&e>=0&&e<h&&(d[t+e*g]=r),!(t===a&&e===o);){const f=b<<1;f>=c&&(b+=c,t+=p),f<=s&&(b+=s,e+=l)}}drawImage(t,e,a){this.blitCore(t,e,a,!0,!1)}drawTransparentImage(t,e,a){this.blitCore(t,e,a,!1,!1)}overlapsWith(t,e,a){return this.blitCore(t,e,a,!1,!0)}blitCore(t,e,a,o,i){if(!t)return!1;e|=0,a|=0;const r=t.width,s=t.height,p=this.width,c=this.height;if(e+r<=0||e>=p||a+s<=0||a>=c)return!1;const l=e<0?-e:0,b=e+r>p?p-e:r,g=a<0?-a:0,h=a+s>c?c-a:s,d=b-l;if(d<=0||h<=g)return!1;const f=t.data,y=this.data;for(let u=g;u<h;u++){let v=u*r+l,k=(a+u)*p+(e+l);if(i){for(let C=0;C<d;C++,v++,k++)if(f[v]&&y[k])return!0}else if(o)y.set(f.subarray(v,v+d),k);else for(let C=0;C<d;C++,v++,k++){const P=f[v];P&&(y[k]=P)}}return!1}clone(){return new Y(this.width,this.height,new Uint8Array(this.data))}print(t,e,a,o=1,i=nt){e|=0,a|=0;const r=(o||1)&15,s=e,p=this.width,c=this.height,l=this.data,b=String(t??"");for(let g=0;g<b.length;g++){const h=b.charCodeAt(g);if(h===10){a+=i.charHeight+2,e=s;continue}if(h<32)continue;const d=i.glyphs.get(h);if(d)for(let f=0;f<d.length;f++){const y=e+f;if(y<0||y>=p)continue;const u=d[f];if(u){for(let v=0;v<i.charHeight;v++)if(u&1<<v){const k=a+v;k>=0&&k<c&&(l[y+k*p]=r)}}}e+=i.charWidth}}printCenter(t,e,a=1,o=nt){const i=String(t??""),r=i.length*o.charWidth;this.print(i,(this.width-r)/2,e,a,o)}}function rt(n,t){return new Y(n,t)}const ot=new WeakMap;function xt(n,...t){if(t.length===0){const s=ot.get(n);if(s)return s.clone()}let e=n[0];for(let s=0;s<t.length;s++)e+=String(t[s])+n[s+1];const a=[];for(const s of e.split(/\r?\n/)){const p=s.trim();if(!p)continue;const c=[];for(let l=0;l<p.length;l++){const b=p[l];if(!(b===" "||b==="	"))if(b===".")c.push(0);else{const g=parseInt(b,16);c.push(Number.isNaN(g)?0:g&15)}}c.length>0&&a.push(c)}const o=a.length,i=a.reduce((s,p)=>Math.max(s,p.length),0),r=new Y(i,o);for(let s=0;s<o;s++){const p=a[s],c=s*i;for(let l=0;l<p.length;l++)r.data[c+l]=p[l]}return t.length===0?(ot.set(n,r),r.clone()):r}function kt(n,...t){let e=n[0];for(let r=0;r<t.length;r++)e+=String(t[r])+n[r+1];const a=e.replace(/\s+/g,""),o=a.length>>1,i=new Uint8Array(o);for(let r=0;r<o;r++)i[r]=parseInt(a.slice(r*2,r*2+2),16)||0;return i}var U=(n=>(n[n.Sine=0]="Sine",n[n.Sawtooth=1]="Sawtooth",n[n.Triangle=2]="Triangle",n[n.Square=3]="Square",n[n.Noise=4]="Noise",n))(U||{}),Z=(n=>(n[n.Linear=0]="Linear",n[n.Curve=1]="Curve",n[n.Logarithmic=2]="Logarithmic",n))(Z||{}),J=(n=>(n[n.None=0]="None",n[n.Vibrato=1]="Vibrato",n[n.Tremolo=2]="Tremolo",n[n.Warble=3]="Warble",n))(J||{}),ft=(n=>(n[n.UntilDone=0]="UntilDone",n[n.InBackground=1]="InBackground",n[n.LoopingInBackground=2]="LoopingInBackground",n))(ft||{});const St=[31,33,35,37,39,41,44,46,49,52,55,58,62,65,69,73,78,82,87,92,98,104,110,117,123,131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988,1047,1109,1175,1245,1319,1397,1480,1568,1661,1760,1865,1976,2093,2217,2349,2489,2637,2794,2960,3136,3322,3520,3729,3951,4186,4435,4699,4978,5274,5588,5920,6272,6645,7040,7459,7902];function q(n,t){return n[t]|n[t+1]<<8}function At(n,t){return{waveform:n[t],ampEnvelope:{attack:q(n,t+1),decay:q(n,t+3),sustain:q(n,t+5),release:q(n,t+7),amplitude:q(n,t+9)},pitchEnvelope:{attack:q(n,t+11),decay:q(n,t+13),sustain:q(n,t+15),release:q(n,t+17),amplitude:q(n,t+19)},ampLFO:{frequency:n[t+21],amplitude:q(n,t+22)},pitchLFO:{frequency:n[t+24],amplitude:q(n,t+25)},octave:n[t+27]}}function Mt(n,t){const e=[],a=n[t];for(let o=0;o<a;o++){const i=t+5+7*o;e.push({waveform:n[i],frequency:q(n,i+1),volume:q(n,i+3),duration:q(n,i+5)})}return{startFrequency:q(n,t+1),startVolume:q(n,t+3),steps:e}}function lt(n,t,e,a){const o=[],i=n[t+4];for(let r=0;r<i;r++){const s=n[t+5+r];o.push({note:a?s:(63&s)+12*(e-2)})}return{startTick:q(n,t),endTick:q(n,t+2),notes:o}}function Bt(n,t){if(n[t+1]){const e={id:n[t],instrument:{waveform:0,octave:4,ampEnvelope:{attack:0,decay:0,sustain:0,release:0,amplitude:0}},notes:[],drums:[]},a=q(n,t+2);let o=t+4;for(;o<t+4+a;){const s=Mt(n,o);e.drums.push(s),o+=5+7*s.steps.length}const i=q(n,o);o+=2;const r=t+4+a+i;for(;o<r;){const s=lt(n,o,0,!0);e.notes.push(s),o+=5+s.notes.length}return[e,o]}else{const e=At(n,t+4),a={id:n[t],instrument:e,notes:[]},o=t+4+q(n,t+2),i=q(n,o);let r=o+2;const s=r+i;for(;r<s;){const p=lt(n,r,e.octave,!1);a.notes.push(p),r+=5+p.notes.length}return[a,r]}}function Tt(n){const t={beatsPerMinute:q(n,1)||120,beatsPerMeasure:n[3]||4,ticksPerBeat:n[4]||4,measures:n[5]||1,tracks:[]},e=n[6];let a=7;for(let i=0;i<e;i++){const[r,s]=Bt(n,a);t.tracks.push(r),a=s}const o=new Set;for(;a<n.length;){const i=n[a],r=t.tracks.find(s=>s.id===i&&!o.has(s))||t.tracks.find(s=>s.id===i);if(!r)break;o.add(r);for(let s=0;s<r.notes.length;s++)r.notes[s].velocity=n[a+s+1];a+=r.notes.length+1}return t}function at(n,t,e){if(t>e){const a=at(n,e,e),o=t-e;return o>n.release?0:n.release>0?a-a/n.release*o:0}if(t<n.attack)return n.attack>0?n.amplitude/n.attack*t:n.amplitude;if(t<n.attack+n.decay){const a=n.sustain/1024*n.amplitude;return n.decay>0?n.amplitude-(n.amplitude-a)/n.decay*(t-n.attack):a}return n.sustain/1024*n.amplitude}function gt(n,t){return Math.cos(t/1e3*n.frequency*2*Math.PI)*n.amplitude}function ct(n,t,e,a){let o=0;return n.ampEnvelope.amplitude&&(o+=at(n.ampEnvelope,e,t)),n.ampLFO?.amplitude&&(o+=gt(n.ampLFO,e)),Math.max(0,Math.min(o,n.ampEnvelope.amplitude))/1024*a|0}function dt(n,t,e,a){let o=0;return n.pitchEnvelope?.amplitude&&(o+=at(n.pitchEnvelope,a,e)),n.pitchLFO?.amplitude&&(o+=gt(n.pitchLFO,a)),Math.max(t+o,0)|0}function Q(n,t,e,a){const o=n.attack+n.decay;return t<n.attack?n.attack:t<o&&o<e?o:t<e?e:t<e+n.release?Math.min(a,e+n.release):a}function Pt(n,t,e,a=100){const o=e+n.ampEnvelope.release;if(o<=0)return[];const i=n.ampLFO?.amplitude?Math.max(500/n.ampLFO.frequency,50):50,r=n.pitchLFO?.amplitude?Math.max(500/n.pitchLFO.frequency,50):50,s=[0];let p=n.ampEnvelope.attack,c=n.pitchEnvelope?.amplitude?n.pitchEnvelope.attack:o,l=n.pitchLFO?.amplitude?r:o,b=n.ampLFO?.amplitude?i:o,g=0;for(;g<o&&(p<=c&&p<=l&&p<=b?(g=p,s.push(p),p=Q(n.ampEnvelope,g,e,o)):c<=l&&c<=b&&c<o?(g=c,s.push(c),c=n.pitchEnvelope?Q(n.pitchEnvelope,g,e,o):o):l<=b&&l<o?(g=l,s.push(l),l+=r):b<o?(g=b,s.push(b),b+=i):g<e?(g=e,s.push(e)):(g=o,s.push(o)),!(g>=o));){for(;p<=g&&p<o;)p=Q(n.ampEnvelope,g,e,o);for(;c<=g&&c<o&&n.pitchEnvelope;)c=Q(n.pitchEnvelope,g,e,o);for(;b<=g;)b+=i;for(;l<=g;)l+=r}const h=[];let d=ct(n,e,0,a),f=dt(n,t,e,0),y=0;for(let u=1;u<s.length;u++){const v=s[u];if(v-y<5)continue;const k=ct(n,e,v,a),C=dt(n,t,e,v);h.push({waveform:n.waveform,startFreq:f,endFreq:C,durationMs:v-y,startVol:255*d>>6,endVol:255*k>>6}),d=k,f=C,y=v}return d>0&&h.push({waveform:n.waveform,startFreq:f,endFreq:f,durationMs:10,startVol:255*d>>6,endVol:0}),h}function Et(n,t=100){if(!n.steps.length)return[];const e=s=>s/1024*t|0,a=[];let o=n.startVolume,i=n.startFrequency;for(const s of n.steps)s.duration>0&&a.push({waveform:s.waveform,startFreq:i,endFreq:s.frequency,durationMs:s.duration,startVol:255*e(o)>>6,endVol:255*e(s.volume)>>6}),o=s.volume,i=s.frequency;const r=n.steps[n.steps.length-1].waveform;return a.push({waveform:r,startFreq:i,endFreq:i,durationMs:10,startVol:255*e(o)>>6,endVol:0}),a}const Lt={1:"triangle",2:"sawtooth",3:"sine"},Ct={0:3,1:2,2:1,3:15,4:18};function tt(n){return Math.max(20,Math.min(18e3,n||220))}class Ft{ctx=null;masterGain=null;lfsrNoiseBuf=null;whiteNoiseBuf=null;pulseBufs=new Map;cycleBufs=new Map;hostVolume=.8;hostMuted=!1;hostPaused=!1;musicVolume=1;activeSongTimer=null;activeNodes=new Set;songGeneration=0;api={PlaybackMode:ft,createSong:t=>({kind:"song",song:Tt(t)}),createSoundEffect:(t,e,a,o,i,r,s=0,p=0)=>({kind:"sfx",wave:t,startFreq:e,endFreq:a,startVol:o,endVol:i,durationMs:r,effect:s,curve:p}),setVolume:t=>{this.musicVolume=Math.max(0,Math.min(1,(Number(t)||0)/255))},stopAllSounds:()=>{this.stopAll()},play:(t,e=1)=>{if(t){if(t.kind==="sfx"){const a=this.playSfx(t);return e===0?new Promise(o=>setTimeout(o,a)):void 0}if(t.kind==="song")return this.playSong(t.song,e)}}};setHostAudio(t,e){typeof t=="number"&&Number.isFinite(t)&&(this.hostVolume=Math.max(0,Math.min(1,t))),this.hostMuted=!!e,this.syncGain()}setPaused(t){this.hostPaused=!!t,this.ctx&&(this.hostPaused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.hostMuted&&this.hostVolume>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}resumeOnGesture(){const t=this.ensureContext();t&&!this.hostPaused&&!this.hostMuted&&this.hostVolume>0&&t.state==="suspended"&&t.resume().catch(()=>{})}stopAll(){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);for(const t of[...this.activeNodes]){try{t.stop?.()}catch{}try{t.disconnect()}catch{}}this.activeNodes.clear()}dispose(){this.stopAll(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.lfsrNoiseBuf=null,this.whiteNoiseBuf=null,this.pulseBufs.clear(),this.cycleBufs.clear())}effectiveGain(){return this.hostMuted?0:this.hostVolume}syncGain(){if(!this.ctx||!this.masterGain)return;const t=this.effectiveGain();this.masterGain.gain.setTargetAtTime(t,this.ctx.currentTime,.015),!this.hostPaused&&t>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}ensureContext(){return typeof AudioContext>"u"?null:(this.ctx||(this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain(),this.masterGain.connect(this.ctx.destination)),this.ctx)}getLfsrNoiseBuffer(t){if(!this.lfsrNoiseBuf){const a=t.createBuffer(1,131072,t.sampleRate),o=a.getChannelData(0);let i=251771520;for(let r=0;r<131072;r+=4)i^=i<<13,i^=i>>17,i^=i<<5,i&32768?(o[r]=1,o[r+1]=1,o[r+2]=-1,o[r+3]=-1):(o[r]=0,o[r+1]=0,o[r+2]=0,o[r+3]=0);this.lfsrNoiseBuf=a}return this.lfsrNoiseBuf}getWhiteNoiseBuffer(t){if(!this.whiteNoiseBuf){const a=t.createBuffer(1,1e5,t.sampleRate),o=a.getChannelData(0);let i=251771520;for(let r=0;r<1e5;r++)i^=i<<13,i^=i>>17,i^=i<<5,o[r]=(i&1023)/512-1;this.whiteNoiseBuf=a}return this.whiteNoiseBuf}getPulseBuffer(t,e){let a=this.pulseBufs.get(e);if(!a){a=t.createBuffer(1,1024,t.sampleRate);const i=a.getChannelData(0),r=e/100*1024;for(let s=0;s<1024;s++)i[s]=s<r?1:-1;this.pulseBufs.set(e,a)}return a}getCycleBuffer(t,e){let a=this.cycleBufs.get(e);if(!a){a=t.createBuffer(1,1024,t.sampleRate);const i=a.getChannelData(0),r=[770763591,3356908179],p=[15,31,63][e-4]??15;for(let c=0;c<1024;c+=4){const l=c>>2&p;!!(r[l>>5]&1<<(31&l))?(i[c]=1,i[c+1]=1,i[c+2]=-1,i[c+3]=-1):(i[c]=0,i[c+1]=0,i[c+2]=0,i[c+3]=0)}this.cycleBufs.set(e,a)}return a}createMakeCodeSource(t,e,a){const o=Lt[e];if(o){const s=t.createOscillator();return s.type=o,s.frequency.value=tt(a),s}let i=null;if(e===4?i=this.getLfsrNoiseBuffer(t):e===5?i=this.getWhiteNoiseBuffer(t):e>=11&&e<=15?i=this.getPulseBuffer(t,10*(e-10)):e>=16&&e<=18&&(i=this.getCycleBuffer(t,e-16+4)),!i)return null;const r=t.createBufferSource();return r.buffer=i,r.loop=!0,e===4||e>=16&&e<=18?r.playbackRate.value=Math.max(.01,a/(t.sampleRate/4)):e!==5&&(r.playbackRate.value=Math.max(.01,a/(t.sampleRate/1024))),r}scheduleInstructions(t,e){const a=this.ctx,o=this.masterGain;if(!a||!o||!t.length||this.activeNodes.size>48)return;const i=new Map,r=new Map;let s=e,p=0;for(let l=0;l<t.length;l++){const b=t[l],g=b.durationMs/1e3,h=b.waveform;if(h===0||g<=0){s+=g;continue}const d=h>=11&&h<=15,f=v=>Math.max(0,v/1024/4*(d?.5:1)*this.musicVolume);let y=i.get(h),u=r.get(h);if(!y||!u){const v=this.createMakeCodeSource(a,h,b.startFreq);if(!v){s+=g;continue}y=v,u=a.createGain(),u.gain.value=0,y.connect(u),u.connect(o),y.start(e),i.set(h,y),r.set(h,u)}if(p&&p!==h&&r.get(p)?.gain.setTargetAtTime(0,s,.015),y instanceof OscillatorNode)y.frequency.setValueAtTime(tt(b.startFreq),s),y.frequency.linearRampToValueAtTime(tt(b.endFreq),s+g);else if(h===4||h>=16&&h<=18){const v=a.sampleRate/4;y.playbackRate.setValueAtTime(Math.max(.01,b.startFreq/v),s),y.playbackRate.linearRampToValueAtTime(Math.max(.01,b.endFreq/v),s+g)}else if(h!==5){const v=a.sampleRate/1024;y.playbackRate.setValueAtTime(Math.max(.01,b.startFreq/v),s),y.playbackRate.linearRampToValueAtTime(Math.max(.01,b.endFreq/v),s+g)}u.gain.setValueAtTime(f(b.startVol),s),u.gain.linearRampToValueAtTime(f(b.endVol),s+g),p=h,s+=g}const c=s+.03;for(const[l,b]of i){const g=r.get(l);g.gain.setTargetAtTime(0,s,.01),this.activeNodes.add(b),b.onended=()=>{this.activeNodes.delete(b);try{b.disconnect()}catch{}try{g.disconnect()}catch{}};try{b.stop(c)}catch{}}}playSfx(t){const e=Math.max(10,t.durationMs||80),a=this.ensureContext();if(!a||!this.masterGain||a.state!=="running"||this.hostMuted||this.hostVolume<=0)return e;const o=Ct[t.wave]??3,i=t.effect===0&&t.curve===0?1:Math.max(4,Math.min(20,Math.round(e/15))),r=[],s=e/i;for(let p=0;p<i;p++){const c=p/i,l=(p+1)/i,b=v=>t.curve===1?Math.sin(v*(Math.PI/2)):t.curve===2?Math.log(1+9*v)/Math.log(10):v,g=v=>t.startFreq+(t.endFreq-t.startFreq)*b(v),h=v=>t.startVol+(t.endVol-t.startVol)*v;let d=g(c),f=g(l),y=h(c),u=h(l);if(t.effect===1||t.effect===3){const v=t.effect===3?.14:.06;d*=1+Math.sin(c*Math.PI*6)*v,f*=1+Math.sin(l*Math.PI*6)*v}t.effect===2&&(y*=.65+.35*Math.cos(c*Math.PI*6),u*=.65+.35*Math.cos(l*Math.PI*6)),r.push({waveform:o,startFreq:d,endFreq:f,durationMs:s,startVol:y,endVol:u})}return this.scheduleInstructions(r,a.currentTime+.004),e}playSong(t,e){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);const a=this.ensureContext();if(!a||!this.masterGain)return;const o=this.songGeneration,i=e===2,r=6e4/(t.beatsPerMinute||120)/(t.ticksPerBeat||4),s=Math.max(1,t.measures*t.beatsPerMeasure*t.ticksPerBeat),p=new Array(t.tracks.length).fill(0);let c=0,l=a.currentTime+.02;const b=()=>{if(o!==this.songGeneration||!this.ctx||!this.masterGain)return;if(this.ctx.state!=="running"||this.hostPaused){l=this.ctx.currentTime+.03;return}const g=this.ctx.currentTime+.14;for(;l<g;){for(let h=0;h<t.tracks.length;h++){const d=t.tracks[h],f=d.notes;let y=p[h];for(;y<f.length&&f[y].startTick<c;)y++;for(;y<f.length&&f[y].startTick===c;){const u=f[y],v=(u.velocity??128)/128,k=Math.max(20,(u.endTick-u.startTick)*r),C=100*v;for(const P of u.notes)if(d.drums){const B=d.drums[P.note];B&&this.scheduleInstructions(Et(B,C),l)}else{const B=St[P.note]??440;this.scheduleInstructions(Pt(d.instrument,B,k,C),l)}y++}p[h]=y}if(c++,l+=r/1e3,c>=s)if(i)c=0,p.fill(0);else{this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);return}}};if(this.activeSongTimer=window.setInterval(b,40),b(),e===0)return new Promise(g=>setTimeout(g,s*r))}}class ut{isResetAbort=!0}function qt(){const n=Array.prototype;n.removeAt||Object.defineProperty(Array.prototype,"removeAt",{value:function(e){if(e>=0&&e<this.length)return this.splice(e,1)[0]},configurable:!0,writable:!0}),n.get||Object.defineProperty(Array.prototype,"get",{value:function(e){return this[e]},configurable:!0,writable:!0})}class et{x=80;y=60;vx=0;vy=0;ax=0;ay=0;z=0;scale=1;lifespan=0;data={};_image;_kind;_flags=0;_destroyed=!1;rt;constructor(t,e,a){this.rt=t,this._image=e,this._kind=a}get image(){return this._image}set image(t){this._image=t}get width(){return this._image?this._image.width:0}get height(){return this._image?this._image.height:0}get left(){return this.x-this.width/2}set left(t){this.x=t+this.width/2}get right(){return this.x+this.width/2}set right(t){this.x=t-this.width/2}get top(){return this.y-this.height/2}set top(t){this.y=t+this.height/2}get bottom(){return this.y+this.height/2}set bottom(t){this.y=t-this.height/2}get flags(){return this._flags}setPosition(t,e){this.x=t,this.y=e}setVelocity(t,e){this.vx=t,this.vy=e}setImage(t){this._image=t}setFlag(t,e){e?this._flags|=t:this._flags&=~t}hasFlag(t){return(this._flags&t)!==0}setStayInScreen(t){this.setFlag(16,t)}kind(){return this._kind}setKind(t){this._kind=t}overlapsWith(t){if(!t||this._destroyed||t.isDestroyed()||!this._image||!t._image||this===t)return!1;const e=Math.round(t.left-this.left),a=Math.round(t.top-this.top);return this._image.overlapsWith(t._image,e,a)}startEffect(t,e=500){this.rt.spawnEffect(this,t,e)}isDestroyed(){return this._destroyed}destroy(t,e=250){this._destroyed||(t&&this.rt.spawnEffect(this,t,e),this._destroyed=!0,this.rt.handleSpriteDestroyed(this))}}class Rt{screen=rt(160,120);audio=new Ft;canvas;ctx;frameImg;frameU32;factory=null;generation=0;paused=!1;disposed=!1;runtimeMs=0;bgColor=15;camX=0;camY=0;shakeAmp=0;shakeRemainMs=0;allSprites=[];particles=[];pendingPauses=[];updateHandlers=[];paintHandlers=[];createdHandlers=new Map;destroyedHandlers=new Map;overlapHandlers=[];controlledSprites=[];nextKindId=10;spriteKindObj={};keyState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};virtualState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};gamepadState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};prevPressed={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};buttonListeners={A:{pressed:[],released:[]},B:{pressed:[],released:[]},up:{pressed:[],released:[]},down:{pressed:[],released:[]},left:{pressed:[],released:[]},right:{pressed:[],released:[]}};rafId=null;lastRafTime=0;resetPending=!1;onUiButtonChange;perfFrameDeltas=[];perfWorkSamples=[];lastRenderStamp=0;frameCounter=0;constructor(t,e){qt(),this.canvas=t,this.canvas.width=160,this.canvas.height=120;const a=this.canvas.getContext("2d",{alpha:!1});if(!a)throw new Error("Unable to acquire 2D context");this.ctx=a,this.frameImg=a.createImageData(160,120),this.frameU32=new Uint32Array(this.frameImg.data.buffer),this.onUiButtonChange=e,this.initSpriteKinds()}initSpriteKinds(){this.nextKindId=10,this.spriteKindObj={Player:1,Projectile:2,Food:3,Enemy:4,create:()=>++this.nextKindId}}makeButtonApi(t){return{isPressed:()=>this.isButtonPressed(t),onEvent:(e,a)=>{e===1?this.buttonListeners[t].pressed.push(a):e===2&&this.buttonListeners[t].released.push(a)}}}isButtonPressed(t){return!!(this.keyState[t]||this.virtualState[t]||this.gamepadState[t])}setVirtualButton(t,e){this.virtualState[t]!==e&&(this.virtualState[t]=e,e&&this.audio.resumeOnGesture(),this.syncButtonEdge(t))}setKeyboardButton(t,e){this.keyState[t]!==e&&(this.keyState[t]=e,e&&this.audio.resumeOnGesture(),this.syncButtonEdge(t))}clearAllInputs(){["A","B","up","down","left","right"].forEach(t=>{this.keyState[t]=!1,this.virtualState[t]=!1,this.gamepadState[t]=!1,this.syncButtonEdge(t)})}syncButtonEdge(t){const e=this.isButtonPressed(t),a=this.prevPressed[t];if(e===a||(this.prevPressed[t]=e,this.onUiButtonChange?.(t,e),this.paused))return;const o=e?this.buttonListeners[t].pressed:this.buttonListeners[t].released;for(let i=0;i<o.length;i++)o[i]()}pollGamepad(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return;const t=navigator.getGamepads();if(!t)return;let e=!1,a=!1,o=!1,i=!1,r=!1,s=!1;for(let c=0;c<t.length;c++){const l=t[c];!l||!l.buttons||(l.buttons[0]?.pressed&&(e=!0),l.buttons[1]?.pressed&&(a=!0),(l.buttons[12]?.pressed||(l.axes[1]??0)<-.5)&&(o=!0),(l.buttons[13]?.pressed||(l.axes[1]??0)>.5)&&(i=!0),(l.buttons[14]?.pressed||(l.axes[0]??0)<-.5)&&(r=!0),(l.buttons[15]?.pressed||(l.axes[0]??0)>.5)&&(s=!0))}const p={A:e,B:a,up:o,down:i,left:r,right:s};["A","B","up","down","left","right"].forEach(c=>{this.gamepadState[c]!==p[c]&&(this.gamepadState[c]=p[c],this.syncButtonEdge(c))})}resetStateForReboot(){this.generation++;const t=this.generation,e=this.pendingPauses;this.pendingPauses=[];for(const a of e)a.generation!==t&&a.reject(new ut);this.audio.stopAll(),this.runtimeMs=0,this.bgColor=15,this.camX=0,this.camY=0,this.shakeAmp=0,this.shakeRemainMs=0,this.allSprites=[],this.particles=[],this.updateHandlers=[],this.paintHandlers=[],this.createdHandlers.clear(),this.destroyedHandlers.clear(),this.overlapHandlers=[],this.controlledSprites=[];for(const a of["A","B","up","down","left","right"])this.buttonListeners[a].pressed=[],this.buttonListeners[a].released=[];this.initSpriteKinds(),this.screen.fill(this.bgColor)}buildEnv(){const t=Object.create(Math);t.idiv=(i,r)=>(i|0)/(r|0)|0;const e=i=>{const r=this.generation,s=Math.max(0,Number(i)||0);return new Promise((p,c)=>{this.pendingPauses.push({remainMs:s,generation:r,resolve:p,reject:c})})},a=i=>{try{const r=i();r&&typeof r.catch=="function"&&r.catch(s=>{s&&s.isResetAbort||console.error("[NativeArcade runInParallel]",s)})}catch(r){if(r&&r.isResetAbort)return;console.error("[NativeArcade runInParallel]",r)}};return{Math:t,randint:(i,r)=>{const s=Math.ceil(i),p=Math.floor(r);return s>=p?s:s+Math.floor(Math.random()*(p-s+1))},img:xt,hex:kt,pause:e,screen:this.screen,Image:Y,Sprite:et,SpriteFlag:{Ghost:1,AutoDestroy:2,Invisible:4,RelativeToCamera:8,StayInScreen:16,DestroyOnWall:32,ShowPhysics:64},ControllerButtonEvent:{Pressed:1,Released:2},WaveShape:{Sine:U.Sine,Sawtooth:U.Sawtooth,Triangle:U.Triangle,Square:U.Square,Noise:U.Noise},InterpolationCurve:{Linear:Z.Linear,Curve:Z.Curve,Logarithmic:Z.Logarithmic},SoundExpressionEffect:{None:J.None,Vibrato:J.Vibrato,Tremolo:J.Tremolo,Warble:J.Warble},SpriteKind:this.spriteKindObj,image:{create:rt,font5:nt,width:()=>this.screen.width,height:()=>this.screen.height},scene:{setBackgroundColor:i=>{this.bgColor=i&15},centerCameraAt:(i,r)=>{this.camX=Math.round(i-80),this.camY=Math.round(r-60)},cameraShake:(i=4,r=500)=>{this.shakeAmp=Math.max(this.shakeAmp,Number(i)||0),this.shakeRemainMs=Math.max(this.shakeRemainMs,Number(r)||0)}},effects:{disintegrate:{kind:"disintegrate"},ashes:{kind:"ashes"}},sprites:{create:(i,r=0)=>{const s=new et(this,i,r);this.allSprites.push(s);const p=this.createdHandlers.get(r);if(p)for(let c=0;c<p.length;c++)p[c](s);return s},createProjectileFromSprite:(i,r,s,p)=>{const c=this.spriteKindObj.Projectile||2,l=new et(this,i,c);l.setPosition(r?r.x:80,r?r.y:60),l.setVelocity(s,p),l.setFlag(2,!0),this.allSprites.push(l);const b=this.createdHandlers.get(c);if(b)for(let g=0;g<b.length;g++)b[g](l);return l},allOfKind:i=>this.allSprites.filter(r=>!r.isDestroyed()&&r.kind()===i),onCreated:(i,r)=>{let s=this.createdHandlers.get(i);s||(s=[],this.createdHandlers.set(i,s)),s.push(r)},onDestroyed:(i,r)=>{let s=this.destroyedHandlers.get(i);s||(s=[],this.destroyedHandlers.set(i,s)),s.push(r)},onOverlap:(i,r,s)=>{this.overlapHandlers.push({a:i,b:r,cb:s})}},controller:{A:this.makeButtonApi("A"),B:this.makeButtonApi("B"),up:this.makeButtonApi("up"),down:this.makeButtonApi("down"),left:this.makeButtonApi("left"),right:this.makeButtonApi("right"),moveSprite:(i,r=100,s=100)=>{this.controlledSprites=this.controlledSprites.filter(p=>p.sprite!==i),i&&(r||s)&&this.controlledSprites.push({sprite:i,vx:r,vy:s})}},music:this.audio.api,control:{runInParallel:a},game:{runtime:()=>Math.round(this.runtimeMs),onUpdate:i=>{this.updateHandlers.push(i)},onPaint:i=>{this.paintHandlers.push(i)},reset:()=>{this.resetPending=!0}}}}handleSpriteDestroyed(t){const e=this.allSprites.indexOf(t);e>=0&&this.allSprites.splice(e,1);const a=this.destroyedHandlers.get(t.kind());if(a)for(let o=0;o<a.length;o++)a[o](t)}spawnEffect(t,e,a){const o=t.image,i=e.kind==="disintegrate"?16:8,r=Math.max(40,a||150);for(let s=0;s<i;s++){let p=1;if(o&&o.width>0&&o.height>0)for(let b=0;b<4;b++){const g=Math.floor(Math.random()*o.width),h=Math.floor(Math.random()*o.height),d=o.getPixel(g,h);if(d){p=d;break}}const c=e.kind==="disintegrate"?45+Math.random()*55:20+Math.random()*35,l=Math.random()*Math.PI*2;this.particles.push({x:t.left+Math.random()*Math.max(1,t.width),y:t.top+Math.random()*Math.max(1,t.height),vx:Math.cos(l)*c,vy:Math.sin(l)*c,color:p,remainMs:r*(.5+Math.random()*.6)})}}start(t){if(this.factory=t,this.boot(),this.rafId===null){this.lastRafTime=performance.now(),this.lastRenderStamp=this.lastRafTime;const e=a=>{this.disposed||(this.rafId=requestAnimationFrame(e),this.onAnimationFrame(a))};this.rafId=requestAnimationFrame(e)}}boot(){if(this.resetStateForReboot(),!!this.factory)try{const t=this.factory(this.buildEnv());t&&typeof t.catch=="function"&&t.catch(e=>{e&&e.isResetAbort||console.error("[NativeArcade mountGame]",e)})}catch(t){if(t&&t.isResetAbort)return;console.error("[NativeArcade mountGame]",t)}}reset(){this.paused=!1,this.audio.setPaused(!1),this.resetPending=!1,this.boot()}setPaused(t){this.paused=!!t,this.audio.setPaused(this.paused),this.paused||(this.lastRafTime=performance.now())}isPaused(){return this.paused}onAnimationFrame(t){if(this.paused){this.lastRafTime=t;return}const e=t-this.lastRafTime;this.lastRafTime=t;const a=Math.min(50,Math.max(0,e));if(a<=0)return;const o=performance.now();this.stepFrame(a);const i=performance.now();this.lastRenderStamp>0&&(this.perfFrameDeltas.push(i-this.lastRenderStamp),this.perfFrameDeltas.length>240&&this.perfFrameDeltas.shift()),this.lastRenderStamp=i,this.perfWorkSamples.push(i-o),this.perfWorkSamples.length>240&&this.perfWorkSamples.shift(),this.frameCounter++,this.resetPending&&(this.resetPending=!1,this.boot())}stepFrame(t){this.runtimeMs+=t;const e=t/1e3;if(this.pollGamepad(),this.pendingPauses.length>0){const h=this.generation,d=[];let f=0;for(let y=0;y<this.pendingPauses.length;y++){const u=this.pendingPauses[y];u.generation===h&&(u.remainMs-=t,u.remainMs<=0?d.push(u):this.pendingPauses[f++]=u)}this.pendingPauses.length=f;for(let y=0;y<d.length;y++)d[y].resolve()}for(let h=0;h<this.controlledSprites.length;h++){const{sprite:d,vx:f,vy:y}=this.controlledSprites[h];if(d.isDestroyed())continue;let u=0,v=0;this.isButtonPressed("left")&&(u-=1),this.isButtonPressed("right")&&(u+=1),this.isButtonPressed("up")&&(v-=1),this.isButtonPressed("down")&&(v+=1),u!==0&&v!==0&&(u*=Math.SQRT1_2,v*=Math.SQRT1_2),d.vx=u*f,d.vy=v*y}const a=this.camX,o=this.camY;for(let h=this.allSprites.length-1;h>=0;h--){const d=this.allSprites[h];if(!d.isDestroyed()){if(d.ax&&(d.vx+=d.ax*e),d.ay&&(d.vy+=d.ay*e),d.vx&&(d.x+=d.vx*e),d.vy&&(d.y+=d.vy*e),d.hasFlag(16)){const f=d.hasFlag(8)?0:a,y=d.hasFlag(8)?0:o,u=d.width/2,v=d.height/2;d.x<f+u?d.x=f+u:d.x>f+160-u&&(d.x=f+160-u),d.y<y+v?d.y=y+v:d.y>y+120-v&&(d.y=y+120-v)}if(d.lifespan>0&&(d.lifespan-=t,d.lifespan<=0)){d.destroy();continue}if(d.hasFlag(2)){const f=d.hasFlag(8)?0:a,y=d.hasFlag(8)?0:o;if(d.right<f||d.left>f+160||d.bottom<y||d.top>y+120){d.destroy();continue}}}}for(let h=0;h<this.updateHandlers.length;h++)this.updateHandlers[h]();for(let h=0;h<this.overlapHandlers.length;h++){const{a:d,b:f,cb:y}=this.overlapHandlers[h],u=this.allSprites;for(let v=0;v<u.length;v++){const k=u[v];if(!(k.isDestroyed()||k.kind()!==d||k.hasFlag(1)))for(let C=0;C<u.length;C++){const P=u[C];if(!(P===k||P.isDestroyed()||P.kind()!==f||P.hasFlag(1))&&!(k.right<=P.left||k.left>=P.right||k.bottom<=P.top||k.top>=P.bottom)&&(k.overlapsWith(P)&&y(k,P),k.isDestroyed()))break}}}this.screen.fill(this.bgColor);let i=0,r=0;if(this.shakeRemainMs>0){this.shakeRemainMs-=t;const h=this.shakeAmp;i=Math.round((Math.random()*2-1)*h),r=Math.round((Math.random()*2-1)*h),this.shakeRemainMs<=0&&(this.shakeAmp=0,this.shakeRemainMs=0)}const s=this.allSprites.filter(h=>!h.isDestroyed()&&!h.hasFlag(4)&&h.image).sort((h,d)=>h.z-d.z),p=this.camX+i,c=this.camY+r;for(let h=0;h<this.paintHandlers.length;h++)this.paintHandlers[h]();for(let h=0;h<s.length;h++){const d=s[h],f=d.hasFlag(8),y=Math.round(d.left-(f?0:p)),u=Math.round(d.top-(f?0:c));this.screen.drawTransparentImage(d.image,y,u)}if(this.particles.length>0){let h=0;for(let d=0;d<this.particles.length;d++){const f=this.particles[d];f.remainMs-=t,!(f.remainMs<=0)&&(f.x+=f.vx*e,f.y+=f.vy*e,this.screen.setPixel(Math.round(f.x-p),Math.round(f.y-c),f.color),this.particles[h++]=f)}this.particles.length=h}const l=this.screen.data,b=this.frameU32,g=l.length;for(let h=0;h<g;h++)b[h]=wt[l[h]&15];this.ctx.putImageData(this.frameImg,0,0)}getPerfStats(){const t=this.perfFrameDeltas,e=this.perfWorkSamples,a=[...t].sort((p,c)=>p-c),o=t.length?t.reduce((p,c)=>p+c,0)/t.length:0,i=a.length?a[Math.min(a.length-1,Math.floor(a.length*.95))]:0,r=a.length?a[a.length-1]:0,s=e.length?e.reduce((p,c)=>p+c,0)/e.length:0;return{frameCounter:this.frameCounter,fps:o>0?Number((1e3/o).toFixed(2)):0,meanDeltaMs:Number(o.toFixed(2)),p95DeltaMs:Number(i.toFixed(2)),maxDeltaMs:Number(r.toFixed(2)),avgWorkMs:Number(s.toFixed(2)),spriteCount:this.allSprites.length}}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.generation++;const t=this.pendingPauses;this.pendingPauses=[];for(const e of t)e.reject(new ut);this.audio.dispose(),this.allSprites=[],this.particles=[]}}function It(){if(document.getElementById("portfolio-arcade-native-style"))return;const n=document.createElement("style");n.id="portfolio-arcade-native-style",n.textContent=vt,document.head.append(n)}const ht={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"A",KeyJ:"A",Space:"A",Enter:"A",KeyX:"B",KeyK:"B",ShiftLeft:"B",ShiftRight:"B"};async function Nt({screen:n,nativeUrl:t,title:e,text:a,layout:o,onSaveLayout:i,audio:r,signal:s,onStatus:p,onReady:c}){It(),p(a.loading);const l=document.createElement("div");l.id="wrap",l.className="arcade-native-wrap",l.innerHTML=`
    <div class="game-player">
      <div class="game-embed">
        <canvas id="game-screen" width="160" height="120" tabindex="0" role="application" aria-label=""></canvas>
      </div>
      <div class="game-sys-button-group">
        <button type="button" class="game-sys-button game-pause-button no-select"></button>
        <button type="button" class="game-sys-button game-reset-button no-select">
          <svg class="game-reset-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
        </button>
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
        <svg xmlns="http://www.w3.org/2000/svg" class="game-joystick-svg" viewBox="1 0 40 40" width="200px" height="200px">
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
  `;const b=l.querySelector("#game-screen");b.setAttribute("aria-label",e||"Game");const g=l.querySelector(".game-sys-button-group"),h=l.querySelector(".game-pause-button"),d=l.querySelector(".game-reset-button");d.title=a.reset,d.setAttribute("aria-label",a.reset);const f=l.querySelector(".button-a"),y=l.querySelector(".button-b"),u=l.querySelector(".game-joystick"),v=l.querySelector(".dpad-up"),k=l.querySelector(".dpad-down"),C=l.querySelector(".dpad-left"),P=l.querySelector(".dpad-right"),B=l.querySelector(".joystick-handle"),S=new Rt(b,(m,A)=>{m==="A"?f.classList.toggle("pressed",A):m==="B"?y.classList.toggle("pressed",A):m==="up"?v.classList.toggle("active",A):m==="down"?k.classList.toggle("active",A):m==="left"?C.classList.toggle("active",A):m==="right"&&P.classList.toggle("active",A)});n.__nativeRuntime=S;const _=m=>{h.textContent=m?a.resume:a.pause,h.setAttribute("aria-pressed",String(m))};_(!1),h.addEventListener("click",()=>{S.setPaused(!S.isPaused()),_(S.isPaused())},{signal:s}),d.addEventListener("click",()=>{S.audio.resumeOnGesture(),_(!1),S.reset(),b.focus()},{signal:s}),window.addEventListener("keydown",m=>{if(m.metaKey||m.ctrlKey||m.altKey)return;const A=m.target?.tagName;if(A==="INPUT"||A==="TEXTAREA")return;const w=ht[m.code];w&&(m.preventDefault(),S.setKeyboardButton(w,!0))},{signal:s}),window.addEventListener("keyup",m=>{const A=ht[m.code];A&&S.setKeyboardButton(A,!1)},{signal:s}),window.addEventListener("blur",()=>S.clearAllInputs(),{signal:s});function N(m,A){let w=null;const T=()=>{w!==null&&(w=null,S.setVirtualButton(A,!1))};m.addEventListener("pointerdown",E=>{l.querySelector(".arcade-editing")||(E.preventDefault(),w=E.pointerId,m.setPointerCapture?.(E.pointerId),S.setVirtualButton(A,!0))},{signal:s}),m.addEventListener("pointerup",E=>{E.pointerId===w&&T()},{signal:s}),m.addEventListener("pointercancel",E=>{E.pointerId===w&&T()},{signal:s})}N(f,"A"),N(y,"B");let R=null;const j=(m,A)=>{S.setVirtualButton("left",m<-.28),S.setVirtualButton("right",m>.28),S.setVirtualButton("up",A<-.28),S.setVirtualButton("down",A>.28),B&&(B.setAttribute("cx",String(20+m*6)),B.setAttribute("cy",String(20+A*6)))},V=m=>{const A=u.getBoundingClientRect(),w=A.left+A.width/2,T=A.top+A.height/2,E=Math.max(1,Math.min(A.width,A.height)*.4);let L=(m.clientX-w)/E,I=(m.clientY-T)/E;const D=Math.hypot(L,I);D>1&&(L/=D,I/=D),j(L,I)};u.addEventListener("pointerdown",m=>{l.querySelector(".arcade-editing")||(m.preventDefault(),R=m.pointerId,u.setPointerCapture?.(m.pointerId),V(m))},{signal:s}),u.addEventListener("pointermove",m=>{m.pointerId===R&&V(m)},{signal:s});const O=m=>{m.pointerId===R&&(R=null,j(0,0))};u.addEventListener("pointerup",O,{signal:s}),u.addEventListener("pointercancel",O,{signal:s}),n.replaceChildren(l),pt(g,a,location.origin,o,m=>{m?.type==="portfolio-arcade:layout"&&i(m.layout)});const x=await import(t);return s.aborted?(S.dispose(),null):(S.audio.setHostAudio(r.volume,r.muted||r.volume<=0),S.start(x.mountGame),p(""),c?.(),b.focus(),{syncAudio:(m,A)=>S.audio.setHostAudio(m,A),focus:()=>b.focus(),dispose:()=>{S.dispose(),n.__nativeRuntime=null,l.remove()}})}function _t(n,t,e,a,o,i){const r=document.documentElement;if(r.dataset.portfolioArcade="",r.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const u=document.createElement("style");u.id="portfolio-arcade-style",u.textContent=n,document.head.append(u)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let _=function(x){let m=v.get(x);return m||(m=x.createGain(),m.gain.value=B(),P.call(m,x.destination),v.set(x,m),k.add(x)),m},N=function(){if(u.paused||u.muted||u.volume<=0)return;k.forEach(m=>{m.state==="suspended"&&m.resume?.().catch(()=>{})});const x=globalThis.pxsim?.AudioContextManager?.context?.();x&&x.state==="suspended"&&x.resume?.().catch(()=>{})},R=function(){k.forEach(m=>{m.state==="running"&&m.suspend?.().catch(()=>{})});const x=globalThis.pxsim?.AudioContextManager?.context?.();x&&x.state==="running"&&x.suspend?.().catch(()=>{})},j=function(x){u.paused=!!x,u.paused?R():N()},V=function(){const x=globalThis.pxsim;for(const m of[...C]){try{x?.music?._sequencerStop?.(m)}catch{}try{x?.music?._sequencerDispose?.(m)}catch{}}C.clear();try{x?.music?.stopPlaying?.()}catch{}try{x?.codal?.music?.__stopSoundExpressions?.()}catch{}try{x?.AudioContextManager?.stopAll?.()}catch{}try{x?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},O=function(x,m){typeof x=="number"&&Number.isFinite(x)&&(u.volume=Math.max(0,Math.min(1,x))),typeof m=="boolean"&&(u.muted=m);const A=B();k.forEach(w=>{const T=v.get(w);T&&T.gain.setTargetAtTime(A,w.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(u.muted||u.volume<=0),!u.paused&&A>0&&N()};var b=_,g=N,h=R,d=j,f=V,y=O;const u={volume:.8,muted:!1,paused:!1},v=new WeakMap,k=new Set,C=new Set,P=globalThis.AudioNode?.prototype?.connect,B=()=>u.muted?0:Math.max(0,Math.min(1,u.volume)),S=globalThis.pxsim?.music;if(S&&!S.__portfolioSequencerPatched){if(S.__portfolioSequencerPatched=!0,typeof S._createSequencer=="function"){const x=S._createSequencer;S._createSequencer=function(...m){const A=x.apply(this,m);return C.add(A),A}}if(typeof S._sequencerDispose=="function"){const x=S._sequencerDispose;S._sequencerDispose=function(m,...A){return C.delete(m),x.call(this,m,...A)}}}P&&(globalThis.AudioNode.prototype.connect=function(m,...A){const w=this?.context;if(w&&m===w.destination){const T=_(w);if(this!==T)return P.call(this,T,...A),m}return P.call(this,m,...A)}),globalThis.addEventListener("message",x=>{x.origin===e&&x.data?.type==="portfolio-arcade:audio"&&O(x.data.volume,x.data.muted)}),globalThis.addEventListener("pointerdown",N,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",N,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:O,setPaused:j,suspendContexts:R,stopAllAudio:V,state:u}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(o?.volume??.8,!!o?.muted);const s=document.querySelector(".game-sys-button-group");i(s,t,e,a);const p=s.querySelector(".game-reset-button");let c=s.querySelector(".game-pause-button");c||(c=document.createElement("button"),c.type="button",c.className="game-sys-button game-pause-button no-select",s.prepend(c)),p.title=t.reset;const l=u=>{c.textContent=u?t.resume:t.pause,c.setAttribute("aria-pressed",String(u))};l(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),l(!1)},p&&!p.dataset.portfolioAudioReset&&(p.dataset.portfolioAudioReset="1",p.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),c.onclick=()=>{const u=globalThis.pxsim?.runtime;!u?.running||u.dead||(u.pausedOnBreakpoint?(u.resumeAllPausedScheduled(),u.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(u.pauseScheduled(),u.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),l(u.pausedOnBreakpoint))}}class Vt extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const t=this.lifecycle=new AbortController,{signal:e}=t,a=this.querySelector("[data-start]"),o=this.querySelector("[data-screen]"),i=this.querySelector("[data-status]"),r=bt(document.documentElement.lang.startsWith("zh")),s=this.querySelector("[data-fullscreen]"),p=this.querySelector("[data-back]"),c=this.querySelector("[data-audio]"),l=this.querySelector("[data-audio-toggle]"),b=this.querySelector("[data-audio-popover-mute]"),g=this.querySelector("[data-volume]"),h=this.querySelector("[data-volume-value]"),d=()=>{const M=document.referrer?new URL(document.referrer):null,F=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");M?.origin===location.origin&&history.length>1?history.back():location.assign(F)};p.addEventListener("click",d,{signal:e});const f=()=>{const M=document.fullscreenElement===this||document.webkitFullscreenElement===this;s.textContent=M?r.exitFullscreen:r.fullscreen,s.setAttribute("aria-pressed",String(M))},y=this.requestFullscreen||this.webkitRequestFullscreen;s.disabled=!y||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,s.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await y.call(this)}catch(M){console.warn("Fullscreen unavailable",M)}f(),focusGame()},{signal:e}),document.addEventListener("fullscreenchange",f,{signal:e}),document.addEventListener("webkitfullscreenchange",f,{signal:e});const u="portfolio-arcade:"+this.dataset.game,v="portfolio-arcade-layout",k="portfolio-arcade-audio",C=Object.create(null);let P=null;const B={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(C,JSON.parse(localStorage.getItem(u))),P=JSON.parse(localStorage.getItem(v));const M=JSON.parse(localStorage.getItem(k));if(M&&typeof M.volume=="number"&&Number.isFinite(M.volume)){const F=Math.max(.05,Math.min(1,M.volume));B.volume=F,B.lastVolume=F}}catch{}let S,_,N,R,j,V,O=!1,x=null;const m=this.dataset.engine==="native"&&!!this.dataset.native,A=M=>S?.contentWindow?.postMessage(M,R.origin),w=()=>{O&&N&&_&&G()},T=M=>{i.textContent=M,i.hidden=!M},E=()=>window.matchMedia("(max-width: 639px)").matches,L=()=>{try{localStorage.setItem(k,JSON.stringify({volume:B.lastVolume}))}catch{}},I=()=>{const M=B.muted||B.volume<=0;if(x){x.syncAudio(B.volume,M);return}!S||!R||(A({type:"mute",mute:M}),A({type:"portfolio-arcade:audio",volume:B.volume,muted:M}))},D=()=>{if(!c)return;const M=B.muted||B.volume<=0,F=M?0:Math.round(B.volume*100),K=M?"muted":F<=50?"low":"high",X=M?r.unmute:r.mute;if(c.dataset.audioState=K,g&&(g.value=String(F),g.setAttribute("aria-label",r.volume),g.setAttribute("aria-valuetext",F+"%")),h&&(h.textContent=F+"%"),l){const it=E(),st=it?r.soundControls:X;l.title=st,l.setAttribute("aria-label",st),l.setAttribute("aria-pressed",String(it?c.classList.contains("is-open"):M))}b&&(b.title=X,b.setAttribute("aria-label",X),b.setAttribute("aria-pressed",String(M)))},H=()=>{B.muted||B.volume<=0?(B.muted=!1,B.volume<=0&&(B.volume=B.lastVolume||.8)):B.muted=!0,D(),I()};l&&l.addEventListener("click",()=>{E()?(c.classList.toggle("is-open"),D()):(H(),focusGame())},{signal:e}),b&&b.addEventListener("click",()=>{H()},{signal:e}),g&&(g.addEventListener("input",()=>{const M=Math.max(0,Math.min(100,Number(g.value)||0));B.volume=M/100,M>0?(B.muted=!1,B.lastVolume=B.volume,L()):B.muted=!0,D(),I()},{signal:e}),g.addEventListener("change",()=>{focusGame()},{signal:e})),document.addEventListener("pointerdown",M=>{c?.classList.contains("is-open")&&!c.contains(M.target)&&(c.classList.remove("is-open"),D())},{signal:e}),window.addEventListener("resize",()=>{!E()&&c?.classList.contains("is-open")&&c.classList.remove("is-open"),D()},{signal:e}),D();function G(){const M={volume:B.volume,muted:B.muted||B.volume<=0},F=[yt,r,location.origin,P,M].map(K=>JSON.stringify(K)).join(",");A({type:"run",mute:M.muted,code:"(function(context) { ("+_t.toString()+")("+F+", "+pt.toString()+"); const factory = "+N+`
; return factory(context); })`,cdnUrl:_.cdnUrl,version:_.target,options:{theme:"green",player:""},storedState:C,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+u})}function z(){clearTimeout(V),j?.abort(),x?.dispose(),x=null,S?.remove(),S=void 0,a.textContent=r.retry,a.hidden=!1,T(r.error)}const W=async()=>{a.hidden=!0,T(r.loading),O=!1,N=void 0,_=void 0,j=new AbortController,V=setTimeout(z,25e3);try{if(m){x?.dispose(),x=null,x=await Nt({screen:o,nativeUrl:new URL(this.dataset.native,location.href).href,title:this.dataset.title,text:r,layout:P,onSaveLayout:X=>{P=X;try{localStorage.setItem(v,JSON.stringify(P))}catch{}},audio:B,signal:e,onStatus:T,onReady:()=>{clearTimeout(V),I()}}),clearTimeout(V);return}if(R=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),R.origin!==location.origin)throw new Error("Unexpected simulator origin");S=document.createElement("iframe"),S.title=this.dataset.title,S.allow="autoplay; gamepad; fullscreen 'none'",S.setAttribute("allowtransparency","true"),S.style.colorScheme="normal",S.style.background="transparent",S.style.opacity="0",S.style.transition="opacity 180ms ease",S.src=R.href,o.replaceChildren(S);const M=await fetch(this.dataset.build,{signal:j.signal});if(!M.ok)throw new Error("Missing compiled game");const F=await M.text(),K=F.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!K)throw new Error("Missing MakeCode metadata");_=JSON.parse(K[1]),N=F,w()}catch(M){!e.aborted&&M.name!=="AbortError"&&z()}};a.addEventListener("click",W,{signal:e}),window.addEventListener("message",M=>{if(!S||M.source!==S.contentWindow||M.origin!==R.origin)return;const F=M.data;if(F?.type==="ready")O=!0,w();else if(F?.type==="status"&&F.state==="running")clearTimeout(V),T(""),S.style.opacity="1",I(),S.focus();else if(F?.type==="simulator"&&F.command==="restart")G();else if(F?.type==="portfolio-arcade:layout"){P=F.layout;try{localStorage.setItem(v,JSON.stringify(P))}catch{}}else if(F?.type==="portfolio-arcade:back")d();else if(F?.type==="simulator"&&F.command==="setstate"){F.stateValue==null?delete C[F.stateKey]:C[F.stateKey]=F.stateValue;try{localStorage.setItem(u,JSON.stringify(C))}catch{}}},{signal:e}),e.addEventListener("abort",()=>{clearTimeout(V),j?.abort(),x?.dispose(),x=null,S?.remove()},{once:!0}),W()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",Vt);
