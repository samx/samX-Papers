/* Shared fullscreen UX. Never suppress native Escape or browser exit UI. */
(()=>{'use strict';
const root=document.documentElement;
let attempted=false,pending=false,lastTap=null,down=null,hideTimer=0,wasNative=!!document.fullscreenElement;
const css=document.createElement('style');
css.textContent='#sx-full-exit{position:fixed!important;top:max(8px,env(safe-area-inset-top,0px))!important;right:14px!important;z-index:2147483647!important;width:44px!important;height:44px!important;min-width:44px!important;display:grid!important;place-items:center!important;padding:0!important;border:1px solid #c8b9ff!important;border-radius:50%!important;background:#201b4a!important;color:#fff!important;font:700 28px/1 system-ui,sans-serif!important;box-shadow:0 5px 20px #0007!important;opacity:0;pointer-events:none;transition:opacity .15s}#sx-full-exit[data-show],#sx-full-exit:focus-visible{opacity:1;pointer-events:auto}#sx-full-exit[hidden]{display:none!important}@media(prefers-reduced-motion:reduce){#sx-full-exit{transition:none!important}}@media print{#sx-full-exit{display:none!important}}';
document.head.append(css);
const b=document.createElement('button');b.id='sx-full-exit';b.type='button';b.textContent='×';b.setAttribute('aria-label','Exit fullscreen');b.title='Exit fullscreen';b.hidden=true;document.body.append(b);
function immersive(){return !!(document.fullscreenElement||root.hasAttribute('data-sx-reader-full')||root.hasAttribute('data-sx-legacy-paper-full')||document.querySelector('.sx-zen,#dialog.paper-page.focus-mode:not([hidden])'))}
function refresh(){const on=immersive();if(b.hidden===on)b.hidden=!on;if(!on){delete b.dataset.show;clearTimeout(hideTimer)}}
function show(){if(!immersive())return;refresh();b.dataset.show='1';clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(document.activeElement!==b)delete b.dataset.show},2600)}
function enter(){attempted=true;if(document.fullscreenElement||pending)return;if(typeof root.requestFullscreen!=='function')return;pending=true;try{Promise.resolve(root.requestFullscreen()).catch(()=>{}).finally(()=>{pending=false;refresh()})}catch{pending=false}}
function exit(){attempted=true;lastTap=null;document.dispatchEvent(new CustomEvent('samx-exit-immersive'));if(document.fullscreenElement)try{document.exitFullscreen()?.catch(()=>{})}catch{}delete b.dataset.show;refresh()}
function auto(e){if(attempted||!e.isTrusted||e.defaultPrevented||e.button!==0)return;const t=e.target;if(t.closest?.('#sx-full-exit,[data-act="full"],#sx-reader-full,#full, input,textarea,select,[contenteditable]'))return;const a=t.closest?.('a[href]');if(a){try{const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname!==location.pathname||a.target==='_blank'||a.hasAttribute('download'))return}catch{return}}enter()}
function blocked(e){return !!e.target.closest?.('button,a,input,select,textarea,[contenteditable],summary,pre,code')}
function move(e){if(e.clientY<=30&&e.pointerType!=='touch')show()}
function dbl(e){if(!immersive()||blocked(e))return;e.preventDefault();exit()}
function start(e){if(e.pointerType!=='touch')return;if(!e.isPrimary){down=null;lastTap=null;return}down={x:e.clientX,y:e.clientY,t:performance.now()}}
function end(e){if(e.pointerType!=='touch'||!e.isPrimary||!down)return;const p=down;down=null;if(Math.hypot(p.x-e.clientX,p.y-e.clientY)>13||performance.now()-p.t>450||blocked(e)||!immersive()){lastTap=null;return}if(e.clientY<42)show();const now=performance.now();if(lastTap&&now-lastTap.t<350&&Math.hypot(lastTap.x-e.clientX,lastTap.y-e.clientY)<45){exit();return}lastTap={x:e.clientX,y:e.clientY,t:now}}
function cancel(){down=null;lastTap=null}
b.addEventListener('click',exit);b.addEventListener('pointerenter',show);b.addEventListener('blur',()=>delete b.dataset.show);
document.addEventListener('click',auto,true);document.addEventListener('pointermove',move,{passive:true});document.addEventListener('dblclick',dbl);document.addEventListener('pointerdown',start,{passive:true});document.addEventListener('pointerup',end,{passive:true});document.addEventListener('pointercancel',cancel,{passive:true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&immersive())exit()});
document.addEventListener('fullscreenchange',()=>{const native=!!document.fullscreenElement;if(wasNative&&!native){attempted=true;document.dispatchEvent(new CustomEvent('samx-exit-immersive'))}wasNative=native;refresh()});
new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-sx-reader-full','data-sx-legacy-paper-full']});new MutationObserver(refresh).observe(document.body,{childList:true});const app=document.getElementById('app');if(app)new MutationObserver(refresh).observe(app,{childList:true});const paper=document.getElementById('dialog');if(paper)new MutationObserver(refresh).observe(paper,{attributes:true,attributeFilter:['class','hidden']});
window.samxFullscreen={enter,exit,auto,move,dbl,start,end,cancel,refresh};refresh();
})();