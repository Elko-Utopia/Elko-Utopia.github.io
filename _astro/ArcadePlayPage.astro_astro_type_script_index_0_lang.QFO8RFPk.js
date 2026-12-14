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
`;function bt(n){return n?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",editLayout:"编辑按键位置",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function pt(n,t,e,a,o){if(n.querySelector(".arcade-layout-edit"))return;const s=n.closest(".game-player"),r=s.querySelector(".game-button-svg"),i=s.querySelector(".game-joystick"),h=["a","b"].map(v=>{const T=r.querySelector(".button-"+v),E=r.querySelector(".label-"+v);return{name:v,circle:T,label:E,x:T.cx.baseVal.value,y:T.cy.baseVal.value}}),d=h.map((v,T)=>[h[1-T].x,h[1-T].y]),l=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)"),y=()=>l.matches?"wide":"stacked",b=v=>{const T={};if(!v||typeof v!="object")return T;for(const E of["a","b","directions"])Array.isArray(v[E])&&v[E].length===2&&Number.isFinite(v[E][0])&&Number.isFinite(v[E][1])&&(T[E]=[v[E][0],v[E][1]]);return T};let w={wide:{},stacked:{}};a&&a.version===2&&a.modes&&(w.wide=b(a.modes.wide),w.stacked=b(a.modes.stacked));let p=y(),c=w[p],m=!1,u=null,g=null,k;const P=v=>{typeof o=="function"?o(v):parent.postMessage(v,e)};function F(v,T,E){const L=document.createElement("button");return L.type="button",L.className="game-sys-button no-select"+(E?" "+E:""),L.textContent=v,L.onclick=T,L}function A(){g&&(clearTimeout(g),g=null),x.dataset.confirm="0",x.textContent=t.resetLayout}function S(){w[p]=b(c),P({type:"portfolio-arcade:layout",layout:{version:2,modes:w}})}function _(v){m=!!v,A(),!m&&k&&(s.hasPointerCapture(k.id)&&s.releasePointerCapture(k.id),k=void 0),N.setAttribute("aria-expanded",String(m)),R.hidden=!m,s.classList.toggle("arcade-editing",m)}const N=F("",()=>{m||(u=b(c),_(!0))},"arcade-layout-edit");N.title=t.editLayout,N.setAttribute("aria-label",t.editLayout),N.setAttribute("aria-expanded","false");const R=document.createElement("div");R.className="arcade-edit-bar",R.hidden=!0,R.setAttribute("role","region"),R.setAttribute("aria-label",t.editLayout);const j=F("✓ "+t.doneLayout,()=>{u=null,S(),_(!1)},"arcade-edit-done"),V=F(t.cancelLayout,()=>{u&&(c=b(u),w[p]=c,f()),u=null,_(!1)},"arcade-edit-cancel"),O=document.createElement("span");O.className="arcade-edit-sep",O.setAttribute("aria-hidden","true");const x=F(t.resetLayout,()=>{if(x.dataset.confirm!=="1"){x.dataset.confirm="1",x.textContent=t.confirmResetLayout,g&&clearTimeout(g),g=setTimeout(A,3500);return}A(),c={},w[p]=c,f(),S()},"arcade-edit-reset");x.dataset.confirm="0",R.append(j,V,O,x),n.append(N,R);function f(){const v=s.getBoundingClientRect(),T=r.getScreenCTM()?.inverse();if(!T)return;const E=L=>new DOMPoint(v.left+L[0]*v.width,v.top+L[1]*v.height);if(h.forEach((L,I)=>{const D=c[L.name],H=D&&E(D).matrixTransform(T),[z,G]=H?[H.x,H.y]:d[I],W=`translate(${z-L.x} ${G-L.y})`;L.circle.setAttribute("transform",W),L.label.setAttribute("transform",W)}),i.style.translate="",c.directions){const L=E(c.directions),I=i.getBoundingClientRect();i.style.translate=`${L.x-I.left-I.width/2}px ${L.y-I.top-I.height/2}px`}}s.addEventListener("pointerdown",v=>{if(!m||k||v.button!==0)return;const T=h.find(I=>v.target===I.circle||v.target===I.label),E=T?.circle??(i.contains(v.target)?i:null);if(!E)return;A(),v.preventDefault(),v.stopImmediatePropagation();const L=E.getBoundingClientRect();k={id:v.pointerId,name:T?.name??"directions",x:v.clientX-(L.left+L.width/2),y:v.clientY-(L.top+L.height/2),halfWidth:L.width/2,halfHeight:L.height/2},s.setPointerCapture(k.id)},!0),s.addEventListener("pointermove",v=>{if(!m||v.pointerId!==k?.id)return;v.stopImmediatePropagation();const T=s.getBoundingClientRect(),E=n.getBoundingClientRect().bottom-T.top,L=(H,z,G)=>Math.min(Math.max(H,z),G),I=L(v.clientX-k.x-T.left,k.halfWidth,T.width-k.halfWidth),D=L(v.clientY-k.y-T.top,E+k.halfHeight,T.height-k.halfHeight);c[k.name]=[I/T.width,D/T.height],f()},!0);const M=v=>{v.pointerId===k?.id&&(v.stopImmediatePropagation(),k=void 0,S())};s.addEventListener("pointerup",M,!0),s.addEventListener("pointercancel",M,!0),window.addEventListener("keydown",v=>{m&&(v.key==="Escape"?(v.preventDefault(),V.click()):v.key==="Enter"&&(v.preventDefault(),j.click()))}),window.addEventListener("resize",()=>{const v=y();v!==p&&(m&&(u&&(c=b(u),w[p]=c),u=null,_(!1)),p=v,c=w[p]),f()}),f()}const vt=`.arcade-native-wrap {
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
`,wt=new Uint32Array([4278190080,4294967295,4280361471,4291073023,4281696767,4278843135,4288912420,4283620472,4289543936,4294963847,4291047054,4288644004,4285284444,4291087845,4282205841,4278190080]),$="20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a00250013090412190026000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e0400002c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000320019151512000033000911150b000034000c0a091f080035001715151509003600081416150800370011090503010038000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a00003e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e111111000044001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f110000004a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e000050001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f111100005c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e100062001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f000068001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e006e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a0200007400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c12000079001214080402007a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b19000019010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b0302005b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000",mt=new Map;for(let n=0;n+15<$.length;n+=16){const t=parseInt($.slice(n,n+2),16),e=parseInt($.slice(n+2,n+4),16),a=t|e<<8,o=new Uint8Array(6);for(let s=0;s<6;s++)o[s]=parseInt($.slice(n+4+s*2,n+6+s*2),16);mt.set(a,o)}const nt={charWidth:6,charHeight:5,glyphs:mt};class Y{width;height;data;constructor(t,e,a){this.width=Math.max(0,t|0),this.height=Math.max(0,e|0),this.data=a??new Uint8Array(this.width*this.height)}setPixel(t,e,a){t|=0,e|=0,t>=0&&t<this.width&&e>=0&&e<this.height&&(this.data[t+e*this.width]=a&15)}getPixel(t,e){return t|=0,e|=0,t>=0&&t<this.width&&e>=0&&e<this.height?this.data[t+e*this.width]:0}fill(t){this.data.fill(t&15)}fillRect(t,e,a,o,s){if(t|=0,e|=0,a|=0,o|=0,a<=0||o<=0||t>=this.width||e>=this.height||t+a<=0||e+o<=0)return;let r=t+a-1,i=e+o-1;t<0&&(t=0),e<0&&(e=0),r>=this.width&&(r=this.width-1),i>=this.height&&(i=this.height-1);const h=r-t+1;let d=i-e+1,l=t+e*this.width;const y=s&15;for(;d-- >0;)this.data.fill(y,l,l+h),l+=this.width}drawRect(t,e,a,o,s){t|=0,e|=0,a|=0,o|=0,!(a<=0||o<=0)&&(this.fillRect(t,e,a,1,s),o>1&&(this.fillRect(t,e+o-1,a,1,s),o>2&&(this.fillRect(t,e+1,1,o-2,s),a>1&&this.fillRect(t+a-1,e+1,1,o-2,s))))}drawLine(t,e,a,o,s){t|=0,e|=0,a|=0,o|=0;const r=s&15,i=Math.abs(a-t),h=t<a?1:-1,d=-Math.abs(o-e),l=e<o?1:-1;let y=i+d;const b=this.width,w=this.height,p=this.data;for(;t>=0&&t<b&&e>=0&&e<w&&(p[t+e*b]=r),!(t===a&&e===o);){const c=y<<1;c>=d&&(y+=d,t+=h),c<=i&&(y+=i,e+=l)}}drawImage(t,e,a){this.blitCore(t,e,a,!0,!1)}drawTransparentImage(t,e,a){this.blitCore(t,e,a,!1,!1)}overlapsWith(t,e,a){return this.blitCore(t,e,a,!1,!0)}blitCore(t,e,a,o,s){if(!t)return!1;e|=0,a|=0;const r=t.width,i=t.height,h=this.width,d=this.height;if(e+r<=0||e>=h||a+i<=0||a>=d)return!1;const l=e<0?-e:0,y=e+r>h?h-e:r,b=a<0?-a:0,w=a+i>d?d-a:i,p=y-l;if(p<=0||w<=b)return!1;const c=t.data,m=this.data;for(let u=b;u<w;u++){let g=u*r+l,k=(a+u)*h+(e+l);if(s){for(let P=0;P<p;P++,g++,k++)if(c[g]&&m[k])return!0}else if(o)m.set(c.subarray(g,g+p),k);else for(let P=0;P<p;P++,g++,k++){const F=c[g];F&&(m[k]=F)}}return!1}clone(){return new Y(this.width,this.height,new Uint8Array(this.data))}print(t,e,a,o=1,s=nt){e|=0,a|=0;const r=(o||1)&15,i=e,h=this.width,d=this.height,l=this.data,y=String(t??"");for(let b=0;b<y.length;b++){const w=y.charCodeAt(b);if(w===10){a+=s.charHeight+2,e=i;continue}if(w<32)continue;const p=s.glyphs.get(w);if(p)for(let c=0;c<p.length;c++){const m=e+c;if(m<0||m>=h)continue;const u=p[c];if(u){for(let g=0;g<s.charHeight;g++)if(u&1<<g){const k=a+g;k>=0&&k<d&&(l[m+k*h]=r)}}}e+=s.charWidth}}printCenter(t,e,a=1,o=nt){const s=String(t??""),r=s.length*o.charWidth;this.print(s,(this.width-r)/2,e,a,o)}}function rt(n,t){return new Y(n,t)}const ot=new WeakMap;function xt(n,...t){if(t.length===0){const i=ot.get(n);if(i)return i.clone()}let e=n[0];for(let i=0;i<t.length;i++)e+=String(t[i])+n[i+1];const a=[];for(const i of e.split(/\r?\n/)){const h=i.trim();if(!h)continue;const d=[];for(let l=0;l<h.length;l++){const y=h[l];if(!(y===" "||y==="	"))if(y===".")d.push(0);else{const b=parseInt(y,16);d.push(Number.isNaN(b)?0:b&15)}}d.length>0&&a.push(d)}const o=a.length,s=a.reduce((i,h)=>Math.max(i,h.length),0),r=new Y(s,o);for(let i=0;i<o;i++){const h=a[i],d=i*s;for(let l=0;l<h.length;l++)r.data[d+l]=h[l]}return t.length===0?(ot.set(n,r),r.clone()):r}function kt(n,...t){let e=n[0];for(let r=0;r<t.length;r++)e+=String(t[r])+n[r+1];const a=e.replace(/\s+/g,""),o=a.length>>1,s=new Uint8Array(o);for(let r=0;r<o;r++)s[r]=parseInt(a.slice(r*2,r*2+2),16)||0;return s}var U=(n=>(n[n.Sine=0]="Sine",n[n.Sawtooth=1]="Sawtooth",n[n.Triangle=2]="Triangle",n[n.Square=3]="Square",n[n.Noise=4]="Noise",n))(U||{}),Z=(n=>(n[n.Linear=0]="Linear",n[n.Curve=1]="Curve",n[n.Logarithmic=2]="Logarithmic",n))(Z||{}),J=(n=>(n[n.None=0]="None",n[n.Vibrato=1]="Vibrato",n[n.Tremolo=2]="Tremolo",n[n.Warble=3]="Warble",n))(J||{}),ft=(n=>(n[n.UntilDone=0]="UntilDone",n[n.InBackground=1]="InBackground",n[n.LoopingInBackground=2]="LoopingInBackground",n))(ft||{});const St=[31,33,35,37,39,41,44,46,49,52,55,58,62,65,69,73,78,82,87,92,98,104,110,117,123,131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988,1047,1109,1175,1245,1319,1397,1480,1568,1661,1760,1865,1976,2093,2217,2349,2489,2637,2794,2960,3136,3322,3520,3729,3951,4186,4435,4699,4978,5274,5588,5920,6272,6645,7040,7459,7902];function q(n,t){return n[t]|n[t+1]<<8}function At(n,t){return{waveform:n[t],ampEnvelope:{attack:q(n,t+1),decay:q(n,t+3),sustain:q(n,t+5),release:q(n,t+7),amplitude:q(n,t+9)},pitchEnvelope:{attack:q(n,t+11),decay:q(n,t+13),sustain:q(n,t+15),release:q(n,t+17),amplitude:q(n,t+19)},ampLFO:{frequency:n[t+21],amplitude:q(n,t+22)},pitchLFO:{frequency:n[t+24],amplitude:q(n,t+25)},octave:n[t+27]}}function Mt(n,t){const e=[],a=n[t];for(let o=0;o<a;o++){const s=t+5+7*o;e.push({waveform:n[s],frequency:q(n,s+1),volume:q(n,s+3),duration:q(n,s+5)})}return{startFrequency:q(n,t+1),startVolume:q(n,t+3),steps:e}}function lt(n,t,e,a){const o=[],s=n[t+4];for(let r=0;r<s;r++){const i=n[t+5+r];o.push({note:a?i:(63&i)+12*(e-2)})}return{startTick:q(n,t),endTick:q(n,t+2),notes:o}}function Bt(n,t){if(n[t+1]){const e={id:n[t],instrument:{waveform:0,octave:4,ampEnvelope:{attack:0,decay:0,sustain:0,release:0,amplitude:0}},notes:[],drums:[]},a=q(n,t+2);let o=t+4;for(;o<t+4+a;){const i=Mt(n,o);e.drums.push(i),o+=5+7*i.steps.length}const s=q(n,o);o+=2;const r=t+4+a+s;for(;o<r;){const i=lt(n,o,0,!0);e.notes.push(i),o+=5+i.notes.length}return[e,o]}else{const e=At(n,t+4),a={id:n[t],instrument:e,notes:[]},o=t+4+q(n,t+2),s=q(n,o);let r=o+2;const i=r+s;for(;r<i;){const h=lt(n,r,e.octave,!1);a.notes.push(h),r+=5+h.notes.length}return[a,r]}}function Tt(n){const t={beatsPerMinute:q(n,1)||120,beatsPerMeasure:n[3]||4,ticksPerBeat:n[4]||4,measures:n[5]||1,tracks:[]},e=n[6];let a=7;for(let s=0;s<e;s++){const[r,i]=Bt(n,a);t.tracks.push(r),a=i}const o=new Set;for(;a<n.length;){const s=n[a],r=t.tracks.find(i=>i.id===s&&!o.has(i))||t.tracks.find(i=>i.id===s);if(!r)break;o.add(r);for(let i=0;i<r.notes.length;i++)r.notes[i].velocity=n[a+i+1];a+=r.notes.length+1}return t}function at(n,t,e){if(t>e){const a=at(n,e,e),o=t-e;return o>n.release?0:n.release>0?a-a/n.release*o:0}if(t<n.attack)return n.attack>0?n.amplitude/n.attack*t:n.amplitude;if(t<n.attack+n.decay){const a=n.sustain/1024*n.amplitude;return n.decay>0?n.amplitude-(n.amplitude-a)/n.decay*(t-n.attack):a}return n.sustain/1024*n.amplitude}function gt(n,t){return Math.cos(t/1e3*n.frequency*2*Math.PI)*n.amplitude}function ct(n,t,e,a){let o=0;return n.ampEnvelope.amplitude&&(o+=at(n.ampEnvelope,e,t)),n.ampLFO?.amplitude&&(o+=gt(n.ampLFO,e)),Math.max(0,Math.min(o,n.ampEnvelope.amplitude))/1024*a|0}function dt(n,t,e,a){let o=0;return n.pitchEnvelope?.amplitude&&(o+=at(n.pitchEnvelope,a,e)),n.pitchLFO?.amplitude&&(o+=gt(n.pitchLFO,a)),Math.max(t+o,0)|0}function Q(n,t,e,a){const o=n.attack+n.decay;return t<n.attack?n.attack:t<o&&o<e?o:t<e?e:t<e+n.release?Math.min(a,e+n.release):a}function Pt(n,t,e,a=100){const o=e+n.ampEnvelope.release;if(o<=0)return[];const s=n.ampLFO?.amplitude?Math.max(500/n.ampLFO.frequency,50):50,r=n.pitchLFO?.amplitude?Math.max(500/n.pitchLFO.frequency,50):50,i=[0];let h=n.ampEnvelope.attack,d=n.pitchEnvelope?.amplitude?n.pitchEnvelope.attack:o,l=n.pitchLFO?.amplitude?r:o,y=n.ampLFO?.amplitude?s:o,b=0;for(;b<o&&(h<=d&&h<=l&&h<=y?(b=h,i.push(h),h=Q(n.ampEnvelope,b,e,o)):d<=l&&d<=y&&d<o?(b=d,i.push(d),d=n.pitchEnvelope?Q(n.pitchEnvelope,b,e,o):o):l<=y&&l<o?(b=l,i.push(l),l+=r):y<o?(b=y,i.push(y),y+=s):b<e?(b=e,i.push(e)):(b=o,i.push(o)),!(b>=o));){for(;h<=b&&h<o;)h=Q(n.ampEnvelope,b,e,o);for(;d<=b&&d<o&&n.pitchEnvelope;)d=Q(n.pitchEnvelope,b,e,o);for(;y<=b;)y+=s;for(;l<=b;)l+=r}const w=[];let p=ct(n,e,0,a),c=dt(n,t,e,0),m=0;for(let u=1;u<i.length;u++){const g=i[u];if(g-m<5)continue;const k=ct(n,e,g,a),P=dt(n,t,e,g);w.push({waveform:n.waveform,startFreq:c,endFreq:P,durationMs:g-m,startVol:255*p>>6,endVol:255*k>>6}),p=k,c=P,m=g}return p>0&&w.push({waveform:n.waveform,startFreq:c,endFreq:c,durationMs:10,startVol:255*p>>6,endVol:0}),w}function Et(n,t=100){if(!n.steps.length)return[];const e=i=>i/1024*t|0,a=[];let o=n.startVolume,s=n.startFrequency;for(const i of n.steps)i.duration>0&&a.push({waveform:i.waveform,startFreq:s,endFreq:i.frequency,durationMs:i.duration,startVol:255*e(o)>>6,endVol:255*e(i.volume)>>6}),o=i.volume,s=i.frequency;const r=n.steps[n.steps.length-1].waveform;return a.push({waveform:r,startFreq:s,endFreq:s,durationMs:10,startVol:255*e(o)>>6,endVol:0}),a}const Lt={1:"triangle",2:"sawtooth",3:"sine"},Ft={0:3,1:2,2:1,3:15,4:18};function tt(n){return Math.max(20,Math.min(18e3,n||220))}class Ct{ctx=null;masterGain=null;lfsrNoiseBuf=null;whiteNoiseBuf=null;pulseBufs=new Map;cycleBufs=new Map;hostVolume=.8;hostMuted=!1;hostPaused=!1;musicVolume=1;activeSongTimer=null;activeNodes=new Set;songGeneration=0;api={PlaybackMode:ft,createSong:t=>({kind:"song",song:Tt(t)}),createSoundEffect:(t,e,a,o,s,r,i=0,h=0)=>({kind:"sfx",wave:t,startFreq:e,endFreq:a,startVol:o,endVol:s,durationMs:r,effect:i,curve:h}),setVolume:t=>{this.musicVolume=Math.max(0,Math.min(1,(Number(t)||0)/255))},stopAllSounds:()=>{this.stopAll()},play:(t,e=1)=>{if(t){if(t.kind==="sfx"){const a=this.playSfx(t);return e===0?new Promise(o=>setTimeout(o,a)):void 0}if(t.kind==="song")return this.playSong(t.song,e)}}};setHostAudio(t,e){typeof t=="number"&&Number.isFinite(t)&&(this.hostVolume=Math.max(0,Math.min(1,t))),this.hostMuted=!!e,this.syncGain()}setPaused(t){this.hostPaused=!!t,this.ctx&&(this.hostPaused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.hostMuted&&this.hostVolume>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}resumeOnGesture(){const t=this.ensureContext();t&&!this.hostPaused&&!this.hostMuted&&this.hostVolume>0&&t.state==="suspended"&&t.resume().catch(()=>{})}stopAll(){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);for(const t of[...this.activeNodes]){try{t.stop?.()}catch{}try{t.disconnect()}catch{}}this.activeNodes.clear()}dispose(){this.stopAll(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.lfsrNoiseBuf=null,this.whiteNoiseBuf=null,this.pulseBufs.clear(),this.cycleBufs.clear())}effectiveGain(){return this.hostMuted?0:this.hostVolume}syncGain(){if(!this.ctx||!this.masterGain)return;const t=this.effectiveGain();this.masterGain.gain.setTargetAtTime(t,this.ctx.currentTime,.015),!this.hostPaused&&t>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}ensureContext(){return typeof AudioContext>"u"?null:(this.ctx||(this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain(),this.masterGain.connect(this.ctx.destination)),this.ctx)}getLfsrNoiseBuffer(t){if(!this.lfsrNoiseBuf){const a=t.createBuffer(1,131072,t.sampleRate),o=a.getChannelData(0);let s=251771520;for(let r=0;r<131072;r+=4)s^=s<<13,s^=s>>17,s^=s<<5,s&32768?(o[r]=1,o[r+1]=1,o[r+2]=-1,o[r+3]=-1):(o[r]=0,o[r+1]=0,o[r+2]=0,o[r+3]=0);this.lfsrNoiseBuf=a}return this.lfsrNoiseBuf}getWhiteNoiseBuffer(t){if(!this.whiteNoiseBuf){const a=t.createBuffer(1,1e5,t.sampleRate),o=a.getChannelData(0);let s=251771520;for(let r=0;r<1e5;r++)s^=s<<13,s^=s>>17,s^=s<<5,o[r]=(s&1023)/512-1;this.whiteNoiseBuf=a}return this.whiteNoiseBuf}getPulseBuffer(t,e){let a=this.pulseBufs.get(e);if(!a){a=t.createBuffer(1,1024,t.sampleRate);const s=a.getChannelData(0),r=e/100*1024;for(let i=0;i<1024;i++)s[i]=i<r?1:-1;this.pulseBufs.set(e,a)}return a}getCycleBuffer(t,e){let a=this.cycleBufs.get(e);if(!a){a=t.createBuffer(1,1024,t.sampleRate);const s=a.getChannelData(0),r=[770763591,3356908179],h=[15,31,63][e-4]??15;for(let d=0;d<1024;d+=4){const l=d>>2&h;!!(r[l>>5]&1<<(31&l))?(s[d]=1,s[d+1]=1,s[d+2]=-1,s[d+3]=-1):(s[d]=0,s[d+1]=0,s[d+2]=0,s[d+3]=0)}this.cycleBufs.set(e,a)}return a}createMakeCodeSource(t,e,a){const o=Lt[e];if(o){const i=t.createOscillator();return i.type=o,i.frequency.value=tt(a),i}let s=null;if(e===4?s=this.getLfsrNoiseBuffer(t):e===5?s=this.getWhiteNoiseBuffer(t):e>=11&&e<=15?s=this.getPulseBuffer(t,10*(e-10)):e>=16&&e<=18&&(s=this.getCycleBuffer(t,e-16+4)),!s)return null;const r=t.createBufferSource();return r.buffer=s,r.loop=!0,e===4||e>=16&&e<=18?r.playbackRate.value=Math.max(.01,a/(t.sampleRate/4)):e!==5&&(r.playbackRate.value=Math.max(.01,a/(t.sampleRate/1024))),r}scheduleInstructions(t,e){const a=this.ctx,o=this.masterGain;if(!a||!o||!t.length||this.activeNodes.size>48)return;const s=new Map,r=new Map;let i=e,h=0;for(let l=0;l<t.length;l++){const y=t[l],b=y.durationMs/1e3,w=y.waveform;if(w===0||b<=0){i+=b;continue}const p=w>=11&&w<=15,c=g=>Math.max(0,g/1024/4*(p?.5:1)*this.musicVolume);let m=s.get(w),u=r.get(w);if(!m||!u){const g=this.createMakeCodeSource(a,w,y.startFreq);if(!g){i+=b;continue}m=g,u=a.createGain(),u.gain.value=0,m.connect(u),u.connect(o),m.start(e),s.set(w,m),r.set(w,u)}if(h&&h!==w&&r.get(h)?.gain.setTargetAtTime(0,i,.015),m instanceof OscillatorNode)m.frequency.setValueAtTime(tt(y.startFreq),i),m.frequency.linearRampToValueAtTime(tt(y.endFreq),i+b);else if(w===4||w>=16&&w<=18){const g=a.sampleRate/4;m.playbackRate.setValueAtTime(Math.max(.01,y.startFreq/g),i),m.playbackRate.linearRampToValueAtTime(Math.max(.01,y.endFreq/g),i+b)}else if(w!==5){const g=a.sampleRate/1024;m.playbackRate.setValueAtTime(Math.max(.01,y.startFreq/g),i),m.playbackRate.linearRampToValueAtTime(Math.max(.01,y.endFreq/g),i+b)}u.gain.setValueAtTime(c(y.startVol),i),u.gain.linearRampToValueAtTime(c(y.endVol),i+b),h=w,i+=b}const d=i+.03;for(const[l,y]of s){const b=r.get(l);b.gain.setTargetAtTime(0,i,.01),this.activeNodes.add(y),y.onended=()=>{this.activeNodes.delete(y);try{y.disconnect()}catch{}try{b.disconnect()}catch{}};try{y.stop(d)}catch{}}}playSfx(t){const e=Math.max(10,t.durationMs||80),a=this.ensureContext();if(!a||!this.masterGain||a.state!=="running"||this.hostMuted||this.hostVolume<=0)return e;const o=Ft[t.wave]??3,s=t.effect===0&&t.curve===0?1:Math.max(4,Math.min(20,Math.round(e/15))),r=[],i=e/s;for(let h=0;h<s;h++){const d=h/s,l=(h+1)/s,y=g=>t.curve===1?Math.sin(g*(Math.PI/2)):t.curve===2?Math.log(1+9*g)/Math.log(10):g,b=g=>t.startFreq+(t.endFreq-t.startFreq)*y(g),w=g=>t.startVol+(t.endVol-t.startVol)*g;let p=b(d),c=b(l),m=w(d),u=w(l);if(t.effect===1||t.effect===3){const g=t.effect===3?.14:.06;p*=1+Math.sin(d*Math.PI*6)*g,c*=1+Math.sin(l*Math.PI*6)*g}t.effect===2&&(m*=.65+.35*Math.cos(d*Math.PI*6),u*=.65+.35*Math.cos(l*Math.PI*6)),r.push({waveform:o,startFreq:p,endFreq:c,durationMs:i,startVol:m,endVol:u})}return this.scheduleInstructions(r,a.currentTime+.004),e}playSong(t,e){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);const a=this.ensureContext();if(!a||!this.masterGain)return;const o=this.songGeneration,s=e===2,r=6e4/(t.beatsPerMinute||120)/(t.ticksPerBeat||4),i=Math.max(1,t.measures*t.beatsPerMeasure*t.ticksPerBeat),h=new Array(t.tracks.length).fill(0);let d=0,l=a.currentTime+.02;const y=()=>{if(o!==this.songGeneration||!this.ctx||!this.masterGain)return;if(this.ctx.state!=="running"||this.hostPaused){l=this.ctx.currentTime+.03;return}const b=this.ctx.currentTime+.14;for(;l<b;){for(let w=0;w<t.tracks.length;w++){const p=t.tracks[w],c=p.notes;let m=h[w];for(;m<c.length&&c[m].startTick<d;)m++;for(;m<c.length&&c[m].startTick===d;){const u=c[m],g=(u.velocity??128)/128,k=Math.max(20,(u.endTick-u.startTick)*r),P=100*g;for(const F of u.notes)if(p.drums){const A=p.drums[F.note];A&&this.scheduleInstructions(Et(A,P),l)}else{const A=St[F.note]??440;this.scheduleInstructions(Pt(p.instrument,A,k,P),l)}m++}h[w]=m}if(d++,l+=r/1e3,d>=i)if(s)d=0,h.fill(0);else{this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);return}}};if(this.activeSongTimer=window.setInterval(y,40),y(),e===0)return new Promise(b=>setTimeout(b,i*r))}}class ut{isResetAbort=!0}function qt(){const n=Array.prototype;n.removeAt||Object.defineProperty(Array.prototype,"removeAt",{value:function(e){if(e>=0&&e<this.length)return this.splice(e,1)[0]},configurable:!0,writable:!0}),n.get||Object.defineProperty(Array.prototype,"get",{value:function(e){return this[e]},configurable:!0,writable:!0})}class et{x=80;y=60;vx=0;vy=0;ax=0;ay=0;z=0;scale=1;lifespan=0;data={};_image;_kind;_flags=0;_destroyed=!1;rt;constructor(t,e,a){this.rt=t,this._image=e,this._kind=a}get image(){return this._image}set image(t){this._image=t}get width(){return this._image?this._image.width:0}get height(){return this._image?this._image.height:0}get left(){return this.x-this.width/2}set left(t){this.x=t+this.width/2}get right(){return this.x+this.width/2}set right(t){this.x=t-this.width/2}get top(){return this.y-this.height/2}set top(t){this.y=t+this.height/2}get bottom(){return this.y+this.height/2}set bottom(t){this.y=t-this.height/2}get flags(){return this._flags}setPosition(t,e){this.x=t,this.y=e}setVelocity(t,e){this.vx=t,this.vy=e}setImage(t){this._image=t}setFlag(t,e){e?this._flags|=t:this._flags&=~t}hasFlag(t){return(this._flags&t)!==0}setStayInScreen(t){this.setFlag(16,t)}kind(){return this._kind}setKind(t){this._kind=t}overlapsWith(t){if(!t||this._destroyed||t.isDestroyed()||!this._image||!t._image||this===t)return!1;const e=Math.round(t.left-this.left),a=Math.round(t.top-this.top);return this._image.overlapsWith(t._image,e,a)}startEffect(t,e=500){this.rt.spawnEffect(this,t,e)}isDestroyed(){return this._destroyed}destroy(t,e=250){this._destroyed||(t&&this.rt.spawnEffect(this,t,e),this._destroyed=!0,this.rt.handleSpriteDestroyed(this))}}class Rt{screen=rt(160,120);audio=new Ct;canvas;ctx;frameImg;frameU32;factory=null;generation=0;paused=!1;disposed=!1;runtimeMs=0;bgColor=15;camX=0;camY=0;shakeAmp=0;shakeRemainMs=0;allSprites=[];particles=[];pendingPauses=[];updateHandlers=[];paintHandlers=[];createdHandlers=new Map;destroyedHandlers=new Map;overlapHandlers=[];controlledSprites=[];nextKindId=10;spriteKindObj={};keyState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};virtualState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};gamepadState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};prevPressed={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};buttonListeners={A:{pressed:[],released:[]},B:{pressed:[],released:[]},up:{pressed:[],released:[]},down:{pressed:[],released:[]},left:{pressed:[],released:[]},right:{pressed:[],released:[]}};rafId=null;lastRafTime=0;resetPending=!1;onUiButtonChange;perfFrameDeltas=[];perfWorkSamples=[];lastRenderStamp=0;frameCounter=0;constructor(t,e){qt(),this.canvas=t,this.canvas.width=160,this.canvas.height=120;const a=this.canvas.getContext("2d",{alpha:!1});if(!a)throw new Error("Unable to acquire 2D context");this.ctx=a,this.frameImg=a.createImageData(160,120),this.frameU32=new Uint32Array(this.frameImg.data.buffer),this.onUiButtonChange=e,this.initSpriteKinds()}initSpriteKinds(){this.nextKindId=10,this.spriteKindObj={Player:1,Projectile:2,Food:3,Enemy:4,create:()=>++this.nextKindId}}makeButtonApi(t){return{isPressed:()=>this.isButtonPressed(t),onEvent:(e,a)=>{e===1?this.buttonListeners[t].pressed.push(a):e===2&&this.buttonListeners[t].released.push(a)}}}isButtonPressed(t){return!!(this.keyState[t]||this.virtualState[t]||this.gamepadState[t])}setVirtualButton(t,e){this.virtualState[t]!==e&&(this.virtualState[t]=e,e&&this.audio.resumeOnGesture(),this.syncButtonEdge(t))}setKeyboardButton(t,e){this.keyState[t]!==e&&(this.keyState[t]=e,e&&this.audio.resumeOnGesture(),this.syncButtonEdge(t))}clearAllInputs(){["A","B","up","down","left","right"].forEach(t=>{this.keyState[t]=!1,this.virtualState[t]=!1,this.gamepadState[t]=!1,this.syncButtonEdge(t)})}syncButtonEdge(t){const e=this.isButtonPressed(t),a=this.prevPressed[t];if(e===a||(this.prevPressed[t]=e,this.onUiButtonChange?.(t,e),this.paused))return;const o=e?this.buttonListeners[t].pressed:this.buttonListeners[t].released;for(let s=0;s<o.length;s++)o[s]()}pollGamepad(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return;const t=navigator.getGamepads();if(!t)return;let e=!1,a=!1,o=!1,s=!1,r=!1,i=!1;for(let d=0;d<t.length;d++){const l=t[d];!l||!l.buttons||(l.buttons[0]?.pressed&&(e=!0),l.buttons[1]?.pressed&&(a=!0),(l.buttons[12]?.pressed||(l.axes[1]??0)<-.5)&&(o=!0),(l.buttons[13]?.pressed||(l.axes[1]??0)>.5)&&(s=!0),(l.buttons[14]?.pressed||(l.axes[0]??0)<-.5)&&(r=!0),(l.buttons[15]?.pressed||(l.axes[0]??0)>.5)&&(i=!0))}const h={A:e,B:a,up:o,down:s,left:r,right:i};["A","B","up","down","left","right"].forEach(d=>{this.gamepadState[d]!==h[d]&&(this.gamepadState[d]=h[d],this.syncButtonEdge(d))})}resetStateForReboot(){this.generation++;const t=this.generation,e=this.pendingPauses;this.pendingPauses=[];for(const a of e)a.generation!==t&&a.reject(new ut);this.audio.stopAll(),this.runtimeMs=0,this.bgColor=15,this.camX=0,this.camY=0,this.shakeAmp=0,this.shakeRemainMs=0,this.allSprites=[],this.particles=[],this.updateHandlers=[],this.paintHandlers=[],this.createdHandlers.clear(),this.destroyedHandlers.clear(),this.overlapHandlers=[],this.controlledSprites=[];for(const a of["A","B","up","down","left","right"])this.buttonListeners[a].pressed=[],this.buttonListeners[a].released=[];this.initSpriteKinds(),this.screen.fill(this.bgColor)}buildEnv(){const t=Object.create(Math);t.idiv=(s,r)=>(s|0)/(r|0)|0;const e=s=>{const r=this.generation,i=Math.max(0,Number(s)||0);return new Promise((h,d)=>{this.pendingPauses.push({remainMs:i,generation:r,resolve:h,reject:d})})},a=s=>{try{const r=s();r&&typeof r.catch=="function"&&r.catch(i=>{i&&i.isResetAbort||console.error("[NativeArcade runInParallel]",i)})}catch(r){if(r&&r.isResetAbort)return;console.error("[NativeArcade runInParallel]",r)}};return{Math:t,randint:(s,r)=>{const i=Math.ceil(s),h=Math.floor(r);return i>=h?i:i+Math.floor(Math.random()*(h-i+1))},img:xt,hex:kt,pause:e,screen:this.screen,Image:Y,Sprite:et,SpriteFlag:{Ghost:1,AutoDestroy:2,Invisible:4,RelativeToCamera:8,StayInScreen:16,DestroyOnWall:32,ShowPhysics:64},ControllerButtonEvent:{Pressed:1,Released:2},WaveShape:{Sine:U.Sine,Sawtooth:U.Sawtooth,Triangle:U.Triangle,Square:U.Square,Noise:U.Noise},InterpolationCurve:{Linear:Z.Linear,Curve:Z.Curve,Logarithmic:Z.Logarithmic},SoundExpressionEffect:{None:J.None,Vibrato:J.Vibrato,Tremolo:J.Tremolo,Warble:J.Warble},SpriteKind:this.spriteKindObj,image:{create:rt,font5:nt,width:()=>this.screen.width,height:()=>this.screen.height},scene:{setBackgroundColor:s=>{this.bgColor=s&15},centerCameraAt:(s,r)=>{this.camX=Math.round(s-80),this.camY=Math.round(r-60)},cameraShake:(s=4,r=500)=>{this.shakeAmp=Math.max(this.shakeAmp,Number(s)||0),this.shakeRemainMs=Math.max(this.shakeRemainMs,Number(r)||0)}},effects:{disintegrate:{kind:"disintegrate"},ashes:{kind:"ashes"}},sprites:{create:(s,r=0)=>{const i=new et(this,s,r);this.allSprites.push(i);const h=this.createdHandlers.get(r);if(h)for(let d=0;d<h.length;d++)h[d](i);return i},createProjectileFromSprite:(s,r,i,h)=>{const d=this.spriteKindObj.Projectile||2,l=new et(this,s,d);l.setPosition(r?r.x:80,r?r.y:60),l.setVelocity(i,h),l.setFlag(2,!0),this.allSprites.push(l);const y=this.createdHandlers.get(d);if(y)for(let b=0;b<y.length;b++)y[b](l);return l},allOfKind:s=>this.allSprites.filter(r=>!r.isDestroyed()&&r.kind()===s),onCreated:(s,r)=>{let i=this.createdHandlers.get(s);i||(i=[],this.createdHandlers.set(s,i)),i.push(r)},onDestroyed:(s,r)=>{let i=this.destroyedHandlers.get(s);i||(i=[],this.destroyedHandlers.set(s,i)),i.push(r)},onOverlap:(s,r,i)=>{this.overlapHandlers.push({a:s,b:r,cb:i})}},controller:{A:this.makeButtonApi("A"),B:this.makeButtonApi("B"),up:this.makeButtonApi("up"),down:this.makeButtonApi("down"),left:this.makeButtonApi("left"),right:this.makeButtonApi("right"),moveSprite:(s,r=100,i=100)=>{this.controlledSprites=this.controlledSprites.filter(h=>h.sprite!==s),s&&(r||i)&&this.controlledSprites.push({sprite:s,vx:r,vy:i})}},music:this.audio.api,control:{runInParallel:a},game:{runtime:()=>Math.round(this.runtimeMs),onUpdate:s=>{this.updateHandlers.push(s)},onPaint:s=>{this.paintHandlers.push(s)},reset:()=>{this.resetPending=!0}}}}handleSpriteDestroyed(t){const e=this.allSprites.indexOf(t);e>=0&&this.allSprites.splice(e,1);const a=this.destroyedHandlers.get(t.kind());if(a)for(let o=0;o<a.length;o++)a[o](t)}spawnEffect(t,e,a){const o=t.image,s=e.kind==="disintegrate"?16:8,r=Math.max(40,a||150);for(let i=0;i<s;i++){let h=1;if(o&&o.width>0&&o.height>0)for(let y=0;y<4;y++){const b=Math.floor(Math.random()*o.width),w=Math.floor(Math.random()*o.height),p=o.getPixel(b,w);if(p){h=p;break}}const d=e.kind==="disintegrate"?45+Math.random()*55:20+Math.random()*35,l=Math.random()*Math.PI*2;this.particles.push({x:t.left+Math.random()*Math.max(1,t.width),y:t.top+Math.random()*Math.max(1,t.height),vx:Math.cos(l)*d,vy:Math.sin(l)*d,color:h,remainMs:r*(.5+Math.random()*.6)})}}start(t){if(this.factory=t,this.boot(),this.rafId===null){this.lastRafTime=performance.now(),this.lastRenderStamp=this.lastRafTime;const e=a=>{this.disposed||(this.rafId=requestAnimationFrame(e),this.onAnimationFrame(a))};this.rafId=requestAnimationFrame(e)}}boot(){if(this.resetStateForReboot(),!!this.factory)try{const t=this.factory(this.buildEnv());t&&typeof t.catch=="function"&&t.catch(e=>{e&&e.isResetAbort||console.error("[NativeArcade mountGame]",e)})}catch(t){if(t&&t.isResetAbort)return;console.error("[NativeArcade mountGame]",t)}}reset(){this.paused=!1,this.audio.setPaused(!1),this.resetPending=!1,this.boot()}setPaused(t){this.paused=!!t,this.audio.setPaused(this.paused),this.paused||(this.lastRafTime=performance.now())}isPaused(){return this.paused}onAnimationFrame(t){if(this.paused){this.lastRafTime=t;return}const e=t-this.lastRafTime;this.lastRafTime=t;const a=Math.min(50,Math.max(0,e));if(a<=0)return;const o=performance.now();this.stepFrame(a);const s=performance.now();this.lastRenderStamp>0&&(this.perfFrameDeltas.push(s-this.lastRenderStamp),this.perfFrameDeltas.length>240&&this.perfFrameDeltas.shift()),this.lastRenderStamp=s,this.perfWorkSamples.push(s-o),this.perfWorkSamples.length>240&&this.perfWorkSamples.shift(),this.frameCounter++,this.resetPending&&(this.resetPending=!1,this.boot())}stepFrame(t){this.runtimeMs+=t;const e=t/1e3;if(this.pollGamepad(),this.pendingPauses.length>0){const p=this.generation,c=[];let m=0;for(let u=0;u<this.pendingPauses.length;u++){const g=this.pendingPauses[u];g.generation===p&&(g.remainMs-=t,g.remainMs<=0?c.push(g):this.pendingPauses[m++]=g)}this.pendingPauses.length=m;for(let u=0;u<c.length;u++)c[u].resolve()}for(let p=0;p<this.controlledSprites.length;p++){const{sprite:c,vx:m,vy:u}=this.controlledSprites[p];if(c.isDestroyed())continue;let g=0,k=0;this.isButtonPressed("left")&&(g-=1),this.isButtonPressed("right")&&(g+=1),this.isButtonPressed("up")&&(k-=1),this.isButtonPressed("down")&&(k+=1),g!==0&&k!==0&&(g*=Math.SQRT1_2,k*=Math.SQRT1_2),c.vx=g*m,c.vy=k*u}const a=this.camX,o=this.camY;for(let p=this.allSprites.length-1;p>=0;p--){const c=this.allSprites[p];if(!c.isDestroyed()){if(c.ax&&(c.vx+=c.ax*e),c.ay&&(c.vy+=c.ay*e),c.vx&&(c.x+=c.vx*e),c.vy&&(c.y+=c.vy*e),c.hasFlag(16)){const m=c.hasFlag(8)?0:a,u=c.hasFlag(8)?0:o,g=c.width/2,k=c.height/2;c.x<m+g?c.x=m+g:c.x>m+160-g&&(c.x=m+160-g),c.y<u+k?c.y=u+k:c.y>u+120-k&&(c.y=u+120-k)}if(c.lifespan>0&&(c.lifespan-=t,c.lifespan<=0)){c.destroy();continue}if(c.hasFlag(2)){const m=c.hasFlag(8)?0:a,u=c.hasFlag(8)?0:o;if(c.right<m||c.left>m+160||c.bottom<u||c.top>u+120){c.destroy();continue}}}}for(let p=0;p<this.updateHandlers.length;p++)this.updateHandlers[p]();for(let p=0;p<this.overlapHandlers.length;p++){const{a:c,b:m,cb:u}=this.overlapHandlers[p],g=this.allSprites;for(let k=0;k<g.length;k++){const P=g[k];if(!(P.isDestroyed()||P.kind()!==c||P.hasFlag(1)))for(let F=0;F<g.length;F++){const A=g[F];if(!(A===P||A.isDestroyed()||A.kind()!==m||A.hasFlag(1))&&!(P.right<=A.left||P.left>=A.right||P.bottom<=A.top||P.top>=A.bottom)&&(P.overlapsWith(A)&&u(P,A),P.isDestroyed()))break}}}this.screen.fill(this.bgColor);let s=0,r=0;if(this.shakeRemainMs>0){this.shakeRemainMs-=t;const p=this.shakeAmp;s=Math.round((Math.random()*2-1)*p),r=Math.round((Math.random()*2-1)*p),this.shakeRemainMs<=0&&(this.shakeAmp=0,this.shakeRemainMs=0)}const i=this.allSprites.filter(p=>!p.isDestroyed()&&!p.hasFlag(4)&&p.image).sort((p,c)=>p.z-c.z),h=this.camX+s,d=this.camY+r;let l=0;for(;l<i.length&&i[l].z<-20;){const p=i[l++],c=p.hasFlag(8),m=Math.round(p.left-(c?0:h)),u=Math.round(p.top-(c?0:d));this.screen.drawTransparentImage(p.image,m,u)}for(let p=0;p<this.paintHandlers.length;p++)this.paintHandlers[p]();for(;l<i.length;){const p=i[l++],c=p.hasFlag(8),m=Math.round(p.left-(c?0:h)),u=Math.round(p.top-(c?0:d));this.screen.drawTransparentImage(p.image,m,u)}if(this.particles.length>0){let p=0;for(let c=0;c<this.particles.length;c++){const m=this.particles[c];m.remainMs-=t,!(m.remainMs<=0)&&(m.x+=m.vx*e,m.y+=m.vy*e,this.screen.setPixel(Math.round(m.x-h),Math.round(m.y-d),m.color),this.particles[p++]=m)}this.particles.length=p}const y=this.screen.data,b=this.frameU32,w=y.length;for(let p=0;p<w;p++)b[p]=wt[y[p]&15];this.ctx.putImageData(this.frameImg,0,0)}getPerfStats(){const t=this.perfFrameDeltas,e=this.perfWorkSamples,a=[...t].sort((h,d)=>h-d),o=t.length?t.reduce((h,d)=>h+d,0)/t.length:0,s=a.length?a[Math.min(a.length-1,Math.floor(a.length*.95))]:0,r=a.length?a[a.length-1]:0,i=e.length?e.reduce((h,d)=>h+d,0)/e.length:0;return{frameCounter:this.frameCounter,fps:o>0?Number((1e3/o).toFixed(2)):0,meanDeltaMs:Number(o.toFixed(2)),p95DeltaMs:Number(s.toFixed(2)),maxDeltaMs:Number(r.toFixed(2)),avgWorkMs:Number(i.toFixed(2)),spriteCount:this.allSprites.length}}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.generation++;const t=this.pendingPauses;this.pendingPauses=[];for(const e of t)e.reject(new ut);this.audio.dispose(),this.allSprites=[],this.particles=[]}}function It(){if(document.getElementById("portfolio-arcade-native-style"))return;const n=document.createElement("style");n.id="portfolio-arcade-native-style",n.textContent=vt,document.head.append(n)}const ht={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"A",KeyJ:"A",Space:"A",Enter:"A",KeyX:"B",KeyK:"B",ShiftLeft:"B",ShiftRight:"B"};async function Nt({screen:n,nativeUrl:t,title:e,text:a,layout:o,onSaveLayout:s,audio:r,signal:i,onStatus:h,onReady:d}){It(),h(a.loading);const l=document.createElement("div");l.id="wrap",l.className="arcade-native-wrap",l.innerHTML=`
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
  `;const y=l.querySelector("#game-screen");y.setAttribute("aria-label",e||"Game");const b=l.querySelector(".game-sys-button-group"),w=l.querySelector(".game-pause-button"),p=l.querySelector(".game-reset-button");p.title=a.reset,p.setAttribute("aria-label",a.reset);const c=l.querySelector(".button-a"),m=l.querySelector(".button-b"),u=l.querySelector(".game-joystick"),g=l.querySelector(".dpad-up"),k=l.querySelector(".dpad-down"),P=l.querySelector(".dpad-left"),F=l.querySelector(".dpad-right"),A=l.querySelector(".joystick-handle"),S=new Rt(y,(f,M)=>{f==="A"?c.classList.toggle("pressed",M):f==="B"?m.classList.toggle("pressed",M):f==="up"?g.classList.toggle("active",M):f==="down"?k.classList.toggle("active",M):f==="left"?P.classList.toggle("active",M):f==="right"&&F.classList.toggle("active",M)});n.__nativeRuntime=S;const _=f=>{w.textContent=f?a.resume:a.pause,w.setAttribute("aria-pressed",String(f))};_(!1),w.addEventListener("click",()=>{S.setPaused(!S.isPaused()),_(S.isPaused())},{signal:i}),p.addEventListener("click",()=>{S.audio.resumeOnGesture(),_(!1),S.reset(),y.focus()},{signal:i}),window.addEventListener("keydown",f=>{if(f.metaKey||f.ctrlKey||f.altKey)return;const M=f.target?.tagName;if(M==="INPUT"||M==="TEXTAREA")return;const v=ht[f.code];v&&(f.preventDefault(),S.setKeyboardButton(v,!0))},{signal:i}),window.addEventListener("keyup",f=>{const M=ht[f.code];M&&S.setKeyboardButton(M,!1)},{signal:i}),window.addEventListener("blur",()=>S.clearAllInputs(),{signal:i});function N(f,M){let v=null;const T=()=>{v!==null&&(v=null,S.setVirtualButton(M,!1))};f.addEventListener("pointerdown",E=>{l.querySelector(".arcade-editing")||(E.preventDefault(),v=E.pointerId,f.setPointerCapture?.(E.pointerId),S.setVirtualButton(M,!0))},{signal:i}),f.addEventListener("pointerup",E=>{E.pointerId===v&&T()},{signal:i}),f.addEventListener("pointercancel",E=>{E.pointerId===v&&T()},{signal:i})}N(c,"A"),N(m,"B");let R=null;const j=(f,M)=>{S.setVirtualButton("left",f<-.28),S.setVirtualButton("right",f>.28),S.setVirtualButton("up",M<-.28),S.setVirtualButton("down",M>.28),A&&(A.setAttribute("cx",String(20+f*6)),A.setAttribute("cy",String(20+M*6)))},V=f=>{const M=u.getBoundingClientRect(),v=M.left+M.width/2,T=M.top+M.height/2,E=Math.max(1,Math.min(M.width,M.height)*.4);let L=(f.clientX-v)/E,I=(f.clientY-T)/E;const D=Math.hypot(L,I);D>1&&(L/=D,I/=D),j(L,I)};u.addEventListener("pointerdown",f=>{l.querySelector(".arcade-editing")||(f.preventDefault(),R=f.pointerId,u.setPointerCapture?.(f.pointerId),V(f))},{signal:i}),u.addEventListener("pointermove",f=>{f.pointerId===R&&V(f)},{signal:i});const O=f=>{f.pointerId===R&&(R=null,j(0,0))};u.addEventListener("pointerup",O,{signal:i}),u.addEventListener("pointercancel",O,{signal:i}),n.replaceChildren(l),pt(b,a,location.origin,o,f=>{f?.type==="portfolio-arcade:layout"&&s(f.layout)});const x=await import(t);return i.aborted?(S.dispose(),null):(S.audio.setHostAudio(r.volume,r.muted||r.volume<=0),S.start(x.mountGame),h(""),d?.(),y.focus(),{syncAudio:(f,M)=>S.audio.setHostAudio(f,M),focus:()=>y.focus(),dispose:()=>{S.dispose(),n.__nativeRuntime=null,l.remove()}})}function _t(n,t,e,a,o,s){const r=document.documentElement;if(r.dataset.portfolioArcade="",r.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const u=document.createElement("style");u.id="portfolio-arcade-style",u.textContent=n,document.head.append(u)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let _=function(x){let f=g.get(x);return f||(f=x.createGain(),f.gain.value=A(),F.call(f,x.destination),g.set(x,f),k.add(x)),f},N=function(){if(u.paused||u.muted||u.volume<=0)return;k.forEach(f=>{f.state==="suspended"&&f.resume?.().catch(()=>{})});const x=globalThis.pxsim?.AudioContextManager?.context?.();x&&x.state==="suspended"&&x.resume?.().catch(()=>{})},R=function(){k.forEach(f=>{f.state==="running"&&f.suspend?.().catch(()=>{})});const x=globalThis.pxsim?.AudioContextManager?.context?.();x&&x.state==="running"&&x.suspend?.().catch(()=>{})},j=function(x){u.paused=!!x,u.paused?R():N()},V=function(){const x=globalThis.pxsim;for(const f of[...P]){try{x?.music?._sequencerStop?.(f)}catch{}try{x?.music?._sequencerDispose?.(f)}catch{}}P.clear();try{x?.music?.stopPlaying?.()}catch{}try{x?.codal?.music?.__stopSoundExpressions?.()}catch{}try{x?.AudioContextManager?.stopAll?.()}catch{}try{x?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},O=function(x,f){typeof x=="number"&&Number.isFinite(x)&&(u.volume=Math.max(0,Math.min(1,x))),typeof f=="boolean"&&(u.muted=f);const M=A();k.forEach(v=>{const T=g.get(v);T&&T.gain.setTargetAtTime(M,v.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(u.muted||u.volume<=0),!u.paused&&M>0&&N()};var y=_,b=N,w=R,p=j,c=V,m=O;const u={volume:.8,muted:!1,paused:!1},g=new WeakMap,k=new Set,P=new Set,F=globalThis.AudioNode?.prototype?.connect,A=()=>u.muted?0:Math.max(0,Math.min(1,u.volume)),S=globalThis.pxsim?.music;if(S&&!S.__portfolioSequencerPatched){if(S.__portfolioSequencerPatched=!0,typeof S._createSequencer=="function"){const x=S._createSequencer;S._createSequencer=function(...f){const M=x.apply(this,f);return P.add(M),M}}if(typeof S._sequencerDispose=="function"){const x=S._sequencerDispose;S._sequencerDispose=function(f,...M){return P.delete(f),x.call(this,f,...M)}}}F&&(globalThis.AudioNode.prototype.connect=function(f,...M){const v=this?.context;if(v&&f===v.destination){const T=_(v);if(this!==T)return F.call(this,T,...M),f}return F.call(this,f,...M)}),globalThis.addEventListener("message",x=>{x.origin===e&&x.data?.type==="portfolio-arcade:audio"&&O(x.data.volume,x.data.muted)}),globalThis.addEventListener("pointerdown",N,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",N,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:O,setPaused:j,suspendContexts:R,stopAllAudio:V,state:u}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(o?.volume??.8,!!o?.muted);const i=document.querySelector(".game-sys-button-group");s(i,t,e,a);const h=i.querySelector(".game-reset-button");let d=i.querySelector(".game-pause-button");d||(d=document.createElement("button"),d.type="button",d.className="game-sys-button game-pause-button no-select",i.prepend(d)),h.title=t.reset;const l=u=>{d.textContent=u?t.resume:t.pause,d.setAttribute("aria-pressed",String(u))};l(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),l(!1)},h&&!h.dataset.portfolioAudioReset&&(h.dataset.portfolioAudioReset="1",h.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),d.onclick=()=>{const u=globalThis.pxsim?.runtime;!u?.running||u.dead||(u.pausedOnBreakpoint?(u.resumeAllPausedScheduled(),u.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(u.pauseScheduled(),u.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),l(u.pausedOnBreakpoint))}}class Vt extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const t=this.lifecycle=new AbortController,{signal:e}=t,a=this.querySelector("[data-start]"),o=this.querySelector("[data-screen]"),s=this.querySelector("[data-status]"),r=bt(document.documentElement.lang.startsWith("zh")),i=this.querySelector("[data-fullscreen]"),h=this.querySelector("[data-back]"),d=this.querySelector("[data-audio]"),l=this.querySelector("[data-audio-toggle]"),y=this.querySelector("[data-audio-popover-mute]"),b=this.querySelector("[data-volume]"),w=this.querySelector("[data-volume-value]"),p=()=>{const B=document.referrer?new URL(document.referrer):null,C=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");B?.origin===location.origin&&history.length>1?history.back():location.assign(C)};h.addEventListener("click",p,{signal:e});const c=()=>{const B=document.fullscreenElement===this||document.webkitFullscreenElement===this;i.textContent=B?r.exitFullscreen:r.fullscreen,i.setAttribute("aria-pressed",String(B))},m=this.requestFullscreen||this.webkitRequestFullscreen;i.disabled=!m||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,i.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await m.call(this)}catch(B){console.warn("Fullscreen unavailable",B)}c(),x?x.focus():S?.focus()},{signal:e}),document.addEventListener("fullscreenchange",c,{signal:e}),document.addEventListener("webkitfullscreenchange",c,{signal:e});const u="portfolio-arcade:"+this.dataset.game,g=this.dataset.engine==="native"?"portfolio-arcade-layout-native":"portfolio-arcade-layout",k="portfolio-arcade-audio",P=Object.create(null);let F=null;const A={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(P,JSON.parse(localStorage.getItem(u))),F=JSON.parse(localStorage.getItem(g));const B=JSON.parse(localStorage.getItem(k));if(B&&typeof B.volume=="number"&&Number.isFinite(B.volume)){const C=Math.max(.05,Math.min(1,B.volume));A.volume=C,A.lastVolume=C}}catch{}let S,_,N,R,j,V,O=!1,x=null;const f=this.dataset.engine==="native"&&!!this.dataset.native,M=B=>S?.contentWindow?.postMessage(B,R.origin),v=()=>{O&&N&&_&&z()},T=B=>{s.textContent=B,s.hidden=!B},E=()=>window.matchMedia("(max-width: 639px)").matches,L=()=>{try{localStorage.setItem(k,JSON.stringify({volume:A.lastVolume}))}catch{}},I=()=>{const B=A.muted||A.volume<=0;if(x){x.syncAudio(A.volume,B);return}!S||!R||(M({type:"mute",mute:B}),M({type:"portfolio-arcade:audio",volume:A.volume,muted:B}))},D=()=>{if(!d)return;const B=A.muted||A.volume<=0,C=B?0:Math.round(A.volume*100),K=B?"muted":C<=50?"low":"high",X=B?r.unmute:r.mute;if(d.dataset.audioState=K,b&&(b.value=String(C),b.setAttribute("aria-label",r.volume),b.setAttribute("aria-valuetext",C+"%")),w&&(w.textContent=C+"%"),l){const it=E(),st=it?r.soundControls:X;l.title=st,l.setAttribute("aria-label",st),l.setAttribute("aria-pressed",String(it?d.classList.contains("is-open"):B))}y&&(y.title=X,y.setAttribute("aria-label",X),y.setAttribute("aria-pressed",String(B)))},H=()=>{A.muted||A.volume<=0?(A.muted=!1,A.volume<=0&&(A.volume=A.lastVolume||.8)):A.muted=!0,D(),I()};l&&l.addEventListener("click",()=>{E()?(d.classList.toggle("is-open"),D()):(H(),focusGame())},{signal:e}),y&&y.addEventListener("click",()=>{H()},{signal:e}),b&&(b.addEventListener("input",()=>{const B=Math.max(0,Math.min(100,Number(b.value)||0));A.volume=B/100,B>0?(A.muted=!1,A.lastVolume=A.volume,L()):A.muted=!0,D(),I()},{signal:e}),b.addEventListener("change",()=>{focusGame()},{signal:e})),document.addEventListener("pointerdown",B=>{d?.classList.contains("is-open")&&!d.contains(B.target)&&(d.classList.remove("is-open"),D())},{signal:e}),window.addEventListener("resize",()=>{!E()&&d?.classList.contains("is-open")&&d.classList.remove("is-open"),D()},{signal:e}),D();function z(){const B={volume:A.volume,muted:A.muted||A.volume<=0},C=[yt,r,location.origin,F,B].map(K=>JSON.stringify(K)).join(",");M({type:"run",mute:B.muted,code:"(function(context) { ("+_t.toString()+")("+C+", "+pt.toString()+"); const factory = "+N+`
; return factory(context); })`,cdnUrl:_.cdnUrl,version:_.target,options:{theme:"green",player:""},storedState:P,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+u})}function G(){clearTimeout(V),j?.abort(),x?.dispose(),x=null,S?.remove(),S=void 0,a.textContent=r.retry,a.hidden=!1,T(r.error)}const W=async()=>{a.hidden=!0,T(r.loading),O=!1,N=void 0,_=void 0,j=new AbortController,V=setTimeout(G,25e3);try{if(f){x?.dispose(),x=null,x=await Nt({screen:o,nativeUrl:new URL(this.dataset.native,location.href).href,title:this.dataset.title,text:r,layout:F,onSaveLayout:X=>{F=X;try{localStorage.setItem(g,JSON.stringify(F))}catch{}},audio:A,signal:e,onStatus:T,onReady:()=>{clearTimeout(V),I()}}),clearTimeout(V);return}if(R=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),R.origin!==location.origin)throw new Error("Unexpected simulator origin");S=document.createElement("iframe"),S.title=this.dataset.title,S.allow="autoplay; gamepad; fullscreen 'none'",S.setAttribute("allowtransparency","true"),S.style.colorScheme="normal",S.style.background="transparent",S.style.opacity="0",S.style.transition="opacity 180ms ease",S.src=R.href,o.replaceChildren(S);const B=await fetch(this.dataset.build,{signal:j.signal});if(!B.ok)throw new Error("Missing compiled game");const C=await B.text(),K=C.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!K)throw new Error("Missing MakeCode metadata");_=JSON.parse(K[1]),N=C,v()}catch(B){!e.aborted&&B.name!=="AbortError"&&G()}};a.addEventListener("click",W,{signal:e}),window.addEventListener("message",B=>{if(!S||B.source!==S.contentWindow||B.origin!==R.origin)return;const C=B.data;if(C?.type==="ready")O=!0,v();else if(C?.type==="status"&&C.state==="running")clearTimeout(V),T(""),S.style.opacity="1",I(),S.focus();else if(C?.type==="simulator"&&C.command==="restart")z();else if(C?.type==="portfolio-arcade:layout"){F=C.layout;try{localStorage.setItem(g,JSON.stringify(F))}catch{}}else if(C?.type==="portfolio-arcade:back")p();else if(C?.type==="simulator"&&C.command==="setstate"){C.stateValue==null?delete P[C.stateKey]:P[C.stateKey]=C.stateValue;try{localStorage.setItem(u,JSON.stringify(P))}catch{}}},{signal:e}),e.addEventListener("abort",()=>{clearTimeout(V),j?.abort(),x?.dispose(),x=null,S?.remove()},{once:!0}),W()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",Vt);
