/* StudyHub · รับแจ้งเตือนเด้งตอนปิดแอป (Firebase Cloud Messaging) */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({ apiKey: 'AIzaSyCSEp4Fi-cBK3e67xtuez0KF8EQmA4wbA0', authDomain: 'studyhub-9korn.firebaseapp.com', projectId: 'studyhub-9korn', storageBucket: 'studyhub-9korn.firebasestorage.app', messagingSenderId: '379876745668', appId: '1:379876745668:web:f9f1e059dd83583766c491' });
firebase.messaging();
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.FCM_MSG && e.notification.data.FCM_MSG.notification && e.notification.data.FCM_MSG.notification.click_action) || self.registration.scope;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { for (const w of ws) if (w.url.startsWith(self.registration.scope) && 'focus' in w) return w.focus(); return clients.openWindow(url); }));
});
