import{t as _e}from"./arcade-audio-entry.jD_oi4_D.js";const Be=`/* Shared by the native player and the same-origin simulator frame. */\r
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
`,Oe=`html[data-portfolio-arcade] {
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
  --bar: 12px;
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
    --bar: 46px;
  }
  html[data-arcade-controls] body #wrap .game-sys-button-group {
    max-width: calc(100% - 176px);
  }
}
@media (max-width: 520px) {
  html[data-arcade-controls] {
    --bar: 46px;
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
`;function Ve(r){return r?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",debug:"调试模式",bullets:"子弹",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",controlSize:"大小",joystick:"摇杆",editLayout:"编辑按键位置和大小",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",debug:"Debug",bullets:"Bullets",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",controlSize:"size",joystick:"Joystick",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function Ee(r,e,t,s,a){if(r.querySelector(".arcade-layout-edit"))return;const o=r.closest(".game-player"),i=o.querySelector(".game-button-svg"),n=o.querySelector(".game-joystick"),l=["a","b"].map(b=>{const A=i.querySelector(".button-"+b),P=i.querySelector(".label-"+b);return{name:b,circle:A,label:P,x:A.cx.baseVal.value,y:A.cy.baseVal.value}}),d=l.map((b,A)=>[l[1-A].x,l[1-A].y]),h=b=>{const A={};if(!b||typeof b!="object")return A;for(const P of["a","b","directions"])Array.isArray(b[P])&&b[P].length===2&&Number.isFinite(b[P][0])&&Number.isFinite(b[P][1])&&(A[P]=[b[P][0],b[P][1]]);if(b.sizes){A.sizes={};for(const P of["a","b","directions"]){const F=b.sizes[P];Number.isFinite(F)&&(A.sizes[P]=Math.max(70,Math.min(150,F)))}}return A};let u=h(s?.positions);if(s?.version===2&&s.modes){const b=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)").matches?"wide":"stacked",A=b==="wide"?"stacked":"wide",P=h(s.modes[A]),F=h(s.modes[b]);u={...P,...F,sizes:{...P.sizes,...F.sizes}}}let m=!1,S=null,p=null,c;const f=b=>{typeof a=="function"?a(b):parent.postMessage(b,t)};function g(b,A,P){const F=document.createElement("button");return F.type="button",F.className="game-sys-button no-select"+(P?" "+P:""),F.textContent=b,F.onclick=A,F}function w(){p&&(clearTimeout(p),p=null),T.dataset.confirm="0",T.textContent=e.resetLayout}function y(){f({type:"portfolio-arcade:layout",layout:{version:3,positions:h(u)}})}function M(b){m=!!b,w(),!m&&c&&(o.hasPointerCapture(c.id)&&o.releasePointerCapture(c.id),c=void 0),E.setAttribute("aria-expanded",String(m)),L.hidden=!m,N.hidden=!0,o.classList.toggle("arcade-editing",m),U()}const E=g("",()=>{m||(S=h(u),M(!0))},"arcade-layout-edit");E.title=e.editLayout,E.setAttribute("aria-label",e.editLayout),E.setAttribute("aria-expanded","false");const L=document.createElement("div");L.className="arcade-edit-bar",L.hidden=!0,L.setAttribute("role","region"),L.setAttribute("aria-label",e.editLayout);const q=g("✓ "+e.doneLayout,()=>{S=null,y(),M(!1)},"arcade-edit-done"),C=g(e.cancelLayout,()=>{S&&(u=h(S),U()),S=null,M(!1)},"arcade-edit-cancel"),v=document.createElement("span");v.className="arcade-edit-sep",v.setAttribute("aria-hidden","true");const T=g(e.resetLayout,()=>{if(T.dataset.confirm!=="1"){T.dataset.confirm="1",T.textContent=e.confirmResetLayout,p&&clearTimeout(p),p=setTimeout(w,3500);return}w(),u={},N.hidden=!0,U()},"arcade-edit-reset");T.dataset.confirm="0",L.append(q,C,v,T),r.append(E,L);const N=document.createElement("label");N.className="arcade-size-panel",N.hidden=!0;const D=document.createElement("span"),V=document.createElement("input");Object.assign(V,{type:"range",min:"70",max:"150",step:"5"});const H=document.createElement("output");N.append(D,V,H),o.append(N);let W;const K=b=>u.sizes?.[b]??100;function j(b){W=b;const A=b==="directions"?e.joystick:b.toUpperCase();D.textContent=A+" "+e.controlSize,V.setAttribute("aria-label",D.textContent),V.value=String(K(b)),H.value=V.value+"%",N.hidden=!1,N.style.top=r.getBoundingClientRect().bottom-o.getBoundingClientRect().top+10+"px"}V.addEventListener("input",()=>{w(),u.sizes??={},u.sizes[W]=V.valueAsNumber,H.value=V.value+"%",U()});const J=new Map;function X(b,A){let P=null;for(const{circle:F}of l){const k=F.getBoundingClientRect(),R=k.width/2;if(!R)continue;const z=k.left+R,x=k.top+k.height/2,B=Math.hypot(z-b,x-A)-R;B<=Math.min(20,Math.max(10,R*.45))&&(!P||B<P.gap)&&(P={circle:F,cx:z,cy:x,gap:B})}return P}function Y(b,A,P){A.circle.dispatchEvent(new PointerEvent(P,{bubbles:!0,pointerId:b.pointerId,pointerType:b.pointerType,clientX:A.cx,clientY:A.cy,buttons:b.buttons}))}o.addEventListener("pointerdown",b=>{if(m||b.button!==0||i.contains(b.target)||r.contains(b.target)||n.contains(b.target))return;const A=X(b.clientX,b.clientY);A&&(b.preventDefault(),b.stopPropagation(),A.circle.setPointerCapture(b.pointerId),J.set(b.pointerId,A),Y(b,A,"pointerdown"))},!0),o.addEventListener("pointermove",b=>{if(!J.get(b.pointerId)||!b.isTrusted)return;const P=X(b.clientX,b.clientY);P&&(b.stopPropagation(),Y(b,P,"pointermove"))},!0);for(const b of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(b,A=>{const P=J.get(A.pointerId);P&&(J.delete(A.pointerId),b!=="pointerup"&&Y(A,P,"pointerup"))},!0);const Z=o.querySelector(".game-embed");function U(){const b=K("directions")/100;n.style.scale=String(b),o.style.setProperty("--joy-scale",String(Math.max(1,b)));const A=I=>I.circle.r.baseVal.value*K(I.name)/100,P=Math.max(0,A(l[0])+A(l[1])-19);o.style.setProperty("--pad-scale",String(Math.max(1,b,(16+2*P+A(l[0])+A(l[1]))/40)));const F=o.getBoundingClientRect(),k=i.getScreenCTM()?.inverse();if(!k||!F.width||!F.height)return;const R=(I,G,Q)=>Math.max(G,Math.min(Q,I)),z=I=>new DOMPoint(F.left+I[0]*F.width,F.top+I[1]*F.height);l.forEach((I,G)=>{const Q=u[I.name],ee=Q&&z(Q).matrixTransform(k),Ie=K(I.name)/100,se=A(I)+1,[Fe,qe]=d[G],Ne=ee?ee.x:Math.max(se,Math.min(40-se,Fe)),ze=ee?ee.y:R(qe+(G?-P:P),F.top*k.d+k.f+se,F.bottom*k.d+k.f-se),be=`translate(${Ne} ${ze}) scale(${Ie}) translate(${-I.x} ${-I.y})`;I.circle.setAttribute("transform",be),I.label.setAttribute("transform",be)}),n.style.translate="";const x=n.getBoundingClientRect(),B=x.width/2;if(!u.directions)return;const _=z(u.directions);n.style.translate=`${_.x-x.left-B}px ${_.y-x.top-x.height/2}px`}o.addEventListener("pointerdown",b=>{if(!m||c||b.button!==0)return;const A=l.find(k=>b.target===k.circle||b.target===k.label),P=A?.circle??(n.contains(b.target)?n:null);if(!P)return;w(),b.preventDefault(),b.stopImmediatePropagation(),j(A?.name??"directions");const F=P.getBoundingClientRect();c={id:b.pointerId,name:A?.name??"directions",x:b.clientX-(F.left+F.width/2),y:b.clientY-(F.top+F.height/2)},o.setPointerCapture(c.id)},!0),o.addEventListener("pointermove",b=>{if(!m||b.pointerId!==c?.id)return;b.stopImmediatePropagation();const A=o.getBoundingClientRect();if(!A.width||!A.height)return;const P=Math.min(A.width,Math.max(0,b.clientX-c.x-A.left)),F=Math.min(A.height,Math.max(0,b.clientY-c.y-A.top));u[c.name]=[P/A.width,F/A.height],U()},!0);const $=b=>{b.pointerId===c?.id&&(b.stopImmediatePropagation(),c=void 0)};o.addEventListener("pointerup",$,!0),o.addEventListener("pointercancel",$,!0),window.addEventListener("keydown",b=>{m&&(b.key==="Escape"?(b.preventDefault(),C.click()):b.key==="Enter"&&(b.preventDefault(),q.click()))}),Z&&new ResizeObserver(U).observe(Z),document.addEventListener("fullscreenchange",U),window.addEventListener("resize",U),U(),s?.version===2&&y()}const je="arcade.boss-rush.touhou.",le="stage.v1",Ce="classic.best.v1",Le="lifetime.v1",De="menu.return.v1",de=[7,0,2].map(r=>"stage.resume.v2."+r),re=[le,Ce,Le,...de,...de.map(r=>r+".backup")];for(let r=0;r<7;r++)re.push("stage.stats.v1."+r);for(let r=0;r<=16;r++)for(let e=0;e<4;e++)re.push("challenge.v1."+r+"."+e);function fe(r,e){const t=r?.records;if(r?.game!=="boss-rush"||r.format!==1||!t||typeof t!="object"||Array.isArray(t)||!Object.keys(t).length)throw Error("format");for(const[s,a]of Object.entries(t)){if(!re.includes(s)||!Array.isArray(a)||!a.every(f=>Number.isInteger(f)&&f>=0&&f<=2147483647))throw Error("record");const o=de.find(f=>s===f||s===f+".backup");if(s!==le&&!o){if(a.length!==(s===Le?22:3))throw Error("length");if(s.startsWith("challenge.")&&a[1]>a[0])throw Error("wins");continue}const[i,n,l,d,h,u,m,S]=a,p=8+S,c=p+(i>=2?10:0);if(![1,2,3].includes(i)||o&&o!=="stage.resume.v2."+m||n<2||l<1||h<=d||u!==1||![0,2,7].includes(m)||a.length<9||a.length>74||S<1||S>(m===0?6:m===2?3:2)||c>a.length||a.slice(p,c).some(f=>f>(i===2?100:20))||a.slice(8,p).some(f=>f>9)||(m===0?!e.canResumeRogue(a,c):a.length!==c))throw Error("checkpoint")}return t}function ye(r){const e={};for(const s of re){const a=r.storedRecord("touhou."+s);a!==null&&(e[s]=a)}if(!Object.keys(e).length)return null;const t={game:"boss-rush",format:1,savedAt:new Date().toISOString(),records:e};return fe(t,r),t}function Ue(r,e,t){const s=fe(r,e),a=[];for(const n of[...re,De]){const l=je+n,d=t.getItem(l),h=Object.hasOwn(s,n)?JSON.stringify(s[n]):null;d!==h&&a.push({key:l,previous:d,value:h})}const o=(n,l)=>l===null?t.removeItem(n):t.setItem(n,l),i=[];try{for(const n of a)o(n.key,n.value),i.push(n)}catch(n){for(const l of i.reverse())o(l.key,l.previous);throw n}e.reloadImportedRecords()}function Ge(r,e,t,s){const a=r.closest("arcade-player"),o=a.querySelector("[data-save-controls]"),i=document.documentElement.lang.startsWith("zh"),n=(E,L)=>i?E:L,l=document.createElement("button");l.type="button",l.dataset.saves="",l.textContent=n("存档","Saves"),l.setAttribute("aria-haspopup","dialog"),o.append(l);const d=document.createElement("dialog");d.className="boss-saves",d.setAttribute("aria-labelledby","boss-save-title"),d.innerHTML=`
    <header><h2 id="boss-save-title">${n("游戏存档","Game saves")}</h2>
    <button type="button" data-close aria-label="${n("关闭","Close")}">×</button></header>
    <p data-summary></p>
    <p>${n("仅保存在这个浏览器。导出包含最近的关卡起点、最高分和统计记录，不包含当前战斗画面。","Stored in this browser. Backups include the latest stage checkpoint, high score and records. Live combat is not saved.")}</p>
    <div class="save-actions"><button type="button" data-export>${n("导出存档","Export save")}</button>
    <button type="button" data-import>${n("导入存档","Import save")}</button></div>
    <input type="file" accept=".json,application/json" hidden>
    <p data-message role="status"></p>
    <button type="button" data-apply hidden>${n("确认覆盖并重启游戏","Replace saves and restart")}</button>`,a.append(d);const h=E=>d.querySelector(E),u=h("input"),m=h("[data-apply]"),S=h("[data-export]");let p,c,f=0;const g=E=>{if(!E)return n("本机暂无存档","No local save yet");const L=de.map(C=>E.records[C]??E.records[C+".backup"]).filter(Boolean);return E.records[le]&&L.push(E.records[le]),(L.map(C=>({0:n("肉鸽","Rogue"),2:n("首领","Boss"),7:n("经典","Classic")})[C[6]]+n(" · 第 "+C[1]+" 关"," · Stage "+C[1])).join(" / ")||n("仅有记录","Records only"))+n("　经典最高分 "," · Classic best ")+(E.records[Ce]?.[0]??0)},w=E=>{h("[data-message]").textContent=E};function y(){f++,u.value="",c=null,m.hidden=!0,w("")}l.onclick=()=>{y(),p=e.isPaused(),e.clearAllInputs(),e.setPaused(!0);try{const E=ye(e);h("[data-summary]").textContent=g(E),S.disabled=!E}catch{h("[data-summary]").textContent=n("本机存档异常，无法导出。","Local records cannot be exported."),S.disabled=!0}d.showModal()},h("[data-close]").onclick=()=>d.close(),d.onclose=()=>{y(),e.clearAllInputs(),e.setPaused(p),l.focus()},S.onclick=()=>{try{const E=ye(e);if(!E)throw Error("empty");const L=URL.createObjectURL(new Blob([JSON.stringify(E)],{type:"application/json"})),q=document.createElement("a");q.href=L,q.download="Boss-Rush-"+E.savedAt.slice(0,19).replaceAll(":","-")+".json",q.click(),setTimeout(()=>URL.revokeObjectURL(L),3e4)}catch{w(n("导出失败，请检查本机记录。","Export failed. Check local records."))}},h("[data-import]").onclick=()=>{y(),u.click()},u.onchange=async()=>{const E=u.files[0],L=++f;if(E)try{if(E.size>65536)throw Error("size");const q=JSON.parse(await E.text());if(L!==f||!d.open)return;fe(q,e),c=q,w(n("文件内容　","File · ")+g(q)+`
`+n("将替换本机全部游戏记录并结束当前对局。建议先导出原存档。","This replaces all local Boss Rush records and ends this run. Export your current save first.")),m.hidden=!1}catch{if(L!==f)return;y(),w(n("文件无效或版本不兼容。本机存档未改动。","Invalid or incompatible save. Nothing was changed."))}},m.onclick=()=>{if(c)try{Ue(c,e,window.localStorage),p=!1,s(),d.close()}catch{w(n("导入失败，请检查浏览器存储权限和剩余空间。","Import failed. Check browser storage permissions and space."))}};const M=()=>{d.onclose=null,d.remove(),l.remove()};return t.addEventListener("abort",M,{once:!0}),M}const He="/_astro/recording-pcm.tgqcACD8.js";function We(r,e,t){const s="boss-rush-recording-options",a=[1,2,3,4],o=[24,60,120];let i=1,n=60;try{const y=JSON.parse(localStorage.getItem(s));a.includes(y?.scale)&&(i=y.scale),o.includes(y?.fps)&&(n=y.fps)}catch{}const l=t?"录制设置":"Recording settings",d=document.createElement("button");d.type="button",d.className="record-options",d.setAttribute("aria-label",l),d.setAttribute("aria-expanded","false"),d.setAttribute("aria-controls","record-settings"),d.innerHTML=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
    <path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>
  </svg>`;const h=document.createElement("div");h.id="record-settings",h.hidden=!0,h.setAttribute("role","group"),h.setAttribute("aria-label",l),h.innerHTML=`<header><strong>${l}</strong><span>MP4</span></header>
    <fieldset><legend>${t?"放大倍率":"Scale"}</legend><small></small><div data-scale></div></fieldset>
    <fieldset><legend>${t?"录制帧率":"Frame rate"} (FPS)</legend><div data-fps></div></fieldset>`,r.append(d,h);const u=h.querySelector("small"),m=h.querySelector("[data-scale]"),S=h.querySelector("[data-fps]");function p(){u.textContent=e.width*i+" × "+e.height*i,d.title=l+" · "+i+"× · "+n+" FPS";for(const y of[m,S]){const M=y===m?i:n;for(const E of y.children)E.setAttribute("aria-pressed",String(+E.value===M))}}for(const y of[m,S])for(const M of y===m?a:o){const E=document.createElement("button");E.type="button",E.value=String(M),E.textContent=M+(y===m?"×":""),E.onclick=()=>{y===m?i=M:n=M,p();try{localStorage.setItem(s,JSON.stringify({scale:i,fps:n}))}catch{}},y.append(E)}p();const c=y=>{h.hidden=!y,d.setAttribute("aria-expanded",String(y))};d.onclick=()=>c(h.hidden);const f=new AbortController,{signal:g}=f,w=y=>{!h.hidden&&!r.contains(y.target)&&c(!1)};return document.addEventListener("pointerdown",w,{capture:!0,signal:g}),document.addEventListener("focusin",w,{signal:g}),document.addEventListener("keydown",y=>{!h.hidden&&y.key==="Escape"&&(y.preventDefault(),c(!1),d.focus())},{signal:g}),{lock(y){c(!1),d.disabled=y},get selected(){return{scale:i,fps:n}},dispose(){f.abort(),h.remove(),d.remove()}}}function Ke(r,e,t){const s=r.closest("arcade-player")?.querySelector("[data-recording-controls]");if(!s)return null;const a=document.documentElement.lang.startsWith("zh"),o=a?"录制":"Record",i=a?"停止录制并下载视频":"Stop recording and download",n=document.createElement("button");n.type="button",n.dataset.recording="idle",n.textContent=o,s.append(n);const l=We(s,r,a);let d;function h(c){d=null,cancelAnimationFrame(c.frame),clearInterval(c.timer),c.disconnect?.(),c.worker?.terminate(),l.lock(!1),n.disabled=!1,n.dataset.recording="idle",n.textContent=o,n.removeAttribute("aria-label"),n.removeAttribute("title")}function u(c,f){c===d&&(console.error("[Boss Rush MP4]",f),h(c),t(a?"MP4 编码失败，请重试。":"MP4 encoding failed. Try again."))}function m(c){const f=URL.createObjectURL(new Blob([c],{type:"video/mp4"})),g=document.createElement("a");g.href=f,g.download="boss-rush-"+new Date().toISOString().replace(/[:.]/g,"-")+".mp4",document.body.append(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(f),3e4)}function S(c,f){const{worker:g,fps:w}=c,y=performance.now();let M=0;function E(){const L=1+Math.floor((performance.now()-y)*w/1e3);if(L>M&&c.pending<w*4){const q=e.screen.data.slice();g.postMessage({type:"frame",indices:q,endFrame:L},[q.buffer]),M=L,c.pending++}c.frame=requestAnimationFrame(E)}c.disconnect=f?.connect(L=>{if(c!==d)return;const q=Math.round((performance.now()-y)*f.sampleRate/1e3)-L.length;g.postMessage({type:"audio",samples:L,offset:q},[L.buffer])}),E(),n.disabled=!1,n.dataset.recording="active",n.setAttribute("aria-label",i),n.title=i,n.textContent="0:00",c.timer=setInterval(()=>{const L=Math.floor((performance.now()-y)/1e3);n.textContent=Math.floor(L/60)+":"+String(L%60).padStart(2,"0")},1e3)}async function p(c){if(n.dataset.recording!=="active")return;n.disabled=!0,n.dataset.recording="encoding",n.textContent=a?"导出中":"Saving",cancelAnimationFrame(c.frame),clearInterval(c.timer);const f=c.disconnect;c.disconnect=null;try{await f?.(),c===d&&c.worker.postMessage({type:"finish"})}catch(g){u(c,g)}}return n.addEventListener("click",async()=>{if(r.focus(),d)return p(d);t("");const c=d={...l.selected,pending:0};l.lock(!0),n.dataset.recording="loading",n.textContent=a?"准备中":"Loading",n.disabled=!0;try{const f=c.worker=new Worker(new URL("/_astro/recording-worker-BopXrN13.js",import.meta.url),{type:"module"});f.onerror=w=>u(c,w.message);const g=await e.audio.prepareRecording(He);if(d!==c)return;f.onmessage=({data:w})=>{if(d===c)try{switch(w.type){case"ready":S(c,g);break;case"consumed":c.pending--;break;case"limit":t(a?"已达到录制大小限制，正在导出。":"Recording size limit reached. Saving."),p(c);break;case"done":m(w.bytes),h(c);break;case"error":u(c,w.message);break}}catch(y){u(c,y)}},f.postMessage({type:"start",scale:c.scale,fps:c.fps,width:e.screen.width,height:e.screen.height,sampleRate:g?.sampleRate})}catch(f){u(c,f)}}),()=>{d&&h(d),l.dispose(),n.remove()}}const Xe=`.arcade-native-wrap {\r
  --vh-full: calc(100vh - var(--arcade-toolbar-space, 0px) - var(--arcade-footer-space, 0px));\r
  --bar: 12px;\r
  --gap: 8px;\r
  --control-size: clamp(60px, min(32vw, 25vh), 240px);\r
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
@media (min-aspect-ratio: 135/100) and (min-width: 640px) {\r
  .arcade-native-wrap {\r
    --bar: 0px;\r
    --control-size: clamp(64px, min(16vw, 32vh), 240px);\r
    --rail: calc(max(112px, var(--control-size)) + 16px);\r
    --screen-width: min(calc(100vw - 2 * var(--rail) - 16px), calc(var(--vh-full) * 4 / 3));\r
  }\r
  .arcade-native-wrap .game-player {\r
    grid-template: var(--bar) minmax(0, 1fr) / var(--rail) minmax(0, 1fr) var(--rail);\r
    grid-template-areas: "top top top" "directions screen actions";\r
    column-gap: 8px;\r
  }\r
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
@media(max-width: 440px) {\r
  arcade-player[data-game="boss-rush"] .arcade-page-actions > button { padding-inline: 7px; font-size: 12px; }\r
}\r
`,Je=new Uint32Array([4278190080,4294967295,4280361471,4291073023,4281696767,4278843135,4288912420,4283620472,4289543936,4294963847,4291047054,4288644004,4285284444,4291087845,4282205841,4278190080]),ie="20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a00250013090412190026000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e0400002c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000320019151512000033000911150b000034000c0a091f080035001715151509003600081416150800370011090503010038000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a00003e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e111111000044001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f110000004a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e000050001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f111100005c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e100062001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f000068001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e006e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a0200007400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c12000079001214080402007a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b19000019010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b0302005b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000",Te=new Map;for(let r=0;r+15<ie.length;r+=16){const e=parseInt(ie.slice(r,r+2),16),t=parseInt(ie.slice(r+2,r+4),16),s=e|t<<8,a=new Uint8Array(6);for(let o=0;o<6;o++)a[o]=parseInt(ie.slice(r+4+o*2,r+6+o*2),16);Te.set(s,a)}const me={charWidth:6,charHeight:5,glyphs:Te};class ae{width;height;data;constructor(e,t,s){this.width=Math.max(0,e|0),this.height=Math.max(0,t|0),this.data=s??new Uint8Array(this.width*this.height)}setPixel(e,t,s){e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height&&(this.data[e+t*this.width]=s&15)}getPixel(e,t){return e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height?this.data[e+t*this.width]:0}fill(e){this.data.fill(e&15)}fillRect(e,t,s,a,o){if(e|=0,t|=0,s|=0,a|=0,s<=0||a<=0||e>=this.width||t>=this.height||e+s<=0||t+a<=0)return;let i=e+s-1,n=t+a-1;e<0&&(e=0),t<0&&(t=0),i>=this.width&&(i=this.width-1),n>=this.height&&(n=this.height-1);const l=i-e+1;let d=n-t+1,h=e+t*this.width;const u=o&15;for(;d-- >0;)this.data.fill(u,h,h+l),h+=this.width}drawRect(e,t,s,a,o){e|=0,t|=0,s|=0,a|=0,!(s<=0||a<=0)&&(this.fillRect(e,t,s,1,o),a>1&&(this.fillRect(e,t+a-1,s,1,o),a>2&&(this.fillRect(e,t+1,1,a-2,o),s>1&&this.fillRect(e+s-1,t+1,1,a-2,o))))}drawLine(e,t,s,a,o){e|=0,t|=0,s|=0,a|=0;const i=o&15,n=Math.abs(s-e),l=e<s?1:-1,d=-Math.abs(a-t),h=t<a?1:-1;let u=n+d;const m=this.width,S=this.height,p=this.data;for(;e>=0&&e<m&&t>=0&&t<S&&(p[e+t*m]=i),!(e===s&&t===a);){const c=u<<1;c>=d&&(u+=d,e+=l),c<=n&&(u+=n,t+=h)}}drawImage(e,t,s){this.blitCore(e,t,s,!0,!1)}drawTransparentImage(e,t,s){this.blitCore(e,t,s,!1,!1)}overlapsWith(e,t,s){return this.blitCore(e,t,s,!1,!0)}blitCore(e,t,s,a,o){if(!e)return!1;t|=0,s|=0;const i=e.width,n=e.height,l=this.width,d=this.height;if(t+i<=0||t>=l||s+n<=0||s>=d)return!1;const h=t<0?-t:0,u=t+i>l?l-t:i,m=s<0?-s:0,S=s+n>d?d-s:n,p=u-h;if(p<=0||S<=m)return!1;const c=e.data,f=this.data;for(let g=m;g<S;g++){let w=g*i+h,y=(s+g)*l+(t+h);if(o){for(let M=0;M<p;M++,w++,y++)if(c[w]&&f[y])return!0}else if(a)f.set(c.subarray(w,w+p),y);else for(let M=0;M<p;M++,w++,y++){const E=c[w];E&&(f[y]=E)}}return!1}clone(){return new ae(this.width,this.height,new Uint8Array(this.data))}print(e,t,s,a=1,o=me){t|=0,s|=0;const i=(a||1)&15,n=t,l=this.width,d=this.height,h=this.data,u=String(e??"");for(let m=0;m<u.length;m++){const S=u.charCodeAt(m);if(S===10){s+=o.charHeight+2,t=n;continue}if(S<32)continue;const p=o.glyphs.get(S);if(p)for(let c=0;c<p.length;c++){const f=t+c;if(f<0||f>=l)continue;const g=p[c];if(g){for(let w=0;w<o.charHeight;w++)if(g&1<<w){const y=s+w;y>=0&&y<d&&(h[f+y*l]=i)}}}t+=o.charWidth}}printCenter(e,t,s=1,a=me){const o=String(e??""),i=o.length*a.charWidth;this.print(o,(this.width-i)/2,t,s,a)}}function ve(r,e){return new ae(r,e)}const we=new WeakMap;function Ye(r,...e){if(e.length===0){const n=we.get(r);if(n)return n.clone()}let t=r[0];for(let n=0;n<e.length;n++)t+=String(e[n])+r[n+1];const s=[];for(const n of t.split(/\r?\n/)){const l=n.trim();if(!l)continue;const d=[];for(let h=0;h<l.length;h++){const u=l[h];if(!(u===" "||u==="	"))if(u===".")d.push(0);else{const m=parseInt(u,16);d.push(Number.isNaN(m)?0:m&15)}}d.length>0&&s.push(d)}const a=s.length,o=s.reduce((n,l)=>Math.max(n,l.length),0),i=new ae(o,a);for(let n=0;n<a;n++){const l=s[n],d=n*o;for(let h=0;h<l.length;h++)i.data[d+h]=l[h]}return e.length===0?(we.set(r,i),i.clone()):i}function $e(r,...e){let t=r[0];for(let i=0;i<e.length;i++)t+=String(e[i])+r[i+1];const s=t.replace(/\s+/g,""),a=s.length>>1,o=new Uint8Array(a);for(let i=0;i<a;i++)o[i]=parseInt(s.slice(i*2,i*2+2),16)||0;return o}var te=(r=>(r[r.Sine=0]="Sine",r[r.Sawtooth=1]="Sawtooth",r[r.Triangle=2]="Triangle",r[r.Square=3]="Square",r[r.Noise=4]="Noise",r))(te||{}),ce=(r=>(r[r.Linear=0]="Linear",r[r.Curve=1]="Curve",r[r.Logarithmic=2]="Logarithmic",r))(ce||{}),ne=(r=>(r[r.None=0]="None",r[r.Vibrato=1]="Vibrato",r[r.Tremolo=2]="Tremolo",r[r.Warble=3]="Warble",r))(ne||{}),Pe=(r=>(r[r.UntilDone=0]="UntilDone",r[r.InBackground=1]="InBackground",r[r.LoopingInBackground=2]="LoopingInBackground",r))(Pe||{});const Ze=[31,33,35,37,39,41,44,46,49,52,55,58,62,65,69,73,78,82,87,92,98,104,110,117,123,131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988,1047,1109,1175,1245,1319,1397,1480,1568,1661,1760,1865,1976,2093,2217,2349,2489,2637,2794,2960,3136,3322,3520,3729,3951,4186,4435,4699,4978,5274,5588,5920,6272,6645,7040,7459,7902];function O(r,e){return r[e]|r[e+1]<<8}function Qe(r,e){return{waveform:r[e],ampEnvelope:{attack:O(r,e+1),decay:O(r,e+3),sustain:O(r,e+5),release:O(r,e+7),amplitude:O(r,e+9)},pitchEnvelope:{attack:O(r,e+11),decay:O(r,e+13),sustain:O(r,e+15),release:O(r,e+17),amplitude:O(r,e+19)},ampLFO:{frequency:r[e+21],amplitude:O(r,e+22)},pitchLFO:{frequency:r[e+24],amplitude:O(r,e+25)},octave:r[e+27]}}function et(r,e){const t=[],s=r[e];for(let a=0;a<s;a++){const o=e+5+7*a;t.push({waveform:r[o],frequency:O(r,o+1),volume:O(r,o+3),duration:O(r,o+5)})}return{startFrequency:O(r,e+1),startVolume:O(r,e+3),steps:t}}function xe(r,e,t,s){const a=[],o=r[e+4];for(let i=0;i<o;i++){const n=r[e+5+i];a.push({note:s?n:(63&n)+12*(t-2)})}return{startTick:O(r,e),endTick:O(r,e+2),notes:a}}function tt(r,e){if(r[e+1]){const t={id:r[e],instrument:{waveform:0,octave:4,ampEnvelope:{attack:0,decay:0,sustain:0,release:0,amplitude:0}},notes:[],drums:[]},s=O(r,e+2);let a=e+4;for(;a<e+4+s;){const n=et(r,a);t.drums.push(n),a+=5+7*n.steps.length}const o=O(r,a);a+=2;const i=e+4+s+o;for(;a<i;){const n=xe(r,a,0,!0);t.notes.push(n),a+=5+n.notes.length}return[t,a]}else{const t=Qe(r,e+4),s={id:r[e],instrument:t,notes:[]},a=e+4+O(r,e+2),o=O(r,a);let i=a+2;const n=i+o;for(;i<n;){const l=xe(r,i,t.octave,!1);s.notes.push(l),i+=5+l.notes.length}return[s,i]}}function ke(r){const e={beatsPerMinute:O(r,1)||120,beatsPerMeasure:r[3]||4,ticksPerBeat:r[4]||4,measures:r[5]||1,tracks:[]},t=r[6];let s=7;for(let o=0;o<t;o++){const[i,n]=tt(r,s);e.tracks.push(i),s=n}const a=new Set;for(;s<r.length;){const o=r[s],i=e.tracks.find(n=>n.id===o&&!a.has(n))||e.tracks.find(n=>n.id===o);if(!i)break;a.add(i);for(let n=0;n<i.notes.length;n++)i.notes[n].velocity=r[s+n+1];s+=i.notes.length+1}return e}function ge(r,e,t){if(e>t){const s=ge(r,t,t),a=e-t;return a>r.release?0:r.release>0?s-s/r.release*a:0}if(e<r.attack)return r.attack>0?r.amplitude/r.attack*e:r.amplitude;if(e<r.attack+r.decay){const s=r.sustain/1024*r.amplitude;return r.decay>0?r.amplitude-(r.amplitude-s)/r.decay*(e-r.attack):s}return r.sustain/1024*r.amplitude}function Re(r,e){return Math.cos(e/1e3*r.frequency*2*Math.PI)*r.amplitude}function Se(r,e,t,s){let a=0;return r.ampEnvelope.amplitude&&(a+=ge(r.ampEnvelope,t,e)),r.ampLFO?.amplitude&&(a+=Re(r.ampLFO,t)),Math.max(0,Math.min(a,r.ampEnvelope.amplitude))/1024*s|0}function Ae(r,e,t,s){let a=0;return r.pitchEnvelope?.amplitude&&(a+=ge(r.pitchEnvelope,s,t)),r.pitchLFO?.amplitude&&(a+=Re(r.pitchLFO,s)),Math.max(e+a,0)|0}function oe(r,e,t,s){const a=r.attack+r.decay;return e<r.attack?r.attack:e<a&&a<t?a:e<t?t:e<t+r.release?Math.min(s,t+r.release):s}function nt(r,e,t,s=100){const a=t+r.ampEnvelope.release;if(a<=0)return[];const o=r.ampLFO?.amplitude?Math.max(500/r.ampLFO.frequency,50):50,i=r.pitchLFO?.amplitude?Math.max(500/r.pitchLFO.frequency,50):50,n=[0];let l=r.ampEnvelope.attack,d=r.pitchEnvelope?.amplitude?r.pitchEnvelope.attack:a,h=r.pitchLFO?.amplitude?i:a,u=r.ampLFO?.amplitude?o:a,m=0;for(;m<a&&(l<=d&&l<=h&&l<=u?(m=l,n.push(l),l=oe(r.ampEnvelope,m,t,a)):d<=h&&d<=u&&d<a?(m=d,n.push(d),d=r.pitchEnvelope?oe(r.pitchEnvelope,m,t,a):a):h<=u&&h<a?(m=h,n.push(h),h+=i):u<a?(m=u,n.push(u),u+=o):m<t?(m=t,n.push(t)):(m=a,n.push(a)),!(m>=a));){for(;l<=m&&l<a;)l=oe(r.ampEnvelope,m,t,a);for(;d<=m&&d<a&&r.pitchEnvelope;)d=oe(r.pitchEnvelope,m,t,a);for(;u<=m;)u+=o;for(;h<=m;)h+=i}const S=[];let p=Se(r,t,0,s),c=Ae(r,e,t,0),f=0;for(let g=1;g<n.length;g++){const w=n[g];if(w-f<5)continue;const y=Se(r,t,w,s),M=Ae(r,e,t,w);S.push({waveform:r.waveform,startFreq:c,endFreq:M,durationMs:w-f,startVol:255*p>>6,endVol:255*y>>6}),p=y,c=M,f=w}return p>0&&S.push({waveform:r.waveform,startFreq:c,endFreq:c,durationMs:10,startVol:255*p>>6,endVol:0}),S}function rt(r,e=100){if(!r.steps.length)return[];const t=n=>n/1024*e|0,s=[];let a=r.startVolume,o=r.startFrequency;for(const n of r.steps)n.duration>0&&s.push({waveform:n.waveform,startFreq:o,endFreq:n.frequency,durationMs:n.duration,startVol:255*t(a)>>6,endVol:255*t(n.volume)>>6}),a=n.volume,o=n.frequency;const i=r.steps[r.steps.length-1].waveform;return s.push({waveform:i,startFreq:o,endFreq:o,durationMs:10,startVol:255*t(a)>>6,endVol:0}),s}const at={1:"triangle",2:"sawtooth",3:"sine"},st={0:3,1:2,2:1,3:15,4:18};function ue(r){return Math.max(20,Math.min(18e3,r||220))}class it{ctx=null;masterGain=null;lfsrNoiseBuf=null;whiteNoiseBuf=null;pulseBufs=new Map;cycleBufs=new Map;hostVolume=.8;hostMuted=!1;hostPaused=!1;musicVolume=1;activeSongTimer=null;activeNodes=new Set;songGeneration=0;songNodes=new Set;api={PlaybackMode:Pe,createSong:e=>({kind:"song",buf:e,song:ke(e)}),sequencer:{_SimulatorSequencer:this.makeSimulatorSequencer(),_stopAllSongs:()=>this.stopSongs()},playInstructions:(e,t)=>{const s=this.ensureContext();if(!s||s.state!=="running"||this.hostPaused||this.hostMuted)return;const a=new DataView(t.buffer,t.byteOffset,t.byteLength),o=[];for(let i=0;i+12<=a.byteLength;i+=12)o.push({waveform:a.getUint8(i),startFreq:a.getUint16(i+2,!0),durationMs:a.getUint16(i+4,!0),startVol:a.getUint16(i+6,!0),endVol:a.getUint16(i+8,!0),endFreq:a.getUint16(i+10,!0)});this.scheduleInstructions(o,s.currentTime+Math.max(0,e)/1e3+.004,!1,!0)},soundToInstructionBuffer:(e,t,s,a,o,i,n,l)=>{const d=this.renderSfx({kind:"sfx",wave:e,startFreq:t,endFreq:s,startVol:a,endVol:o,durationMs:i,effect:n,curve:l}),h=new Uint8Array(d.length*12),u=new DataView(h.buffer);return d.forEach((m,S)=>{const p=S*12;u.setUint8(p,m.waveform),u.setUint16(p+2,m.startFreq,!0),u.setUint16(p+4,Math.max(1,Math.round(m.durationMs)),!0),u.setUint16(p+6,m.startVol,!0),u.setUint16(p+8,m.endVol,!0),u.setUint16(p+10,m.endFreq,!0)}),h},createSoundEffect:(e,t,s,a,o,i,n=0,l=0)=>({kind:"sfx",wave:e,startFreq:t,endFreq:s,startVol:a,endVol:o,durationMs:i,effect:n,curve:l}),setVolume:e=>{this.musicVolume=Math.max(0,Math.min(1,(Number(e)||0)/255))},stopAllSounds:()=>{this.stopAll()},play:(e,t=1)=>{if(e){if(e.kind==="sfx"){const s=this.playSfx(e);return t===0?new Promise(a=>setTimeout(a,s)):void 0}if(e.kind==="song")return this.playSong(e.song,t)}}};makeSimulatorSequencer(){const e=this;return class{play(s,a){e.playSong(ke(s),a?2:1)}setVolume(s){e.api.setVolume(s)}}}setHostAudio(e,t){typeof e=="number"&&Number.isFinite(e)&&(this.hostVolume=Math.max(0,Math.min(1,e))),this.hostMuted=!!t,this.syncGain()}setPaused(e){this.hostPaused=!!e,this.ctx&&(this.hostPaused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.hostMuted&&this.hostVolume>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}startAudio(e){!this.ctx&&e?this.ensureContext(e):e&&e.close().catch(()=>{}),this.resumeOnGesture()}async prepareRecording(e){const t=this.ensureContext(),s=this.masterGain;return!t||!s?null:(t.audioWorklet&&await t.audioWorklet.addModule(e),{sampleRate:t.sampleRate,connect(a){if(!t.audioWorklet){const n=t.createScriptProcessor(2048,1,1);return n.onaudioprocess=l=>a(l.inputBuffer.getChannelData(0).slice()),s.connect(n),n.connect(t.destination),()=>{n.onaudioprocess=null,s.disconnect(n),n.disconnect()}}const o=new AudioWorkletNode(t,"boss-rush-pcm",{channelCount:1,channelCountMode:"explicit",outputChannelCount:[1]});let i;return o.port.onmessage=({data:n})=>n?a(n):i?.(),s.connect(o),o.connect(t.destination),async()=>{s.disconnect(o),await new Promise(n=>{i=n,o.port.postMessage("flush"),setTimeout(n,150)}),o.port.close(),o.disconnect()}}})}resumeOnGesture(){const e=this.ensureContext();e&&!this.hostPaused&&!this.hostMuted&&this.hostVolume>0&&e.state==="suspended"&&e.resume().catch(()=>{})}stopSongs(){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);for(const e of this.songNodes){try{e.stop?.()}catch{}try{e.disconnect()}catch{}this.activeNodes.delete(e)}this.songNodes.clear()}stopAll(){this.stopSongs();for(const e of this.activeNodes){try{e.stop?.()}catch{}try{e.disconnect()}catch{}}this.activeNodes.clear()}dispose(){this.stopAll(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.lfsrNoiseBuf=null,this.whiteNoiseBuf=null,this.pulseBufs.clear(),this.cycleBufs.clear())}effectiveGain(){return this.hostMuted?0:this.hostVolume}syncGain(){if(!this.ctx||!this.masterGain)return;const e=this.effectiveGain();this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.015),!this.hostPaused&&e>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}ensureContext(e){return typeof AudioContext>"u"?null:(this.ctx||(this.ctx=e??new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain(),this.masterGain.connect(this.ctx.destination)),this.ctx)}getLfsrNoiseBuffer(e){if(!this.lfsrNoiseBuf){const s=e.createBuffer(1,131072,e.sampleRate),a=s.getChannelData(0);let o=251771520;for(let i=0;i<131072;i+=4)o^=o<<13,o^=o>>17,o^=o<<5,o&32768?(a[i]=1,a[i+1]=1,a[i+2]=-1,a[i+3]=-1):(a[i]=0,a[i+1]=0,a[i+2]=0,a[i+3]=0);this.lfsrNoiseBuf=s}return this.lfsrNoiseBuf}getWhiteNoiseBuffer(e){if(!this.whiteNoiseBuf){const s=e.createBuffer(1,1e5,e.sampleRate),a=s.getChannelData(0);let o=251771520;for(let i=0;i<1e5;i++)o^=o<<13,o^=o>>17,o^=o<<5,a[i]=(o&1023)/512-1;this.whiteNoiseBuf=s}return this.whiteNoiseBuf}getPulseBuffer(e,t){let s=this.pulseBufs.get(t);if(!s){s=e.createBuffer(1,1024,e.sampleRate);const o=s.getChannelData(0),i=t/100*1024;for(let n=0;n<1024;n++)o[n]=n<i?1:-1;this.pulseBufs.set(t,s)}return s}getCycleBuffer(e,t){let s=this.cycleBufs.get(t);if(!s){s=e.createBuffer(1,1024,e.sampleRate);const o=s.getChannelData(0),i=[770763591,3356908179],l=[15,31,63][t-4]??15;for(let d=0;d<1024;d+=4){const h=d>>2&l;!!(i[h>>5]&1<<(31&h))?(o[d]=1,o[d+1]=1,o[d+2]=-1,o[d+3]=-1):(o[d]=0,o[d+1]=0,o[d+2]=0,o[d+3]=0)}this.cycleBufs.set(t,s)}return s}createMakeCodeSource(e,t,s){const a=at[t];if(a){const n=e.createOscillator();return n.type=a,n.frequency.value=ue(s),n}let o=null;if(t===4?o=this.getLfsrNoiseBuffer(e):t===5?o=this.getWhiteNoiseBuffer(e):t>=11&&t<=15?o=this.getPulseBuffer(e,10*(t-10)):t>=16&&t<=18&&(o=this.getCycleBuffer(e,t-16+4)),!o)return null;const i=e.createBufferSource();return i.buffer=o,i.loop=!0,t===4||t>=16&&t<=18?i.playbackRate.value=Math.max(.01,s/(e.sampleRate/4)):t!==5&&(i.playbackRate.value=Math.max(.01,s/(e.sampleRate/1024))),i}scheduleInstructions(e,t,s=!1,a=!1){const o=this.ctx,i=this.masterGain;if(!o||!i||!e.length||this.activeNodes.size>48)return;const n=new Map,l=new Map;let d=t,h=0;for(let m=0;m<e.length;m++){const S=e[m],p=S.durationMs/1e3,c=S.waveform;if(c===0||p<=0){d+=p;continue}const f=c>=11&&c<=15,g=M=>Math.max(0,M/1024/4*(f?.5:1)*(a?1:this.musicVolume));let w=n.get(c),y=l.get(c);if(!w||!y){const M=this.createMakeCodeSource(o,c,S.startFreq);if(!M){d+=p;continue}w=M,y=o.createGain(),y.gain.value=0,w.connect(y),y.connect(i),w.start(t),n.set(c,w),l.set(c,y)}if(h&&h!==c&&l.get(h)?.gain.setTargetAtTime(0,d,.015),w instanceof OscillatorNode)w.frequency.setValueAtTime(ue(S.startFreq),d),w.frequency.linearRampToValueAtTime(ue(S.endFreq),d+p);else if(c===4||c>=16&&c<=18){const M=o.sampleRate/4;w.playbackRate.setValueAtTime(Math.max(.01,S.startFreq/M),d),w.playbackRate.linearRampToValueAtTime(Math.max(.01,S.endFreq/M),d+p)}else if(c!==5){const M=o.sampleRate/1024;w.playbackRate.setValueAtTime(Math.max(.01,S.startFreq/M),d),w.playbackRate.linearRampToValueAtTime(Math.max(.01,S.endFreq/M),d+p)}y.gain.setValueAtTime(g(S.startVol),d),y.gain.linearRampToValueAtTime(g(S.endVol),d+p),h=c,d+=p}const u=d+.03;for(const[m,S]of n){const p=l.get(m);p.gain.setTargetAtTime(0,d,.01),this.activeNodes.add(S),s&&this.songNodes.add(S),S.onended=()=>{this.activeNodes.delete(S),this.songNodes.delete(S);try{S.disconnect()}catch{}try{p.disconnect()}catch{}};try{S.stop(u)}catch{}}}renderSfx(e){const t=Math.max(10,e.durationMs||80),s=st[e.wave]??3,a=e.effect===0&&e.curve===0?1:Math.max(4,Math.min(20,Math.round(t/15))),o=[],i=t/a;for(let n=0;n<a;n++){const l=n/a,d=(n+1)/a,h=g=>e.curve===1?Math.sin(g*(Math.PI/2)):e.curve===2?Math.log(1+9*g)/Math.log(10):g,u=g=>e.startFreq+(e.endFreq-e.startFreq)*h(g),m=g=>e.startVol+(e.endVol-e.startVol)*g;let S=u(l),p=u(d),c=m(l),f=m(d);if(e.effect===1||e.effect===3){const g=e.effect===3?.14:.06;S*=1+Math.sin(l*Math.PI*6)*g,p*=1+Math.sin(d*Math.PI*6)*g}e.effect===2&&(c*=.65+.35*Math.cos(l*Math.PI*6),f*=.65+.35*Math.cos(d*Math.PI*6)),o.push({waveform:s,startFreq:S,endFreq:p,durationMs:i,startVol:c,endVol:f})}return o}playSfx(e){const t=Math.max(10,e.durationMs||80),s=this.ensureContext();return s?.state==="running"&&!this.hostMuted&&this.hostVolume>0&&this.scheduleInstructions(this.renderSfx(e),s.currentTime+.004),t}playSong(e,t){this.stopSongs();const s=this.ensureContext();if(!s||!this.masterGain)return;const a=this.songGeneration,o=t===2,i=6e4/(e.beatsPerMinute||120)/(e.ticksPerBeat||4),n=Math.max(1,e.measures*e.beatsPerMeasure*e.ticksPerBeat),l=new Array(e.tracks.length).fill(0);let d=0,h=s.currentTime+.02;const u=()=>{if(a!==this.songGeneration||!this.ctx||!this.masterGain)return;if(this.ctx.state!=="running"||this.hostPaused){h=this.ctx.currentTime+.03;return}const m=this.ctx.currentTime+.14;for(;h<m;){for(let S=0;S<e.tracks.length;S++){const p=e.tracks[S],c=p.notes;let f=l[S];for(;f<c.length&&c[f].startTick<d;)f++;for(;f<c.length&&c[f].startTick===d;){const g=c[f],w=(g.velocity??128)/128,y=Math.max(20,(g.endTick-g.startTick)*i),M=100*w;for(const E of g.notes)if(p.drums){const L=p.drums[E.note];L&&this.scheduleInstructions(rt(L,M),h,!0)}else{const L=Ze[E.note]??440;this.scheduleInstructions(nt(p.instrument,L,y,M),h,!0)}f++}l[S]=f}if(d++,h+=i/1e3,d>=n)if(o)d=0,l.fill(0);else{this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);return}}};if(this.activeSongTimer=window.setInterval(u,40),u(),t===0)return new Promise(m=>setTimeout(m,n*i))}}class Me{isResetAbort=!0}function ot(){const r=Array.prototype;r.removeAt||Object.defineProperty(Array.prototype,"removeAt",{value:function(t){if(t>=0&&t<this.length)return this.splice(t,1)[0]},configurable:!0,writable:!0}),r.get||Object.defineProperty(Array.prototype,"get",{value:function(t){return this[t]},configurable:!0,writable:!0})}class he{x=80;y=60;vx=0;vy=0;ax=0;ay=0;z=0;scale=1;lifespan=0;data={};_image;_kind;_flags=0;_destroyed=!1;rt;constructor(e,t,s){this.rt=e,this._image=t,this._kind=s}get image(){return this._image}set image(e){this._image=e}get width(){return this._image?this._image.width:0}get height(){return this._image?this._image.height:0}get left(){return this.x-this.width/2}set left(e){this.x=e+this.width/2}get right(){return this.x+this.width/2}set right(e){this.x=e-this.width/2}get top(){return this.y-this.height/2}set top(e){this.y=e+this.height/2}get bottom(){return this.y+this.height/2}set bottom(e){this.y=e-this.height/2}get flags(){return this._flags}setPosition(e,t){this.x=e,this.y=t}setVelocity(e,t){this.vx=e,this.vy=t}setImage(e){this._image=e}setFlag(e,t){t?this._flags|=e:this._flags&=~e}hasFlag(e){return(this._flags&e)!==0}setStayInScreen(e){this.setFlag(16,e)}kind(){return this._kind}setKind(e){this._kind=e}overlapsWith(e){if(!e||this._destroyed||e.isDestroyed()||!this._image||!e._image||this===e)return!1;const t=Math.trunc(e.left-this.left),s=Math.trunc(e.top-this.top);return this._image.overlapsWith(e._image,t,s)}startEffect(e,t=500){this.rt.spawnEffect(this,e,t)}isDestroyed(){return this._destroyed}destroy(e,t=250){this._destroyed||(e&&this.rt.spawnEffect(this,e,t),this._destroyed=!0,this.rt.handleSpriteDestroyed(this))}}class ct{screen=ve(160,120);audio=new it;canvas;ctx;frameImg;frameU32;factory=null;generation=0;paused=!1;disposed=!1;runtimeMs=0;bgColor=15;camX=0;camY=0;shakeAmp=0;shakeRemainMs=0;allSprites=[];particles=[];pendingPauses=[];updateHandlers=[];paintHandlers=[];createdHandlers=new Map;destroyedHandlers=new Map;overlapHandlers=[];controlledSprites=[];bulletBatch;nextKindId=10;spriteKindObj={};keyState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};virtualState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};gamepadState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};prevPressed={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};buttonListeners={A:{pressed:[],released:[]},B:{pressed:[],released:[]},up:{pressed:[],released:[]},down:{pressed:[],released:[]},left:{pressed:[],released:[]},right:{pressed:[],released:[]}};rafId=null;lastRafTime=0;resetPending=!1;onUiButtonChange;perfFrameDeltas=[];perfWorkSamples=[];lastRenderStamp=0;frameCounter=0;constructor(e,t){ot(),this.canvas=e,this.canvas.width=160,this.canvas.height=120;const s=this.canvas.getContext("2d",{alpha:!1});if(!s)throw new Error("Unable to acquire 2D context");this.ctx=s,this.frameImg=s.createImageData(160,120),this.frameU32=new Uint32Array(this.frameImg.data.buffer),this.onUiButtonChange=t,this.initSpriteKinds()}initSpriteKinds(){this.nextKindId=10,this.spriteKindObj={Player:1,Projectile:2,Food:3,Enemy:4,create:()=>++this.nextKindId}}makeButtonApi(e){return{isPressed:()=>this.isButtonPressed(e),onEvent:(t,s)=>{t===1?this.buttonListeners[e].pressed.push(s):t===2&&this.buttonListeners[e].released.push(s)}}}isButtonPressed(e){return!!(this.keyState[e]||this.virtualState[e]||this.gamepadState[e])}setVirtualButton(e,t){this.virtualState[e]!==t&&(this.virtualState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}setKeyboardButton(e,t){this.keyState[e]!==t&&(this.keyState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}clearAllInputs(){["A","B","up","down","left","right"].forEach(e=>{this.keyState[e]=!1,this.virtualState[e]=!1,this.gamepadState[e]=!1,this.syncButtonEdge(e)})}syncButtonEdge(e){const t=this.isButtonPressed(e),s=this.prevPressed[e];if(t===s||(this.prevPressed[e]=t,this.onUiButtonChange?.(e,t),this.paused))return;const a=t?this.buttonListeners[e].pressed:this.buttonListeners[e].released;for(let o=0;o<a.length;o++)a[o]()}pollGamepad(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return;const e=navigator.getGamepads();if(!e)return;let t=!1,s=!1,a=!1,o=!1,i=!1,n=!1;for(let d=0;d<e.length;d++){const h=e[d];!h||!h.buttons||(h.buttons[0]?.pressed&&(t=!0),h.buttons[1]?.pressed&&(s=!0),(h.buttons[12]?.pressed||(h.axes[1]??0)<-.5)&&(a=!0),(h.buttons[13]?.pressed||(h.axes[1]??0)>.5)&&(o=!0),(h.buttons[14]?.pressed||(h.axes[0]??0)<-.5)&&(i=!0),(h.buttons[15]?.pressed||(h.axes[0]??0)>.5)&&(n=!0))}const l={A:t,B:s,up:a,down:o,left:i,right:n};["A","B","up","down","left","right"].forEach(d=>{this.gamepadState[d]!==l[d]&&(this.gamepadState[d]=l[d],this.syncButtonEdge(d))})}resetStateForReboot(){this.generation++;const e=this.generation,t=this.pendingPauses;this.pendingPauses=[];for(const s of t)s.generation!==e&&s.reject(new Me);this.audio.stopAll(),this.bulletBatch=void 0,this.runtimeMs=0,this.bgColor=15,this.camX=0,this.camY=0,this.shakeAmp=0,this.shakeRemainMs=0,this.allSprites=[],this.particles=[],this.updateHandlers=[],this.paintHandlers=[],this.createdHandlers.clear(),this.destroyedHandlers.clear(),this.overlapHandlers=[],this.controlledSprites=[];for(const s of["A","B","up","down","left","right"])this.buttonListeners[s].pressed=[],this.buttonListeners[s].released=[];this.initSpriteKinds(),this.screen.fill(this.bgColor)}transientSettings=new Map;rogueValidator;canResumeRogue(e,t){return this.rogueValidator?.(e,t)===!0}storedRecord(e){return this.arcadeSettings().readNumberArray(e)}reloadImportedRecords(){this.transientSettings.clear(),this.clearAllInputs(),this.reset()}arcadeSettings(){const e=a=>"arcade.boss-rush."+a,t=a=>{try{const o=this.transientSettings.has(a)?this.transientSettings.get(a):globalThis.localStorage?.getItem(e(a));if(!o||o.length>4096)return null;const i=JSON.parse(o);return Array.isArray(i)&&i.every(Number.isFinite)?i:null}catch{return null}},s=(a,o)=>{try{o===null?globalThis.localStorage.removeItem(e(a)):globalThis.localStorage.setItem(e(a),o),this.transientSettings.delete(a)}catch{this.transientSettings.set(a,o)}};return{exists:a=>t(a)!==null,readNumberArray:t,writeNumberArray:(a,o)=>s(a,JSON.stringify(o)),remove:a=>s(a,null)}}buildEnv(){const e=Object.create(Math);e.idiv=(i,n)=>(i|0)/(n|0)|0;const t=i=>{const n=this.generation,l=Math.max(0,Number(i)||0);return new Promise((d,h)=>{this.pendingPauses.push({remainMs:l,generation:n,resolve:d,reject:h})})},s=i=>{try{const n=i();n&&typeof n.catch=="function"&&n.catch(l=>{l&&l.isResetAbort||console.error("[NativeArcade runInParallel]",l)})}catch(n){if(n&&n.isResetAbort)return;console.error("[NativeArcade runInParallel]",n)}},a={UInt8LE:2,UInt16LE:4};return{settings:this.arcadeSettings(),registerRogueValidator:i=>{this.rogueValidator=i},Math:e,randint:(i,n)=>{const l=Math.ceil(i),d=Math.floor(n);return l>=d?l:l+Math.floor(Math.random()*(d-l+1))},img:Ye,hex:$e,pause:t,screen:this.screen,Image:ae,Sprite:he,SpriteFlag:{Ghost:1,AutoDestroy:2,Invisible:4,RelativeToCamera:8,StayInScreen:16,DestroyOnWall:32,ShowPhysics:64},ControllerButtonEvent:{Pressed:1,Released:2},WaveShape:{Sine:te.Sine,Sawtooth:te.Sawtooth,Triangle:te.Triangle,Square:te.Square,Noise:te.Noise},InterpolationCurve:{Linear:ce.Linear,Curve:ce.Curve,Logarithmic:ce.Logarithmic},SoundExpressionEffect:{None:ne.None,Vibrato:ne.Vibrato,Tremolo:ne.Tremolo,Warble:ne.Warble},SpriteKind:this.spriteKindObj,registerBulletBatch:i=>{this.bulletBatch=i},image:{create:ve,font5:me,width:()=>this.screen.width,height:()=>this.screen.height},scene:{setBackgroundColor:i=>{this.bgColor=i&15},centerCameraAt:(i,n)=>{this.camX=Math.round(i-80),this.camY=Math.round(n-60)},cameraShake:(i=4,n=500)=>{this.shakeAmp=Math.max(this.shakeAmp,Number(i)||0),this.shakeRemainMs=Math.max(this.shakeRemainMs,Number(n)||0)}},effects:{disintegrate:{kind:"disintegrate"},ashes:{kind:"ashes"}},sprites:{create:(i,n=0)=>{const l=new he(this,i,n);this.allSprites.push(l);const d=this.createdHandlers.get(n);if(d)for(let h=0;h<d.length;h++)d[h](l);return l},createProjectileFromSprite:(i,n,l,d)=>{const h=this.spriteKindObj.Projectile||2,u=new he(this,i,h);u.setPosition(n?n.x:80,n?n.y:60),u.setVelocity(l,d),u.setFlag(2,!0),this.allSprites.push(u);const m=this.createdHandlers.get(h);if(m)for(let S=0;S<m.length;S++)m[S](u);return u},allOfKind:i=>this.allSprites.filter(n=>!n.isDestroyed()&&n.kind()===i),onCreated:(i,n)=>{let l=this.createdHandlers.get(i);l||(l=[],this.createdHandlers.set(i,l)),l.push(n)},onDestroyed:(i,n)=>{let l=this.destroyedHandlers.get(i);l||(l=[],this.destroyedHandlers.set(i,l)),l.push(n)},onOverlap:(i,n,l)=>{this.overlapHandlers.push({a:i,b:n,cb:l})}},controller:{A:this.makeButtonApi("A"),B:this.makeButtonApi("B"),up:this.makeButtonApi("up"),down:this.makeButtonApi("down"),left:this.makeButtonApi("left"),right:this.makeButtonApi("right"),moveSprite:(i,n=100,l=100)=>{const d=this.controlledSprites.find(h=>h.sprite===i);d&&(d.vx&&!n&&(i.vx=0),d.vy&&!l&&(i.vy=0),this.controlledSprites.splice(this.controlledSprites.indexOf(d),1)),i&&(n||l)&&this.controlledSprites.push({sprite:i,vx:n,vy:l})}},music:this.audio.api,NumberFormat:a,control:{deviceDalVersion:()=>"sim",createBuffer:i=>{const n=new Uint8Array(i),l=new DataView(n.buffer);return Object.assign(n,{setNumber(d,h,u){if(d===a.UInt8LE)l.setUint8(h,u);else if(d===a.UInt16LE)l.setUint16(h,u,!0);else throw new RangeError("Unsupported MakeCode number format: "+d)}})},runInParallel:s},game:{runtime:()=>Math.round(this.runtimeMs),onUpdate:i=>{this.updateHandlers.push(i)},onPaint:i=>{this.paintHandlers.push(i)},reset:()=>{this.resetPending=!0}}}}handleSpriteDestroyed(e){const t=this.allSprites.indexOf(e);t>=0&&this.allSprites.splice(t,1);const s=this.controlledSprites.findIndex(o=>o.sprite===e);s>=0&&this.controlledSprites.splice(s,1);const a=this.destroyedHandlers.get(e.kind());if(a)for(let o=0;o<a.length;o++)a[o](e)}spawnEffect(e,t,s){const a=e.image,o=t.kind==="disintegrate"?16:8,i=Math.max(40,s||150);for(let n=0;n<o;n++){let l=1;if(a&&a.width>0&&a.height>0)for(let u=0;u<4;u++){const m=Math.floor(Math.random()*a.width),S=Math.floor(Math.random()*a.height),p=a.getPixel(m,S);if(p){l=p;break}}const d=t.kind==="disintegrate"?45+Math.random()*55:20+Math.random()*35,h=Math.random()*Math.PI*2;this.particles.push({x:e.left+Math.random()*Math.max(1,e.width),y:e.top+Math.random()*Math.max(1,e.height),vx:Math.cos(h)*d,vy:Math.sin(h)*d,color:l,remainMs:i*(.5+Math.random()*.6)})}}start(e){if(this.factory=e,this.boot(),this.rafId===null){this.lastRafTime=performance.now(),this.lastRenderStamp=this.lastRafTime;const t=s=>{this.disposed||(this.rafId=requestAnimationFrame(t),this.onAnimationFrame(s))};this.rafId=requestAnimationFrame(t)}}boot(){if(this.resetStateForReboot(),!!this.factory)try{const e=this.factory(this.buildEnv());e&&typeof e.catch=="function"&&e.catch(t=>{t&&t.isResetAbort||console.error("[NativeArcade mountGame]",t)})}catch(e){if(e&&e.isResetAbort)return;console.error("[NativeArcade mountGame]",e)}}reset(){this.paused=!1,this.audio.setPaused(!1),this.resetPending=!1,this.boot()}setPaused(e){this.paused=!!e,this.audio.setPaused(this.paused),this.paused||(this.lastRafTime=performance.now())}isPaused(){return this.paused}onAnimationFrame(e){if(this.paused){this.lastRafTime=e;return}const t=e-this.lastRafTime;this.lastRafTime=e;const s=Math.min(50,Math.max(0,t));if(s<=0)return;const a=performance.now();this.stepFrame(s);const o=performance.now();this.lastRenderStamp>0&&(this.perfFrameDeltas.push(o-this.lastRenderStamp),this.perfFrameDeltas.length>240&&this.perfFrameDeltas.shift()),this.lastRenderStamp=o,this.perfWorkSamples.push(o-a),this.perfWorkSamples.length>240&&this.perfWorkSamples.shift(),this.frameCounter++,this.resetPending&&(this.resetPending=!1,this.boot())}stepFrame(e){this.runtimeMs+=e;const t=e/1e3;if(this.pollGamepad(),this.pendingPauses.length>0){const p=this.generation,c=[];let f=0;for(let g=0;g<this.pendingPauses.length;g++){const w=this.pendingPauses[g];w.generation===p&&(w.remainMs-=e,w.remainMs<=0?c.push(w):this.pendingPauses[f++]=w)}this.pendingPauses.length=f;for(let g=0;g<c.length;g++)c[g].resolve()}for(let p=0;p<this.controlledSprites.length;p++){const{sprite:c,vx:f,vy:g}=this.controlledSprites[p];if(c.isDestroyed())continue;let w=0,y=0;this.isButtonPressed("left")&&(w-=1),this.isButtonPressed("right")&&(w+=1),this.isButtonPressed("up")&&(y-=1),this.isButtonPressed("down")&&(y+=1);const M=f&&g&&w&&y?Math.trunc(256*Math.SQRT1_2):256;f&&(c.vx=Math.imul(w*M,f)/256),g&&(c.vy=Math.imul(y*M,g)/256)}const s=this.camX,a=this.camY;for(let p=this.allSprites.length-1;p>=0;p--){const c=this.allSprites[p];if(!c.isDestroyed()){if(c.ax&&(c.vx+=c.ax*t),c.ay&&(c.vy+=c.ay*t),c.vx&&(c.x+=c.vx*t),c.vy&&(c.y+=c.vy*t),c.hasFlag(16)){const f=c.hasFlag(8)?0:s,g=c.hasFlag(8)?0:a,w=c.width/2,y=c.height/2;c.x<f+w?c.x=f+w:c.x>f+160-w&&(c.x=f+160-w),c.y<g+y?c.y=g+y:c.y>g+120-y&&(c.y=g+120-y)}if(c.lifespan>0&&(c.lifespan-=e,c.lifespan<=0)){c.destroy();continue}if(c.hasFlag(2)){const f=c.hasFlag(8)?0:s,g=c.hasFlag(8)?0:a;if(c.right<f||c.left>f+160||c.bottom<g||c.top>g+120){c.destroy();continue}}}}for(let p=0;p<this.updateHandlers.length;p++)this.updateHandlers[p]();for(let p=0;p<this.overlapHandlers.length;p++){const{a:c,b:f,cb:g}=this.overlapHandlers[p],w=this.allSprites;for(let y=0;y<w.length;y++){const M=w[y];if(!(M.isDestroyed()||M.kind()!==c||M.hasFlag(1)))for(let E=0;E<w.length;E++){const L=w[E];if(!(L===M||L.isDestroyed()||L.kind()!==f||L.hasFlag(1))&&!(M.right<=L.left||M.left>=L.right||M.bottom<=L.top||M.top>=L.bottom)&&(M.overlapsWith(L)&&g(M,L),M.isDestroyed()))break}}}this.screen.fill(this.bgColor);let o=0,i=0;if(this.shakeRemainMs>0){this.shakeRemainMs-=e;const p=this.shakeAmp;o=Math.round((Math.random()*2-1)*p),i=Math.round((Math.random()*2-1)*p),this.shakeRemainMs<=0&&(this.shakeAmp=0,this.shakeRemainMs=0)}const n=this.allSprites.filter(p=>!p.isDestroyed()&&!p.hasFlag(4)&&p.image).sort((p,c)=>p.z-c.z),l=this.camX+o,d=this.camY+i;let h=0;for(;h<n.length&&n[h].z<-20;){const p=n[h++],c=p.hasFlag(8),f=Math.floor(p.left-(c?0:l)),g=Math.floor(p.top-(c?0:d));this.screen.drawTransparentImage(p.image,f,g)}for(let p=0;p<this.paintHandlers.length;p++)this.paintHandlers[p]();for(;h<n.length;){const p=n[h++],c=p.hasFlag(8),f=Math.floor(p.left-(c?0:l)),g=Math.floor(p.top-(c?0:d));this.screen.drawTransparentImage(p.image,f,g)}if(this.particles.length>0){let p=0;for(let c=0;c<this.particles.length;c++){const f=this.particles[c];f.remainMs-=e,!(f.remainMs<=0)&&(f.x+=f.vx*t,f.y+=f.vy*t,this.screen.setPixel(Math.round(f.x-l),Math.round(f.y-d),f.color),this.particles[p++]=f)}this.particles.length=p}const u=this.screen.data,m=this.frameU32,S=u.length;for(let p=0;p<S;p++)m[p]=Je[u[p]&15];this.ctx.putImageData(this.frameImg,0,0)}get renderedFrames(){return this.frameCounter}getBulletCount(){const{PlayerBullet:e,BossBullet:t,RasterBulletBatch:s}=this.spriteKindObj;if(s&&!this.bulletBatch)return null;let a=0;for(const o of this.allSprites){const i=o.kind();(i===e||i===t)&&a++}return this.bulletBatch&&(a+=this.bulletBatch.activeCount()-this.bulletBatch.collisionProxyCount()),a}getPerfStats(){const e=this.perfFrameDeltas,t=this.perfWorkSamples,s=[...e].sort((l,d)=>l-d),a=e.length?e.reduce((l,d)=>l+d,0)/e.length:0,o=s.length?s[Math.min(s.length-1,Math.floor(s.length*.95))]:0,i=s.length?s[s.length-1]:0,n=t.length?t.reduce((l,d)=>l+d,0)/t.length:0;return{frameCounter:this.frameCounter,fps:a>0?Number((1e3/a).toFixed(2)):0,meanDeltaMs:Number(a.toFixed(2)),p95DeltaMs:Number(o.toFixed(2)),maxDeltaMs:Number(i.toFixed(2)),avgWorkMs:Number(n.toFixed(2)),spriteCount:this.allSprites.length}}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.generation++;const e=this.pendingPauses;this.pendingPauses=[];for(const t of e)t.reject(new Me);this.audio.dispose(),this.allSprites=[],this.particles=[]}}function lt(){if(document.getElementById("portfolio-arcade-native-style"))return;const r=document.createElement("style");r.id="portfolio-arcade-native-style",r.textContent=Xe+Be,document.head.append(r)}const pe={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"A",KeyJ:"A",Space:"A",Enter:"A",KeyX:"B",KeyK:"B",ShiftLeft:"B",ShiftRight:"B"};async function dt({screen:r,nativeUrl:e,gameId:t,title:s,text:a,layout:o,onSaveLayout:i,audio:n,signal:l,onStatus:d,onReady:h}){lt(),d(a.loading);const u=document.createElement("div");u.id="wrap",u.className="arcade-native-wrap",u.innerHTML=`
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
  `;const m=u.querySelector("#game-screen");m.setAttribute("aria-label",s||"Game");const S=u.querySelector(".game-sys-button-group"),p=r.closest("arcade-player").querySelector("[data-tools]"),c=u.querySelector(".game-pause-button"),f=u.querySelector(".game-reset-button");f.title=a.reset,f.setAttribute("aria-label",a.reset);const g=u.querySelector(".button-a"),w=u.querySelector(".button-b"),y=u.querySelector(".game-joystick"),M=u.querySelector(".dpad-up"),E=u.querySelector(".dpad-down"),L=u.querySelector(".dpad-left"),q=u.querySelector(".dpad-right"),C=u.querySelector(".joystick-handle"),v=new ct(m,(k,R)=>{k==="A"?g.classList.toggle("pressed",R):k==="B"?w.classList.toggle("pressed",R):k==="up"?M.classList.toggle("active",R):k==="down"?E.classList.toggle("active",R):k==="left"?L.classList.toggle("active",R):k==="right"&&q.classList.toggle("active",R)});r.__nativeRuntime=v;const T=k=>{c.textContent=k?a.resume:a.pause,c.setAttribute("aria-pressed",String(k))};T(!1),c.addEventListener("click",()=>{v.setPaused(!v.isPaused()),T(v.isPaused())},{signal:l}),f.addEventListener("click",()=>{v.audio.resumeOnGesture(),T(!1),v.reset(),m.focus()},{signal:l});const N=new Set;window.addEventListener("keydown",k=>{if(u.querySelector(".arcade-editing")||k.target?.closest?.(".boss-saves, .arcade-page-actions, .arcade-bottom-actions")||k.metaKey||k.ctrlKey||k.altKey)return;const R=k.target?.tagName;if(R==="INPUT"||R==="TEXTAREA")return;const z=pe[k.code];z&&(k.preventDefault(),N.add(k.code),v.setKeyboardButton(z,!0))},{signal:l}),window.addEventListener("keyup",k=>{const R=pe[k.code];if(R){N.delete(k.code);for(const z of N)if(pe[z]===R)return;v.setKeyboardButton(R,!1)}},{signal:l}),window.addEventListener("blur",()=>{N.clear(),V=null,v.clearAllInputs(),H(0,0)},{signal:l});function D(k,R){let z=null;const x=()=>{z!==null&&(z=null,v.setVirtualButton(R,!1))};k.addEventListener("pointerdown",B=>{u.querySelector(".arcade-editing")||(B.preventDefault(),z=B.pointerId,k.setPointerCapture?.(B.pointerId),v.setVirtualButton(R,!0))},{signal:l}),k.addEventListener("pointerup",B=>{B.pointerId===z&&x()},{signal:l}),k.addEventListener("lostpointercapture",B=>{B.pointerId===z&&x()},{signal:l}),k.addEventListener("pointercancel",B=>{B.pointerId===z&&x()},{signal:l})}D(g,"A"),D(w,"B");let V=null;const H=(k,R)=>{v.setVirtualButton("left",k<-.28),v.setVirtualButton("right",k>.28),v.setVirtualButton("up",R<-.28),v.setVirtualButton("down",R>.28),C&&(C.setAttribute("cx",String(20+k*6)),C.setAttribute("cy",String(20+R*6)))},W=k=>{const R=y.getBoundingClientRect(),z=R.left+R.width/2,x=R.top+R.height/2,B=Math.max(1,Math.min(R.width,R.height)*.4);let _=(k.clientX-z)/B,I=(k.clientY-x)/B;const G=Math.hypot(_,I);G>1&&(_/=G,I/=G),H(_,I)};y.addEventListener("pointerdown",k=>{V!==null||u.querySelector(".arcade-editing")||(k.preventDefault(),V=k.pointerId,y.setPointerCapture?.(k.pointerId),W(k))},{signal:l}),y.addEventListener("pointermove",k=>{k.pointerId===V&&W(k)},{signal:l});const K=k=>{k.pointerId===V&&(V=null,H(0,0))};y.addEventListener("pointerup",K,{signal:l}),y.addEventListener("pointercancel",K,{signal:l}),y.addEventListener("lostpointercapture",K,{signal:l}),r.replaceChildren(u),Ee(S,a,location.origin,o,k=>{k?.type==="portfolio-arcade:layout"&&i(k.layout)});const j=S.querySelector(".arcade-layout-edit");j.textContent=document.documentElement.lang.startsWith("zh")?"布局":"Layout",j.title=a.editLayout,f.textContent=a.reset;const J=[c,f,j];p.querySelector("[data-run-tools]").append(c,f);const X=p.querySelector("[data-view-tools]");X.prepend(j);let Y;if(t==="boss-rush"){const k=document.createElement("div");k.className="arcade-stats",k.innerHTML=`<span><b>–</b> FPS</span><span>${a.bullets} <b>–</b></span>`;const[R,z]=k.querySelectorAll("b"),x=matchMedia("(min-width: 640px) and (min-aspect-ratio: 135/100)"),B=r.closest("arcade-player").querySelector(".arcade-bottom-actions"),_=()=>x.matches?X.append(k):B.insertBefore(k,B.lastElementChild);_(),x.addEventListener("change",_,{signal:l}),J.push(k);let I=performance.now(),G=v.renderedFrames;Y=setInterval(()=>{const Q=performance.now(),ee=v.renderedFrames;R.textContent=v.isPaused()?"0":Math.round((ee-G)*1e3/Math.max(1,Q-I)),z.textContent=v.getBulletCount()??"–",I=Q,G=ee},500),l.addEventListener("abort",()=>clearInterval(Y),{once:!0})}const Z=()=>v.audio.resumeOnGesture();for(const k of["pointerdown","pointerup","keydown","click"])window.addEventListener(k,Z,{capture:!0,passive:!0,signal:l});const U=await import(e);if(l.aborted)return v.dispose(),null;v.audio.setHostAudio(n.volume,n.muted||n.volume<=0),v.audio.startAudio(_e()),v.start(U.mountGame);const $=t==="boss-rush"?Ge(r,v,l,()=>{N.clear(),T(!1)}):null,b=t==="boss-rush"?Ke(m,v,d):null;d(""),h?.(),m.focus();const A=r.closest("arcade-player"),P=()=>{const k=m.getBoundingClientRect(),R=A.getBoundingClientRect();!k.width||!R.width||(A.style.setProperty("--game-gutter",Math.max(0,Math.min(k.left-R.left,R.right-k.right))+"px"),A.style.setProperty("--game-top",Math.max(0,k.top-R.top)+"px"),A.style.setProperty("--game-bottom-gap",Math.max(0,R.bottom-k.bottom)+"px"))},F=new ResizeObserver(P);return F.observe(m),F.observe(r),A.dataset.alignedTools="",P(),{syncAudio:(k,R)=>v.audio.setHostAudio(k,R),focus:()=>m.focus(),dispose:()=>{F.disconnect(),delete A.dataset.alignedTools,A.style.removeProperty("--game-gutter"),A.style.removeProperty("--game-top"),A.style.removeProperty("--game-bottom-gap"),J.forEach(k=>k.remove()),b?.(),$?.(),clearInterval(Y),v.dispose(),r.__nativeRuntime=null,u.remove()}}}function ut(r,e,t,s,a,o){const i=document.documentElement;if(i.dataset.portfolioArcade="",i.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const u=document.createElement("style");u.id="portfolio-arcade-style",u.textContent=r,document.head.append(u)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let w=function(C){let v=m.get(C);return v||(v=C.createGain(),v.gain.value=f(),c.call(v,C.destination),m.set(C,v),S.add(C)),v},y=function(){if(u.paused||u.muted||u.volume<=0)return;S.forEach(v=>{v.state==="suspended"&&v.resume?.().catch(()=>{})});const C=globalThis.pxsim?.AudioContextManager?.context?.();C&&C.state==="suspended"&&C.resume?.().catch(()=>{})},M=function(){S.forEach(v=>{v.state==="running"&&v.suspend?.().catch(()=>{})});const C=globalThis.pxsim?.AudioContextManager?.context?.();C&&C.state==="running"&&C.suspend?.().catch(()=>{})},E=function(C){u.paused=!!C,u.paused?M():y()},L=function(){const C=globalThis.pxsim;for(const v of[...p]){try{C?.music?._sequencerStop?.(v)}catch{}try{C?.music?._sequencerDispose?.(v)}catch{}}p.clear();try{C?.music?.stopPlaying?.()}catch{}try{C?.codal?.music?.__stopSoundExpressions?.()}catch{}try{C?.AudioContextManager?.stopAll?.()}catch{}try{C?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},q=function(C,v){typeof C=="number"&&Number.isFinite(C)&&(u.volume=Math.max(0,Math.min(1,C))),typeof v=="boolean"&&(u.muted=v);const T=f();S.forEach(N=>{const D=m.get(N);D&&D.gain.setTargetAtTime(T,N.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(u.muted||u.volume<=0),!u.paused&&T>0&&y()};const u={volume:.8,muted:!1,paused:!1},m=new WeakMap,S=new Set,p=new Set,c=globalThis.AudioNode?.prototype?.connect,f=()=>u.muted?0:Math.max(0,Math.min(1,u.volume)),g=globalThis.pxsim?.music;if(g&&!g.__portfolioSequencerPatched){if(g.__portfolioSequencerPatched=!0,typeof g._createSequencer=="function"){const C=g._createSequencer;g._createSequencer=function(...v){const T=C.apply(this,v);return p.add(T),T}}if(typeof g._sequencerDispose=="function"){const C=g._sequencerDispose;g._sequencerDispose=function(v,...T){return p.delete(v),C.call(this,v,...T)}}}c&&(globalThis.AudioNode.prototype.connect=function(v,...T){const N=this?.context;if(N&&v===N.destination){const D=w(N);if(this!==D)return c.call(this,D,...T),v}return c.call(this,v,...T)}),globalThis.addEventListener("message",C=>{C.origin===t&&C.data?.type==="portfolio-arcade:audio"&&q(C.data.volume,C.data.muted)}),globalThis.addEventListener("pointerdown",y,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",y,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:q,setPaused:E,suspendContexts:M,stopAllAudio:L,state:u}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(a?.volume??.8,!!a?.muted);const n=document.querySelector(".game-sys-button-group");o(n,e,t,s);const l=n.querySelector(".game-reset-button");let d=n.querySelector(".game-pause-button");d||(d=document.createElement("button"),d.type="button",d.className="game-sys-button game-pause-button no-select",n.prepend(d)),l.title=e.reset;const h=u=>{d.textContent=u?e.resume:e.pause,d.setAttribute("aria-pressed",String(u))};h(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),h(!1)},l&&!l.dataset.portfolioAudioReset&&(l.dataset.portfolioAudioReset="1",l.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),d.onclick=()=>{const u=globalThis.pxsim?.runtime;!u?.running||u.dead||(u.pausedOnBreakpoint?(u.resumeAllPausedScheduled(),u.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(u.pauseScheduled(),u.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),h(u.pausedOnBreakpoint))}}class ht extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const e=this.lifecycle=new AbortController,{signal:t}=e,s=this.querySelector("[data-start]"),a=this.querySelector("[data-screen]"),o=this.querySelector("[data-status]"),i=Ve(document.documentElement.lang.startsWith("zh")),n=this.querySelector("[data-fullscreen]"),l=this.querySelector("[data-back]"),d=this.querySelector("[data-tools]"),h=this.querySelector("[data-audio]"),u=this.querySelector("[data-audio-toggle]"),m=this.querySelector("[data-volume]"),S=this.querySelector("[data-volume-value]"),p=new Map,c=()=>{for(const x of p.values())x.remove();p.clear()},f=()=>{for(const[x,B]of[[".game-pause-button",i.pause],[".game-reset-button",i.reset],[".arcade-layout-edit",document.documentElement.lang.startsWith("zh")?"布局":"Layout"]]){const _=T?.contentDocument?.querySelector(x);if(!_)continue;_.hidden=!0,_.style.display="none";let I=p.get(x);I||(I=document.createElement("button"),I.type="button",p.set(x,I),d.querySelector(x===".arcade-layout-edit"?"[data-view-tools]":"[data-run-tools]").append(I),I.addEventListener("click",()=>{T?.contentDocument?.querySelector(x)?.click(),f()},{signal:t}));const G=x===".game-pause-button"&&_.getAttribute("aria-pressed")==="true";I.textContent=G?i.resume:B,x===".arcade-layout-edit"&&(I.title=i.editLayout),x===".game-pause-button"&&I.setAttribute("aria-pressed",String(G))}};d.addEventListener("click",x=>{!x.target.closest("button")||x.target.closest("[data-audio]")||this.querySelector("dialog[open]")||J()},{signal:t});const g=()=>{const x=document.referrer?new URL(document.referrer):null,B=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush-2/":this.dataset.game==="boss-rush-1"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/"),_=x?.origin===location.origin;history.length>1&&(history.state?.index>0||_)?history.back():_&&x.href!==location.href?location.assign(x.href):location.assign(B)};l.addEventListener("click",g,{signal:t});const w=()=>{const x=document.fullscreenElement===this||document.webkitFullscreenElement===this;this.toggleAttribute("data-game-fullscreen",x),T?.contentDocument?.documentElement.toggleAttribute("data-game-fullscreen",x),P();const B=x?i.exitFullscreen:i.fullscreen;n.textContent=x?document.documentElement.lang.startsWith("zh")?"退出":"Window":i.fullscreen,n.title=B,n.setAttribute("aria-label",B),n.setAttribute("aria-pressed",String(x))},y=this.requestFullscreen||this.webkitRequestFullscreen;n.disabled=!y||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,n.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await y.call(this)}catch(x){console.warn("Fullscreen unavailable",x)}w(),j?j.focus():T?.focus()},{signal:t}),document.addEventListener("fullscreenchange",w,{signal:t}),document.addEventListener("webkitfullscreenchange",w,{signal:t});const M="portfolio-arcade:"+this.dataset.game,E=this.dataset.engine==="native"?"portfolio-arcade-layout-native":"portfolio-arcade-layout",L="portfolio-arcade-audio",q=Object.create(null);let C=null;const v={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(q,JSON.parse(localStorage.getItem(M))),C=JSON.parse(localStorage.getItem(E));const x=JSON.parse(localStorage.getItem(L));if(x&&typeof x.volume=="number"&&Number.isFinite(x.volume)){const B=Math.max(.05,Math.min(1,x.volume));v.volume=B,v.lastVolume=B}}catch{}let T,N,D,V,H,W,K=!1,j=null;const J=()=>{j?j.focus():T?.focus()},X=this.querySelector("#makecode-about");this.querySelector(".makecode-info").addEventListener("click",()=>X.showModal(),{signal:t}),X.addEventListener("click",x=>{if(x.target!==X)return;const B=X.getBoundingClientRect();(x.clientX<B.left||x.clientX>B.right||x.clientY<B.top||x.clientY>B.bottom)&&X.close()},{signal:t}),X.addEventListener("close",J,{signal:t});const Y=this.dataset.engine==="native"&&!!this.dataset.native,Z=x=>T?.contentWindow?.postMessage(x,V.origin),U=()=>{K&&D&&N&&k()},$=x=>{o.textContent=x,o.hidden=!x},b=()=>{try{localStorage.setItem(L,JSON.stringify({volume:v.lastVolume}))}catch{}},A=()=>{const x=v.muted||v.volume<=0;if(j){j.syncAudio(v.volume,x);return}!T||!V||(Z({type:"mute",mute:x}),Z({type:"portfolio-arcade:audio",volume:v.volume,muted:x}))};if(!Y){const x=()=>T?.contentWindow?.__portfolioAudioBridge?.applyAudio(v.volume,v.muted);for(const B of["pointerdown","pointerup","keydown","click"])window.addEventListener(B,x,{capture:!0,passive:!0,signal:t})}const P=()=>{if(!h)return;const x=v.muted||v.volume<=0,B=x?0:Math.round(v.volume*100),_=x?"muted":B<=50?"low":"high",I=x?i.unmute:i.mute;h.dataset.audioState=_,m&&(m.value=String(B),m.setAttribute("aria-label",i.volume),m.setAttribute("aria-valuetext",B+"%")),S&&(S.textContent=B+"%"),u&&(u.title=I,u.setAttribute("aria-label",I),u.setAttribute("aria-pressed",String(x)))},F=()=>{v.muted||v.volume<=0?(v.muted=!1,v.volume<=0&&(v.volume=v.lastVolume||.8)):v.muted=!0,P(),A()};u?.addEventListener("click",F,{signal:t}),m&&(m.addEventListener("input",()=>{const x=Math.max(0,Math.min(100,Number(m.value)||0));v.volume=x/100,x>0?(v.muted=!1,v.lastVolume=v.volume,b()):v.muted=!0,P(),A()},{signal:t}),m.addEventListener("change",()=>{J()},{signal:t})),P();function k(){const x={volume:v.volume,muted:v.muted||v.volume<=0},B=[Oe+Be,i,location.origin,C,x].map(_=>JSON.stringify(_)).join(",");Z({type:"run",mute:x.muted,code:"(function(context) { ("+ut.toString()+")("+B+", "+Ee.toString()+"); const factory = "+D+`
; return factory(context); })`,cdnUrl:N.cdnUrl,version:N.target,options:{theme:"green",player:""},storedState:q,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+M})}function R(){clearTimeout(W),H?.abort(),j?.dispose(),j=null,T?.remove(),T=void 0,c(),s.textContent=i.retry,s.hidden=!1,$(i.error)}const z=async()=>{s.hidden=!0,$(i.loading),K=!1,D=void 0,N=void 0,H=new AbortController,W=setTimeout(R,25e3);try{if(Y){j?.dispose(),j=null,j=await dt({screen:a,gameId:this.dataset.game,nativeUrl:new URL(this.dataset.native,location.href).href,title:this.dataset.title,text:i,layout:C,onSaveLayout:I=>{C=I;try{localStorage.setItem(E,JSON.stringify(C))}catch{}},audio:v,signal:t,onStatus:$,onReady:()=>{clearTimeout(W),A()}}),clearTimeout(W);return}if(V=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),V.origin!==location.origin)throw new Error("Unexpected simulator origin");T=document.createElement("iframe"),T.title=this.dataset.title,T.allow="autoplay; gamepad; fullscreen 'none'",T.setAttribute("allowtransparency","true"),T.style.colorScheme="normal",T.style.background="transparent",T.style.opacity="0",T.style.transition="opacity 180ms ease",T.src=V.href,a.replaceChildren(T);const x=await fetch(this.dataset.build,{signal:H.signal});if(!x.ok)throw new Error("Missing compiled game");const B=await x.text(),_=B.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!_)throw new Error("Missing MakeCode metadata");N=JSON.parse(_[1]),D=B,U()}catch(x){!t.aborted&&x.name!=="AbortError"&&R()}};s.addEventListener("click",z,{signal:t}),window.addEventListener("message",x=>{if(!T||x.source!==T.contentWindow||x.origin!==V.origin)return;const B=x.data;if(B?.type==="ready")K=!0,U();else if(B?.type==="status"&&B.state==="running")clearTimeout(W),$(""),w(),T.style.opacity="1",f(),A(),T.focus();else if(B?.type==="simulator"&&B.command==="restart")k();else if(B?.type==="portfolio-arcade:layout"){C=B.layout;try{localStorage.setItem(E,JSON.stringify(C))}catch{}}else if(B?.type==="portfolio-arcade:back")g();else if(B?.type==="simulator"&&B.command==="setstate"){B.stateValue==null?delete q[B.stateKey]:q[B.stateKey]=B.stateValue;try{localStorage.setItem(M,JSON.stringify(q))}catch{}}},{signal:t}),t.addEventListener("abort",()=>{clearTimeout(W),H?.abort(),j?.dispose(),j=null,T?.remove(),c()},{once:!0}),z()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",ht);
