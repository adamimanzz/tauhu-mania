// ambil versi baru bila ada internet, guna simpanan bila offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||r.url.includes('goatcounter')||r.url.includes('gc.zgo.at'))return;
 e.respondWith(caches.open('tauhu-v1').then(c=>fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x}).catch(()=>c.match(r))))});
