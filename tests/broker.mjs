// Relais MQTT sur WebSocket local, identique dans son protocole aux relais publics utilisés pour la reconnexion.
import { createRequire } from 'node:module';
import http from 'node:http';
import { WebSocketServer, createWebSocketStream } from 'ws';
const require = createRequire(import.meta.url);
const Aedes = require('aedes');

export async function startBroker(port) {
  const aedes = typeof Aedes.createBroker === 'function' ? await Aedes.createBroker() : Aedes();
  const server = http.createServer();
  const wss = new WebSocketServer({ server, handleProtocols: (protos) => (protos.has('mqtt') ? 'mqtt' : false) });
  wss.on('connection', (ws) => aedes.handle(createWebSocketStream(ws)));
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  return { url: `ws://127.0.0.1:${port}/mqtt`, close: () => new Promise((r) => { wss.close(); aedes.close(() => server.close(() => r())); }) };
}
