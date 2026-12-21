import{t as Ve}from"./arcade-audio-entry.jD_oi4_D.js";const Ee=`/* Shared by the native player and the same-origin simulator frame. */\r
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
`;function je(n){return n?{start:"开始游戏",loading:"正在加载…",error:"游戏加载失败。",retry:"重试",pause:"暂停",resume:"继续",reset:"重置",debug:"调试模式",bullets:"子弹",back:"返回",fullscreen:"全屏",exitFullscreen:"退出全屏",controlSize:"大小",joystick:"摇杆",editLayout:"编辑按键位置和大小",editHint:"拖动调整按键",doneLayout:"完成并保存",cancelLayout:"取消",resetLayout:"恢复默认",confirmResetLayout:"再次点击确认恢复",mute:"静音",unmute:"取消静音",volume:"音量",soundControls:"声音控制"}:{start:"Start Game",loading:"Loading…",error:"The game could not load.",retry:"Try again",pause:"Pause",resume:"Resume",reset:"Reset",debug:"Debug",bullets:"Bullets",back:"Back",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen",controlSize:"size",joystick:"Joystick",editLayout:"Edit controls",editHint:"Drag controls",doneLayout:"Done & Save",cancelLayout:"Cancel",resetLayout:"Reset default",confirmResetLayout:"Click again to reset",mute:"Mute",unmute:"Unmute",volume:"Volume",soundControls:"Sound controls"}}function Te(n,e,t,s,r){if(n.querySelector(".arcade-layout-edit"))return;const o=n.closest(".game-player"),i=o.querySelector(".game-button-svg"),a=o.querySelector(".game-joystick"),c=["a","b"].map(g=>{const S=i.querySelector(".button-"+g),R=i.querySelector(".label-"+g);return{name:g,circle:S,label:R,x:S.cx.baseVal.value,y:S.cy.baseVal.value}}),l=c.map((g,S)=>[c[1-S].x,c[1-S].y]),p=g=>{const S={};if(!g||typeof g!="object")return S;for(const R of["a","b","directions"])Array.isArray(g[R])&&g[R].length===2&&Number.isFinite(g[R][0])&&Number.isFinite(g[R][1])&&(S[R]=[g[R][0],g[R][1]]);if(g.sizes){S.sizes={};for(const R of["a","b","directions"]){const I=g.sizes[R];Number.isFinite(I)&&(S.sizes[R]=Math.max(70,Math.min(150,I)))}}return S};let u=p(s?.positions);if(s?.version===2&&s.modes){const g=window.matchMedia("(min-aspect-ratio: 135/100) and (min-width: 640px)").matches?"wide":"stacked",S=g==="wide"?"stacked":"wide",R=p(s.modes[S]),I=p(s.modes[g]);u={...R,...I,sizes:{...R.sizes,...I.sizes}}}let f=!1,m=null,h=null,d;const x=g=>{typeof r=="function"?r(g):parent.postMessage(g,t)};function b(g,S,R){const I=document.createElement("button");return I.type="button",I.className="game-sys-button no-select"+(R?" "+R:""),I.textContent=g,I.onclick=S,I}function k(){h&&(clearTimeout(h),h=null),L.dataset.confirm="0",L.textContent=e.resetLayout}function A(){x({type:"portfolio-arcade:layout",layout:{version:3,positions:p(u)}})}function M(g){f=!!g,k(),!f&&d&&(o.hasPointerCapture(d.id)&&o.releasePointerCapture(d.id),d=void 0),P.setAttribute("aria-expanded",String(f)),C.hidden=!f,N.hidden=!0,o.classList.toggle("arcade-editing",f),U()}const P=b("",()=>{f||(m=p(u),M(!0))},"arcade-layout-edit");P.title=e.editLayout,P.setAttribute("aria-label",e.editLayout),P.setAttribute("aria-expanded","false");const C=document.createElement("div");C.className="arcade-edit-bar",C.hidden=!0,C.setAttribute("role","region"),C.setAttribute("aria-label",e.editLayout);const F=b("✓ "+e.doneLayout,()=>{m=null,A(),M(!1)},"arcade-edit-done"),B=b(e.cancelLayout,()=>{m&&(u=p(m),U()),m=null,M(!1)},"arcade-edit-cancel"),v=document.createElement("span");v.className="arcade-edit-sep",v.setAttribute("aria-hidden","true");const L=b(e.resetLayout,()=>{if(L.dataset.confirm!=="1"){L.dataset.confirm="1",L.textContent=e.confirmResetLayout,h&&clearTimeout(h),h=setTimeout(k,3500);return}k(),u={},N.hidden=!0,U()},"arcade-edit-reset");L.dataset.confirm="0",C.append(F,B,v,L),n.append(P,C);const N=document.createElement("label");N.className="arcade-size-panel",N.hidden=!0;const D=document.createElement("span"),O=document.createElement("input");Object.assign(O,{type:"range",min:"70",max:"150",step:"5"});const G=document.createElement("output");N.append(D,O,G),o.append(N);let H;const K=g=>u.sizes?.[g]??100;function j(g){H=g;const S=g==="directions"?e.joystick:g.toUpperCase();D.textContent=S+" "+e.controlSize,O.setAttribute("aria-label",D.textContent),O.value=String(K(g)),G.value=O.value+"%",N.hidden=!1,N.style.top=n.getBoundingClientRect().bottom-o.getBoundingClientRect().top+10+"px"}O.addEventListener("input",()=>{k(),u.sizes??={},u.sizes[H]=O.valueAsNumber,G.value=O.value+"%",U()});const X=new Map;function Y(g,S){let R=null;for(const{circle:I}of c){const y=I.getBoundingClientRect(),T=y.width/2;if(!T)continue;const w=y.left+T,E=y.top+y.height/2,q=Math.hypot(w-g,E-S)-T;q<=Math.min(20,Math.max(10,T*.45))&&(!R||q<R.gap)&&(R={circle:I,cx:w,cy:E,gap:q})}return R}function W(g,S,R){S.circle.dispatchEvent(new PointerEvent(R,{bubbles:!0,pointerId:g.pointerId,pointerType:g.pointerType,clientX:S.cx,clientY:S.cy,buttons:g.buttons}))}o.addEventListener("pointerdown",g=>{if(f||g.button!==0||i.contains(g.target)||n.contains(g.target)||a.contains(g.target))return;const S=Y(g.clientX,g.clientY);S&&(g.preventDefault(),g.stopPropagation(),S.circle.setPointerCapture(g.pointerId),X.set(g.pointerId,S),W(g,S,"pointerdown"))},!0),o.addEventListener("pointermove",g=>{if(!X.get(g.pointerId)||!g.isTrusted)return;const R=Y(g.clientX,g.clientY);R&&(g.stopPropagation(),W(g,R,"pointermove"))},!0);for(const g of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(g,S=>{const R=X.get(S.pointerId);R&&(X.delete(S.pointerId),g!=="pointerup"&&W(S,R,"pointerup"))},!0);const $=o.querySelector(".game-embed");function U(){const g=K("directions")/100;a.style.scale=String(g),o.style.setProperty("--joy-scale",String(Math.max(1,g)));const S=z=>z.circle.r.baseVal.value*K(z.name)/100,R=Math.max(0,S(c[0])+S(c[1])-19);o.style.setProperty("--pad-scale",String(Math.max(1,g,(16+2*R+S(c[0])+S(c[1]))/40)));const I=o.getBoundingClientRect(),y=i.getScreenCTM()?.inverse();if(!y||!I.width||!I.height)return;const T=(z,J,re)=>Math.max(J,Math.min(re,z)),w=z=>new DOMPoint(I.left+z[0]*I.width,I.top+z[1]*I.height);c.forEach((z,J)=>{const re=u[z.name],ae=re&&w(re).matrixTransform(y),Fe=K(z.name)/100,se=S(z)+1,[qe,Ne]=l[J],ze=ae?ae.x:Math.max(se,Math.min(40-se,qe)),_e=ae?ae.y:T(Ne+(J?-R:R),I.top*y.d+y.f+se,I.bottom*y.d+y.f-se),ge=`translate(${ze} ${_e}) scale(${Fe}) translate(${-z.x} ${-z.y})`;z.circle.setAttribute("transform",ge),z.label.setAttribute("transform",ge)}),a.style.translate="";const E=a.getBoundingClientRect(),q=E.width/2;if(!u.directions)return;const _=w(u.directions);a.style.translate=`${_.x-E.left-q}px ${_.y-E.top-E.height/2}px`}o.addEventListener("pointerdown",g=>{if(!f||d||g.button!==0)return;const S=c.find(y=>g.target===y.circle||g.target===y.label),R=S?.circle??(a.contains(g.target)?a:null);if(!R)return;k(),g.preventDefault(),g.stopImmediatePropagation(),j(S?.name??"directions");const I=R.getBoundingClientRect();d={id:g.pointerId,name:S?.name??"directions",x:g.clientX-(I.left+I.width/2),y:g.clientY-(I.top+I.height/2)},o.setPointerCapture(d.id)},!0),o.addEventListener("pointermove",g=>{if(!f||g.pointerId!==d?.id)return;g.stopImmediatePropagation();const S=o.getBoundingClientRect();if(!S.width||!S.height)return;const R=Math.min(S.width,Math.max(0,g.clientX-d.x-S.left)),I=Math.min(S.height,Math.max(0,g.clientY-d.y-S.top));u[d.name]=[R/S.width,I/S.height],U()},!0);const Z=g=>{g.pointerId===d?.id&&(g.stopImmediatePropagation(),d=void 0)};o.addEventListener("pointerup",Z,!0),o.addEventListener("pointercancel",Z,!0),window.addEventListener("keydown",g=>{f&&(g.key==="Escape"?(g.preventDefault(),B.click()):g.key==="Enter"&&(g.preventDefault(),F.click()))}),$&&new ResizeObserver(U).observe($),document.addEventListener("fullscreenchange",U),window.addEventListener("resize",U),U(),s?.version===2&&A()}const De="arcade.boss-rush.touhou.",pe="stage.v1",Le="classic.best.v1",Pe="lifetime.v1",Ue="menu.return.v1",te=[pe,Le,Pe];for(let n=0;n<7;n++)te.push("stage.stats.v1."+n);for(let n=0;n<=10;n++)for(let e=0;e<4;e++)te.push("challenge.v1."+n+"."+e);function me(n,e){const t=n?.records;if(n?.game!=="boss-rush"||n.format!==1||!t||typeof t!="object"||Array.isArray(t)||!Object.keys(t).length)throw Error("format");for(const[s,r]of Object.entries(t)){if(!te.includes(s)||!Array.isArray(r)||!r.every(h=>Number.isInteger(h)&&h>=0&&h<=2147483647))throw Error("record");if(s!==pe){if(r.length!==(s===Pe?22:3))throw Error("length");if(s.startsWith("challenge.")&&r[1]>r[0])throw Error("wins");continue}const[o,i,a,c,l,p,u,f]=r,m=8+f;if(o!==1||i<2||a<1||l<=c||p!==1||![0,2,7].includes(u)||r.length<9||r.length>64||f<1||f>5||m>r.length||r.slice(8,m).some(h=>h>9)||(u===0?!e.canResumeRogue(r,m):r.length!==m))throw Error("checkpoint")}return t}function be(n){const e={};for(const s of te){const r=n.storedRecord("touhou."+s);r!==null&&(e[s]=r)}if(!Object.keys(e).length)return null;const t={game:"boss-rush",format:1,savedAt:new Date().toISOString(),records:e};return me(t,n),t}function Ge(n,e,t){const s=me(n,e),r=[];for(const a of[...te,Ue]){const c=De+a,l=t.getItem(c),p=Object.hasOwn(s,a)?JSON.stringify(s[a]):null;l!==p&&r.push({key:c,previous:l,value:p})}const o=(a,c)=>c===null?t.removeItem(a):t.setItem(a,c),i=[];try{for(const a of r)o(a.key,a.value),i.push(a)}catch(a){for(const c of i.reverse())o(c.key,c.previous);throw a}e.reloadImportedRecords()}function He(n,e,t,s){const r=n.closest("arcade-player"),o=r.querySelector("[data-save-controls]"),i=document.documentElement.lang.startsWith("zh"),a=(P,C)=>i?P:C,c=document.createElement("button");c.type="button",c.dataset.saves="",c.textContent=a("存档","Saves"),c.setAttribute("aria-haspopup","dialog"),o.append(c);const l=document.createElement("dialog");l.className="boss-saves",l.setAttribute("aria-labelledby","boss-save-title"),l.innerHTML=`
    <header><h2 id="boss-save-title">${a("游戏存档","Game saves")}</h2>
    <button type="button" data-close aria-label="${a("关闭","Close")}">×</button></header>
    <p data-summary></p>
    <p>${a("仅保存在这个浏览器。导出包含最近的关卡起点、最高分和统计记录，不包含当前战斗画面。","Stored in this browser. Backups include the latest stage checkpoint, high score and records. Live combat is not saved.")}</p>
    <div class="save-actions"><button type="button" data-export>${a("导出存档","Export save")}</button>
    <button type="button" data-import>${a("导入存档","Import save")}</button></div>
    <input type="file" accept=".json,application/json" hidden>
    <p data-message role="status"></p>
    <button type="button" data-apply hidden>${a("确认覆盖并重启游戏","Replace saves and restart")}</button>`,r.append(l);const p=P=>l.querySelector(P),u=p("input"),f=p("[data-apply]"),m=p("[data-export]");let h,d,x=0;const b=P=>{if(!P)return a("本机暂无存档","No local save yet");const C=P.records[pe],F=C?{0:a("肉鸽","Rogue"),2:a("首领","Boss"),7:a("经典","Classic")}[C[6]]:"";return(C?F+a(" · 第 "+C[1]+" 关"," · Stage "+C[1]):a("仅有记录","Records only"))+a("　经典最高分 "," · Classic best ")+(P.records[Le]?.[0]??0)},k=P=>{p("[data-message]").textContent=P};function A(){x++,u.value="",d=null,f.hidden=!0,k("")}c.onclick=()=>{A(),h=e.isPaused(),e.clearAllInputs(),e.setPaused(!0);try{const P=be(e);p("[data-summary]").textContent=b(P),m.disabled=!P}catch{p("[data-summary]").textContent=a("本机存档异常，无法导出。","Local records cannot be exported."),m.disabled=!0}l.showModal()},p("[data-close]").onclick=()=>l.close(),l.onclose=()=>{A(),e.clearAllInputs(),e.setPaused(h),c.focus()},m.onclick=()=>{try{const P=be(e);if(!P)throw Error("empty");const C=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:"application/json"})),F=document.createElement("a");F.href=C,F.download="Boss-Rush-"+P.savedAt.slice(0,19).replaceAll(":","-")+".json",F.click(),setTimeout(()=>URL.revokeObjectURL(C),3e4)}catch{k(a("导出失败，请检查本机记录。","Export failed. Check local records."))}},p("[data-import]").onclick=()=>{A(),u.click()},u.onchange=async()=>{const P=u.files[0],C=++x;if(P)try{if(P.size>65536)throw Error("size");const F=JSON.parse(await P.text());if(C!==x||!l.open)return;me(F,e),d=F,k(a("文件内容　","File · ")+b(F)+`
`+a("将替换本机全部游戏记录并结束当前对局。建议先导出原存档。","This replaces all local Boss Rush records and ends this run. Export your current save first.")),f.hidden=!1}catch{if(C!==x)return;A(),k(a("文件无效或版本不兼容。本机存档未改动。","Invalid or incompatible save. Nothing was changed."))}},f.onclick=()=>{if(d)try{Ge(d,e,window.localStorage),h=!1,s(),l.close()}catch{k(a("导入失败，请检查浏览器存储权限和剩余空间。","Import failed. Check browser storage permissions and space."))}};const M=()=>{l.onclose=null,l.remove(),c.remove()};return t.addEventListener("abort",M,{once:!0}),M}const ye=30,ve=256*1024*1024,Ke=["video/webm;codecs=vp8,opus","video/webm","video/mp4"];function We(n,e,t){if(!window.MediaRecorder||typeof n.captureStream!="function")return null;const s=n.closest("arcade-player")?.querySelector("[data-recording-controls]");if(!s)return null;const r=document.documentElement.lang.startsWith("zh"),o=r?"录制":"Record",i=r?"停止录制并下载视频":"Stop recording and download",a=document.createElement("button");a.type="button",a.dataset.recording="idle",a.textContent=o,s.append(a);let c,l=!1;function p(m){cancelAnimationFrame(m.frame),m.video?.getTracks().forEach(h=>h.stop()),m.audio?.release()}function u(m,h){if(c!==m||(c=null,p(m),a.disabled=!1,a.dataset.recording="idle",a.textContent=o,a.removeAttribute("aria-label"),a.removeAttribute("title"),l))return;if(h||!m.size){t(r?"录制失败，请重试。":"Recording failed. Try again.");return}m.size>=ve&&t(r?"视频达到 256 MB，已保存这一段。":"Video reached 256 MB. This clip was saved.");const d=m.recorder.mimeType||m.chunks[0].type||"video/webm",x=URL.createObjectURL(new Blob(m.chunks,{type:d})),b=document.createElement("a");b.href=x;const k=d.startsWith("video/mp4")?"mp4":"webm",A=new Date().toISOString().replace(/[:.]/g,"-");b.download="boss-rush-"+A+"."+k,document.body.append(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(x),3e4)}function f(m){m.recorder?.state!=="inactive"&&(a.disabled=!0,cancelAnimationFrame(m.frame),m.recorder?.stop())}return a.addEventListener("click",()=>{if(c){f(c),n.focus();return}t("");const m=c={frame:0,size:0,chunks:[]};try{let C=function(F){F>=M&&(d.drawImage(n,0,0,h.width,h.height),M=F+1e3/ye-1);const B=Math.floor((F-A)/1e3);B!==P&&(P=B,a.textContent="● "+Math.floor(B/60)+":"+String(B%60).padStart(2,"0")),m.frame=requestAnimationFrame(C)};const h=document.createElement("canvas");h.width=n.width*4,h.height=n.height*4;const d=h.getContext("2d");d.imageSmoothingEnabled=!1,d.drawImage(n,0,0,h.width,h.height),m.video=h.captureStream(ye),m.audio=e.captureOutput();const x=new MediaStream([...m.video.getVideoTracks(),...m.audio?.stream.getAudioTracks()??[]]),b=Ke.find(F=>MediaRecorder.isTypeSupported(F)),k=m.recorder=new MediaRecorder(x,{...b?{mimeType:b}:{},videoBitsPerSecond:25e5});k.addEventListener("dataavailable",({data:F})=>{c!==m||!F.size||(m.chunks.push(F),m.size+=F.size,m.size>=ve&&f(m))}),k.addEventListener("stop",()=>u(m,!1),{once:!0}),k.addEventListener("error",()=>u(m,!0),{once:!0}),k.start(1e3),a.dataset.recording="active",a.setAttribute("aria-label",i),a.title=i,a.textContent="● 0:00";const A=performance.now();let M=A,P=0;m.frame=requestAnimationFrame(C)}catch{u(m,!0)}n.focus()}),()=>{if(l=!0,a.remove(),c){const m=c;c=null,f(m),p(m)}}}const Xe=`.arcade-native-wrap {\r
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
`,Je=new Uint32Array([4278190080,4294967295,4280361471,4291073023,4281696767,4278843135,4288912420,4283620472,4289543936,4294963847,4291047054,4288644004,4285284444,4291087845,4282205841,4278190080]),ie="20000000000000002100001700000000220000030003000023000a1f0a1f0a0024000a17151d0a00250013090412190026000a15150a100027000003000000002800000e11000000290000110e0000002a00000a040a00002b0000040e0400002c000010080000002d000004040400002e000008000000002f0010080402010030000e11110e0000310000121f100000320019151512000033000911150b000034000c0a091f080035001715151509003600081416150800370011090503010038000a1515150a00390002150d0502003a00000a000000003b0000100a0000003c0000040a1100003d00000a0a0a00003e0000110a0400003f0002011505020040000e1115090e0041001e05051e000042001f15150a000043000e111111000044001f11110e000045001f151511000046001f050501000047000e1111150c0048001f04041f00004900111f110000004a000911110f01004b001f040a1100004c001f10101000004d001f0204021f004e001f0204081f004f000e11110e000050001f0505020000510006091916000052001f05050a10005300121515090000540001011f01010055000f10100f0000560007081008070057001f0804081f0058001b04041b0000590001021c0201005a001915131100005b00001f111100005c000102040810005d000011111f00005e000002010200005f00101010101000600000010200000061000c12121e100062001f141408000063000c121212000064000814141f000065000e15151200006600041e0501000067000215150f000068001f04041800006900001d000000006a000010100d00006b001f040a1000006c00000f101000006d001e0204021e006e001e02021c00006f000c12120c000070001e0a0a0400007100040a0a1e000072001c0202020000730010140a0200007400000f1414100075000e10101e1000760006081008060077001e1008101e007800120c0c12000079001214080402007a00121a161200007b0000041f1100007c00001f000000007d00111f040000007e00000404080800d3000c1213130c00f3000c12130d000004010e05051e100005010609191f080006010c121313120007010c121313000018010f0b1b19000019010e151d1a000041011f14121000004201100f1412000043011f0205081f0044011e03031c00005a0110140b0302005b0110140b0300007901121a171300007a01121a171300007b01121b171200007c01121b17120000",Ce=new Map;for(let n=0;n+15<ie.length;n+=16){const e=parseInt(ie.slice(n,n+2),16),t=parseInt(ie.slice(n+2,n+4),16),s=e|t<<8,r=new Uint8Array(6);for(let o=0;o<6;o++)r[o]=parseInt(ie.slice(n+4+o*2,n+6+o*2),16);Ce.set(s,r)}const he={charWidth:6,charHeight:5,glyphs:Ce};class ne{width;height;data;constructor(e,t,s){this.width=Math.max(0,e|0),this.height=Math.max(0,t|0),this.data=s??new Uint8Array(this.width*this.height)}setPixel(e,t,s){e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height&&(this.data[e+t*this.width]=s&15)}getPixel(e,t){return e|=0,t|=0,e>=0&&e<this.width&&t>=0&&t<this.height?this.data[e+t*this.width]:0}fill(e){this.data.fill(e&15)}fillRect(e,t,s,r,o){if(e|=0,t|=0,s|=0,r|=0,s<=0||r<=0||e>=this.width||t>=this.height||e+s<=0||t+r<=0)return;let i=e+s-1,a=t+r-1;e<0&&(e=0),t<0&&(t=0),i>=this.width&&(i=this.width-1),a>=this.height&&(a=this.height-1);const c=i-e+1;let l=a-t+1,p=e+t*this.width;const u=o&15;for(;l-- >0;)this.data.fill(u,p,p+c),p+=this.width}drawRect(e,t,s,r,o){e|=0,t|=0,s|=0,r|=0,!(s<=0||r<=0)&&(this.fillRect(e,t,s,1,o),r>1&&(this.fillRect(e,t+r-1,s,1,o),r>2&&(this.fillRect(e,t+1,1,r-2,o),s>1&&this.fillRect(e+s-1,t+1,1,r-2,o))))}drawLine(e,t,s,r,o){e|=0,t|=0,s|=0,r|=0;const i=o&15,a=Math.abs(s-e),c=e<s?1:-1,l=-Math.abs(r-t),p=t<r?1:-1;let u=a+l;const f=this.width,m=this.height,h=this.data;for(;e>=0&&e<f&&t>=0&&t<m&&(h[e+t*f]=i),!(e===s&&t===r);){const d=u<<1;d>=l&&(u+=l,e+=c),d<=a&&(u+=a,t+=p)}}drawImage(e,t,s){this.blitCore(e,t,s,!0,!1)}drawTransparentImage(e,t,s){this.blitCore(e,t,s,!1,!1)}overlapsWith(e,t,s){return this.blitCore(e,t,s,!1,!0)}blitCore(e,t,s,r,o){if(!e)return!1;t|=0,s|=0;const i=e.width,a=e.height,c=this.width,l=this.height;if(t+i<=0||t>=c||s+a<=0||s>=l)return!1;const p=t<0?-t:0,u=t+i>c?c-t:i,f=s<0?-s:0,m=s+a>l?l-s:a,h=u-p;if(h<=0||m<=f)return!1;const d=e.data,x=this.data;for(let b=f;b<m;b++){let k=b*i+p,A=(s+b)*c+(t+p);if(o){for(let M=0;M<h;M++,k++,A++)if(d[k]&&x[A])return!0}else if(r)x.set(d.subarray(k,k+h),A);else for(let M=0;M<h;M++,k++,A++){const P=d[k];P&&(x[A]=P)}}return!1}clone(){return new ne(this.width,this.height,new Uint8Array(this.data))}print(e,t,s,r=1,o=he){t|=0,s|=0;const i=(r||1)&15,a=t,c=this.width,l=this.height,p=this.data,u=String(e??"");for(let f=0;f<u.length;f++){const m=u.charCodeAt(f);if(m===10){s+=o.charHeight+2,t=a;continue}if(m<32)continue;const h=o.glyphs.get(m);if(h)for(let d=0;d<h.length;d++){const x=t+d;if(x<0||x>=c)continue;const b=h[d];if(b){for(let k=0;k<o.charHeight;k++)if(b&1<<k){const A=s+k;A>=0&&A<l&&(p[x+A*c]=i)}}}t+=o.charWidth}}printCenter(e,t,s=1,r=he){const o=String(e??""),i=o.length*r.charWidth;this.print(o,(this.width-i)/2,t,s,r)}}function we(n,e){return new ne(n,e)}const xe=new WeakMap;function Ye(n,...e){if(e.length===0){const a=xe.get(n);if(a)return a.clone()}let t=n[0];for(let a=0;a<e.length;a++)t+=String(e[a])+n[a+1];const s=[];for(const a of t.split(/\r?\n/)){const c=a.trim();if(!c)continue;const l=[];for(let p=0;p<c.length;p++){const u=c[p];if(!(u===" "||u==="	"))if(u===".")l.push(0);else{const f=parseInt(u,16);l.push(Number.isNaN(f)?0:f&15)}}l.length>0&&s.push(l)}const r=s.length,o=s.reduce((a,c)=>Math.max(a,c.length),0),i=new ne(o,r);for(let a=0;a<r;a++){const c=s[a],l=a*o;for(let p=0;p<c.length;p++)i.data[l+p]=c[p]}return e.length===0?(xe.set(n,i),i.clone()):i}function $e(n,...e){let t=n[0];for(let i=0;i<e.length;i++)t+=String(e[i])+n[i+1];const s=t.replace(/\s+/g,""),r=s.length>>1,o=new Uint8Array(r);for(let i=0;i<r;i++)o[i]=parseInt(s.slice(i*2,i*2+2),16)||0;return o}var Q=(n=>(n[n.Sine=0]="Sine",n[n.Sawtooth=1]="Sawtooth",n[n.Triangle=2]="Triangle",n[n.Square=3]="Square",n[n.Noise=4]="Noise",n))(Q||{}),ce=(n=>(n[n.Linear=0]="Linear",n[n.Curve=1]="Curve",n[n.Logarithmic=2]="Logarithmic",n))(ce||{}),ee=(n=>(n[n.None=0]="None",n[n.Vibrato=1]="Vibrato",n[n.Tremolo=2]="Tremolo",n[n.Warble=3]="Warble",n))(ee||{}),Re=(n=>(n[n.UntilDone=0]="UntilDone",n[n.InBackground=1]="InBackground",n[n.LoopingInBackground=2]="LoopingInBackground",n))(Re||{});const Ze=[31,33,35,37,39,41,44,46,49,52,55,58,62,65,69,73,78,82,87,92,98,104,110,117,123,131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988,1047,1109,1175,1245,1319,1397,1480,1568,1661,1760,1865,1976,2093,2217,2349,2489,2637,2794,2960,3136,3322,3520,3729,3951,4186,4435,4699,4978,5274,5588,5920,6272,6645,7040,7459,7902];function V(n,e){return n[e]|n[e+1]<<8}function Qe(n,e){return{waveform:n[e],ampEnvelope:{attack:V(n,e+1),decay:V(n,e+3),sustain:V(n,e+5),release:V(n,e+7),amplitude:V(n,e+9)},pitchEnvelope:{attack:V(n,e+11),decay:V(n,e+13),sustain:V(n,e+15),release:V(n,e+17),amplitude:V(n,e+19)},ampLFO:{frequency:n[e+21],amplitude:V(n,e+22)},pitchLFO:{frequency:n[e+24],amplitude:V(n,e+25)},octave:n[e+27]}}function et(n,e){const t=[],s=n[e];for(let r=0;r<s;r++){const o=e+5+7*r;t.push({waveform:n[o],frequency:V(n,o+1),volume:V(n,o+3),duration:V(n,o+5)})}return{startFrequency:V(n,e+1),startVolume:V(n,e+3),steps:t}}function ke(n,e,t,s){const r=[],o=n[e+4];for(let i=0;i<o;i++){const a=n[e+5+i];r.push({note:s?a:(63&a)+12*(t-2)})}return{startTick:V(n,e),endTick:V(n,e+2),notes:r}}function tt(n,e){if(n[e+1]){const t={id:n[e],instrument:{waveform:0,octave:4,ampEnvelope:{attack:0,decay:0,sustain:0,release:0,amplitude:0}},notes:[],drums:[]},s=V(n,e+2);let r=e+4;for(;r<e+4+s;){const a=et(n,r);t.drums.push(a),r+=5+7*a.steps.length}const o=V(n,r);r+=2;const i=e+4+s+o;for(;r<i;){const a=ke(n,r,0,!0);t.notes.push(a),r+=5+a.notes.length}return[t,r]}else{const t=Qe(n,e+4),s={id:n[e],instrument:t,notes:[]},r=e+4+V(n,e+2),o=V(n,r);let i=r+2;const a=i+o;for(;i<a;){const c=ke(n,i,t.octave,!1);s.notes.push(c),i+=5+c.notes.length}return[s,i]}}function Se(n){const e={beatsPerMinute:V(n,1)||120,beatsPerMeasure:n[3]||4,ticksPerBeat:n[4]||4,measures:n[5]||1,tracks:[]},t=n[6];let s=7;for(let o=0;o<t;o++){const[i,a]=tt(n,s);e.tracks.push(i),s=a}const r=new Set;for(;s<n.length;){const o=n[s],i=e.tracks.find(a=>a.id===o&&!r.has(a))||e.tracks.find(a=>a.id===o);if(!i)break;r.add(i);for(let a=0;a<i.notes.length;a++)i.notes[a].velocity=n[s+a+1];s+=i.notes.length+1}return e}function fe(n,e,t){if(e>t){const s=fe(n,t,t),r=e-t;return r>n.release?0:n.release>0?s-s/n.release*r:0}if(e<n.attack)return n.attack>0?n.amplitude/n.attack*e:n.amplitude;if(e<n.attack+n.decay){const s=n.sustain/1024*n.amplitude;return n.decay>0?n.amplitude-(n.amplitude-s)/n.decay*(e-n.attack):s}return n.sustain/1024*n.amplitude}function Ie(n,e){return Math.cos(e/1e3*n.frequency*2*Math.PI)*n.amplitude}function Ae(n,e,t,s){let r=0;return n.ampEnvelope.amplitude&&(r+=fe(n.ampEnvelope,t,e)),n.ampLFO?.amplitude&&(r+=Ie(n.ampLFO,t)),Math.max(0,Math.min(r,n.ampEnvelope.amplitude))/1024*s|0}function Me(n,e,t,s){let r=0;return n.pitchEnvelope?.amplitude&&(r+=fe(n.pitchEnvelope,s,t)),n.pitchLFO?.amplitude&&(r+=Ie(n.pitchLFO,s)),Math.max(e+r,0)|0}function oe(n,e,t,s){const r=n.attack+n.decay;return e<n.attack?n.attack:e<r&&r<t?r:e<t?t:e<t+n.release?Math.min(s,t+n.release):s}function nt(n,e,t,s=100){const r=t+n.ampEnvelope.release;if(r<=0)return[];const o=n.ampLFO?.amplitude?Math.max(500/n.ampLFO.frequency,50):50,i=n.pitchLFO?.amplitude?Math.max(500/n.pitchLFO.frequency,50):50,a=[0];let c=n.ampEnvelope.attack,l=n.pitchEnvelope?.amplitude?n.pitchEnvelope.attack:r,p=n.pitchLFO?.amplitude?i:r,u=n.ampLFO?.amplitude?o:r,f=0;for(;f<r&&(c<=l&&c<=p&&c<=u?(f=c,a.push(c),c=oe(n.ampEnvelope,f,t,r)):l<=p&&l<=u&&l<r?(f=l,a.push(l),l=n.pitchEnvelope?oe(n.pitchEnvelope,f,t,r):r):p<=u&&p<r?(f=p,a.push(p),p+=i):u<r?(f=u,a.push(u),u+=o):f<t?(f=t,a.push(t)):(f=r,a.push(r)),!(f>=r));){for(;c<=f&&c<r;)c=oe(n.ampEnvelope,f,t,r);for(;l<=f&&l<r&&n.pitchEnvelope;)l=oe(n.pitchEnvelope,f,t,r);for(;u<=f;)u+=o;for(;p<=f;)p+=i}const m=[];let h=Ae(n,t,0,s),d=Me(n,e,t,0),x=0;for(let b=1;b<a.length;b++){const k=a[b];if(k-x<5)continue;const A=Ae(n,t,k,s),M=Me(n,e,t,k);m.push({waveform:n.waveform,startFreq:d,endFreq:M,durationMs:k-x,startVol:255*h>>6,endVol:255*A>>6}),h=A,d=M,x=k}return h>0&&m.push({waveform:n.waveform,startFreq:d,endFreq:d,durationMs:10,startVol:255*h>>6,endVol:0}),m}function rt(n,e=100){if(!n.steps.length)return[];const t=a=>a/1024*e|0,s=[];let r=n.startVolume,o=n.startFrequency;for(const a of n.steps)a.duration>0&&s.push({waveform:a.waveform,startFreq:o,endFreq:a.frequency,durationMs:a.duration,startVol:255*t(r)>>6,endVol:255*t(a.volume)>>6}),r=a.volume,o=a.frequency;const i=n.steps[n.steps.length-1].waveform;return s.push({waveform:i,startFreq:o,endFreq:o,durationMs:10,startVol:255*t(r)>>6,endVol:0}),s}const at={1:"triangle",2:"sawtooth",3:"sine"},st={0:3,1:2,2:1,3:15,4:18};function le(n){return Math.max(20,Math.min(18e3,n||220))}class it{ctx=null;masterGain=null;lfsrNoiseBuf=null;whiteNoiseBuf=null;pulseBufs=new Map;cycleBufs=new Map;hostVolume=.8;hostMuted=!1;hostPaused=!1;musicVolume=1;activeSongTimer=null;activeNodes=new Set;songGeneration=0;songNodes=new Set;api={PlaybackMode:Re,createSong:e=>({kind:"song",buf:e,song:Se(e)}),sequencer:{_SimulatorSequencer:this.makeSimulatorSequencer(),_stopAllSongs:()=>this.stopSongs()},playInstructions:(e,t)=>{const s=this.ensureContext();if(!s||s.state!=="running"||this.hostPaused||this.hostMuted)return;const r=new DataView(t.buffer,t.byteOffset,t.byteLength),o=[];for(let i=0;i+12<=r.byteLength;i+=12)o.push({waveform:r.getUint8(i),startFreq:r.getUint16(i+2,!0),durationMs:r.getUint16(i+4,!0),startVol:r.getUint16(i+6,!0),endVol:r.getUint16(i+8,!0),endFreq:r.getUint16(i+10,!0)});this.scheduleInstructions(o,s.currentTime+Math.max(0,e)/1e3+.004,!1,!0)},soundToInstructionBuffer:(e,t,s,r,o,i,a,c)=>{const l=this.renderSfx({kind:"sfx",wave:e,startFreq:t,endFreq:s,startVol:r,endVol:o,durationMs:i,effect:a,curve:c}),p=new Uint8Array(l.length*12),u=new DataView(p.buffer);return l.forEach((f,m)=>{const h=m*12;u.setUint8(h,f.waveform),u.setUint16(h+2,f.startFreq,!0),u.setUint16(h+4,Math.max(1,Math.round(f.durationMs)),!0),u.setUint16(h+6,f.startVol,!0),u.setUint16(h+8,f.endVol,!0),u.setUint16(h+10,f.endFreq,!0)}),p},createSoundEffect:(e,t,s,r,o,i,a=0,c=0)=>({kind:"sfx",wave:e,startFreq:t,endFreq:s,startVol:r,endVol:o,durationMs:i,effect:a,curve:c}),setVolume:e=>{this.musicVolume=Math.max(0,Math.min(1,(Number(e)||0)/255))},stopAllSounds:()=>{this.stopAll()},play:(e,t=1)=>{if(e){if(e.kind==="sfx"){const s=this.playSfx(e);return t===0?new Promise(r=>setTimeout(r,s)):void 0}if(e.kind==="song")return this.playSong(e.song,t)}}};makeSimulatorSequencer(){const e=this;return class{play(s,r){e.playSong(Se(s),r?2:1)}setVolume(s){e.api.setVolume(s)}}}setHostAudio(e,t){typeof e=="number"&&Number.isFinite(e)&&(this.hostVolume=Math.max(0,Math.min(1,e))),this.hostMuted=!!t,this.syncGain()}setPaused(e){this.hostPaused=!!e,this.ctx&&(this.hostPaused?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):!this.hostMuted&&this.hostVolume>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}startAudio(e){!this.ctx&&e?this.ensureContext(e):e&&e.close().catch(()=>{}),this.resumeOnGesture()}captureOutput(){const e=this.ensureContext(),t=this.masterGain;if(!e||!t||typeof e.createMediaStreamDestination!="function")return null;const s=e.createMediaStreamDestination();return t.connect(s),{stream:s.stream,release:()=>{t.disconnect(s);for(const r of s.stream.getTracks())r.stop()}}}resumeOnGesture(){const e=this.ensureContext();e&&!this.hostPaused&&!this.hostMuted&&this.hostVolume>0&&e.state==="suspended"&&e.resume().catch(()=>{})}stopSongs(){this.songGeneration++,this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);for(const e of this.songNodes){try{e.stop?.()}catch{}try{e.disconnect()}catch{}this.activeNodes.delete(e)}this.songNodes.clear()}stopAll(){this.stopSongs();for(const e of this.activeNodes){try{e.stop?.()}catch{}try{e.disconnect()}catch{}}this.activeNodes.clear()}dispose(){this.stopAll(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.lfsrNoiseBuf=null,this.whiteNoiseBuf=null,this.pulseBufs.clear(),this.cycleBufs.clear())}effectiveGain(){return this.hostMuted?0:this.hostVolume}syncGain(){if(!this.ctx||!this.masterGain)return;const e=this.effectiveGain();this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.015),!this.hostPaused&&e>0&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}ensureContext(e){return typeof AudioContext>"u"?null:(this.ctx||(this.ctx=e??new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain(),this.masterGain.connect(this.ctx.destination)),this.ctx)}getLfsrNoiseBuffer(e){if(!this.lfsrNoiseBuf){const s=e.createBuffer(1,131072,e.sampleRate),r=s.getChannelData(0);let o=251771520;for(let i=0;i<131072;i+=4)o^=o<<13,o^=o>>17,o^=o<<5,o&32768?(r[i]=1,r[i+1]=1,r[i+2]=-1,r[i+3]=-1):(r[i]=0,r[i+1]=0,r[i+2]=0,r[i+3]=0);this.lfsrNoiseBuf=s}return this.lfsrNoiseBuf}getWhiteNoiseBuffer(e){if(!this.whiteNoiseBuf){const s=e.createBuffer(1,1e5,e.sampleRate),r=s.getChannelData(0);let o=251771520;for(let i=0;i<1e5;i++)o^=o<<13,o^=o>>17,o^=o<<5,r[i]=(o&1023)/512-1;this.whiteNoiseBuf=s}return this.whiteNoiseBuf}getPulseBuffer(e,t){let s=this.pulseBufs.get(t);if(!s){s=e.createBuffer(1,1024,e.sampleRate);const o=s.getChannelData(0),i=t/100*1024;for(let a=0;a<1024;a++)o[a]=a<i?1:-1;this.pulseBufs.set(t,s)}return s}getCycleBuffer(e,t){let s=this.cycleBufs.get(t);if(!s){s=e.createBuffer(1,1024,e.sampleRate);const o=s.getChannelData(0),i=[770763591,3356908179],c=[15,31,63][t-4]??15;for(let l=0;l<1024;l+=4){const p=l>>2&c;!!(i[p>>5]&1<<(31&p))?(o[l]=1,o[l+1]=1,o[l+2]=-1,o[l+3]=-1):(o[l]=0,o[l+1]=0,o[l+2]=0,o[l+3]=0)}this.cycleBufs.set(t,s)}return s}createMakeCodeSource(e,t,s){const r=at[t];if(r){const a=e.createOscillator();return a.type=r,a.frequency.value=le(s),a}let o=null;if(t===4?o=this.getLfsrNoiseBuffer(e):t===5?o=this.getWhiteNoiseBuffer(e):t>=11&&t<=15?o=this.getPulseBuffer(e,10*(t-10)):t>=16&&t<=18&&(o=this.getCycleBuffer(e,t-16+4)),!o)return null;const i=e.createBufferSource();return i.buffer=o,i.loop=!0,t===4||t>=16&&t<=18?i.playbackRate.value=Math.max(.01,s/(e.sampleRate/4)):t!==5&&(i.playbackRate.value=Math.max(.01,s/(e.sampleRate/1024))),i}scheduleInstructions(e,t,s=!1,r=!1){const o=this.ctx,i=this.masterGain;if(!o||!i||!e.length||this.activeNodes.size>48)return;const a=new Map,c=new Map;let l=t,p=0;for(let f=0;f<e.length;f++){const m=e[f],h=m.durationMs/1e3,d=m.waveform;if(d===0||h<=0){l+=h;continue}const x=d>=11&&d<=15,b=M=>Math.max(0,M/1024/4*(x?.5:1)*(r?1:this.musicVolume));let k=a.get(d),A=c.get(d);if(!k||!A){const M=this.createMakeCodeSource(o,d,m.startFreq);if(!M){l+=h;continue}k=M,A=o.createGain(),A.gain.value=0,k.connect(A),A.connect(i),k.start(t),a.set(d,k),c.set(d,A)}if(p&&p!==d&&c.get(p)?.gain.setTargetAtTime(0,l,.015),k instanceof OscillatorNode)k.frequency.setValueAtTime(le(m.startFreq),l),k.frequency.linearRampToValueAtTime(le(m.endFreq),l+h);else if(d===4||d>=16&&d<=18){const M=o.sampleRate/4;k.playbackRate.setValueAtTime(Math.max(.01,m.startFreq/M),l),k.playbackRate.linearRampToValueAtTime(Math.max(.01,m.endFreq/M),l+h)}else if(d!==5){const M=o.sampleRate/1024;k.playbackRate.setValueAtTime(Math.max(.01,m.startFreq/M),l),k.playbackRate.linearRampToValueAtTime(Math.max(.01,m.endFreq/M),l+h)}A.gain.setValueAtTime(b(m.startVol),l),A.gain.linearRampToValueAtTime(b(m.endVol),l+h),p=d,l+=h}const u=l+.03;for(const[f,m]of a){const h=c.get(f);h.gain.setTargetAtTime(0,l,.01),this.activeNodes.add(m),s&&this.songNodes.add(m),m.onended=()=>{this.activeNodes.delete(m),this.songNodes.delete(m);try{m.disconnect()}catch{}try{h.disconnect()}catch{}};try{m.stop(u)}catch{}}}renderSfx(e){const t=Math.max(10,e.durationMs||80),s=st[e.wave]??3,r=e.effect===0&&e.curve===0?1:Math.max(4,Math.min(20,Math.round(t/15))),o=[],i=t/r;for(let a=0;a<r;a++){const c=a/r,l=(a+1)/r,p=b=>e.curve===1?Math.sin(b*(Math.PI/2)):e.curve===2?Math.log(1+9*b)/Math.log(10):b,u=b=>e.startFreq+(e.endFreq-e.startFreq)*p(b),f=b=>e.startVol+(e.endVol-e.startVol)*b;let m=u(c),h=u(l),d=f(c),x=f(l);if(e.effect===1||e.effect===3){const b=e.effect===3?.14:.06;m*=1+Math.sin(c*Math.PI*6)*b,h*=1+Math.sin(l*Math.PI*6)*b}e.effect===2&&(d*=.65+.35*Math.cos(c*Math.PI*6),x*=.65+.35*Math.cos(l*Math.PI*6)),o.push({waveform:s,startFreq:m,endFreq:h,durationMs:i,startVol:d,endVol:x})}return o}playSfx(e){const t=Math.max(10,e.durationMs||80),s=this.ensureContext();return s?.state==="running"&&!this.hostMuted&&this.hostVolume>0&&this.scheduleInstructions(this.renderSfx(e),s.currentTime+.004),t}playSong(e,t){this.stopSongs();const s=this.ensureContext();if(!s||!this.masterGain)return;const r=this.songGeneration,o=t===2,i=6e4/(e.beatsPerMinute||120)/(e.ticksPerBeat||4),a=Math.max(1,e.measures*e.beatsPerMeasure*e.ticksPerBeat),c=new Array(e.tracks.length).fill(0);let l=0,p=s.currentTime+.02;const u=()=>{if(r!==this.songGeneration||!this.ctx||!this.masterGain)return;if(this.ctx.state!=="running"||this.hostPaused){p=this.ctx.currentTime+.03;return}const f=this.ctx.currentTime+.14;for(;p<f;){for(let m=0;m<e.tracks.length;m++){const h=e.tracks[m],d=h.notes;let x=c[m];for(;x<d.length&&d[x].startTick<l;)x++;for(;x<d.length&&d[x].startTick===l;){const b=d[x],k=(b.velocity??128)/128,A=Math.max(20,(b.endTick-b.startTick)*i),M=100*k;for(const P of b.notes)if(h.drums){const C=h.drums[P.note];C&&this.scheduleInstructions(rt(C,M),p,!0)}else{const C=Ze[P.note]??440;this.scheduleInstructions(nt(h.instrument,C,A,M),p,!0)}x++}c[m]=x}if(l++,p+=i/1e3,l>=a)if(o)l=0,c.fill(0);else{this.activeSongTimer!==null&&(clearInterval(this.activeSongTimer),this.activeSongTimer=null);return}}};if(this.activeSongTimer=window.setInterval(u,40),u(),t===0)return new Promise(f=>setTimeout(f,a*i))}}class Be{isResetAbort=!0}function ot(){const n=Array.prototype;n.removeAt||Object.defineProperty(Array.prototype,"removeAt",{value:function(t){if(t>=0&&t<this.length)return this.splice(t,1)[0]},configurable:!0,writable:!0}),n.get||Object.defineProperty(Array.prototype,"get",{value:function(t){return this[t]},configurable:!0,writable:!0})}class de{x=80;y=60;vx=0;vy=0;ax=0;ay=0;z=0;scale=1;lifespan=0;data={};_image;_kind;_flags=0;_destroyed=!1;rt;constructor(e,t,s){this.rt=e,this._image=t,this._kind=s}get image(){return this._image}set image(e){this._image=e}get width(){return this._image?this._image.width:0}get height(){return this._image?this._image.height:0}get left(){return this.x-this.width/2}set left(e){this.x=e+this.width/2}get right(){return this.x+this.width/2}set right(e){this.x=e-this.width/2}get top(){return this.y-this.height/2}set top(e){this.y=e+this.height/2}get bottom(){return this.y+this.height/2}set bottom(e){this.y=e-this.height/2}get flags(){return this._flags}setPosition(e,t){this.x=e,this.y=t}setVelocity(e,t){this.vx=e,this.vy=t}setImage(e){this._image=e}setFlag(e,t){t?this._flags|=e:this._flags&=~e}hasFlag(e){return(this._flags&e)!==0}setStayInScreen(e){this.setFlag(16,e)}kind(){return this._kind}setKind(e){this._kind=e}overlapsWith(e){if(!e||this._destroyed||e.isDestroyed()||!this._image||!e._image||this===e)return!1;const t=Math.trunc(e.left-this.left),s=Math.trunc(e.top-this.top);return this._image.overlapsWith(e._image,t,s)}startEffect(e,t=500){this.rt.spawnEffect(this,e,t)}isDestroyed(){return this._destroyed}destroy(e,t=250){this._destroyed||(e&&this.rt.spawnEffect(this,e,t),this._destroyed=!0,this.rt.handleSpriteDestroyed(this))}}class ct{screen=we(160,120);audio=new it;canvas;ctx;frameImg;frameU32;factory=null;generation=0;paused=!1;disposed=!1;runtimeMs=0;bgColor=15;camX=0;camY=0;shakeAmp=0;shakeRemainMs=0;allSprites=[];particles=[];pendingPauses=[];updateHandlers=[];paintHandlers=[];createdHandlers=new Map;destroyedHandlers=new Map;overlapHandlers=[];controlledSprites=[];bulletBatch;nextKindId=10;spriteKindObj={};keyState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};virtualState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};gamepadState={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};prevPressed={A:!1,B:!1,up:!1,down:!1,left:!1,right:!1};buttonListeners={A:{pressed:[],released:[]},B:{pressed:[],released:[]},up:{pressed:[],released:[]},down:{pressed:[],released:[]},left:{pressed:[],released:[]},right:{pressed:[],released:[]}};rafId=null;lastRafTime=0;resetPending=!1;onUiButtonChange;perfFrameDeltas=[];perfWorkSamples=[];lastRenderStamp=0;frameCounter=0;constructor(e,t){ot(),this.canvas=e,this.canvas.width=160,this.canvas.height=120;const s=this.canvas.getContext("2d",{alpha:!1});if(!s)throw new Error("Unable to acquire 2D context");this.ctx=s,this.frameImg=s.createImageData(160,120),this.frameU32=new Uint32Array(this.frameImg.data.buffer),this.onUiButtonChange=t,this.initSpriteKinds()}initSpriteKinds(){this.nextKindId=10,this.spriteKindObj={Player:1,Projectile:2,Food:3,Enemy:4,create:()=>++this.nextKindId}}makeButtonApi(e){return{isPressed:()=>this.isButtonPressed(e),onEvent:(t,s)=>{t===1?this.buttonListeners[e].pressed.push(s):t===2&&this.buttonListeners[e].released.push(s)}}}isButtonPressed(e){return!!(this.keyState[e]||this.virtualState[e]||this.gamepadState[e])}setVirtualButton(e,t){this.virtualState[e]!==t&&(this.virtualState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}setKeyboardButton(e,t){this.keyState[e]!==t&&(this.keyState[e]=t,t&&this.audio.resumeOnGesture(),this.syncButtonEdge(e))}clearAllInputs(){["A","B","up","down","left","right"].forEach(e=>{this.keyState[e]=!1,this.virtualState[e]=!1,this.gamepadState[e]=!1,this.syncButtonEdge(e)})}syncButtonEdge(e){const t=this.isButtonPressed(e),s=this.prevPressed[e];if(t===s||(this.prevPressed[e]=t,this.onUiButtonChange?.(e,t),this.paused))return;const r=t?this.buttonListeners[e].pressed:this.buttonListeners[e].released;for(let o=0;o<r.length;o++)r[o]()}pollGamepad(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return;const e=navigator.getGamepads();if(!e)return;let t=!1,s=!1,r=!1,o=!1,i=!1,a=!1;for(let l=0;l<e.length;l++){const p=e[l];!p||!p.buttons||(p.buttons[0]?.pressed&&(t=!0),p.buttons[1]?.pressed&&(s=!0),(p.buttons[12]?.pressed||(p.axes[1]??0)<-.5)&&(r=!0),(p.buttons[13]?.pressed||(p.axes[1]??0)>.5)&&(o=!0),(p.buttons[14]?.pressed||(p.axes[0]??0)<-.5)&&(i=!0),(p.buttons[15]?.pressed||(p.axes[0]??0)>.5)&&(a=!0))}const c={A:t,B:s,up:r,down:o,left:i,right:a};["A","B","up","down","left","right"].forEach(l=>{this.gamepadState[l]!==c[l]&&(this.gamepadState[l]=c[l],this.syncButtonEdge(l))})}resetStateForReboot(){this.generation++;const e=this.generation,t=this.pendingPauses;this.pendingPauses=[];for(const s of t)s.generation!==e&&s.reject(new Be);this.audio.stopAll(),this.bulletBatch=void 0,this.runtimeMs=0,this.bgColor=15,this.camX=0,this.camY=0,this.shakeAmp=0,this.shakeRemainMs=0,this.allSprites=[],this.particles=[],this.updateHandlers=[],this.paintHandlers=[],this.createdHandlers.clear(),this.destroyedHandlers.clear(),this.overlapHandlers=[],this.controlledSprites=[];for(const s of["A","B","up","down","left","right"])this.buttonListeners[s].pressed=[],this.buttonListeners[s].released=[];this.initSpriteKinds(),this.screen.fill(this.bgColor)}transientSettings=new Map;rogueValidator;canResumeRogue(e,t){return this.rogueValidator?.(e,t)===!0}storedRecord(e){return this.arcadeSettings().readNumberArray(e)}reloadImportedRecords(){this.transientSettings.clear(),this.clearAllInputs(),this.reset()}arcadeSettings(){const e=r=>"arcade.boss-rush."+r,t=r=>{try{const o=this.transientSettings.has(r)?this.transientSettings.get(r):globalThis.localStorage?.getItem(e(r));if(!o||o.length>4096)return null;const i=JSON.parse(o);return Array.isArray(i)&&i.every(Number.isFinite)?i:null}catch{return null}},s=(r,o)=>{try{o===null?globalThis.localStorage.removeItem(e(r)):globalThis.localStorage.setItem(e(r),o),this.transientSettings.delete(r)}catch{this.transientSettings.set(r,o)}};return{exists:r=>t(r)!==null,readNumberArray:t,writeNumberArray:(r,o)=>s(r,JSON.stringify(o)),remove:r=>s(r,null)}}buildEnv(){const e=Object.create(Math);e.idiv=(i,a)=>(i|0)/(a|0)|0;const t=i=>{const a=this.generation,c=Math.max(0,Number(i)||0);return new Promise((l,p)=>{this.pendingPauses.push({remainMs:c,generation:a,resolve:l,reject:p})})},s=i=>{try{const a=i();a&&typeof a.catch=="function"&&a.catch(c=>{c&&c.isResetAbort||console.error("[NativeArcade runInParallel]",c)})}catch(a){if(a&&a.isResetAbort)return;console.error("[NativeArcade runInParallel]",a)}},r={UInt8LE:2,UInt16LE:4};return{settings:this.arcadeSettings(),registerRogueValidator:i=>{this.rogueValidator=i},Math:e,randint:(i,a)=>{const c=Math.ceil(i),l=Math.floor(a);return c>=l?c:c+Math.floor(Math.random()*(l-c+1))},img:Ye,hex:$e,pause:t,screen:this.screen,Image:ne,Sprite:de,SpriteFlag:{Ghost:1,AutoDestroy:2,Invisible:4,RelativeToCamera:8,StayInScreen:16,DestroyOnWall:32,ShowPhysics:64},ControllerButtonEvent:{Pressed:1,Released:2},WaveShape:{Sine:Q.Sine,Sawtooth:Q.Sawtooth,Triangle:Q.Triangle,Square:Q.Square,Noise:Q.Noise},InterpolationCurve:{Linear:ce.Linear,Curve:ce.Curve,Logarithmic:ce.Logarithmic},SoundExpressionEffect:{None:ee.None,Vibrato:ee.Vibrato,Tremolo:ee.Tremolo,Warble:ee.Warble},SpriteKind:this.spriteKindObj,registerBulletBatch:i=>{this.bulletBatch=i},image:{create:we,font5:he,width:()=>this.screen.width,height:()=>this.screen.height},scene:{setBackgroundColor:i=>{this.bgColor=i&15},centerCameraAt:(i,a)=>{this.camX=Math.round(i-80),this.camY=Math.round(a-60)},cameraShake:(i=4,a=500)=>{this.shakeAmp=Math.max(this.shakeAmp,Number(i)||0),this.shakeRemainMs=Math.max(this.shakeRemainMs,Number(a)||0)}},effects:{disintegrate:{kind:"disintegrate"},ashes:{kind:"ashes"}},sprites:{create:(i,a=0)=>{const c=new de(this,i,a);this.allSprites.push(c);const l=this.createdHandlers.get(a);if(l)for(let p=0;p<l.length;p++)l[p](c);return c},createProjectileFromSprite:(i,a,c,l)=>{const p=this.spriteKindObj.Projectile||2,u=new de(this,i,p);u.setPosition(a?a.x:80,a?a.y:60),u.setVelocity(c,l),u.setFlag(2,!0),this.allSprites.push(u);const f=this.createdHandlers.get(p);if(f)for(let m=0;m<f.length;m++)f[m](u);return u},allOfKind:i=>this.allSprites.filter(a=>!a.isDestroyed()&&a.kind()===i),onCreated:(i,a)=>{let c=this.createdHandlers.get(i);c||(c=[],this.createdHandlers.set(i,c)),c.push(a)},onDestroyed:(i,a)=>{let c=this.destroyedHandlers.get(i);c||(c=[],this.destroyedHandlers.set(i,c)),c.push(a)},onOverlap:(i,a,c)=>{this.overlapHandlers.push({a:i,b:a,cb:c})}},controller:{A:this.makeButtonApi("A"),B:this.makeButtonApi("B"),up:this.makeButtonApi("up"),down:this.makeButtonApi("down"),left:this.makeButtonApi("left"),right:this.makeButtonApi("right"),moveSprite:(i,a=100,c=100)=>{const l=this.controlledSprites.find(p=>p.sprite===i);l&&(l.vx&&!a&&(i.vx=0),l.vy&&!c&&(i.vy=0),this.controlledSprites.splice(this.controlledSprites.indexOf(l),1)),i&&(a||c)&&this.controlledSprites.push({sprite:i,vx:a,vy:c})}},music:this.audio.api,NumberFormat:r,control:{deviceDalVersion:()=>"sim",createBuffer:i=>{const a=new Uint8Array(i),c=new DataView(a.buffer);return Object.assign(a,{setNumber(l,p,u){if(l===r.UInt8LE)c.setUint8(p,u);else if(l===r.UInt16LE)c.setUint16(p,u,!0);else throw new RangeError("Unsupported MakeCode number format: "+l)}})},runInParallel:s},game:{runtime:()=>Math.round(this.runtimeMs),onUpdate:i=>{this.updateHandlers.push(i)},onPaint:i=>{this.paintHandlers.push(i)},reset:()=>{this.resetPending=!0}}}}handleSpriteDestroyed(e){const t=this.allSprites.indexOf(e);t>=0&&this.allSprites.splice(t,1);const s=this.controlledSprites.findIndex(o=>o.sprite===e);s>=0&&this.controlledSprites.splice(s,1);const r=this.destroyedHandlers.get(e.kind());if(r)for(let o=0;o<r.length;o++)r[o](e)}spawnEffect(e,t,s){const r=e.image,o=t.kind==="disintegrate"?16:8,i=Math.max(40,s||150);for(let a=0;a<o;a++){let c=1;if(r&&r.width>0&&r.height>0)for(let u=0;u<4;u++){const f=Math.floor(Math.random()*r.width),m=Math.floor(Math.random()*r.height),h=r.getPixel(f,m);if(h){c=h;break}}const l=t.kind==="disintegrate"?45+Math.random()*55:20+Math.random()*35,p=Math.random()*Math.PI*2;this.particles.push({x:e.left+Math.random()*Math.max(1,e.width),y:e.top+Math.random()*Math.max(1,e.height),vx:Math.cos(p)*l,vy:Math.sin(p)*l,color:c,remainMs:i*(.5+Math.random()*.6)})}}start(e){if(this.factory=e,this.boot(),this.rafId===null){this.lastRafTime=performance.now(),this.lastRenderStamp=this.lastRafTime;const t=s=>{this.disposed||(this.rafId=requestAnimationFrame(t),this.onAnimationFrame(s))};this.rafId=requestAnimationFrame(t)}}boot(){if(this.resetStateForReboot(),!!this.factory)try{const e=this.factory(this.buildEnv());e&&typeof e.catch=="function"&&e.catch(t=>{t&&t.isResetAbort||console.error("[NativeArcade mountGame]",t)})}catch(e){if(e&&e.isResetAbort)return;console.error("[NativeArcade mountGame]",e)}}reset(){this.paused=!1,this.audio.setPaused(!1),this.resetPending=!1,this.boot()}setPaused(e){this.paused=!!e,this.audio.setPaused(this.paused),this.paused||(this.lastRafTime=performance.now())}isPaused(){return this.paused}onAnimationFrame(e){if(this.paused){this.lastRafTime=e;return}const t=e-this.lastRafTime;this.lastRafTime=e;const s=Math.min(50,Math.max(0,t));if(s<=0)return;const r=performance.now();this.stepFrame(s);const o=performance.now();this.lastRenderStamp>0&&(this.perfFrameDeltas.push(o-this.lastRenderStamp),this.perfFrameDeltas.length>240&&this.perfFrameDeltas.shift()),this.lastRenderStamp=o,this.perfWorkSamples.push(o-r),this.perfWorkSamples.length>240&&this.perfWorkSamples.shift(),this.frameCounter++,this.resetPending&&(this.resetPending=!1,this.boot())}stepFrame(e){this.runtimeMs+=e;const t=e/1e3;if(this.pollGamepad(),this.pendingPauses.length>0){const h=this.generation,d=[];let x=0;for(let b=0;b<this.pendingPauses.length;b++){const k=this.pendingPauses[b];k.generation===h&&(k.remainMs-=e,k.remainMs<=0?d.push(k):this.pendingPauses[x++]=k)}this.pendingPauses.length=x;for(let b=0;b<d.length;b++)d[b].resolve()}for(let h=0;h<this.controlledSprites.length;h++){const{sprite:d,vx:x,vy:b}=this.controlledSprites[h];if(d.isDestroyed())continue;let k=0,A=0;this.isButtonPressed("left")&&(k-=1),this.isButtonPressed("right")&&(k+=1),this.isButtonPressed("up")&&(A-=1),this.isButtonPressed("down")&&(A+=1);const M=x&&b&&k&&A?Math.trunc(256*Math.SQRT1_2):256;x&&(d.vx=Math.imul(k*M,x)/256),b&&(d.vy=Math.imul(A*M,b)/256)}const s=this.camX,r=this.camY;for(let h=this.allSprites.length-1;h>=0;h--){const d=this.allSprites[h];if(!d.isDestroyed()){if(d.ax&&(d.vx+=d.ax*t),d.ay&&(d.vy+=d.ay*t),d.vx&&(d.x+=d.vx*t),d.vy&&(d.y+=d.vy*t),d.hasFlag(16)){const x=d.hasFlag(8)?0:s,b=d.hasFlag(8)?0:r,k=d.width/2,A=d.height/2;d.x<x+k?d.x=x+k:d.x>x+160-k&&(d.x=x+160-k),d.y<b+A?d.y=b+A:d.y>b+120-A&&(d.y=b+120-A)}if(d.lifespan>0&&(d.lifespan-=e,d.lifespan<=0)){d.destroy();continue}if(d.hasFlag(2)){const x=d.hasFlag(8)?0:s,b=d.hasFlag(8)?0:r;if(d.right<x||d.left>x+160||d.bottom<b||d.top>b+120){d.destroy();continue}}}}for(let h=0;h<this.updateHandlers.length;h++)this.updateHandlers[h]();for(let h=0;h<this.overlapHandlers.length;h++){const{a:d,b:x,cb:b}=this.overlapHandlers[h],k=this.allSprites;for(let A=0;A<k.length;A++){const M=k[A];if(!(M.isDestroyed()||M.kind()!==d||M.hasFlag(1)))for(let P=0;P<k.length;P++){const C=k[P];if(!(C===M||C.isDestroyed()||C.kind()!==x||C.hasFlag(1))&&!(M.right<=C.left||M.left>=C.right||M.bottom<=C.top||M.top>=C.bottom)&&(M.overlapsWith(C)&&b(M,C),M.isDestroyed()))break}}}this.screen.fill(this.bgColor);let o=0,i=0;if(this.shakeRemainMs>0){this.shakeRemainMs-=e;const h=this.shakeAmp;o=Math.round((Math.random()*2-1)*h),i=Math.round((Math.random()*2-1)*h),this.shakeRemainMs<=0&&(this.shakeAmp=0,this.shakeRemainMs=0)}const a=this.allSprites.filter(h=>!h.isDestroyed()&&!h.hasFlag(4)&&h.image).sort((h,d)=>h.z-d.z),c=this.camX+o,l=this.camY+i;let p=0;for(;p<a.length&&a[p].z<-20;){const h=a[p++],d=h.hasFlag(8),x=Math.floor(h.left-(d?0:c)),b=Math.floor(h.top-(d?0:l));this.screen.drawTransparentImage(h.image,x,b)}for(let h=0;h<this.paintHandlers.length;h++)this.paintHandlers[h]();for(;p<a.length;){const h=a[p++],d=h.hasFlag(8),x=Math.floor(h.left-(d?0:c)),b=Math.floor(h.top-(d?0:l));this.screen.drawTransparentImage(h.image,x,b)}if(this.particles.length>0){let h=0;for(let d=0;d<this.particles.length;d++){const x=this.particles[d];x.remainMs-=e,!(x.remainMs<=0)&&(x.x+=x.vx*t,x.y+=x.vy*t,this.screen.setPixel(Math.round(x.x-c),Math.round(x.y-l),x.color),this.particles[h++]=x)}this.particles.length=h}const u=this.screen.data,f=this.frameU32,m=u.length;for(let h=0;h<m;h++)f[h]=Je[u[h]&15];this.ctx.putImageData(this.frameImg,0,0)}get renderedFrames(){return this.frameCounter}getBulletCount(){const{PlayerBullet:e,BossBullet:t,RasterBulletBatch:s}=this.spriteKindObj;if(s&&!this.bulletBatch)return null;let r=0;for(const o of this.allSprites){const i=o.kind();(i===e||i===t)&&r++}return this.bulletBatch&&(r+=this.bulletBatch.activeCount()-this.bulletBatch.collisionProxyCount()),r}getPerfStats(){const e=this.perfFrameDeltas,t=this.perfWorkSamples,s=[...e].sort((c,l)=>c-l),r=e.length?e.reduce((c,l)=>c+l,0)/e.length:0,o=s.length?s[Math.min(s.length-1,Math.floor(s.length*.95))]:0,i=s.length?s[s.length-1]:0,a=t.length?t.reduce((c,l)=>c+l,0)/t.length:0;return{frameCounter:this.frameCounter,fps:r>0?Number((1e3/r).toFixed(2)):0,meanDeltaMs:Number(r.toFixed(2)),p95DeltaMs:Number(o.toFixed(2)),maxDeltaMs:Number(i.toFixed(2)),avgWorkMs:Number(a.toFixed(2)),spriteCount:this.allSprites.length}}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.generation++;const e=this.pendingPauses;this.pendingPauses=[];for(const t of e)t.reject(new Be);this.audio.dispose(),this.allSprites=[],this.particles=[]}}function lt(){if(document.getElementById("portfolio-arcade-native-style"))return;const n=document.createElement("style");n.id="portfolio-arcade-native-style",n.textContent=Xe+Ee,document.head.append(n)}const ue={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"A",KeyJ:"A",Space:"A",Enter:"A",KeyX:"B",KeyK:"B",ShiftLeft:"B",ShiftRight:"B"};async function dt({screen:n,nativeUrl:e,gameId:t,title:s,text:r,layout:o,onSaveLayout:i,audio:a,signal:c,onStatus:l,onReady:p}){lt(),l(r.loading);const u=document.createElement("div");u.id="wrap",u.className="arcade-native-wrap",u.innerHTML=`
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
  `;const f=u.querySelector("#game-screen");f.setAttribute("aria-label",s||"Game");const m=u.querySelector(".game-sys-button-group"),h=n.closest("arcade-player").querySelector("[data-tools]"),d=u.querySelector(".game-pause-button"),x=u.querySelector(".game-reset-button");x.title=r.reset,x.setAttribute("aria-label",r.reset);const b=u.querySelector(".button-a"),k=u.querySelector(".button-b"),A=u.querySelector(".game-joystick"),M=u.querySelector(".dpad-up"),P=u.querySelector(".dpad-down"),C=u.querySelector(".dpad-left"),F=u.querySelector(".dpad-right"),B=u.querySelector(".joystick-handle"),v=new ct(f,(y,T)=>{y==="A"?b.classList.toggle("pressed",T):y==="B"?k.classList.toggle("pressed",T):y==="up"?M.classList.toggle("active",T):y==="down"?P.classList.toggle("active",T):y==="left"?C.classList.toggle("active",T):y==="right"&&F.classList.toggle("active",T)});n.__nativeRuntime=v;const L=y=>{d.textContent=y?r.resume:r.pause,d.setAttribute("aria-pressed",String(y))};L(!1),d.addEventListener("click",()=>{v.setPaused(!v.isPaused()),L(v.isPaused())},{signal:c}),x.addEventListener("click",()=>{v.audio.resumeOnGesture(),L(!1),v.reset(),f.focus()},{signal:c});const N=new Set;window.addEventListener("keydown",y=>{if(u.querySelector(".arcade-editing")||y.target?.closest?.(".boss-saves, .arcade-page-actions")||y.metaKey||y.ctrlKey||y.altKey)return;const T=y.target?.tagName;if(T==="INPUT"||T==="TEXTAREA")return;const w=ue[y.code];w&&(y.preventDefault(),N.add(y.code),v.setKeyboardButton(w,!0))},{signal:c}),window.addEventListener("keyup",y=>{const T=ue[y.code];if(T){N.delete(y.code);for(const w of N)if(ue[w]===T)return;v.setKeyboardButton(T,!1)}},{signal:c}),window.addEventListener("blur",()=>{N.clear(),O=null,v.clearAllInputs(),G(0,0)},{signal:c});function D(y,T){let w=null;const E=()=>{w!==null&&(w=null,v.setVirtualButton(T,!1))};y.addEventListener("pointerdown",q=>{u.querySelector(".arcade-editing")||(q.preventDefault(),w=q.pointerId,y.setPointerCapture?.(q.pointerId),v.setVirtualButton(T,!0))},{signal:c}),y.addEventListener("pointerup",q=>{q.pointerId===w&&E()},{signal:c}),y.addEventListener("lostpointercapture",q=>{q.pointerId===w&&E()},{signal:c}),y.addEventListener("pointercancel",q=>{q.pointerId===w&&E()},{signal:c})}D(b,"A"),D(k,"B");let O=null;const G=(y,T)=>{v.setVirtualButton("left",y<-.28),v.setVirtualButton("right",y>.28),v.setVirtualButton("up",T<-.28),v.setVirtualButton("down",T>.28),B&&(B.setAttribute("cx",String(20+y*6)),B.setAttribute("cy",String(20+T*6)))},H=y=>{const T=A.getBoundingClientRect(),w=T.left+T.width/2,E=T.top+T.height/2,q=Math.max(1,Math.min(T.width,T.height)*.4);let _=(y.clientX-w)/q,z=(y.clientY-E)/q;const J=Math.hypot(_,z);J>1&&(_/=J,z/=J),G(_,z)};A.addEventListener("pointerdown",y=>{O!==null||u.querySelector(".arcade-editing")||(y.preventDefault(),O=y.pointerId,A.setPointerCapture?.(y.pointerId),H(y))},{signal:c}),A.addEventListener("pointermove",y=>{y.pointerId===O&&H(y)},{signal:c});const K=y=>{y.pointerId===O&&(O=null,G(0,0))};A.addEventListener("pointerup",K,{signal:c}),A.addEventListener("pointercancel",K,{signal:c}),A.addEventListener("lostpointercapture",K,{signal:c}),n.replaceChildren(u),Te(m,r,location.origin,o,y=>{y?.type==="portfolio-arcade:layout"&&i(y.layout)});const j=m.querySelector(".arcade-layout-edit");j.textContent=document.documentElement.lang.startsWith("zh")?"布局":"Layout",j.title=r.editLayout,x.textContent=r.reset;const X=[d,x,j];h.querySelector("[data-run-tools]").append(d,x);const Y=h.querySelector("[data-view-tools]");Y.prepend(j);let W;if(t==="boss-rush"){const y=document.createElement("button");y.type="button",y.className="game-sys-button arcade-debug-toggle",y.textContent=r.debug,y.setAttribute("aria-pressed","false"),Y.append(y),X.push(y),y.setAttribute("aria-label",r.debug);let T=!1,w,E;const q=()=>{const _=performance.now(),z=v.renderedFrames,J=v.isPaused()?0:w==null?"–":Math.round((z-E)*1e3/Math.max(1,_-w));y.textContent=r.bullets+" "+(v.getBulletCount()??"–")+" · "+J+" FPS",w=_,E=z};y.addEventListener("click",()=>{T=!T,y.setAttribute("aria-pressed",String(T)),clearInterval(W),T?(w=null,q(),W=setInterval(q,500)):y.textContent=r.debug,f.focus()},{signal:c}),c.addEventListener("abort",()=>clearInterval(W),{once:!0})}const $=()=>v.audio.resumeOnGesture();for(const y of["pointerdown","pointerup","keydown","click"])window.addEventListener(y,$,{capture:!0,passive:!0,signal:c});const U=await import(e);if(c.aborted)return v.dispose(),null;v.audio.setHostAudio(a.volume,a.muted||a.volume<=0),v.audio.startAudio(Ve()),v.start(U.mountGame);const Z=t==="boss-rush"?He(n,v,c,()=>{N.clear(),L(!1)}):null,g=t==="boss-rush"?We(f,v.audio,l):null;l(""),p?.(),f.focus();const S=n.closest("arcade-player"),R=()=>{const y=f.getBoundingClientRect(),T=S.getBoundingClientRect();!y.width||!T.width||(S.style.setProperty("--game-gutter",Math.max(0,Math.min(y.left-T.left,T.right-y.right))+"px"),S.style.setProperty("--game-top",Math.max(0,y.top-T.top)+"px"),S.style.setProperty("--game-bottom-gap",Math.max(0,T.bottom-y.bottom)+"px"))},I=new ResizeObserver(R);return I.observe(f),I.observe(n),S.dataset.alignedTools="",R(),{syncAudio:(y,T)=>v.audio.setHostAudio(y,T),focus:()=>f.focus(),dispose:()=>{I.disconnect(),delete S.dataset.alignedTools,S.style.removeProperty("--game-gutter"),S.style.removeProperty("--game-top"),S.style.removeProperty("--game-bottom-gap"),X.forEach(y=>y.remove()),g?.(),Z?.(),clearInterval(W),v.dispose(),n.__nativeRuntime=null,u.remove()}}}function ut(n,e,t,s,r,o){const i=document.documentElement;if(i.dataset.portfolioArcade="",i.dataset.arcadeControls="",document.querySelector(".game-player")?.classList.remove("no-padding"),!document.getElementById("portfolio-arcade-style")){const u=document.createElement("style");u.id="portfolio-arcade-style",u.textContent=n,document.head.append(u)}if(document.querySelector(".label-a").textContent="Z",document.querySelector(".label-b").textContent="X",!globalThis.__portfolioAudioBridge){let k=function(B){let v=f.get(B);return v||(v=B.createGain(),v.gain.value=x(),d.call(v,B.destination),f.set(B,v),m.add(B)),v},A=function(){if(u.paused||u.muted||u.volume<=0)return;m.forEach(v=>{v.state==="suspended"&&v.resume?.().catch(()=>{})});const B=globalThis.pxsim?.AudioContextManager?.context?.();B&&B.state==="suspended"&&B.resume?.().catch(()=>{})},M=function(){m.forEach(v=>{v.state==="running"&&v.suspend?.().catch(()=>{})});const B=globalThis.pxsim?.AudioContextManager?.context?.();B&&B.state==="running"&&B.suspend?.().catch(()=>{})},P=function(B){u.paused=!!B,u.paused?M():A()},C=function(){const B=globalThis.pxsim;for(const v of[...h]){try{B?.music?._sequencerStop?.(v)}catch{}try{B?.music?._sequencerDispose?.(v)}catch{}}h.clear();try{B?.music?.stopPlaying?.()}catch{}try{B?.codal?.music?.__stopSoundExpressions?.()}catch{}try{B?.AudioContextManager?.stopAll?.()}catch{}try{B?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.()}catch{}},F=function(B,v){typeof B=="number"&&Number.isFinite(B)&&(u.volume=Math.max(0,Math.min(1,B))),typeof v=="boolean"&&(u.muted=v);const L=x();m.forEach(N=>{const D=f.get(N);D&&D.gain.setTargetAtTime(L,N.currentTime,.015)}),globalThis.pxsim?.AudioContextManager?.mute?.(u.muted||u.volume<=0),!u.paused&&L>0&&A()};const u={volume:.8,muted:!1,paused:!1},f=new WeakMap,m=new Set,h=new Set,d=globalThis.AudioNode?.prototype?.connect,x=()=>u.muted?0:Math.max(0,Math.min(1,u.volume)),b=globalThis.pxsim?.music;if(b&&!b.__portfolioSequencerPatched){if(b.__portfolioSequencerPatched=!0,typeof b._createSequencer=="function"){const B=b._createSequencer;b._createSequencer=function(...v){const L=B.apply(this,v);return h.add(L),L}}if(typeof b._sequencerDispose=="function"){const B=b._sequencerDispose;b._sequencerDispose=function(v,...L){return h.delete(v),B.call(this,v,...L)}}}d&&(globalThis.AudioNode.prototype.connect=function(v,...L){const N=this?.context;if(N&&v===N.destination){const D=k(N);if(this!==D)return d.call(this,D,...L),v}return d.call(this,v,...L)}),globalThis.addEventListener("message",B=>{B.origin===t&&B.data?.type==="portfolio-arcade:audio"&&F(B.data.volume,B.data.muted)}),globalThis.addEventListener("pointerdown",A,{capture:!0,passive:!0}),globalThis.addEventListener("keydown",A,{capture:!0,passive:!0}),globalThis.__portfolioAudioBridge={applyAudio:F,setPaused:P,suspendContexts:M,stopAllAudio:C,state:u}}globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!1),globalThis.__portfolioAudioBridge.applyAudio(r?.volume??.8,!!r?.muted);const a=document.querySelector(".game-sys-button-group");o(a,e,t,s);const c=a.querySelector(".game-reset-button");let l=a.querySelector(".game-pause-button");l||(l=document.createElement("button"),l.type="button",l.className="game-sys-button game-pause-button no-select",a.prepend(l)),c.title=e.reset;const p=u=>{l.textContent=u?e.resume:e.pause,l.setAttribute("aria-pressed",String(u))};p(!1),globalThis.__portfolioOnReset=()=>{globalThis.__portfolioAudioBridge.stopAllAudio(),globalThis.__portfolioAudioBridge.setPaused(!0),p(!1)},c&&!c.dataset.portfolioAudioReset&&(c.dataset.portfolioAudioReset="1",c.addEventListener("click",()=>globalThis.__portfolioOnReset?.(),!0)),l.onclick=()=>{const u=globalThis.pxsim?.runtime;!u?.running||u.dead||(u.pausedOnBreakpoint?(u.resumeAllPausedScheduled(),u.board?.onDebuggerResume?.(),globalThis.__portfolioAudioBridge.setPaused(!1)):(u.pauseScheduled(),u.board?.onDebuggerPause?.(),globalThis.__portfolioAudioBridge.setPaused(!0)),p(u.pausedOnBreakpoint))}}class ht extends HTMLElement{connectedCallback(){if(this.lifecycle)return;const e=this.lifecycle=new AbortController,{signal:t}=e,s=this.querySelector("[data-start]"),r=this.querySelector("[data-screen]"),o=this.querySelector("[data-status]"),i=je(document.documentElement.lang.startsWith("zh")),a=this.querySelector("[data-fullscreen]"),c=this.querySelector("[data-back]"),l=this.querySelector("[data-tools]"),p=this.querySelector("[data-audio]"),u=this.querySelector("[data-audio-toggle]"),f=this.querySelector("[data-volume]"),m=this.querySelector("[data-volume-value]"),h=new Map,d=()=>{for(const w of h.values())w.remove();h.clear()},x=()=>{for(const[w,E]of[[".game-pause-button",i.pause],[".game-reset-button",i.reset],[".arcade-layout-edit",document.documentElement.lang.startsWith("zh")?"布局":"Layout"]]){const q=L?.contentDocument?.querySelector(w);if(!q)continue;q.hidden=!0,q.style.display="none";let _=h.get(w);_||(_=document.createElement("button"),_.type="button",h.set(w,_),l.querySelector(w===".arcade-layout-edit"?"[data-view-tools]":"[data-run-tools]").append(_),_.addEventListener("click",()=>{L?.contentDocument?.querySelector(w)?.click(),x()},{signal:t}));const z=w===".game-pause-button"&&q.getAttribute("aria-pressed")==="true";_.textContent=z?i.resume:E,w===".arcade-layout-edit"&&(_.title=i.editLayout),w===".game-pause-button"&&_.setAttribute("aria-pressed",String(z))}};l.addEventListener("click",w=>{!w.target.closest("button")||w.target.closest("[data-audio]")||this.querySelector("dialog[open]")||X()},{signal:t});const b=()=>{const w=document.referrer?new URL(document.referrer):null,E=location.pathname.replace(/\/play\/[^/]+\/?$/,this.dataset.game==="boss-rush"?"/portfolio/personal/boss-rush/":"/portfolio/scad/game121/");w?.origin===location.origin&&history.length>1?history.back():location.assign(E)};c.addEventListener("click",b,{signal:t});const k=()=>{const w=document.fullscreenElement===this||document.webkitFullscreenElement===this;this.toggleAttribute("data-game-fullscreen",w),L?.contentDocument?.documentElement.toggleAttribute("data-game-fullscreen",w),S();const E=w?i.exitFullscreen:i.fullscreen;a.textContent=w?document.documentElement.lang.startsWith("zh")?"退出":"Window":i.fullscreen,a.title=E,a.setAttribute("aria-label",E),a.setAttribute("aria-pressed",String(w))},A=this.requestFullscreen||this.webkitRequestFullscreen;a.disabled=!A||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled,a.addEventListener("click",async()=>{try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await A.call(this)}catch(w){console.warn("Fullscreen unavailable",w)}k(),j?j.focus():L?.focus()},{signal:t}),document.addEventListener("fullscreenchange",k,{signal:t}),document.addEventListener("webkitfullscreenchange",k,{signal:t});const M="portfolio-arcade:"+this.dataset.game,P=this.dataset.engine==="native"?"portfolio-arcade-layout-native":"portfolio-arcade-layout",C="portfolio-arcade-audio",F=Object.create(null);let B=null;const v={volume:.8,muted:!1,lastVolume:.8};try{Object.assign(F,JSON.parse(localStorage.getItem(M))),B=JSON.parse(localStorage.getItem(P));const w=JSON.parse(localStorage.getItem(C));if(w&&typeof w.volume=="number"&&Number.isFinite(w.volume)){const E=Math.max(.05,Math.min(1,w.volume));v.volume=E,v.lastVolume=E}}catch{}let L,N,D,O,G,H,K=!1,j=null;const X=()=>{j?j.focus():L?.focus()},Y=this.dataset.engine==="native"&&!!this.dataset.native,W=w=>L?.contentWindow?.postMessage(w,O.origin),$=()=>{K&&D&&N&&I()},U=w=>{o.textContent=w,o.hidden=!w},Z=()=>{try{localStorage.setItem(C,JSON.stringify({volume:v.lastVolume}))}catch{}},g=()=>{const w=v.muted||v.volume<=0;if(j){j.syncAudio(v.volume,w);return}!L||!O||(W({type:"mute",mute:w}),W({type:"portfolio-arcade:audio",volume:v.volume,muted:w}))};if(!Y){const w=()=>L?.contentWindow?.__portfolioAudioBridge?.applyAudio(v.volume,v.muted);for(const E of["pointerdown","pointerup","keydown","click"])window.addEventListener(E,w,{capture:!0,passive:!0,signal:t})}const S=()=>{if(!p)return;const w=v.muted||v.volume<=0,E=w?0:Math.round(v.volume*100),q=w?"muted":E<=50?"low":"high",_=w?i.unmute:i.mute;p.dataset.audioState=q,f&&(f.value=String(E),f.setAttribute("aria-label",i.volume),f.setAttribute("aria-valuetext",E+"%")),m&&(m.textContent=E+"%"),u&&(u.title=_,u.setAttribute("aria-label",_),u.setAttribute("aria-pressed",String(w)))},R=()=>{v.muted||v.volume<=0?(v.muted=!1,v.volume<=0&&(v.volume=v.lastVolume||.8)):v.muted=!0,S(),g()};u?.addEventListener("click",R,{signal:t}),f&&(f.addEventListener("input",()=>{const w=Math.max(0,Math.min(100,Number(f.value)||0));v.volume=w/100,w>0?(v.muted=!1,v.lastVolume=v.volume,Z()):v.muted=!0,S(),g()},{signal:t}),f.addEventListener("change",()=>{X()},{signal:t})),S();function I(){const w={volume:v.volume,muted:v.muted||v.volume<=0},E=[Oe+Ee,i,location.origin,B,w].map(q=>JSON.stringify(q)).join(",");W({type:"run",mute:w.muted,code:"(function(context) { ("+ut.toString()+")("+E+", "+Te.toString()+"); const factory = "+D+`
; return factory(context); })`,cdnUrl:N.cdnUrl,version:N.target,options:{theme:"green",player:""},storedState:F,frameCounter:1,parts:[],partDefinitions:{},id:"portfolio-"+M})}function y(){clearTimeout(H),G?.abort(),j?.dispose(),j=null,L?.remove(),L=void 0,d(),s.textContent=i.retry,s.hidden=!1,U(i.error)}const T=async()=>{s.hidden=!0,U(i.loading),K=!1,D=void 0,N=void 0,G=new AbortController,H=setTimeout(y,25e3);try{if(Y){j?.dispose(),j=null,j=await dt({screen:r,gameId:this.dataset.game,nativeUrl:new URL(this.dataset.native,location.href).href,title:this.dataset.title,text:i,layout:B,onSaveLayout:_=>{B=_;try{localStorage.setItem(P,JSON.stringify(B))}catch{}},audio:v,signal:t,onStatus:U,onReady:()=>{clearTimeout(H),g()}}),clearTimeout(H);return}if(O=new URL(this.dataset.sim||"/games/sim/simulator.html",location.href),O.origin!==location.origin)throw new Error("Unexpected simulator origin");L=document.createElement("iframe"),L.title=this.dataset.title,L.allow="autoplay; gamepad; fullscreen 'none'",L.setAttribute("allowtransparency","true"),L.style.colorScheme="normal",L.style.background="transparent",L.style.opacity="0",L.style.transition="opacity 180ms ease",L.src=O.href,r.replaceChildren(L);const w=await fetch(this.dataset.build,{signal:G.signal});if(!w.ok)throw new Error("Missing compiled game");const E=await w.text(),q=E.match(/^\/\/\s+meta=([^\r\n]+)/m);if(!q)throw new Error("Missing MakeCode metadata");N=JSON.parse(q[1]),D=E,$()}catch(w){!t.aborted&&w.name!=="AbortError"&&y()}};s.addEventListener("click",T,{signal:t}),window.addEventListener("message",w=>{if(!L||w.source!==L.contentWindow||w.origin!==O.origin)return;const E=w.data;if(E?.type==="ready")K=!0,$();else if(E?.type==="status"&&E.state==="running")clearTimeout(H),U(""),k(),L.style.opacity="1",x(),g(),L.focus();else if(E?.type==="simulator"&&E.command==="restart")I();else if(E?.type==="portfolio-arcade:layout"){B=E.layout;try{localStorage.setItem(P,JSON.stringify(B))}catch{}}else if(E?.type==="portfolio-arcade:back")b();else if(E?.type==="simulator"&&E.command==="setstate"){E.stateValue==null?delete F[E.stateKey]:F[E.stateKey]=E.stateValue;try{localStorage.setItem(M,JSON.stringify(F))}catch{}}},{signal:t}),t.addEventListener("abort",()=>{clearTimeout(H),G?.abort(),j?.dispose(),j=null,L?.remove(),d()},{once:!0}),T()}disconnectedCallback(){this.lifecycle?.abort(),this.lifecycle=null}}customElements.get("arcade-player")||customElements.define("arcade-player",ht);
