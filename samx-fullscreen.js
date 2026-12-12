/* Companion pages delegate fullscreen to the persistent SamXstudy document. */
(()=>{'use strict';if(window.parent===window||new URLSearchParams(location.search).get('samxEmbed')!=='1')return;
const host='https://samxstudy.vercel.app',root=document.documentElement;
let on=false,reader='',waiting=false,lastApplied=null;
const send=(action,extra={})=>parent.postMessage({samxWorkspace:1,action,...extra},host);
function apply(){const key=on?reader:'';if(lastApplied===key){refresh();return}lastApplied=key;root.toggleAttribute('data-sx-reader-full',on&&reader==='notes');root.toggleAttribute('data-sx-legacy-paper-full',on&&reader==='legacy');document.dispatchEvent(new CustomEvent('samx-fullscreen-mode',{detail:{mode:on?reader:'',previous:''}}));refresh()}
function refresh(){for(const x of document.querySelectorAll('[data-sx-full-toggle]')){const v=String(on);if(x.getAttribute('aria-pressed')!==v)x.setAttribute('aria-pressed',v)}}
function enter(next='site'){if(next==='site'){send('enter');return Promise.resolve(on)}reader=next;waiting=true;if(on)apply();send('enter',{reader:next});return Promise.resolve(on)}
function leave(which){if(reader!==which)return;reader='';waiting=false;apply()}
function toggle(){send('toggle')}
function exit(){send('exit')}
function show(){if(on)send('show')}
function receive(e){if(e.origin!==host||e.source!==parent||e.data?.samxWorkspace!==1)return;const d=e.data;if(d.action==='state'){on=!!d.on;if(!on){reader='';waiting=false}apply()}else if(d.action==='local-route'&&typeof d.hash==='string'&&d.hash.startsWith('#')){if(location.hash!==d.hash)location.hash=d.hash;else if(d.hash==='#papers'&&document.getElementById('dialog')?.open)window.dispatchEvent(new PopStateEvent('popstate'));} }
addEventListener('message',receive);
document.addEventListener('click',e=>{if(e.target.closest?.('[data-sx-full-toggle]')){e.preventDefault();e.stopImmediatePropagation();toggle();return}const a=e.target.closest?.('a[href]');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download')||a.hasAttribute('data-jump'))return;let u;try{u=new URL(a.href,location.href)}catch{return}const study=u.origin===host&&(u.pathname==='/'||u.pathname==='/index.html'||u.pathname==='/notes/'||u.pathname==='/notes/index.html'),papers=u.origin==='https://samx-papers.vercel.app'&&(u.pathname==='/'||u.pathname==='/index.html'||u.pathname==='/pyqs/'||u.pathname==='/pyqs/index.html');if(!(study||papers)||u.origin===location.origin&&u.pathname===location.pathname)return;e.preventDefault();e.stopImmediatePropagation();send('navigate',{url:u.href})},true);
document.addEventListener('pointermove',e=>{if(e.clientY<35&&e.pointerType!=='touch')show()},{passive:true});
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.clientY<45)show()},{passive:true});
const app=document.getElementById('app');if(app)new MutationObserver(refresh).observe(app,{childList:true});refresh();
window.samxFullscreen={enter,leave,toggle,exit,show,refresh,mode:()=>on?reader:'',isActive:()=>on,embedded:true};send('ready');
})();
/* One fullscreen controller. No automatic requests on ordinary clicks or page load. */
(()=>{'use strict';
if(window.samxFullscreen?.embedded)return;const root=document.documentElement;let mode='',pending=false,sequence=0,hideTimer=0,notified=false;
const style=document.createElement('style');style.textContent='[data-sx-full-toggle]{display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;font:800 14px/1.2 Nunito,system-ui,sans-serif;color:inherit;background:transparent;border:1px solid transparent;border-radius:20px;padding:9px 10px;cursor:pointer}[data-sx-full-toggle] svg{width:21px;height:21px;flex:none}[data-sx-full-toggle][aria-pressed=true]{background:linear-gradient(135deg,#eee8ff,#c28dff)!important;color:#371292!important;border-color:#e4d5ff!important}#sx-full-exit{position:fixed!important;top:max(8px,env(safe-area-inset-top,0px))!important;right:14px!important;z-index:2147483647!important;width:44px!important;height:44px!important;display:grid!important;place-items:center!important;padding:0!important;border:1px solid #c8b9ff!important;border-radius:50%!important;background:#201b4a!important;color:#fff!important;font:700 28px/1 system-ui,sans-serif!important;box-shadow:0 5px 20px #0007!important;opacity:0;pointer-events:none;transition:opacity .15s}#sx-full-exit[data-show],#sx-full-exit:focus-visible{opacity:1;pointer-events:auto}#sx-full-exit[hidden]{display:none!important}@media(max-width:900px){.ax-mobile-nav [data-sx-full-toggle],#nav[data-sx-dock] [data-sx-full-toggle]{display:grid;justify-items:center;gap:3px;font-size:9px;padding:5px 2px;color:inherit}.ax-mobile-nav [data-sx-full-toggle] svg{width:19px;height:19px}}@media print{#sx-full-exit,[data-sx-full-toggle]{display:none!important}}';
document.head.append(style);
const b=document.createElement('button');b.id='sx-full-exit';b.type='button';b.textContent='×';b.setAttribute('aria-label','Exit fullscreen');b.hidden=true;document.body.append(b);
function refresh(){const on=!!document.fullscreenElement;if(b.hidden===on)b.hidden=!on;document.querySelectorAll('[data-sx-full-toggle]').forEach(x=>x.setAttribute('aria-pressed',String(on)));if(!on){delete b.dataset.show;clearTimeout(hideTimer)}}
function show(){if(!document.fullscreenElement)return;refresh();b.dataset.show='1';clearTimeout(hideTimer);hideTimer=setTimeout(()=>{delete b.dataset.show},3000)}
function apply(next){const previous=mode;mode=next;root.toggleAttribute('data-sx-reader-full',next==='notes');root.toggleAttribute('data-sx-legacy-paper-full',next==='legacy');document.dispatchEvent(new CustomEvent('samx-fullscreen-mode',{detail:{mode:next,previous}}));refresh()}
function notice(){if(notified)return;notified=true;const t=document.createElement('div');t.setAttribute('role','status');t.textContent='Fullscreen unavailable in this browser. Normal view retained.';t.style.cssText='position:fixed;bottom:95px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#231e50;color:white;padding:10px 15px;border-radius:14px;font:700 13px system-ui;max-width:90vw;text-align:center';document.body.append(t);setTimeout(()=>{t.remove();notified=false},3000)}
function enter(next='site'){if(pending)return Promise.resolve(false);if(document.fullscreenElement){if(mode!=='site')apply(next);show();return Promise.resolve(true)}if(typeof root.requestFullscreen!=='function'){if(next==='site')notice();return Promise.resolve(false)}const id=++sequence;pending=true;let request;try{request=root.requestFullscreen()}catch{pending=false;if(next==='site')notice();return Promise.resolve(false)}return Promise.resolve(request).then(()=>{if(id!==sequence||!document.fullscreenElement)return false;apply(next);show();return true}).catch(()=>{if(next==='site')notice();return false}).finally(()=>{pending=false;refresh()})}
function exit(){sequence++;apply('');if(document.fullscreenElement)try{document.exitFullscreen()?.catch(()=>{})}catch{}delete b.dataset.show}
function toggle(){return document.fullscreenElement?exit():enter('site')}
function leave(which){if(mode===which&&document.fullscreenElement){apply('site')}else if(mode===which)apply('')}
b.addEventListener('click',exit);b.addEventListener('pointerenter',show);
document.addEventListener('click',e=>{if(e.target.closest?.('[data-sx-full-toggle]')){e.preventDefault();toggle()}});
document.addEventListener('pointermove',e=>{if(e.clientY<35&&e.pointerType!=='touch')show()},{passive:true});
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.clientY<45)show()},{passive:true});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){if(mode)apply('');else refresh()}else{refresh();show()}});
window.samxFullscreen={enter,exit,toggle,leave,show,refresh,mode:()=>mode,isActive:()=>!!document.fullscreenElement};refresh();
})();