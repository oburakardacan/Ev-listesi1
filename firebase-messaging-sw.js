importScripts(
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js',
  'firebase-config.js'
);
firebase.initializeApp(self.FIREBASE_CONFIG);
firebase.messaging(); // arka plandaki bildirimleri FCM kendisi gösterir
