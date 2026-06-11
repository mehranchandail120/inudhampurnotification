// api/broadcast.js
const { sendToTopic } = require('../lib/fcm');
const API_SECRET = process.env.API_SECRET || 'inudh2024secret';

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (req.headers['x-api-secret'] !== API_SECRET) return res.status(401).json({ error: 'Unauthorized' });

  const { title, body, data = {}, topic = 'udhampur_all', imageUrl } = req.body || {};
  if (!title || !body) return res.status(400).json({ error: 'title and body required' });

  try {
    const result = await sendToTopic({
      topic, title, body,
      data: { ...data, type: data.type || 'broadcast' },
      imageUrl,
      channelId: 'inudhampur_broadcast',
    });
    return res.status(200).json(result);
  } catch (err) {
    console.error('[broadcast]', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
