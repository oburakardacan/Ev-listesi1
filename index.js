const { onDocumentWritten } = require('firebase-functions/v2/firestore');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');
initializeApp();

// Firestore'u oluştururken seçtiğin konumla AYNI olmalı.
const REGION = 'europe-west1';

exports.bildir = onDocumentWritten(
  { document: 'households/{hid}/items/{id}', region: REGION },
  async (event) => {
    const b = event.data.before.exists ? event.data.before.data() : null;
    const a = event.data.after.exists ? event.data.after.data() : null;
    if (!a) return; // silinen kayıt için bildirim yok

    let title;
    if (!b) title = '🛒 Listeye eklendi';
    else if (!b.done && a.done) title = '✅ Alındı';
    else if (b.done && !a.done) title = '🛒 Tekrar eksik';
    else return;

    const snap = await getFirestore().collection(`households/${event.params.hid}/tokens`).get();
    const docs = snap.docs.filter((d) => d.get('uid') !== a.upBy); // işlemi yapana gitmesin
    if (!docs.length) return;

    const site = `https://${process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT}.web.app/`;
    const res = await getMessaging().sendEachForMulticast({
      tokens: docs.map((d) => d.id),
      notification: { title, body: String(a.name || '') },
      webpush: { fcmOptions: { link: site }, notification: { icon: site + 'icon-192.png' } },
    });
    // Geçersiz (silinmiş/eski) cihaz anahtarlarını temizle
    await Promise.all(res.responses.map((r, i) =>
      !r.success && /not-registered|invalid-registration/.test((r.error && r.error.code) || '') ? docs[i].ref.delete() : null));
  }
);
