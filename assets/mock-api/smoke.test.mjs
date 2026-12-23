import test from 'node:test';
import assert from 'node:assert/strict';
import { createDemoServer } from './server.mjs';

const origin = 'http://localhost:5173';
let server;
let base;

test.before(async () => {
  server = createDemoServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => new Promise(resolve => server.close(resolve)));
test.beforeEach(async () => { await fetch(`${base}/__demo/reset`, { method: 'POST' }); });

const post = (path, body) => fetch(`${base}${path}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: origin },
  body: JSON.stringify(body),
});
const scenario = body => post('/__demo/scenario', body);
const valid = slotId => ({
  slotId,
  patient: { firstName: 'Camille', lastName: 'Test', email: 'camille.test@example.test', phone: '06 00 00 00 00' },
  privacyAcknowledged: true,
  reminders: false,
});

test('santé, CORS et lecture filtrée', async () => {
  const health = await fetch(`${base}/health`);
  assert.equal(health.status, 200);
  const response = await fetch(`${base}/creneaux?city=lyon&motif=bilan&available=true`, { headers: { Origin: origin } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), origin);
  assert.deepEqual((await response.json()).map(row => row.id), ['s-lyon-01']);
});

test('origine non autorisée et filtre invalide', async () => {
  assert.equal((await fetch(`${base}/cabinets`, { headers: { Origin: 'https://example.invalid' } })).status, 403);
  assert.equal((await fetch(`${base}/creneaux?available=oui`)).status, 400);
  assert.equal((await fetch(`${base}/rendez-vous?status=inconnu`)).status, 400);
});

test('création 201 sans coordonnées renvoyées puis conflit', async () => {
  const created = await post('/rendez-vous', valid('s-lyon-01'));
  assert.equal(created.status, 201);
  const body = await created.json();
  assert.equal(body.status, 'en_attente');
  assert.equal(body.id, 'RDV-DEMO-004');
  assert.equal(JSON.stringify(body).includes('camille.test'), false);
  const list = await (await fetch(`${base}/rendez-vous`)).json();
  assert.equal(JSON.stringify(list).includes('camille.test'), false);
  assert.equal((await post('/rendez-vous', valid('s-lyon-01'))).status, 409);
});

test('validation 422 et créneau inconnu', async () => {
  const invalid = await post('/rendez-vous', { ...valid('s-lyon-02'), patient: { firstName: 'A', lastName: '', email: 'x', phone: '123' }, privacyAcknowledged: false });
  assert.equal(invalid.status, 422);
  const body = await invalid.json();
  assert.ok(body.fieldErrors.firstName && body.fieldErrors.email && body.fieldErrors.phone && body.fieldErrors.privacyAcknowledged);
  assert.equal((await post('/rendez-vous', valid('inexistant'))).status, 404);
});

test('scénarios vide, erreur lecture et erreur création', async () => {
  assert.equal((await scenario({ emptySlots: true, emptyAppointments: true })).status, 200);
  assert.deepEqual(await (await fetch(`${base}/creneaux`)).json(), []);
  assert.deepEqual(await (await fetch(`${base}/rendez-vous`)).json(), []);
  await scenario({ failGet: true });
  assert.equal((await fetch(`${base}/cabinets`)).status, 500);
  await scenario({ failGet: false, failPost: true });
  assert.equal((await post('/rendez-vous', valid('s-lyon-02'))).status, 500);
  await scenario({ failPost: false });
  assert.equal((await post('/rendez-vous', valid('s-lyon-02'))).status, 201);
});

test('conflit simulé et reset', async () => {
  await scenario({ conflictNextPost: true });
  assert.equal((await post('/rendez-vous', valid('s-lyon-03'))).status, 409);
  assert.equal((await post('/rendez-vous', valid('s-lyon-03'))).status, 409);
  await fetch(`${base}/__demo/reset`, { method: 'POST' });
  assert.equal((await post('/rendez-vous', valid('s-lyon-03'))).status, 201);
});

test('robustesse des corps', async () => {
  const badJson = await fetch(`${base}/rendez-vous`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' });
  assert.equal(badJson.status, 400);
  const badType = await fetch(`${base}/rendez-vous`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{}' });
  assert.equal(badType.status, 415);
  assert.equal((await scenario({ unknown: true })).status, 400);
  assert.equal((await scenario({ delayMs: 6000 })).status, 400);
  const tooLarge = await fetch(`${base}/rendez-vous`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ x: 'a'.repeat(17000) }) });
  assert.equal(tooLarge.status, 413);
});
