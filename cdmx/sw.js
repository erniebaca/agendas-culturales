/* Service worker mínimo: permite instalar la agenda como app en Android.
   No guarda nada en caché: siempre pide la versión más reciente. */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(function(){
    return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><p style="font:16px system-ui;padding:40px;text-align:center">Sin conexión · Offline</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
});
