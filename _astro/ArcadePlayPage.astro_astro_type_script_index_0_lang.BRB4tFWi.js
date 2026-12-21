import{t as Ke}from"./arcade-audio-entry.jD_oi4_D.js";const Re=`/* Shared by the native player and the same-origin simulator frame. */
:is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player {
  --bar: calc(max(10px, env(safe-area-inset-top)) + 54px);
  --control-size: clamp(80px, min(30vw, 22vh), 200px);
  --bottom-space: calc(var(--control-size) * var(--pad-scale, 1) + 16px + env(safe-area-inset-bottom));
  --screen-width: min(100vw, calc((var(--vh-full) - var(--bar) - var(--bottom-space)) * 4 / 3));
  grid-template: var(--bar) minmax(0, 1fr) var(--bottom-space) / 1fr 1fr;
  grid-template-areas: "top top" "screen screen" "directions actions";
}

:is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-embed {
  grid-area: screen;
  border: 0;
}

@media (max-aspect-ratio: 6/5) and (max-width: 520px) {
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player {
    --bar: calc(max(10px, env(safe-area-inset-top)) + 96px);
  }
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-sys-button-group {
    max-width: calc(100% - 216px);
  }
}

@media (max-aspect-ratio: 6/5) and (max-width: 639px) {
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap:has(.arcade-debug-hud:not([hidden])) .game-player {
    --bar: calc(max(10px, env(safe-area-inset-top)) + 96px);
  }
}

@media (min-aspect-ratio: 6/5) {
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player {
    --base-rail: clamp(102px, 12vw, 210px);
    --rail: max(var(--base-rail), calc(var(--control-size) * var(--joy-scale, 1) + 8px));
    --control-size: min(calc(var(--base-rail) - 12px), 34vh);
    --screen-width: min(calc(100vw - 2 * var(--rail) - env(safe-area-inset-left) - env(safe-area-inset-right)), calc(var(--vh-full) * 4 / 3));
    padding-inline: env(safe-area-inset-left) env(safe-area-inset-right);
    box-sizing: border-box;
    grid-template: minmax(0, 1fr) / 1fr var(--screen-width) 1fr;
    grid-template-areas: "directions screen actions";
    column-gap: 0;
  }
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player:not(.arcade-editing) .game-sys-button-group {
    flex-direction: column;
    align-items: flex-start;
    max-width: none;
  }
  :is(html[data-game-fullscreen] body, arcade-player[data-game-fullscreen]) #wrap .game-player :is(.game-joystick, .game-buttons) {
    align-self: end;
    margin-bottom: max(env(safe-area-inset-bottom), min(12vh, max(8px, calc(100vh - 166px - var(--control-size)))));
  }
}\r

#wrap .arcade-size-panel:not([hidden]) {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 24;
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  width: min(310px, 92%);
  padding: 4px 12px;
  color: #f1f5f9;
  background: #181c24f5;
  border: 1px solid #ffffff38;
  border-radius: 10px;
  font: 500 13px/1.2 system-ui, sans-serif;
  white-space: nowrap;
}
#wrap .arcade-size-panel input {
  min-width: 0;
  flex: 1;
  height: 36px;
  margin: 0;
  touch-action: none;
  accent-color: #70a5ff;
  cursor: pointer;
}
#wrap .arcade-size-panel output {
  min-width: 4ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
}\r
`,We=`html[data-portfolio-arcade] {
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

html[data-arcade-controls] body #wrap .game-sys-button { position: relative; }
html[data-arcade-controls] body #wrap .game-sys-button::after {
  content: "";
  position: absolute;
  inset: -5px -4px;
}
`;function Xe(n){return n?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",debug:"调试模式",bullets:"子弹",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",controlSize:"大小",joystick:"摇杆",editLayout:"编辑按键位置和大小",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",debug:"Debug",bullets:"Bullets",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",controlSize:"size",joystick:"Joystick",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function Fe(n,e,t,i,s){if(n.querySelector(".arcade-layout-edit"))return;const a=n.closest(".game-player"),o=a.querySelector(".game-button-svg"),r=a.querySelector(".game-joystick"),c=["a","b"].map(l=>{const y=o.querySelector(".button-"+l),B=o.querySelector(".label-"+l);return{name:l,circle:y,label:B,x:y.cx.baseVal.value,y:y.cy.baseVal.value}}),d=c.map((l,y)=>[c[1-y].x,c[1-y].y]),p=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)"),u=()=>p.matches?"wide":"stacked",g=l=>{const y={};if(!l||typeof l!="object")return y;for(const B of["a","b","directions"])Array.isArray(l[B])&&l[B].length===2&&Number.isFinite(l[B][0])&&Number.isFinite(l[B][1])&&(y[B]=[l[B][0],l[B][1]]);if(l.sizes){y.sizes={};for(const B of["a","b","directions"]){const C=l.sizes[B];Number.isFinite(C)&&(y.sizes[B]=Math.max(70,Math.min(150,C)))}}return y};let x={wide:{},stacked:{}};i&&i.version===2&&i.modes&&(x.wide=g(i.modes.wide),x.stacked=g(i.modes.stacked));let m=u(),h=x[m],f=!1,v=null,b=null,A;const T=l=>{typeof s=="function"?s(l):parent.postMessage(l,t)};function M(l,y,B){const C=document.createElement("button");return C.type="button",C.className="game-sys-button no-select"+(B?" "+B:""),C.textContent=l,C.onclick=y,C}function k(){b&&(clearTimeout(b),b=null),N.dataset.confirm="0",N.textContent=e.resetLayout}function L(){x[m]=g(h),T({type:"portfolio-arcade:layout",layout:{version:2,modes:x}})}function w(l){f=!!l,k(),!f&&A&&(a.hasPointerCapture(A.id)&&a.releasePointerCapture(A.id),A=void 0),E.setAttribute("aria-expanded",String(f)),I.hidden=!f,H.hidden=!0,a.classList.toggle("arcade-editing",f),V()}const E=M("",()=>{f||(v=g(h),w(!0))},"arcade-layout-edit");E.title=e.editLayout,E.setAttribute("aria-label",e.editLayout),E.setAttribute("aria-expanded","false");const I=document.createElement("div");I.className="arcade-edit-bar",I.hidden=!0,I.setAttribute("role","region"),I.setAttribute("aria-label",e.editLayout);const G=M("✓ "+e.doneLayout,()=>{v=null,L(),w(!1)},"arcade-edit-done"),_=M(e.cancelLayout,()=>{v&&(h=g(v),x[m]=h,V()),v=null,w(!1)},"arcade-edit-cancel"),J=document.createElement("span");J.className="arcade-edit-sep",J.setAttribute("aria-hidden","true");const N=M(e.resetLayout,()=>{if(N.dataset.confirm!=="1"){N.dataset.confirm="1",N.textContent=e.confirmResetLayout,b&&clearTimeout(b),b=setTimeout(k,3500);return}k(),h={},x[m]=h,H.hidden=!0,V()},"arcade-edit-reset");N.dataset.confirm="0",I.append(G,_,J,N),n.append(E,I);const H=document.createElement("label");H.className="arcade-size-panel",H.hidden=!0;const Y=document.createElement("span"),W=document.createElement("input");Object.assign(W,{type:"range",min:"70",max:"150",step:"5"});const Z=document.createElement("output");H.append(Y,W,Z),a.append(H);let $;const S=l=>h.sizes?.[l]??100;function P(l){$=l;const y=l==="directions"?e.joystick:l.toUpperCase();Y.textContent=y+" "+e.controlSize,W.setAttribute("aria-label",Y.textContent),W.value=String(S(l)),Z.value=W.value+"%",H.hidden=!1,H.style.top=n.getBoundingClientRect().bottom-a.getBoundingClientRect().top+10+"px"}W.addEventListener("input",()=>{k(),h.sizes??={},h.sizes[$]=W.valueAsNumber,Z.value=W.value+"%",V()});const R=new Map;function j(l,y){let B=null;for(const{circle:C}of c){const O=C.getBoundingClientRect(),K=O.width/2;if(!K)continue;const Q=O.left+K,ee=O.top+O.height/2,te=Math.hypot(Q-l,ee-y)-K;te<=Math.min(20,Math.max(10,K*.45))&&(!B||te<B.gap)&&(B={circle:C,cx:Q,cy:ee,gap:te})}return B}function z(l,y,B){y.circle.dispatchEvent(new PointerEvent(B,{bubbles:!0,pointerId:l.pointerId,pointerType:l.pointerType,clientX:y.cx,clientY:y.cy,buttons:l.buttons}))}a.addEventListener("pointerdown",l=>{if(f||l.button!==0||o.contains(l.target)||n.contains(l.target)||r.contains(l.target))return;const y=j(l.clientX,l.clientY);y&&(l.preventDefault(),l.stopPropagation(),y.circle.setPointerCapture(l.pointerId),R.set(l.pointerId,y),z(l,y,"pointerdown"))},!0),a.addEventListener("pointermove",l=>{if(!R.get(l.pointerId)||!l.isTrusted)return;const B=j(l.clientX,l.clientY);B&&(l.stopPropagation(),z(l,B,"pointermove"))},!0);for(const l of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(l,y=>{const B=R.get(y.pointerId);B&&(R.delete(y.pointerId),l!=="pointerup"&&z(y,B,"pointerup"))},!0);const U=a.querySelector(".game-embed");function V(){const l=S("directions")/100;r.style.scale=String(l),a.style.setProperty("--joy-scale",String(Math.max(1,l)));const y=F=>F.circle.r.baseVal.value*S(F.name)/100,B=Math.max(0,y(c[0])+y(c[1])-19);a.style.setProperty("--pad-scale",String(Math.max(1,l,(16+2*B+y(c[0])+y(c[1]))/40)));const C=a.getBoundingClientRect(),O=o.getScreenCTM()?.inverse();if(!O)return;const K=!f&&a.closest("[data-game-fullscreen]")&&U?.getBoundingClientRect(),Q=(F,D,ne)=>Math.max(D,Math.min(ne,F)),ee=(F,D)=>new DOMPoint(C.left+Q(F[0]*C.width,D,C.width-D),C.top+Q(F[1]*C.height,D,C.height-D)),te=(F,D)=>K&&F&&F.x+D>K.left&&F.x-D<K.right&&F.y+D>K.top&&F.y-D<K.bottom,xe=c.map(F=>{const D=(y(F)+1)/O.a;return h[F.name]&&ee(h[F.name],D)}),je=xe.some((F,D)=>te(F,(y(c[D])+1)/O.a));c.forEach((F,D)=>{const ne=!je&&xe[D]?.matrixTransform(O),Ve=S(F.name)/100,ce=y(F)+1,[De,Ge]=d[D],He=ne?ne.x:Math.max(ce,Math.min(40-ce,De)),Ue=ne?ne.y:Q(Ge+(D?-B:B),C.top*O.d+O.f+ce,C.bottom*O.d+O.f-ce),Me=`translate(${He} ${Ue}) scale(${Ve}) translate(${-F.x} ${-F.y})`;F.circle.setAttribute("transform",Me),F.label.setAttribute("transform",Me)}),r.style.translate="";const he=r.getBoundingClientRect(),se=he.width/2,pe=h.directions&&ee(h.directions,se),ke=he.left+se,Se=he.top+se,Ae=pe&&!te(pe,se)?pe:ee([(ke-C.left)/C.width,(Se-C.top)/C.height],se);r.style.translate=`${Ae.x-ke}px ${Ae.y-Se}px`}a.addEventListener("pointerdown",l=>{if(!f||A||l.button!==0)return;const y=c.find(O=>l.target===O.circle||l.target===O.label),B=y?.circle??(r.contains(l.target)?r:null);if(!B)return;k(),l.preventDefault(),l.stopImmediatePropagation(),P(y?.name??"directions");const C=B.getBoundingClientRect();A={id:l.pointerId,name:y?.name??"directions",x:l.clientX-(C.left+C.width/2),y:l.clientY-(C.top+C.height/2),halfWidth:C.width/2,halfHeight:C.height/2},a.setPointerCapture(A.id)},!0),a.addEventListener("pointermove",l=>{if(!f||l.pointerId!==A?.id)return;l.stopImmediatePropagation();const y=a.getBoundingClientRect(),B=n.getBoundingClientRect().bottom-y.top,C=(Q,ee,te)=>Math.min(Math.max(Q,ee),te),O=C(l.clientX-A.x-y.left,A.halfWidth,y.width-A.halfWidth),K=C(l.clientY-A.y-y.top,B+A.halfHeight,y.height-A.halfHeight);h[A.name]=[O/y.width,K/y.height],V()},!0);const X=l=>{l.pointerId===A?.id&&(l.stopImmediatePropagation(),A=void 0)};a.addEventListener("pointerup",X,!0),a.addEventListener("pointercancel",X,!0),window.addEventListener("keydown",l=>{f&&(l.key==="Escape"?(l.preventDefault(),_.click()):l.key==="Enter"&&(l.preventDefault(),G.click()))}),U&&new ResizeObserver(V).observe(U),document.addEventListener("fullscreenchange",V),window.addEventListener("resize",()=>{const l=u();l!==m&&(f&&(v&&(h=g(v),x[m]=h),v=null,w(!1)),m=l,h=x[m]),V()}),V()}const Je="arcade.boss-rush.touhou.",ye="stage.v1",Ne="classic.best.v1",qe="lifetime.v1",Ye="menu.return.v1",ie=[ye,Ne,qe];for(let n=0;n<7;n++)ie.push("stage.stats.v1."+n);for(let n=0;n<=10;n++)for(let e=0;e<4;e++)ie.push("challenge.v1."+n+"."+e);function ve(n,e){const t=n?.records;if(n?.game!=="boss-rush"||n.format!==1||!t||typeof t!="object"||Array.isArray(t)||!Object.keys(t).length)throw Error("format");for(const[i,s]of Object.entries(t)){if(!ie.includes(i)||!Array.isArray(s)||!s.every(m=>Number.isInteger(m)&&m>=0&&m<=2147483647))throw Error("record");if(i!==ye){if(s.length!==(i===qe?22:3))throw Error("length");if(i.startsWith("challenge.")&&s[1]>s[0])throw Error("wins");continue}const[a,o,r,c,d,p,u,g]=s,x=8+g;if(a!==1||o<2||r<1||d<=c||p!==1||![0,2,7].includes(u)||s.length<9||s.length>64||g<1||g>5||x>s.length||s.slice(8,x).some(m=>m>9)||(u===0?!e.canResumeRogue(s,x):s.length!==x))throw Error("checkpoint")}return t}function Be(n){const e={};for(const i of ie){const s=n.storedRecord("touhou."+i);s!==null&&(e[i]=s)}if(!Object.keys(e).length)return null;const t={game:"boss-rush",format:1,savedAt:new Date().toISOString(),records:e};return ve(t,n),t}function $e(n,e,t){const i=ve(n,e),s=[];for(const r of[...ie,Ye]){const c=Je+r,d=t.getItem(c),p=Object.hasOwn(i,r)?JSON.stringify(i[r]):null;d!==p&&s.push({key:c,previous:d,value:p})}const a=(r,c)=>c===null?t.removeItem(r):t.setItem(r,c),o=[];try{for(const r of s)a(r.key,r.value),o.push(r)}catch(r){for(const c of o.reverse())a(c.key,c.previous);throw r}e.reloadImportedRecords()}function Ze(n,e,t,i){const s=n.closest("arcade-player"),a=s.querySelector(".arcade-page-actions"),o=document.documentElement.lang.startsWith("zh"),r=(M,k)=>o?M:k,c=document.createElement("button");c.type="button",c.dataset.saves="",c.textContent=r("存档","Saves"),c.setAttribute("aria-haspopup","dialog"),a.insertBefore(c,a.querySelector("[data-back]"));const d=document.createElement("dialog");d.className="boss-saves",d.setAttribute("aria-labelledby","boss-save-title"),d.innerHTML=`
    <header><h2 id="boss-save-title">${r("游戏存档","Game saves")}</h2>
    <button type="button" data-close aria-label="${r("关闭","Close")}">×</button></header>
    <p data-summary></p>
    <p>${r("仅保存在这个浏览器。导出包含最近的关卡起点、最高分和统计记录，不包含当前战斗画面。","Stored in this browser. Backups include the latest stage checkpoint, high score and records. Live combat is not saved.")}</p>
    <div class="save-actions"><button type="button" data-export>${r("导出存档","Export save")}</button>
    <button type="button" data-import>${r("导入存档","Import save")}</button></div>
    <input type="file" accept=".json,application/json" hidden>
    <p data-message role="status"></p>
    <button type="button" data-apply hidden>${r("确认覆盖并重启游戏","Replace saves and restart")}</button>`,s.append(d);const p=M=>d.querySelector(M),u=p("input"),g=p("[data-apply]"),x=p("[data-export]");let m,h,f=0;const v=M=>{if(!M)return r("本机暂无存档","No local save yet");const k=M.records[ye],L=k?{0:r("肉鸽","Rogue"),2:r("首领","Boss"),7:r("经典","Classic")}[k[6]]:"";return(k?L+r(" · 第 "+k[1]+" 关"," · Stage "+k[1]):r("仅有记录","Records only"))+r("　经典最高分 "," · Classic best ")+(M.records[Ne]?.[0]??0)},b=M=>{p("[data-message]").textContent=M};function A(){f++,u.value="",h=null,g.hidden=!0,b("")}c.onclick=()=>{A(),m=e.isPaused(),e.clearAllInputs(),e.setPaused(!0);try{const M=Be(e);p("[data-summary]").textContent=v(M),x.disabled=!M}catch{p("[data-summary]").textContent=r("本机存档异常，无法导出。","Local records cannot be exported."),x.disabled=!0}d.showModal()},p("[data-close]").onclick=()=>d.close(),d.onclose=()=>{A(),e.clearAllInputs(),e.setPaused(m),c.focus()},x.onclick=()=>{try{const M=Be(e);if(!M)throw Error("empty");const k=URL.createObjectURL(new Blob([JSON.stringify(M)],{type:"application/json"})),L=document.createElement("a");L.href=k,L.download="Boss-Rush-"+M.savedAt.slice(0,19).replaceAll(":","-")+".json",L.click(),setTimeout(()=>URL.revokeObjectURL(k),3e4)}catch{b(r("导出失败，请检查本机记录。","Export failed. Check local records."))}},p("[data-import]").onclick=()=>{A(),u.click()},u.onchange=async()=>{const M=u.files[0],k=++f;if(M)try{if(M.size>65536)throw Error("size");const L=JSON.parse(await M.text());if(k!==f||!d.open)return;ve(L,e),h=L,b(r("文件内容　","File · ")+v(L)+`
`+r("将替换本机全部游戏记录并结束当前对局。建议先导出原存档。","This replaces all local Boss Rush records and ends this run. Export your current save first.")),g.hidden=!1}catch{if(k!==f)return;A(),b(r("文件无效或版本不兼容。本机存档未改动。","Invalid or incompatible save. Nothing was changed."))}},g.onclick=()=>{if(h)try{$e(h,e,window.localStorage),m=!1,i(),d.close()}catch{b(r("导入失败，请检查浏览器存储权限和剩余空间。","Import failed. Check browser storage permissions and space."))}};const T=()=>{d.onclose=null,d.remove(),c.remove()};return t.addEventListener("abort",T,{once:!0}),T}const Qe=`.arcade-native-wrap {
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
.arcade-native-wrap .arcade-edit-bar[hidden],
.arcade-native-wrap .arcade-debug-hud[hidden] {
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
  .arcade-native-wrap:has(.arcade-editing),
  .arcade-native-wrap:has(.arcade-debug-hud:not([hidden])) {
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

.arcade-native-wrap .game-sys-button { position: relative; }
.arcade-native-wrap .game-sys-button::after {
  content: "";
  position: absolute;
  inset: -5px -4px;
}

.arcade-native-wrap .arcade-debug-hud {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #83e0c84d;
  border-radius: 8px;
  background: #081416de;
  color: #adfce3;
  font: 600 12px/1 ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
}
.arcade-native-wrap .arcade-debug-toggle[aria-pressed="true"] {
  background: #175349;
  border-color: #65cdb3;
}
.arcade-native-wrap .arcade-editing .arcade-debug-toggle,
.arcade-native-wrap .arcade-editing .arcade-debug-hud {
  display: none;
}
@media (max-width: 639px) {
  .arcade-native-wrap .game-player:not(.arcade-editing) .game-sys-button {
    padding-inline: 4px;
    font-size: 12px;
  }
}
@media (min-aspect-ratio: 6/5) {
  arcade-player[data-game-fullscreen] #wrap.arcade-native-wrap .game-player:not(.arcade-editing) .game-sys-button-group {
    display: grid;
    grid-template-columns: 36px 36px;
    align-items: center;
  }
  .arcade-native-wrap :is(.game-pause-button, .arcade-debug-toggle) {
    grid-column: 1 / -1;
    padding-inline: 4px;
  }
  arcade-player[data-game-fullscreen] #wrap.arcade-native-wrap .game-player:not(.arcade-editing) .arcade-debug-hud:not([hidden]) {
    grid-column: 1 / -1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    height: auto;
    width: 100%;
    padding: 6px 8px;
    font-size: 11px;
    line-height: 1.2;
  }
  arcade-player[data-game-fullscreen] #wrap.arcade-native-wrap .game-player:not(.arcade-editing) .arcade-debug-sep {
    display: none;
  }
}\r

arcade-player .boss-saves {
  box-sizing: border-box; width: min(410px, 92vw); max-height: 90dvh;
  padding: 22px; border-radius: 16px; border: 1px solid var(--arcade-border);
  color: var(--arcade-ink); background: #1b1e25;
  box-shadow: 0 18px 80px #0006; font: 14px/1.55 var(--arcade-font);
  text-align: left; overflow: auto;
}
html[data-theme="light"] arcade-player .boss-saves { background: #fff; }
arcade-player .boss-saves::backdrop { background: #080b12ab; }
.boss-saves header, .boss-saves .save-actions { display: flex; gap: 10px; align-items: center; justify-content: space-between; }
.boss-saves h2 { margin: 0; font: 650 19px/1.3 var(--arcade-font); }
.boss-saves p { margin: 14px 0; }
.boss-saves [data-summary] { font-weight: 600; padding: 12px; background: #829dc31a; border-radius: 8px; }
.boss-saves [data-close] { padding: 0; width: 36px; font-size: 21px; }
.boss-saves .save-actions button { flex: 1; min-height: 42px; }
.boss-saves button:disabled { opacity: .45; cursor: default; }
.boss-saves [data-message] { white-space: pre-line; }
.boss-saves [data-message]:empty, .boss-saves [hidden] { display: none; }
arcade-player .boss-saves [data-apply]:not([hidden]) { width: 100%; background: #b72f38; color: white; }
@media(max-width: 440px) {
  arcade-player[data-game="boss-rush"] .arcade-page-actions > button { padding-inline: 7px; font-size: 12px; }
}
`,et=new Uint32Array([4278190080,4294967295,4280361471,4291073023,4281696767,4278843135,4288912420,4283620472,4289543936,4294963847,4291047054,4288644004,4285284444,4291087845,4282205841,4278190080]),le="20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a00250013090412190026000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e0400002c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000320019151512000033000911150b000034000c0a091f080035001715151509003600081416150800370011090503010038000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a00003e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e111111000044001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f110000004a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e000050001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f111100005c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e100062001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f000068001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e006e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a0200007400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c12000079001214080402007a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b19000019010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b0302005b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000",ze=new Map;for(let n=0;n+15<le.length;n+=16){const e=parseInt(le.slice(n,n+2),16),t=parseInt(le.slice(n+2,n+4),16),i=e|t<<8,s=new Uint8Array(6);for(let a=0;a<6;a++)s[a]=parseInt(le.slice(n+4+a*2,n+6+a*2),16);ze.set(i,s)}const be={charWidth:6,charHeight:5,glyphs:ze};class oe{width;height;data;constructor(e,t,i){this.width=Math.max(0,e|0),this.height=Math.max(0,t|0),this.data=i??new Uint8Array(this.width*this.height)}setPixel(e,t,i){e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height&&(this.data[e+t*this.width]=i&15)}getPixel(e,t){return e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height?this.data[e+t*this.width]:0}fill(e){this.data.fill(e&15)}fillRect(e,t,i,s,a){if(e|=0,t|=0,i|=0,s|=0,i<=0||s<=0||e>=this.width||t>=this.height||e+i<=0||t+s<=0)return;let o=e+i-1,r=t+s-1;e<0&&(e=0),t<0&&(t=0),o>=this.width&&(o=this.width-1),r>=this.height&&(r=this.height-1);const c=o-e+1;let d=r-t+1,p=e+t*this.width;const u=a&15;for(;d-- >0;)this.data.fill(u,p,p+c),p+=this.width}drawRect(e,t,i,s,a){e|=0,t|=0,i|=0,s|=0,!(i<=0||s<=0)&&(this.fillRect(e,t,i,1,a),s>1&&(this.fillRect(e,t+s-1,i,1,a),s>2&&(this.fillRect(e,t+1,1,s-2,a),i>1&&this.fillRect(e+i-1,t+1,1,s-2,a))))}drawLine(e,t,i,s,a){e|=0,t|=0,i|=0,s|=0;const o=a&15,r=Math.abs(i-e),c=e<i?1:-1,d=-Math.abs(s-t),p=t<s?1:-1;let u=r+d;const g=this.width,x=this.height,m=this.data;for(;e>=0&&e<g&&t>=0&&t<x&&(m[e+t*g]=o),!(e===i&&t===s);){const h=u<<1;h>=d&&(u+=d,e+=c),h<=r&&(u+=r,t+=p)}}drawImage(e,t,i){this.blitCore(e,t,i,!0,!1)}drawTransparentImage(e,t,i){this.blitCore(e,t,i,!1,!1)}overlapsWith(e,t,i){return this.blitCore(e,t,i,!1,!0)}blitCore(e,t,i,s,a){if(!e)return!1;t|=0,i|=0;const o=e.width,r=e.height,c=this.width,d=this.height;if(t+o<=0||t>=c||i+r<=0||i>=d)return!1;const p=t<0?-t:0,u=t+o>c?c-t:o,g=i<0?-i:0,x=i+r>d?d-i:r,m=u-p;if(m<=0||x<=g)return!1;const h=e.data,f=this.data;for(let v=g;v<x;v++){let b=v*o+p,A=(i+v)*c+(t+p);if(a){for(let T=0;T<m;T++,b++,A++)if(h[b]&&f[A])return!0}else if(s)f.set(h.subarray(b,b+m),A);else for(let T=0;T<m;T++,b++,A++){const M=h[b];M&&(f[A]=M)}}return!1}clone(){return new oe(this.width,this.height,new Uint8Array(this.data))}print(e,t,i,s=1,a=be){t|=0,i|=0;const o=(s||1)&15,r=t,c=this.width,d=this.height,p=this.data,u=String(e??"");for(let g=0;g<u.length;g++){const x=u.charCodeAt(g);if(x===10){i+=a.charHeight+2,t=r;continue}if(x<32)continue;const m=a.glyphs.get(x);if(m)for(let h=0;h<m.length;h++){const f=t+h;if(f<0||f>=c)continue;const v=m[h];if(v){for(let b=0;b<a.charHeight;b++)if(v&1<<b){const A=i+b;A>=0&&A<d&&(p[f+A*c]=o)}}}t+=a.charWidth}}printCenter(e,t,i=1,s=be){const a=String(e??""),o=a.length*s.charWidth;this.print(a,(this.width-o)/2,t,i,s)}}function Ee(n,e){return new oe(n,e)}const Te=new WeakMap;function tt(n,...e){if(e.length===0){const r=Te.get(n);if(r)return r.clone()}let t=n[0];for(let r=0;r<e.length;r++)t+=String(e[r])+n[r+1];const i=[];for(const r of t.split(/\r?\n/)){const c=r.trim();if(!c)continue;const d=[];for(let p=0;p<c.length;p++){const u=c[p];if(!(u===" "||u==="	"))if(u===".")d.push(0);else{const g=parseInt(u,16);d.push(Number.isNaN(g)?0:g&15)}}d.length>0&&i.push(d)}const s=i.length,a=i.reduce((r,c)=>Math.max(r,c.length),0),o=new oe(a,s);for(let r=0;r<s;r++){const c=i[r],d=r*a;for(let p=0;p<c.length;p++)o.data[d+p]=c[p]}return e.length===0?(Te.set(n,o),o.clone()):o}function nt(n,...e){let t=n[0];for(let o=0;o<e.length;o++)t+=String(e[o])+n[o+1];const i=t.replace(/\s+/g,""),s=i.length>>1,a=new Uint8Array(s);for(let o=0;o<s;o++)a[o]=parseInt(i.slice(o*2,o*2+2),16)||0;return a}var ae=(n=>(n[n.Sine=0]="Sine",n[n.Sawtooth=1]="Sawtooth",n[n.Triangle=2]="Triangle",n[n.Square=3]="Square",n[n.Noise=4]="Noise",n))(ae||{}),ue=(n=>(n[n.Linear=0]="Linear",n[n.Curve=1]="Curve",n[n.Logarithmic=2]="Logarithmic",n))(ue||{}),re=(n=>(n[n.None=0]="None",n[n.Vibrato=1]="Vibrato",n[n.Tremolo=2]="Tremolo",n[n.Warble=3]="Warble",n))(re||{}),_e=(n=>(n[n.UntilDone=0]="UntilDone",n[n.InBackground=1]="InBackground",n[n.LoopingInBackground=2]="LoopingInBackground",n))(_e||{});const at=[31,33,35,37,39,41,44,46,49,52,55,58,62,65,69,73,78,82,87,92,98,104,110,117,123,131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988,1047,1109,1175,1245,1319,1397,1480,1568,1661,1760,1865,1976,2093,2217,2349,2489,2637,2794,2960,3136,3322,3520,3729,3951,4186,4435,4699,4978,5274,5588,5920,6272,6645,7040,7459,7902];function q(n,e){return n[e]|n[e+1]<<8}function st(n,e){return{waveform:n[e],ampEnvelope:{attack:q(n,e+1),decay:q(n,e+3),sustain:q(n,e+5),release:q(n,e+7),amplitude:q(n,e+9)},pitchEnvelope:{attack:q(n,e+11),decay:q(n,e+13),sustain:q(n,e+15),release:q(n,e+17),amplitude:q(n,e+19)},ampLFO:{frequency:n[e+21],amplitude:q(n,e+22)},pitchLFO:{frequency:n[e+24],amplitude:q(n,e+25)},octave:n[e+27]}}function rt(n,e){const t=[],i=n[e];for(let s=0;s<i;s++){const a=e+5+7*s;t.push({waveform:n[a],frequency:q(n,a+1),volume:q(n,a+3),duration:q(n,a+5)})}return{startFrequency:q(n,e+1),startVolume:q(n,e+3),steps:t}}function Le(n,e,t,i){const s=[],a=n[e+4];for(let o=0;o<a;o++){const r=n[e+5+o];s.push({note:i?r:(63&r)+12*(t-2)})}return{startTick:q(n,e),endTick:q(n,e+2),notes:s}}function it(n,e){if(n[e+1]){const t={id:n[e],instrument:{waveform:0,octave:4,ampEnvelope:{attack:0,decay:0,sustain:0,release:0,amplitude:0}},notes:[],drums:[]},i=q(n,e+2);let s=e+4;for(;s<e+4+i;){const r=rt(n,s);t.drums.push(r),s+=5+7*r.steps.length}const a=q(n,s);s+=2;const o=e+4+i+a;for(;s<o;){const r=Le(n,s,0,!0);t.notes.push(r),s+=5+r.notes.length}return[t,s]}else{const t=st(n,e+4),i={id:n[e],instrument:t,notes:[]},s=e+4+q(n,e+2),a=q(n,s);let o=s+2;const r=o+a;for(;o<r;){const c=Le(n,o,t.octave,!1);i.notes.push(c),o+=5+c.notes.length}return[i,o]}}function ot(n){const e={beatsPerMinute:q(n,1)||120,beatsPerMeasure:n[3]||4,ticksPerBeat:n[4]||4,measures:n[5]||1,tracks:[]},t=n[6];let i=7;for(let a=0;a<t;a++){const[o,r]=it(n,i);e.tracks.push(o),i=r}const s=new Set;for(;i<n.length;){const a=n[i],o=e.tracks.find(r=>r.id===a&&!s.has(r))||e.tracks.find(r=>r.id===a);if(!o)break;s.add(o);for(let r=0;r<o.notes.length;r++)o.notes[r].velocity=n[i+r+1];i+=o.notes.length+1}return e}function we(n,e,t){if(e>t){const i=we(n,t,t),s=e-t;return s>n.release?0:n.release>0?i-i/n.release*s:0}if(e<n.attack)return n.attack>0?n.amplitude/n.attack*e:n.amplitude;if(e<n.attack+n.decay){const i=n.sustain/1024*n.amplitude;return n.decay>0?n.amplitude-(n.amplitude-i)/n.decay*(e-n.attack):i}return n.sustain/1024*n.amplitude}function Oe(n,e){return Math.cos(e/1e3*n.frequency*2*Math.PI)*n.amplitude}function Pe(n,e,t,i){let s=0;return n.ampEnvelope.amplitude&&(s+=we(n.ampEnvelope,t,e)),n.ampLFO?.amplitude&&(s+=Oe(n.ampLFO,t)),Math.max(0,Math.min(s,n.ampEnvelope.amplitude))/1024*i|0}function Ce(n,e,t,i){let s=0;return n.pitchEnvelope?.amplitude&&(s+=we(n.pitchEnvelope,i,t)),n.pitchLFO?.amplitude&&(s+=Oe(n.pitchLFO,i)),Math.max(e+s,0)|0}function de(n,e,t,i){const s=n.attack+n.decay;return e<n.attack?n.attack:e<s&&s<t?s:e<t?t:e<t+n.release?Math.min(i,t+n.release):i}function ct(n,e,t,i=100){const s=t+n.ampEnvelope.release;if(s<=0)return[];const a=n.ampLFO?.amplitude?Math.max(500/n.ampLFO.frequency,50):50,o=n.pitchLFO?.amplitude?Math.max(500/n.pitchLFO.frequency,50):50,r=[0];let c=n.ampEnvelope.attack,d=n.pitchEnvelope?.amplitude?n.pitchEnvelope.attack:s,p=n.pitchLFO?.amplitude?o:s,u=n.ampLFO?.amplitude?a:s,g=0;for(;g<s&&(c<=d&&c<=p&&c<=u?(g=c,r.push(c),c=de(n.ampEnvelope,g,t,s)):d<=p&&d<=u&&d<s?(g=d,r.push(d),d=n.pitchEnvelope?de(n.pitchEnvelope,g,t,s):s):p<=u&&p<s?(g=p,r.push(p),p+=o):u<s?(g=u,r.push(u),u+=a):g<t?(g=t,r.push(t)):(g=s,r.push(s)),!(g>=s));){for(;c<=g&&c<s;)c=de(n.ampEnvelope,g,t,s);for(;d<=g&&d<s&&n.pitchEnvelope;)d=de(n.pitchEnvelope,g,t,s);for(;u<=g;)u+=a;for(;p<=g;)p+=o}const x=[];let m=Pe(n,t,0,i),h=Ce(n,e,t,0),f=0;for(let v=1;v<r.length;v++){const b=r[v];if(b-f<5)continue;const A=Pe(n,t,b,i),T=Ce(n,e,t,b);x.push({waveform:n.waveform,startFreq:h,endFreq:T,durationMs:b-f,startVol:255*m>>6,endVol:255*A>>6}),m=A,h=T,f=b}return m>0&&x.push({waveform:n.waveform,startFreq:h,endFreq:h,durationMs:10,startVol:255*m>>6,endVol:0}),x}function lt(n,e=100){if(!n.steps.length)return[];const t=r=>r/1024*e|0,i=[];let s=n.startVolume,a=n.startFrequency;for(const r of n.steps)r.duration>0&&i.push({waveform:r.waveform,startFreq:a,endFreq:r.frequency,durationMs:r.duration,startVol:255*t(s)>>6,endVol:255*t(r.volume)>>6}),s=r.volume,a=r.frequency;const o=n.steps[n.steps.length-1].waveform;return i.push({waveform:o,startFreq:a,endFreq:a,durationMs:10,startVol:255*t(s)>>6,endVol:0}),i}const dt={1:"triangle",2:"sawtooth",3:"sine"},ut={0:3,1:2,2:1,3:15,4:18};function me(n){return Math.max(20,Math.min(18e3,n||220))}class ht{ctx=null;masterGain=null;lfsrNoiseBuf=null;whiteNoiseBuf=null;pulseBufs=new Map;cycleBufs=new Map;hostVolume=.8;hostMuted=!1;hostPaused=!1;musicVolume=1;activeSongTimer=null;activeNodes=new Set;songGeneration=0;api={PlaybackMode:_e,createSong:e=>({kind:"song",song:ot(e)}),createSoundEffect:(e,t,i,s,a,o,r=0,c=0)=>({kind:"sfx",wave:e,startFreq:t,endFreq:i,startVol:s,endVol:a,durationMs:o,effect:r,curve:c}),setVolume:e=>{this.musicVolume=Math.max(0,Math.min(1,(Number(e)||0)/255))},stopAllSounds:()=>{this.stopAll()},play:(e,t=1)=>{if(e){if(e.kind==="sfx"){const i=this.playSfx(e);return t===0?new Promise(s=>setTimeout(s,i)):void 0}if(e.kind==="song")return this.playSong(e.song,t)}}};setHostAudio(e,t){typeof e=="number"&&Number.isFinite(e)&&(this.hostVolume=Math.max(0,Math.min(1,e))),this.hostMuted=!!t,this.syncGain()}setPaused(e){this.hostPaused=!!e,this.ctx&&(this.hostPaused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.hostMuted&&this.hostVolume>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}startAudio(e){!this.ctx&&e?this.ensureContext(e):e&&e.close().catch(()=>{}),this.resumeOnGesture()}resumeOnGesture(){const e=this.ensureContext();e&&!this.hostPaused&&!this.hostMuted&&this.hostVolume>0&&e.state==="suspended"&&e.resume().catch(()=>{})}stopAll(){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);for(const e of[...this.activeNodes]){try{e.stop?.()}catch{}try{e.disconnect()}catch{}}this.activeNodes.clear()}dispose(){this.stopAll(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.lfsrNoiseBuf=null,this.whiteNoiseBuf=null,this.pulseBufs.clear(),this.cycleBufs.clear())}effectiveGain(){return this.hostMuted?0:this.hostVolume}syncGain(){if(!this.ctx||!this.masterGain)return;const e=this.effectiveGain();this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.015),!this.hostPaused&&e>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}ensureContext(e){return typeof AudioContext>"u"?null:(this.ctx||(this.ctx=e??new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain(),this.masterGain.connect(this.ctx.destination)),this.ctx)}getLfsrNoiseBuffer(e){if(!this.lfsrNoiseBuf){const i=e.createBuffer(1,131072,e.sampleRate),s=i.getChannelData(0);let a=251771520;for(let o=0;o<131072;o+=4)a^=a<<13,a^=a>>17,a^=a<<5,a&32768?(s[o]=1,s[o+1]=1,s[o+2]=-1,s[o+3]=-1):(s[o]=0,s[o+1]=0,s[o+2]=0,s[o+3]=0);this.lfsrNoiseBuf=i}return this.lfsrNoiseBuf}getWhiteNoiseBuffer(e){if(!this.whiteNoiseBuf){const i=e.createBuffer(1,1e5,e.sampleRate),s=i.getChannelData(0);let a=251771520;for(let o=0;o<1e5;o++)a^=a<<13,a^=a>>17,a^=a<<5,s[o]=(a&1023)/512-1;this.whiteNoiseBuf=i}return this.whiteNoiseBuf}getPulseBuffer(e,t){let i=this.pulseBufs.get(t);if(!i){i=e.createBuffer(1,1024,e.sampleRate);const a=i.getChannelData(0),o=t/100*1024;for(let r=0;r<1024;r++)a[r]=r<o?1:-1;this.pulseBufs.set(t,i)}return i}getCycleBuffer(e,t){let i=this.cycleBufs.get(t);if(!i){i=e.createBuffer(1,1024,e.sampleRate);const a=i.getChannelData(0),o=[770763591,3356908179],c=[15,31,63][t-4]??15;for(let d=0;d<1024;d+=4){const p=d>>2&c;!!(o[p>>5]&1<<(31&p))?(a[d]=1,a[d+1]=1,a[d+2]=-1,a[d+3]=-1):(a[d]=0,a[d+1]=0,a[d+2]=0,a[d+3]=0)}this.cycleBufs.set(t,i)}return i}createMakeCodeSource(e,t,i){const s=dt[t];if(s){const r=e.createOscillator();return r.type=s,r.frequency.value=me(i),r}let a=null;if(t===4?a=this.getLfsrNoiseBuffer(e):t===5?a=this.getWhiteNoiseBuffer(e):t>=11&&t<=15?a=this.getPulseBuffer(e,10*(t-10)):t>=16&&t<=18&&(a=this.getCycleBuffer(e,t-16+4)),!a)return null;const o=e.createBufferSource();return o.buffer=a,o.loop=!0,t===4||t>=16&&t<=18?o.playbackRate.value=Math.max(.01,i/(e.sampleRate/4)):t!==5&&(o.playbackRate.value=Math.max(.01,i/(e.sampleRate/1024))),o}scheduleInstructions(e,t){const i=this.ctx,s=this.masterGain;if(!i||!s||!e.length||this.activeNodes.size>48)return;const a=new Map,o=new Map;let r=t,c=0;for(let p=0;p<e.length;p++){const u=e[p],g=u.durationMs/1e3,x=u.waveform;if(x===0||g<=0){r+=g;continue}const m=x>=11&&x<=15,h=b=>Math.max(0,b/1024/4*(m?.5:1)*this.musicVolume);let f=a.get(x),v=o.get(x);if(!f||!v){const b=this.createMakeCodeSource(i,x,u.startFreq);if(!b){r+=g;continue}f=b,v=i.createGain(),v.gain.value=0,f.connect(v),v.connect(s),f.start(t),a.set(x,f),o.set(x,v)}if(c&&c!==x&&o.get(c)?.gain.setTargetAtTime(0,r,.015),f instanceof OscillatorNode)f.frequency.setValueAtTime(me(u.startFreq),r),f.frequency.linearRampToValueAtTime(me(u.endFreq),r+g);else if(x===4||x>=16&&x<=18){const b=i.sampleRate/4;f.playbackRate.setValueAtTime(Math.max(.01,u.startFreq/b),r),f.playbackRate.linearRampToValueAtTime(Math.max(.01,u.endFreq/b),r+g)}else if(x!==5){const b=i.sampleRate/1024;f.playbackRate.setValueAtTime(Math.max(.01,u.startFreq/b),r),f.playbackRate.linearRampToValueAtTime(Math.max(.01,u.endFreq/b),r+g)}v.gain.setValueAtTime(h(u.startVol),r),v.gain.linearRampToValueAtTime(h(u.endVol),r+g),c=x,r+=g}const d=r+.03;for(const[p,u]of a){const g=o.get(p);g.gain.setTargetAtTime(0,r,.01),this.activeNodes.add(u),u.onended=()=>{this.activeNodes.delete(u);try{u.disconnect()}catch{}try{g.disconnect()}catch{}};try{u.stop(d)}catch{}}}playSfx(e){const t=Math.max(10,e.durationMs||80),i=this.ensureContext();if(!i||!this.masterGain||i.state!=="running"||this.hostMuted||this.hostVolume<=0)return t;const s=ut[e.wave]??3,a=e.effect===0&&e.curve===0?1:Math.max(4,Math.min(20,Math.round(t/15))),o=[],r=t/a;for(let c=0;c<a;c++){const d=c/a,p=(c+1)/a,u=b=>e.curve===1?Math.sin(b*(Math.PI/2)):e.curve===2?Math.log(1+9*b)/Math.log(10):b,g=b=>e.startFreq+(e.endFreq-e.startFreq)*u(b),x=b=>e.startVol+(e.endVol-e.startVol)*b;let m=g(d),h=g(p),f=x(d),v=x(p);if(e.effect===1||e.effect===3){const b=e.effect===3?.14:.06;m*=1+Math.sin(d*Math.PI*6)*b,h*=1+Math.sin(p*Math.PI*6)*b}e.effect===2&&(f*=.65+.35*Math.cos(d*Math.PI*6),v*=.65+.35*Math.cos(p*Math.PI*6)),o.push({waveform:s,startFreq:m,endFreq:h,durationMs:r,startVol:f,endVol:v})}return this.scheduleInstructions(o,i.currentTime+.004),t}playSong(e,t){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);const i=this.ensureContext();if(!i||!this.masterGain)return;const s=this.songGeneration,a=t===2,o=6e4/(e.beatsPerMinute||120)/(e.ticksPerBeat||4),r=Math.max(1,e.measures*e.beatsPerMeasure*e.ticksPerBeat),c=new Array(e.tracks.length).fill(0);let d=0,p=i.currentTime+.02;const u=()=>{if(s!==this.songGeneration||!this.ctx||!this.masterGain)return;if(this.ctx.state!=="running"||this.hostPaused){p=this.ctx.currentTime+.03;return}const g=this.ctx.currentTime+.14;for(;p<g;){for(let x=0;x<e.tracks.length;x++){const m=e.tracks[x],h=m.notes;let f=c[x];for(;f<h.length&&h[f].startTick<d;)f++;for(;f<h.length&&h[f].startTick===d;){const v=h[f],b=(v.velocity??128)/128,A=Math.max(20,(v.endTick-v.startTick)*o),T=100*b;for(const M of v.notes)if(m.drums){const k=m.drums[M.note];k&&this.scheduleInstructions(lt(k,T),p)}else{const k=at[M.note]??440;this.scheduleInstructions(ct(m.instrument,k,A,T),p)}f++}c[x]=f}if(d++,p+=o/1e3,d>=r)if(a)d=0,c.fill(0);else{this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);return}}};if(this.activeSongTimer=window.setInterval(u,40),u(),t===0)return new Promise(g=>setTimeout(g,r*o))}}class Ie{isResetAbort=!0}function pt(){const n=Array.prototype;n.removeAt||Object.defineProperty(Array.prototype,"removeAt",{value:function(t){if(t>=0&&t<this.length)return this.splice(t,1)[0]},configurable:!0,writable:!0}),n.get||Object.defineProperty(Array.prototype,"get",{value:function(t){return this[t]},configurable:!0,writable:!0})}class fe{x=80;y=60;vx=0;vy=0;ax=0;ay=0;z=0;scale=1;lifespan=0;data={};_image;_kind;_flags=0;_destroyed=!1;rt;constructor(e,t,i){this.rt=e,this._image=t,this._kind=i}get image(){return this._image}set image(e){this._image=e}get width(){return this._image?this._image.width:0}get height(){return this._image?this._image.height:0}get left(){return this.x-this.width/2}set left(e){this.x=e+this.width/2}get right(){return this.x+this.width/2}set right(e){this.x=e-this.width/2}get top(){return this.y-this.height/2}set top(e){this.y=e+this.height/2}get bottom(){return this.y+this.height/2}set bottom(e){this.y=e-this.height/2}get flags(){return this._flags}setPosition(e,t){this.x=e,this.y=t}setVelocity(e,t){this.vx=e,this.vy=t}setImage(e){this._image=e}setFlag(e,t){t?this._flags|=e:this._flags&=~e}hasFlag(e){return(this._flags&e)!==0}setStayInScreen(e){this.setFlag(16,e)}kind(){return this._kind}setKind(e){this._kind=e}overlapsWith(e){if(!e||this._destroyed||e.isDestroyed()||!this._image||!e._image||this===e)return!1;const t=Math.trunc(e.left-this.left),i=Math.trunc(e.top-this.top);return this._image.overlapsWith(e._image,t,i)}startEffect(e,t=500){this.rt.spawnEffect(this,e,t)}isDestroyed(){return this._destroyed}destroy(e,t=250){this._destroyed||(e&&this.rt.spawnEffect(this,e,t),this._destroyed=!0,this.rt.handleSpriteDestroyed(this))}}class mt{screen=Ee(160,120);audio=new ht;canvas;ctx;frameImg;frameU32;factory=null;generation=0;paused=!1;disposed=!1;runtimeMs=0;bgColor=15;camX=0;camY=0;shakeAmp=0;shakeRemainMs=0;allSprites=[];particles=[];pendingPauses=[];updateHandlers=[];paintHandlers=[];createdHandlers=new Map;destroyedHandlers=new Map;overlapHandlers=[];controlledSprites=[];bulletBatch;nextKindId=10;spriteKindObj={};keyState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};virtualState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};gamepadState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};prevPressed={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};buttonListeners={A:{pressed:[],released:[]},B:{pressed:[],released:[]},up:{pressed:[],released:[]},down:{pressed:[],released:[]},left:{pressed:[],released:[]},right:{pressed:[],released:[]}};rafId=null;lastRafTime=0;resetPending=!1;onUiButtonChange;perfFrameDeltas=[];perfWorkSamples=[];lastRenderStamp=0;frameCounter=0;constructor(e,t){pt(),this.canvas=e,this.canvas.width=160,this.canvas.height=120;const i=this.canvas.getContext("2d",{alpha:!1});if(!i)throw new Error("Unable to acquire 2D context");this.ctx=i,this.frameImg=i.createImageData(160,120),this.frameU32=new Uint32Array(this.frameImg.data.buffer),this.onUiButtonChange=t,this.initSpriteKinds()}initSpriteKinds(){this.nextKindId=10,this.spriteKindObj={Player:1,Projectile:2,Food:3,Enemy:4,create:()=>++this.nextKindId}}makeButtonApi(e){return{isPressed:()=>this.isButtonPressed(e),onEvent:(t,i)=>{t===1?this.buttonListeners[e].pressed.push(i):t===2&&this.buttonListeners[e].released.push(i)}}}isButtonPressed(e){return!!(this.keyState[e]||this.virtualState[e]||this.gamepadState[e])}setVirtualButton(e,t){this.virtualState[e]!==t&&(this.virtualState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}setKeyboardButton(e,t){this.keyState[e]!==t&&(this.keyState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}clearAllInputs(){["A","B","up","down","left","right"].forEach(e=>{this.keyState[e]=!1,this.virtualState[e]=!1,this.gamepadState[e]=!1,this.syncButtonEdge(e)})}syncButtonEdge(e){const t=this.isButtonPressed(e),i=this.prevPressed[e];if(t===i||(this.prevPressed[e]=t,this.onUiButtonChange?.(e,t),this.paused))return;const s=t?this.buttonListeners[e].pressed:this.buttonListeners[e].released;for(let a=0;a<s.length;a++)s[a]()}pollGamepad(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return;const e=navigator.getGamepads();if(!e)return;let t=!1,i=!1,s=!1,a=!1,o=!1,r=!1;for(let d=0;d<e.length;d++){const p=e[d];!p||!p.buttons||(p.buttons[0]?.pressed&&(t=!0),p.buttons[1]?.pressed&&(i=!0),(p.buttons[12]?.pressed||(p.axes[1]??0)<-.5)&&(s=!0),(p.buttons[13]?.pressed||(p.axes[1]??0)>.5)&&(a=!0),(p.buttons[14]?.pressed||(p.axes[0]??0)<-.5)&&(o=!0),(p.buttons[15]?.pressed||(p.axes[0]??0)>.5)&&(r=!0))}const c={A:t,B:i,up:s,down:a,left:o,right:r};["A","B","up","down","left","right"].forEach(d=>{this.gamepadState[d]!==c[d]&&(this.gamepadState[d]=c[d],this.syncButtonEdge(d))})}resetStateForReboot(){this.generation++;const e=this.generation,t=this.pendingPauses;this.pendingPauses=[];for(const i of t)i.generation!==e&&i.reject(new Ie);this.audio.stopAll(),this.bulletBatch=void 0,this.runtimeMs=0,this.bgColor=15,this.camX=0,this.camY=0,this.shakeAmp=0,this.shakeRemainMs=0,this.allSprites=[],this.particles=[],this.updateHandlers=[],this.paintHandlers=[],this.createdHandlers.clear(),this.destroyedHandlers.clear(),this.overlapHandlers=[],this.controlledSprites=[];for(const i of["A","B","up","down","left","right"])this.buttonListeners[i].pressed=[],this.buttonListeners[i].released=[];this.initSpriteKinds(),this.screen.fill(this.bgColor)}transientSettings=new Map;rogueValidator;canResumeRogue(e,t){return this.rogueValidator?.(e,t)===!0}storedRecord(e){return this.arcadeSettings().readNumberArray(e)}reloadImportedRecords(){this.transientSettings.clear(),this.clearAllInputs(),this.reset()}arcadeSettings(){const e=s=>"arcade.boss-rush."+s,t=s=>{try{const a=this.transientSettings.has(s)?this.transientSettings.get(s):globalThis.localStorage?.getItem(e(s));if(!a||a.length>4096)return null;const o=JSON.parse(a);return Array.isArray(o)&&o.every(Number.isFinite)?o:null}catch{return null}},i=(s,a)=>{try{a===null?globalThis.localStorage.removeItem(e(s)):globalThis.localStorage.setItem(e(s),a),this.transientSettings.delete(s)}catch{this.transientSettings.set(s,a)}};return{exists:s=>t(s)!==null,readNumberArray:t,writeNumberArray:(s,a)=>i(s,JSON.stringify(a)),remove:s=>i(s,null)}}buildEnv(){const e=Object.create(Math);e.idiv=(a,o)=>(a|0)/(o|0)|0;const t=a=>{const o=this.generation,r=Math.max(0,Number(a)||0);return new Promise((c,d)=>{this.pendingPauses.push({remainMs:r,generation:o,resolve:c,reject:d})})},i=a=>{try{const o=a();o&&typeof o.catch=="function"&&o.catch(r=>{r&&r.isResetAbort||console.error("[NativeArcade runInParallel]",r)})}catch(o){if(o&&o.isResetAbort)return;console.error("[NativeArcade runInParallel]",o)}};return{settings:this.arcadeSettings(),registerRogueValidator:a=>{this.rogueValidator=a},Math:e,randint:(a,o)=>{const r=Math.ceil(a),c=Math.floor(o);return r>=c?r:r+Math.floor(Math.random()*(c-r+1))},img:tt,hex:nt,pause:t,screen:this.screen,Image:oe,Sprite:fe,SpriteFlag:{Ghost:1,AutoDestroy:2,Invisible:4,RelativeToCamera:8,StayInScreen:16,DestroyOnWall:32,ShowPhysics:64},ControllerButtonEvent:{Pressed:1,Released:2},WaveShape:{Sine:ae.Sine,Sawtooth:ae.Sawtooth,Triangle:ae.Triangle,Square:ae.Square,Noise:ae.Noise},InterpolationCurve:{Linear:ue.Linear,Curve:ue.Curve,Logarithmic:ue.Logarithmic},SoundExpressionEffect:{None:re.None,Vibrato:re.Vibrato,Tremolo:re.Tremolo,Warble:re.Warble},SpriteKind:this.spriteKindObj,registerBulletBatch:a=>{this.bulletBatch=a},image:{create:Ee,font5:be,width:()=>this.screen.width,height:()=>this.screen.height},scene:{setBackgroundColor:a=>{this.bgColor=a&15},centerCameraAt:(a,o)=>{this.camX=Math.round(a-80),this.camY=Math.round(o-60)},cameraShake:(a=4,o=500)=>{this.shakeAmp=Math.max(this.shakeAmp,Number(a)||0),this.shakeRemainMs=Math.max(this.shakeRemainMs,Number(o)||0)}},effects:{disintegrate:{kind:"disintegrate"},ashes:{kind:"ashes"}},sprites:{create:(a,o=0)=>{const r=new fe(this,a,o);this.allSprites.push(r);const c=this.createdHandlers.get(o);if(c)for(let d=0;d<c.length;d++)c[d](r);return r},createProjectileFromSprite:(a,o,r,c)=>{const d=this.spriteKindObj.Projectile||2,p=new fe(this,a,d);p.setPosition(o?o.x:80,o?o.y:60),p.setVelocity(r,c),p.setFlag(2,!0),this.allSprites.push(p);const u=this.createdHandlers.get(d);if(u)for(let g=0;g<u.length;g++)u[g](p);return p},allOfKind:a=>this.allSprites.filter(o=>!o.isDestroyed()&&o.kind()===a),onCreated:(a,o)=>{let r=this.createdHandlers.get(a);r||(r=[],this.createdHandlers.set(a,r)),r.push(o)},onDestroyed:(a,o)=>{let r=this.destroyedHandlers.get(a);r||(r=[],this.destroyedHandlers.set(a,r)),r.push(o)},onOverlap:(a,o,r)=>{this.overlapHandlers.push({a,b:o,cb:r})}},controller:{A:this.makeButtonApi("A"),B:this.makeButtonApi("B"),up:this.makeButtonApi("up"),down:this.makeButtonApi("down"),left:this.makeButtonApi("left"),right:this.makeButtonApi("right"),moveSprite:(a,o=100,r=100)=>{const c=this.controlledSprites.find(d=>d.sprite===a);c&&(c.vx&&!o&&(a.vx=0),c.vy&&!r&&(a.vy=0),this.controlledSprites.splice(this.controlledSprites.indexOf(c),1)),a&&(o||r)&&this.controlledSprites.push({sprite:a,vx:o,vy:r})}},music:this.audio.api,control:{runInParallel:i},game:{runtime:()=>Math.round(this.runtimeMs),onUpdate:a=>{this.updateHandlers.push(a)},onPaint:a=>{this.paintHandlers.push(a)},reset:()=>{this.resetPending=!0}}}}handleSpriteDestroyed(e){const t=this.allSprites.indexOf(e);t>=0&&this.allSprites.splice(t,1);const i=this.controlledSprites.findIndex(a=>a.sprite===e);i>=0&&this.controlledSprites.splice(i,1);const s=this.destroyedHandlers.get(e.kind());if(s)for(let a=0;a<s.length;a++)s[a](e)}spawnEffect(e,t,i){const s=e.image,a=t.kind==="disintegrate"?16:8,o=Math.max(40,i||150);for(let r=0;r<a;r++){let c=1;if(s&&s.width>0&&s.height>0)for(let u=0;u<4;u++){const g=Math.floor(Math.random()*s.width),x=Math.floor(Math.random()*s.height),m=s.getPixel(g,x);if(m){c=m;break}}const d=t.kind==="disintegrate"?45+Math.random()*55:20+Math.random()*35,p=Math.random()*Math.PI*2;this.particles.push({x:e.left+Math.random()*Math.max(1,e.width),y:e.top+Math.random()*Math.max(1,e.height),vx:Math.cos(p)*d,vy:Math.sin(p)*d,color:c,remainMs:o*(.5+Math.random()*.6)})}}start(e){if(this.factory=e,this.boot(),this.rafId===null){this.lastRafTime=performance.now(),this.lastRenderStamp=this.lastRafTime;const t=i=>{this.disposed||(this.rafId=requestAnimationFrame(t),this.onAnimationFrame(i))};this.rafId=requestAnimationFrame(t)}}boot(){if(this.resetStateForReboot(),!!this.factory)try{const e=this.factory(this.buildEnv());e&&typeof e.catch=="function"&&e.catch(t=>{t&&t.isResetAbort||console.error("[NativeArcade mountGame]",t)})}catch(e){if(e&&e.isResetAbort)return;console.error("[NativeArcade mountGame]",e)}}reset(){this.paused=!1,this.audio.setPaused(!1),this.resetPending=!1,this.boot()}setPaused(e){this.paused=!!e,this.audio.setPaused(this.paused),this.paused||(this.lastRafTime=performance.now())}isPaused(){return this.paused}onAnimationFrame(e){if(this.paused){this.lastRafTime=e;return}const t=e-this.lastRafTime;this.lastRafTime=e;const i=Math.min(50,Math.max(0,t));if(i<=0)return;const s=performance.now();this.stepFrame(i);const a=performance.now();this.lastRenderStamp>0&&(this.perfFrameDeltas.push(a-this.lastRenderStamp),this.perfFrameDeltas.length>240&&this.perfFrameDeltas.shift()),this.lastRenderStamp=a,this.perfWorkSamples.push(a-s),this.perfWorkSamples.length>240&&this.perfWorkSamples.shift(),this.frameCounter++,this.resetPending&&(this.resetPending=!1,this.boot())}stepFrame(e){this.runtimeMs+=e;const t=e/1e3;if(this.pollGamepad(),this.pendingPauses.length>0){const m=this.generation,h=[];let f=0;for(let v=0;v<this.pendingPauses.length;v++){const b=this.pendingPauses[v];b.generation===m&&(b.remainMs-=e,b.remainMs<=0?h.push(b):this.pendingPauses[f++]=b)}this.pendingPauses.length=f;for(let v=0;v<h.length;v++)h[v].resolve()}for(let m=0;m<this.controlledSprites.length;m++){const{sprite:h,vx:f,vy:v}=this.controlledSprites[m];if(h.isDestroyed())continue;let b=0,A=0;this.isButtonPressed("left")&&(b-=1),this.isButtonPressed("right")&&(b+=1),this.isButtonPressed("up")&&(A-=1),this.isButtonPressed("down")&&(A+=1);const T=f&&v&&b&&A?Math.trunc(256*Math.SQRT1_2):256;f&&(h.vx=Math.imul(b*T,f)/256),v&&(h.vy=Math.imul(A*T,v)/256)}const i=this.camX,s=this.camY;for(let m=this.allSprites.length-1;m>=0;m--){const h=this.allSprites[m];if(!h.isDestroyed()){if(h.ax&&(h.vx+=h.ax*t),h.ay&&(h.vy+=h.ay*t),h.vx&&(h.x+=h.vx*t),h.vy&&(h.y+=h.vy*t),h.hasFlag(16)){const f=h.hasFlag(8)?0:i,v=h.hasFlag(8)?0:s,b=h.width/2,A=h.height/2;h.x<f+b?h.x=f+b:h.x>f+160-b&&(h.x=f+160-b),h.y<v+A?h.y=v+A:h.y>v+120-A&&(h.y=v+120-A)}if(h.lifespan>0&&(h.lifespan-=e,h.lifespan<=0)){h.destroy();continue}if(h.hasFlag(2)){const f=h.hasFlag(8)?0:i,v=h.hasFlag(8)?0:s;if(h.right<f||h.left>f+160||h.bottom<v||h.top>v+120){h.destroy();continue}}}}for(let m=0;m<this.updateHandlers.length;m++)this.updateHandlers[m]();for(let m=0;m<this.overlapHandlers.length;m++){const{a:h,b:f,cb:v}=this.overlapHandlers[m],b=this.allSprites;for(let A=0;A<b.length;A++){const T=b[A];if(!(T.isDestroyed()||T.kind()!==h||T.hasFlag(1)))for(let M=0;M<b.length;M++){const k=b[M];if(!(k===T||k.isDestroyed()||k.kind()!==f||k.hasFlag(1))&&!(T.right<=k.left||T.left>=k.right||T.bottom<=k.top||T.top>=k.bottom)&&(T.overlapsWith(k)&&v(T,k),T.isDestroyed()))break}}}this.screen.fill(this.bgColor);let a=0,o=0;if(this.shakeRemainMs>0){this.shakeRemainMs-=e;const m=this.shakeAmp;a=Math.round((Math.random()*2-1)*m),o=Math.round((Math.random()*2-1)*m),this.shakeRemainMs<=0&&(this.shakeAmp=0,this.shakeRemainMs=0)}const r=this.allSprites.filter(m=>!m.isDestroyed()&&!m.hasFlag(4)&&m.image).sort((m,h)=>m.z-h.z),c=this.camX+a,d=this.camY+o;let p=0;for(;p<r.length&&r[p].z<-20;){const m=r[p++],h=m.hasFlag(8),f=Math.floor(m.left-(h?0:c)),v=Math.floor(m.top-(h?0:d));this.screen.drawTransparentImage(m.image,f,v)}for(let m=0;m<this.paintHandlers.length;m++)this.paintHandlers[m]();for(;p<r.length;){const m=r[p++],h=m.hasFlag(8),f=Math.floor(m.left-(h?0:c)),v=Math.floor(m.top-(h?0:d));this.screen.drawTransparentImage(m.image,f,v)}if(this.particles.length>0){let m=0;for(let h=0;h<this.particles.length;h++){const f=this.particles[h];f.remainMs-=e,!(f.remainMs<=0)&&(f.x+=f.vx*t,f.y+=f.vy*t,this.screen.setPixel(Math.round(f.x-c),Math.round(f.y-d),f.color),this.particles[m++]=f)}this.particles.length=m}const u=this.screen.data,g=this.frameU32,x=u.length;for(let m=0;m<x;m++)g[m]=et[u[m]&15];this.ctx.putImageData(this.frameImg,0,0)}get renderedFrames(){return this.frameCounter}getBulletCount(){const{PlayerBullet:e,BossBullet:t,RasterBulletBatch:i}=this.spriteKindObj;if(i&&!this.bulletBatch)return null;let s=0;for(const a of this.allSprites){const o=a.kind();(o===e||o===t)&&s++}return this.bulletBatch&&(s+=this.bulletBatch.activeCount()-this.bulletBatch.collisionProxyCount()),s}getPerfStats(){const e=this.perfFrameDeltas,t=this.perfWorkSamples,i=[...e].sort((c,d)=>c-d),s=e.length?e.reduce((c,d)=>c+d,0)/e.length:0,a=i.length?i[Math.min(i.length-1,Math.floor(i.length*.95))]:0,o=i.length?i[i.length-1]:0,r=t.length?t.reduce((c,d)=>c+d,0)/t.length:0;return{frameCounter:this.frameCounter,fps:s>0?Number((1e3/s).toFixed(2)):0,meanDeltaMs:Number(s.toFixed(2)),p95DeltaMs:Number(a.toFixed(2)),maxDeltaMs:Number(o.toFixed(2)),avgWorkMs:Number(r.toFixed(2)),spriteCount:this.allSprites.length}}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.generation++;const e=this.pendingPauses;this.pendingPauses=[];for(const t of e)t.reject(new Ie);this.audio.dispose(),this.allSprites=[],this.particles=[]}}function ft(){if(document.getElementById("portfolio-arcade-native-style"))return;const n=document.createElement("style");n.id="portfolio-arcade-native-style",n.textContent=Qe+Re,document.head.append(n)}const ge={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"A",KeyJ:"A",Space:"A",Enter:"A",KeyX:"B",KeyK:"B",ShiftLeft:"B",ShiftRight:"B"};async function gt({screen:n,nativeUrl:e,gameId:t,title:i,text:s,layout:a,onSaveLayout:o,audio:r,signal:c,onStatus:d,onReady:p}){ft(),d(s.loading);const u=document.createElement("div");u.id="wrap",u.className="arcade-native-wrap",u.innerHTML=`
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
  `;const g=u.querySelector("#game-screen");g.setAttribute("aria-label",i||"Game");const x=u.querySelector(".game-sys-button-group"),m=u.querySelector(".game-pause-button"),h=u.querySelector(".game-reset-button");h.title=s.reset,h.setAttribute("aria-label",s.reset);const f=u.querySelector(".button-a"),v=u.querySelector(".button-b"),b=u.querySelector(".game-joystick"),A=u.querySelector(".dpad-up"),T=u.querySelector(".dpad-down"),M=u.querySelector(".dpad-left"),k=u.querySelector(".dpad-right"),L=u.querySelector(".joystick-handle"),w=new mt(g,(S,P)=>{S==="A"?f.classList.toggle("pressed",P):S==="B"?v.classList.toggle("pressed",P):S==="up"?A.classList.toggle("active",P):S==="down"?T.classList.toggle("active",P):S==="left"?M.classList.toggle("active",P):S==="right"&&k.classList.toggle("active",P)});n.__nativeRuntime=w;const E=S=>{m.textContent=S?s.resume:s.pause,m.setAttribute("aria-pressed",String(S))};E(!1),m.addEventListener("click",()=>{w.setPaused(!w.isPaused()),E(w.isPaused())},{signal:c}),h.addEventListener("click",()=>{w.audio.resumeOnGesture(),E(!1),w.reset(),g.focus()},{signal:c});const I=new Set;window.addEventListener("keydown",S=>{if(S.target?.closest?.(".boss-saves")||S.metaKey||S.ctrlKey||S.altKey)return;const P=S.target?.tagName;if(P==="INPUT"||P==="TEXTAREA")return;const R=ge[S.code];R&&(S.preventDefault(),I.add(S.code),w.setKeyboardButton(R,!0))},{signal:c}),window.addEventListener("keyup",S=>{const P=ge[S.code];if(P){I.delete(S.code);for(const R of I)if(ge[R]===P)return;w.setKeyboardButton(P,!1)}},{signal:c}),window.addEventListener("blur",()=>{I.clear(),_=null,w.clearAllInputs(),J(0,0)},{signal:c});function G(S,P){let R=null;const j=()=>{R!==null&&(R=null,w.setVirtualButton(P,!1))};S.addEventListener("pointerdown",z=>{u.querySelector(".arcade-editing")||(z.preventDefault(),R=z.pointerId,S.setPointerCapture?.(z.pointerId),w.setVirtualButton(P,!0))},{signal:c}),S.addEventListener("pointerup",z=>{z.pointerId===R&&j()},{signal:c}),S.addEventListener("lostpointercapture",z=>{z.pointerId===R&&j()},{signal:c}),S.addEventListener("pointercancel",z=>{z.pointerId===R&&j()},{signal:c})}G(f,"A"),G(v,"B");let _=null;const J=(S,P)=>{w.setVirtualButton("left",S<-.28),w.setVirtualButton("right",S>.28),w.setVirtualButton("up",P<-.28),w.setVirtualButton("down",P>.28),L&&(L.setAttribute("cx",String(20+S*6)),L.setAttribute("cy",String(20+P*6)))},N=S=>{const P=b.getBoundingClientRect(),R=P.left+P.width/2,j=P.top+P.height/2,z=Math.max(1,Math.min(P.width,P.height)*.4);let U=(S.clientX-R)/z,V=(S.clientY-j)/z;const X=Math.hypot(U,V);X>1&&(U/=X,V/=X),J(U,V)};b.addEventListener("pointerdown",S=>{_!==null||u.querySelector(".arcade-editing")||(S.preventDefault(),_=S.pointerId,b.setPointerCapture?.(S.pointerId),N(S))},{signal:c}),b.addEventListener("pointermove",S=>{S.pointerId===_&&N(S)},{signal:c});const H=S=>{S.pointerId===_&&(_=null,J(0,0))};b.addEventListener("pointerup",H,{signal:c}),b.addEventListener("pointercancel",H,{signal:c}),b.addEventListener("lostpointercapture",H,{signal:c}),n.replaceChildren(u),Fe(x,s,location.origin,a,S=>{S?.type==="portfolio-arcade:layout"&&o(S.layout)});let Y;if(t==="boss-rush"){const S=document.createElement("button");S.type="button",S.className="game-sys-button arcade-debug-toggle",S.textContent=s.debug,S.setAttribute("aria-pressed","false"),x.append(S);const P=document.createElement("div");P.className="arcade-debug-hud",P.hidden=!0;const R=document.createElement("span");R.className="arcade-debug-bullets";const j=document.createElement("span");j.className="arcade-debug-sep",j.setAttribute("aria-hidden","true"),j.textContent="·";const z=document.createElement("span");z.className="arcade-debug-fps",P.append(R,j,z),x.append(P);let U,V;const X=()=>{const l=performance.now(),y=w.renderedFrames,B=w.isPaused()?0:U==null?"–":Math.round((y-V)*1e3/Math.max(1,l-U));R.textContent=s.bullets+" "+(w.getBulletCount()??"–"),z.textContent=B+" FPS",U=l,V=y};S.addEventListener("click",()=>{P.hidden=!P.hidden,S.setAttribute("aria-pressed",String(!P.hidden)),clearInterval(Y),P.hidden||(U=null,X(),Y=setInterval(X,500)),g.focus()},{signal:c}),c.addEventListener("abort",()=>clearInterval(Y),{once:!0})}const W=()=>w.audio.resumeOnGesture();for(const S of["pointerdown","pointerup","keydown","click"])window.addEventListener(S,W,{capture:!0,passive:!0,signal:c});const Z=await import(e);if(c.aborted)return w.dispose(),null;w.audio.setHostAudio(r.volume,r.muted||r.volume<=0),w.audio.startAudio(Ke()),w.start(Z.mountGame);const $=t==="boss-rush"?Ze(n,w,c,()=>{I.clear(),E(!1)}):null;return d(""),p?.(),g.focus(),{syncAudio:(S,P)=>w.audio.setHostAudio(S,P),focus:()=>g.focus(),dispose:()=>{$?.(),clearInterval(Y),w.dispose(),n.__nativeRuntime=null,u.remove()}}}function bt(n,e,t,i,s,a){const o=document.documentElement;if(o.dataset.portfolioArcade="",o.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const u=document.createElement("style");u.id="portfolio-arcade-style",u.textContent=n,document.head.append(u)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let b=function(w){let E=g.get(w);return E||(E=w.createGain(),E.gain.value=f(),h.call(E,w.destination),g.set(w,E),x.add(w)),E},A=function(){if(u.paused||u.muted||u.volume<=0)return;x.forEach(E=>{E.state==="suspended"&&E.resume?.().catch(()=>{})});const w=globalThis.pxsim?.AudioContextManager?.context?.();w&&w.state==="suspended"&&w.resume?.().catch(()=>{})},T=function(){x.forEach(E=>{E.state==="running"&&E.suspend?.().catch(()=>{})});const w=globalThis.pxsim?.AudioContextManager?.context?.();w&&w.state==="running"&&w.suspend?.().catch(()=>{})},M=function(w){u.paused=!!w,u.paused?T():A()},k=function(){const w=globalThis.pxsim;for(const E of[...m]){try{w?.music?._sequencerStop?.(E)}catch{}try{w?.music?._sequencerDispose?.(E)}catch{}}m.clear();try{w?.music?.stopPlaying?.()}catch{}try{w?.codal?.music?.__stopSoundExpressions?.()}catch{}try{w?.AudioContextManager?.stopAll?.()}catch{}try{w?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},L=function(w,E){typeof w=="number"&&Number.isFinite(w)&&(u.volume=Math.max(0,Math.min(1,w))),typeof E=="boolean"&&(u.muted=E);const I=f();x.forEach(G=>{const _=g.get(G);_&&_.gain.setTargetAtTime(I,G.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(u.muted||u.volume<=0),!u.paused&&I>0&&A()};const u={volume:.8,muted:!1,paused:!1},g=new WeakMap,x=new Set,m=new Set,h=globalThis.AudioNode?.prototype?.connect,f=()=>u.muted?0:Math.max(0,Math.min(1,u.volume)),v=globalThis.pxsim?.music;if(v&&!v.__portfolioSequencerPatched){if(v.__portfolioSequencerPatched=!0,typeof v._createSequencer=="function"){const w=v._createSequencer;v._createSequencer=function(...E){const I=w.apply(this,E);return m.add(I),I}}if(typeof v._sequencerDispose=="function"){const w=v._sequencerDispose;v._sequencerDispose=function(E,...I){return m.delete(E),w.call(this,E,...I)}}}h&&(globalThis.AudioNode.prototype.connect=function(E,...I){const G=this?.context;if(G&&E===G.destination){const _=b(G);if(this!==_)return h.call(this,_,...I),E}return h.call(this,E,...I)}),globalThis.addEventListener("message",w=>{w.origin===t&&w.data?.type==="portfolio-arcade:audio"&&L(w.data.volume,w.data.muted)}),globalThis.addEventListener("pointerdown",A,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",A,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:L,setPaused:M,suspendContexts:T,stopAllAudio:k,state:u}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(s?.volume??.8,!!s?.muted);const r=document.querySelector(".game-sys-button-group");a(r,e,t,i);const c=r.querySelector(".game-reset-button");let d=r.querySelector(".game-pause-button");d||(d=document.createElement("button"),d.type="button",d.className="game-sys-button game-pause-button no-select",r.prepend(d)),c.title=e.reset;const p=u=>{d.textContent=u?e.resume:e.pause,d.setAttribute("aria-pressed",String(u))};p(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),p(!1)},c&&!c.dataset.portfolioAudioReset&&(c.dataset.portfolioAudioReset="1",c.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),d.onclick=()=>{const u=globalThis.pxsim?.runtime;!u?.running||u.dead||(u.pausedOnBreakpoint?(u.resumeAllPausedScheduled(),u.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(u.pauseScheduled(),u.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),p(u.pausedOnBreakpoint))}}class yt extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const e=this.lifecycle=new AbortController,{signal:t}=e,i=this.querySelector("[data-start]"),s=this.querySelector("[data-screen]"),a=this.querySelector("[data-status]"),o=Xe(document.documentElement.lang.startsWith("zh")),r=this.querySelector("[data-fullscreen]"),c=this.querySelector("[data-back]"),d=this.querySelector("[data-audio]"),p=this.querySelector("[data-audio-toggle]"),u=this.querySelector("[data-audio-popover-mute]"),g=this.querySelector("[data-volume]"),x=this.querySelector("[data-volume-value]"),m=()=>{const l=document.referrer?new URL(document.referrer):null,y=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");l?.origin===location.origin&&history.length>1?history.back():location.assign(y)};c.addEventListener("click",m,{signal:t});const h=()=>{const l=document.fullscreenElement===this||document.webkitFullscreenElement===this;this.toggleAttribute("data-game-fullscreen",l),L?.contentDocument?.documentElement.toggleAttribute("data-game-fullscreen",l),j(),r.textContent=l?o.exitFullscreen:o.fullscreen,r.setAttribute("aria-pressed",String(l))},f=this.requestFullscreen||this.webkitRequestFullscreen;r.disabled=!f||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,r.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await f.call(this)}catch(l){console.warn("Fullscreen unavailable",l)}h(),N?N.focus():L?.focus()},{signal:t}),document.addEventListener("fullscreenchange",h,{signal:t}),document.addEventListener("webkitfullscreenchange",h,{signal:t});const v="portfolio-arcade:"+this.dataset.game,b=this.dataset.engine==="native"?"portfolio-arcade-layout-native":"portfolio-arcade-layout",A="portfolio-arcade-audio",T=Object.create(null);let M=null;const k={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(T,JSON.parse(localStorage.getItem(v))),M=JSON.parse(localStorage.getItem(b));const l=JSON.parse(localStorage.getItem(A));if(l&&typeof l.volume=="number"&&Number.isFinite(l.volume)){const y=Math.max(.05,Math.min(1,l.volume));k.volume=y,k.lastVolume=y}}catch{}let L,w,E,I,G,_,J=!1,N=null;const H=()=>{N?N.focus():L?.focus()},Y=this.dataset.engine==="native"&&!!this.dataset.native,W=l=>L?.contentWindow?.postMessage(l,I.origin),Z=()=>{J&&E&&w&&U()},$=l=>{a.textContent=l,a.hidden=!l},S=()=>this.hasAttribute("data-game-fullscreen")||window.matchMedia("(max-width: 639px)").matches,P=()=>{try{localStorage.setItem(A,JSON.stringify({volume:k.lastVolume}))}catch{}},R=()=>{const l=k.muted||k.volume<=0;if(N){N.syncAudio(k.volume,l);return}!L||!I||(W({type:"mute",mute:l}),W({type:"portfolio-arcade:audio",volume:k.volume,muted:l}))};if(!Y){const l=()=>L?.contentWindow?.__portfolioAudioBridge?.applyAudio(k.volume,k.muted);for(const y of["pointerdown","pointerup","keydown","click"])window.addEventListener(y,l,{capture:!0,passive:!0,signal:t})}const j=()=>{if(!d)return;const l=k.muted||k.volume<=0,y=l?0:Math.round(k.volume*100),B=l?"muted":y<=50?"low":"high",C=l?o.unmute:o.mute;if(d.dataset.audioState=B,g&&(g.value=String(y),g.setAttribute("aria-label",o.volume),g.setAttribute("aria-valuetext",y+"%")),x&&(x.textContent=y+"%"),p){const O=S();d.classList.toggle("is-compact",O);const K=O?o.soundControls:C;p.title=K,p.setAttribute("aria-label",K),p.setAttribute("aria-pressed",String(O?d.classList.contains("is-open"):l))}u&&(u.title=C,u.setAttribute("aria-label",C),u.setAttribute("aria-pressed",String(l)))},z=()=>{k.muted||k.volume<=0?(k.muted=!1,k.volume<=0&&(k.volume=k.lastVolume||.8)):k.muted=!0,j(),R()};p&&p.addEventListener("click",()=>{S()?(d.classList.toggle("is-open"),j()):(z(),H())},{signal:t}),u&&u.addEventListener("click",()=>{z()},{signal:t}),g&&(g.addEventListener("input",()=>{const l=Math.max(0,Math.min(100,Number(g.value)||0));k.volume=l/100,l>0?(k.muted=!1,k.lastVolume=k.volume,P()):k.muted=!0,j(),R()},{signal:t}),g.addEventListener("change",()=>{H()},{signal:t})),document.addEventListener("pointerdown",l=>{d?.classList.contains("is-open")&&!d.contains(l.target)&&(d.classList.remove("is-open"),j())},{signal:t}),window.addEventListener("resize",()=>{!S()&&d?.classList.contains("is-open")&&d.classList.remove("is-open"),j()},{signal:t}),j();function U(){const l={volume:k.volume,muted:k.muted||k.volume<=0},y=[We+Re,o,location.origin,M,l].map(B=>JSON.stringify(B)).join(",");W({type:"run",mute:l.muted,code:"(function(context) { ("+bt.toString()+")("+y+", "+Fe.toString()+"); const factory = "+E+`
; return factory(context); })`,cdnUrl:w.cdnUrl,version:w.target,options:{theme:"green",player:""},storedState:T,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+v})}function V(){clearTimeout(_),G?.abort(),N?.dispose(),N=null,L?.remove(),L=void 0,i.textContent=o.retry,i.hidden=!1,$(o.error)}const X=async()=>{i.hidden=!0,$(o.loading),J=!1,E=void 0,w=void 0,G=new AbortController,_=setTimeout(V,25e3);try{if(Y){N?.dispose(),N=null,N=await gt({screen:s,gameId:this.dataset.game,nativeUrl:new URL(this.dataset.native,location.href).href,title:this.dataset.title,text:o,layout:M,onSaveLayout:C=>{M=C;try{localStorage.setItem(b,JSON.stringify(M))}catch{}},audio:k,signal:t,onStatus:$,onReady:()=>{clearTimeout(_),R()}}),clearTimeout(_);return}if(I=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),I.origin!==location.origin)throw new Error("Unexpected simulator origin");L=document.createElement("iframe"),L.title=this.dataset.title,L.allow="autoplay; gamepad; fullscreen 'none'",L.setAttribute("allowtransparency","true"),L.style.colorScheme="normal",L.style.background="transparent",L.style.opacity="0",L.style.transition="opacity 180ms ease",L.src=I.href,s.replaceChildren(L);const l=await fetch(this.dataset.build,{signal:G.signal});if(!l.ok)throw new Error("Missing compiled game");const y=await l.text(),B=y.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!B)throw new Error("Missing MakeCode metadata");w=JSON.parse(B[1]),E=y,Z()}catch(l){!t.aborted&&l.name!=="AbortError"&&V()}};i.addEventListener("click",X,{signal:t}),window.addEventListener("message",l=>{if(!L||l.source!==L.contentWindow||l.origin!==I.origin)return;const y=l.data;if(y?.type==="ready")J=!0,Z();else if(y?.type==="status"&&y.state==="running")clearTimeout(_),$(""),h(),L.style.opacity="1",R(),L.focus();else if(y?.type==="simulator"&&y.command==="restart")U();else if(y?.type==="portfolio-arcade:layout"){M=y.layout;try{localStorage.setItem(b,JSON.stringify(M))}catch{}}else if(y?.type==="portfolio-arcade:back")m();else if(y?.type==="simulator"&&y.command==="setstate"){y.stateValue==null?delete T[y.stateKey]:T[y.stateKey]=y.stateValue;try{localStorage.setItem(v,JSON.stringify(T))}catch{}}},{signal:t}),t.addEventListener("abort",()=>{clearTimeout(_),G?.abort(),N?.dispose(),N=null,L?.remove()},{once:!0}),X()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",yt);
