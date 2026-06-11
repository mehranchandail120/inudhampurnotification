# InUdhampur Notify — Vercel Backend v3

FCM push notification server for InUdhampur app.

---

## 🔗 Endpoints

| Endpoint | Method | Use |
|---|---|---|
| `/api/send-notification` | POST | Ek specific user ko push |
| `/api/broadcast` | POST | Saare users ko push (FCM topic) |
| `/api/health` | GET | Health check |

---

## 🔐 Auth
Har POST request mein header bhejo:
```
x-api-secret: inudh2024secret
```
Vercel env var: `API_SECRET`

---

## 📤 Payloads

### send-notification
```json
{
  "userId": "firebase_uid",
  "title": "Ramesh",
  "body": "Hello bhai kya haal?",
  "imageUrl": "https://...",
  "data": {
    "type": "message",
    "convId": "conv_abc123"
  }
}
```

### broadcast
```json
{
  "title": "🎉 Eid Mubarak!",
  "body": "InUdhampur team ki taraf se sabko mubarakbaad",
  "topic": "udhampur_all",
  "imageUrl": "https://...",
  "data": { "type": "broadcast" }
}
```

---

## 📋 Notification Types

| type | Android Channel | Kab bhejte hain |
|---|---|---|
| `message` | `inudhampur_messages` | Private chat message aaya |
| `like` | `inudhampur_social` | Post pe like mila |
| `comment` | `inudhampur_social` | Post pe comment aaya |
| `friend_request` | `inudhampur_social` | Kisi ne friend request bheji |
| `friend_accepted` | `inudhampur_social` | Friend request accept hui |
| `friend_removed` | `inudhampur_social` | Kisi ne friend list se remove kiya |
| `business_approved` | `inudhampur_high` | Admin ne business approve kiya |
| `business_rejected` | `inudhampur_high` | Admin ne business reject kiya |
| `business_deleted` | `inudhampur_high` | Admin ne listing delete ki |
| `contribution_approved` | `inudhampur_high` | Map contribution approved |
| `contribution_rejected` | `inudhampur_high` | Map contribution rejected |
| `suggestion_reply` | `inudhampur_high` | Admin ne suggestion pe reply kiya |
| `suggestion_status` | `inudhampur_high` | Suggestion accepted/rejected |
| `broadcast` | `inudhampur_broadcast` | Admin ka sabko message |
| `admin_notice` | `inudhampur_broadcast` | Admin ka specific user ko notice |
| `emergency_added` | `inudhampur_broadcast` | Naya emergency number add hua |

---

## ⚙️ Vercel Environment Variables
```
FIREBASE_SERVICE_ACCOUNT = { ...service account JSON... }
API_SECRET = inudh2024secret
```

## 🚀 Deploy
```bash
npm install
vercel --prod
```
