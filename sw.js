/* Offline support for the ME25401 site.
   Pages and data: network first (students always get the latest when online), saved copy when offline.
   Fonts and the maths library from the CDN: saved copy first.
   The small core is saved on the first visit; the full pack (about 0.7 MB) only when the student taps "Save for offline". */
var CORE='te1-core-v1',PACK='te1-pack',CDN='te1-cdn-v1';
var CORE_FILES=['./','index.html','common.js','site-config.js','schedule.js','cme.css','kcet-banner.jpg','daily.js','progress.html','passport.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CORE).then(function(c){return c.addAll(CORE_FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return /^te1-(core|cdn)-/.test(k)&&k!==CORE&&k!==CDN}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){
  e.respondWith(fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.has(PACK).then(function(h){caches.open(h?PACK:CORE).then(function(c){c.put(r,cp)})})}return res})
   .catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')})}));return}
 if(/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host)){
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(CDN).then(function(c){c.put(r,cp)});return res})}))}
});
