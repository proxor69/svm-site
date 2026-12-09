/* Филин — сервис-воркер
   Даёт установку PWA и офлайн-каркас. Push-уведомления на чистом
   GitHub Pages обходятся без сервера только с Web Push — нужен бэкенд,
   поэтому пока воркер ставится, но пушей не шлёт. */
self.addEventListener("install",function(e){
  e.waitUntil(
    caches.open("filin-v2").then(function(c){
      return c.addAll(["./filin.html","./filin-manifest.json","./img/filyn-logo.webp","./sound/hoot.mp3","./sound/open.mp3"]);
    })
  );
  self.skipWaiting();
});
self.addEventListener("activate",function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){return k.startsWith("filin-")&&k!=="filin-v2";}).map(function(k){return caches.delete(k);}));
    })
  );
  e.waitUntil(clients.claim());
});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET") return;
  var url=new URL(req.url);
  // Не кэшируем запросы к Supabase (живые данные)
  if(url.hostname.indexOf("supabase")>=0) return;
  e.respondWith(
    caches.match(req).then(function(hit){
      return hit || fetch(req).then(function(resp){
        if(resp&&resp.status===200&&url.origin===location.origin){
          var clone=resp.clone();
          caches.open("filin-v2").then(function(c){c.put(req,clone);});
        }
        return resp;
      }).catch(function(){ return caches.match("./filin.html"); });
    })
  );
});