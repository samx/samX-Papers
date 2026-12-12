/* Companion pages delegate fullscreen to the persistent SamXstudy document. */
(()=>{'use strict';if(window.parent===window||new URLSearchParams(location.search).get('samxEmbed')!=='1')return;
const host='https://samxstudy.vercel.app',root=document.documentElement;
let on=false,reader='',waiting=false,lastApplied=null;
const hide=document.createElement('style');hide.textContent='html body [data-sx-full-toggle]{display:none!important}';document.head.append(hide);
const send=(action,extra={})=>parent.postMessage({samxWorkspace:1,action,...extra},host);
function apply(){const key=on?reader:'';if(lastApplied===key){refresh();return}lastApplied=key;root.toggleAttribute('data-sx-reader-full',on&&reader==='notes');root.toggleAttribute('data-sx-legacy-paper-full',on&&reader==='legacy');document.dispatchEvent(new CustomEvent('samx-fullscreen-mode',{detail:{mode:on?reader:'',previous:''}}));refresh()}
function refresh(){for(const x of document.querySelectorAll('[data-sx-full-toggle]')){const v=String(on);if(x.getAttribute('aria-pressed')!==v)x.setAttribute('aria-pressed',v)}}
function enter(next='site'){if(next==='site'){send('enter');return Promise.resolve(on)}reader=next;waiting=true;if(on)apply();send('enter',{reader:next});return Promise.resolve(on)}
function leave(which){if(reader!==which)return;reader='';waiting=false;apply()}
function toggle(){send('toggle')}
function exit(){send('exit')}
function show(){}
function receive(e){if(e.origin!==host||e.source!==parent||e.data?.samxWorkspace!==1)return;const d=e.data;if(d.action==='state'){on=!!d.on;if(!on){reader='';waiting=false}apply()}else if(d.action==='local-route'&&typeof d.hash==='string'&&d.hash.startsWith('#')){if(location.hash!==d.hash)location.hash=d.hash;else if(d.hash==='#papers'&&document.getElementById('dialog')?.open)window.dispatchEvent(new PopStateEvent('popstate'));} }
addEventListener('message',receive);
document.addEventListener('click',e=>{if(e.target.closest?.('[data-sx-full-toggle]')){e.preventDefault();e.stopImmediatePropagation();return}const a=e.target.closest?.('a[href]');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download')||a.hasAttribute('data-jump'))return;let u;try{u=new URL(a.href,location.href)}catch{return}const study=u.origin===host&&(u.pathname==='/'||u.pathname==='/index.html'||u.pathname==='/notes/'||u.pathname==='/notes/index.html'),papers=u.origin==='https://samx-papers.vercel.app'&&(u.pathname==='/'||u.pathname==='/index.html'||u.pathname==='/pyqs/'||u.pathname==='/pyqs/index.html');if(!(study||papers)||u.origin===location.origin&&u.pathname===location.pathname)return;e.preventDefault();e.stopImmediatePropagation();send('navigate',{url:u.href})},true);
const app=document.getElementById('app');if(app)new MutationObserver(refresh).observe(app,{childList:true});refresh();
window.samxFullscreen={enter,leave,toggle,exit,show,refresh,mode:()=>on?reader:'',isActive:()=>on,embedded:true};send('ready');
})();
/* Native fullscreen for SamX Study: home-only, once per document visit. */
(()=>{'use strict';
if(window.samxFullscreen?.embedded)return;
const root=document.documentElement;
let mode='',pending=false,sequence=0,notified=false,used=false;
const display=matchMedia('(display-mode: fullscreen)');
const desktop=matchMedia('(hover: hover) and (pointer: fine)');
const standalone=matchMedia('(display-mode: standalone)');
const style=document.createElement('style');
style.textContent='html:not([data-sx-home-full-available]) body [data-sx-full-toggle],html body [data-sx-full-toggle][hidden],#sx-full-exit{display:none!important}';
document.head.append(style);
function browserFull(){
 if(document.fullscreenElement||display.matches)return true;
 // F11 is not exposed reliably. On desktop use full-screen viewport geometry as a fallback.
 return desktop.matches&&!standalone.matches&&screen.width>0&&screen.height>0&&Math.abs(innerHeight-screen.height)<=2&&Math.abs(innerWidth-screen.width)<=2;
}
function homeRoute(){return root.dataset.samxApp==='study'&&document.body.classList.contains('r-home')&&(!location.hash||location.hash==='#home')&&!root.hasAttribute('data-sx-workspace')}
function canEnter(){return homeRoute()&&!used&&!pending&&!browserFull()}
function refresh(){const available=canEnter();root.toggleAttribute('data-sx-home-full-available',available);for(const b of document.querySelectorAll('[data-sx-full-toggle]')){b.hidden=!available;b.setAttribute('aria-pressed',String(browserFull()))}const frame=document.getElementById('samx-aurora-frame');try{frame?.contentWindow?.samxSyncFullButton?.()}catch{}}
function show(){} // No custom exit overlay; browser owns fullscreen UI.
function apply(next){const previous=mode;mode=next;root.toggleAttribute('data-sx-reader-full',next==='notes');root.toggleAttribute('data-sx-legacy-paper-full',next==='legacy');document.dispatchEvent(new CustomEvent('samx-fullscreen-mode',{detail:{mode:next,previous}}));refresh()}
function notice(){if(notified)return;notified=true;const t=document.createElement('div');t.setAttribute('role','status');t.textContent='Fullscreen unavailable in this browser. Normal view retained.';t.style.cssText='position:fixed;bottom:95px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#231e50;color:white;padding:10px 15px;border-radius:14px;font:700 13px system-ui;max-width:90vw;text-align:center';document.body.append(t);setTimeout(()=>{t.remove();notified=false},3000)}
function enter(next='site'){
 if(pending)return Promise.resolve(false);
 if(document.fullscreenElement){if(next!=='site')apply(next);return Promise.resolve(true)}
 if(browserFull())return Promise.resolve(true);
 if(next==='site'&&!canEnter())return Promise.resolve(false);
 if(typeof root.requestFullscreen!=='function'){if(next==='site')notice();return Promise.resolve(false)}
 const id=++sequence;pending=true;refresh();let request;
 try{request=root.requestFullscreen()}catch{pending=false;refresh();if(next==='site')notice();return Promise.resolve(false)}
 return Promise.resolve(request).then(()=>{if(id!==sequence||!document.fullscreenElement)return false;if(next==='site')used=true;apply(next);return true}).catch(()=>{if(next==='site')notice();return false}).finally(()=>{pending=false;refresh()});
}
function exit(){sequence++;apply('');if(document.fullscreenElement)try{document.exitFullscreen()?.catch(()=>{})}catch{}}
function toggle(){return canEnter()?enter('site'):Promise.resolve(false)}
function leave(which){if(mode===which&&document.fullscreenElement)apply('site');else if(mode===which)apply('')}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-sx-full-toggle]')){e.preventDefault();toggle()}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&mode)apply('');else refresh()});
addEventListener('hashchange',refresh);addEventListener('resize',refresh);addEventListener('pageshow',refresh);display.addEventListener?.('change',refresh);
new MutationObserver(refresh).observe(document.body,{attributes:true,attributeFilter:['class']});
window.samxFullscreen={enter,exit,toggle,leave,show,refresh,canEnter,mode:()=>mode,isActive:()=>browserFull()};refresh();
})();
