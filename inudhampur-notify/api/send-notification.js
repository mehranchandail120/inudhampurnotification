// api/send-notification.js
// POST /api/send-notification
// Body: { userId, title, body, data?, imageUrl? }
// Header: x-api-secret

const { sendToToken, getTokenForUser, removeStaleToken } = require('../lib/fcm');

const API_SECRET = process.env.API_SECRET || 'inudh2024secret';

function channelForType(type) {
  switch (type) {
    case 'message':
      return 'inudhampur_messages';
    case 'like':
    case 'comment':
    case 'friend_request':
    case 'friend_accepted':
    case 'friend_removed':
      return 'inudhampur_social';
    case 'broadcast':
    case 'admin_notice':
    case 'emergency_added':
      return 'inudhampur_broadcast';
    default:
      // business_approved, business_rejected, business_deleted,
      // contribution_approved, contribution_rejected,
      // suggestion_reply, suggestion_status
      return 'inudhampur_high';
  }
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const secret = req.headers['x-api-secret'];
  if (secret !== API_SECRET) return res.status(401).json({ error: 'Unauthorized' });

  const { userId, title, body, data = {}, imageUrl } = req.body || {};
  if (!userId || !title || !body) {
    return res.status(400).json({ error: 'userId, title, body required' });
  }

  try {
    const token = await getTokenForUser(userId);
    if (!token) {
      console.log(`[notify] No token for ${userId}`);
      return res.status(200).json({ success: false, reason: 'no_token' });
    }

    const channelId = channelForType(data.type || '');
    const result = await sendToToken({ token, title, body, data, imageUrl, channelId });

    if (!result.success) {
      const staleErrors = [
        'messaging/invalid-registration-token',
        'messaging/registration-token-not-registered',
      ];
      if (staleErrors.includes(result.error)) {
        await removeStaleToken(userId);
      }
      return res.status(200).json({ success: false, error: result.error });
    }

    return res.status(200).json({ success: true, messageId: result.messageId });
  } catch (err) {
    console.error('[notify] Error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
