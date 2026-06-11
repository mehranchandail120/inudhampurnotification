// lib/fcm.js
const admin = require('firebase-admin');
let _init = false;

function getAdmin() {
  if (!_init) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT env var not set');
    admin.initializeApp({ credential: admin.credential.cert(JSON.parse(raw)) });
    _init = true;
  }
  return admin;
}

async function sendToToken({ token, title, body, data = {}, imageUrl, channelId = 'inudhampur_high' }) {
  const msg = {
    token,
    notification: { title, body, ...(imageUrl ? { imageUrl } : {}) },
    data: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
    android: {
      priority: 'high',
      notification: { channelId, sound: 'default', priority: 'high', ...(imageUrl ? { imageUrl } : {}) },
    },
    apns: { payload: { aps: { sound: 'default', badge: 1 } } },
  };
  try {
    const r = await getAdmin().messaging().send(msg);
    return { success: true, messageId: r };
  } catch (e) {
    console.error('[FCM] Token error:', e.code);
    return { success: false, error: e.code };
  }
}

async function sendToTopic({ topic, title, body, data = {}, imageUrl, channelId = 'inudhampur_broadcast' }) {
  const msg = {
    topic,
    notification: { title, body, ...(imageUrl ? { imageUrl } : {}) },
    data: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
    android: {
      priority: 'high',
      notification: { channelId, sound: 'default', priority: 'high', ...(imageUrl ? { imageUrl } : {}) },
    },
    apns: { payload: { aps: { sound: 'default', badge: 1 } } },
  };
  try {
    const r = await getAdmin().messaging().send(msg);
    return { success: true, messageId: r };
  } catch (e) {
    return { success: false, error: e.code };
  }
}

async function getTokenForUser(uid) {
  try {
    const doc = await getAdmin().firestore().collection('users').doc(uid).get();
    return doc.exists ? (doc.data()?.fcmToken || null) : null;
  } catch { return null; }
}

async function removeStaleToken(uid) {
  try {
    await getAdmin().firestore().collection('users').doc(uid).update({ fcmToken: null });
  } catch {}
}

module.exports = { sendToToken, sendToTopic, getTokenForUser, removeStaleToken };
