import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const channels = req.query.channels?.split(',') || ['Email', 'SMS', 'Push', 'WhatsApp'];
  const audiences = ['VIP', 'New Users', 'Churned', 'High Spenders'];
  const messages = [
    'Special discount just for you!',
    'We miss you! Here is a gift.',
    'Early access to our sale.',
    'Limited-time offer on bestsellers.'
  ];

  let count = 0;
  const interval = setInterval(() => {
    if (count >= 10) {
      res.write(`event: end\ndata: Stream ended\n\n`);
      clearInterval(interval);
      res.end();
      return;
    }

    const payload = {
      audience: audiences[Math.floor(Math.random() * audiences.length)],
      channel: channels[Math.floor(Math.random() * channels.length)],
      message: messages[Math.floor(Math.random() * messages.length)],
      send_time: new Date(Date.now() + Math.random() * 3600000).toISOString(),
      campaign_id: Math.random().toString(36).substring(2, 10)
    };

    res.write(`data: ${JSON.stringify(payload)}\n\n`);
    count++;
  }, 1000);
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
