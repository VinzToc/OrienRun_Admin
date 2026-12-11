const V='orienrun-admin-v21';
const SHELL=['footer.js','portail-barre.js','biblio-qr.js','nouveautes.js','nouveautes.json','./','index.html','config.js','manifest.webmanifest','css/base.css','css/app.css','js/orun-core.js','js/update.js','js/labels.js','js/app.js','js/tabs2.js','eps-core.js','sp-send.js','lib/xlsx.full.min.js','lib/jspdf.umd.min.js','lib/qrcode.js','lib/leaflet/leaflet.js','lib/leaflet/leaflet.css','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('orienrun-admin')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.hostname.endsWith('openstreetmap.org')||u.hostname.endsWith('opentopomap.org')){ // tuiles déjà vues uniquement
    e.respondWith(caches.open(V+'-tiles').then(c=>c.match(r).then(h=>h||fetch(r).then(n=>{c.put(r,n.clone());return n}).catch(()=>h))));return;}
  if(u.origin!==location.origin)return;
  const T=2500, net=new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error('timeout')),T);fetch(r,{cache:'no-cache'}).then(x=>{clearTimeout(t);ok(x)},er=>{clearTimeout(t);ko(er)})});
  e.respondWith(net.then(n=>{if(n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(r,cp))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('index.html').then(x=>x||caches.match('./')):undefined)||Response.error())));
});
