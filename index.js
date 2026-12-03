
const express = require('express');
const samp = require('samptracker');

const app = express();
const PORT = process.env.PORT || 3000;

const SERVER_IP = '188.165.192.24';
const SERVER_PORT = 7341;

app.get('/', (req, res) => {
  res.json({
    service: 'Samp Free Hosting',
    status: 'Running',
    endpoint: '/api/status'
  });
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/status', (req, res) => {
  samp(
    { host: SERVER_IP, port: SERVER_PORT },
    (error, data) => {
      if (error || !data) {
        return res.json({
          online: false,
          host: SERVER_IP,
          port: SERVER_PORT
        });
      }

      res.json({
        online: true,
        host: SERVER_IP,
        port: SERVER_PORT,
        hostname: data.hostname,
        players: data.online,
        maxplayers: data.maxplayers,
        gamemode: data.gamemode,
        mapname: data.mapname
      });
    }
  );
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('SA-MP status API running on port ' + PORT);
});
