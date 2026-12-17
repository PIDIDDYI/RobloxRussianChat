// server.js — npm install ws
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    ws.on('message', (raw) => {
        let data;
        try { data = JSON.parse(raw); } catch { return; }
        if (!data.name || !data.text) return;
        data.text = String(data.text).slice(0, 200);
        const payload = JSON.stringify(data);
        for (const c of clients) {
            if (c.readyState === 1) c.send(payload);
        }
    });
    ws.on('close', () => clients.delete(ws));
});

console.log('WS chat server on :8080');
