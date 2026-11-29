const CACHE='workout-ios-v41';
const ASSETS=['./','./index.html','./app.js?v=41','./native-ui.js?v=41','./native-ui.css?v=41','./supabase-sync.js?v=41','./progress.js?v=41','./vendor/framework7/framework7-bundle.min.js','./vendor/framework7/framework7-bundle.min.css','./manifest.webmanifest','./icon.svg','./connection-test.html','./connection-test.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('workout-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method==='GET'&&url.origin===self.location.origin)event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return response;}).catch(()=>caches.match(event.request)));});

self.addEventListener('message',event=>{
 const data=event.data||{};
 if(data.type!=='WORKOUT_REMINDER')return;
 event.waitUntil(self.registration.showNotification(data.title||'Workout still in progress',{
  body:data.body||'Your workout has been open for more than 1 hour.',
  tag:data.tag||'workout-reminder',
  icon:'./icon.svg',
  badge:'./icon.svg'
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=event.notification.data?.url||'./';
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const existing=list[0];
  if(existing){existing.focus();return;}
  return clients.openWindow(target);
 }));
});

self.addEventListener('push',event=>{
 let data={};
 try{data=event.data?event.data.json():{}}catch{data={body:event.data?.text?.()||''}}
 event.waitUntil(self.registration.showNotification(data.title||'Workout still in progress',{
  body:data.body||'Your workout has been open for more than 1 hour.',
  tag:data.tag||'workout-reminder',
  icon:'./icon.svg',
  badge:'./icon.svg',
  data:{url:data.url||'./'}
 }));
});
