import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const fixture = JSON.parse(await readFile(new URL('./fixtures.json', import.meta.url), 'utf8'));
const defaultScenario = () => ({ delayMs: 0, emptySlots: false, emptyAppointments: false, failGet: false, failPost: false, conflictNextPost: false });
const statusValues = new Set(['en_attente', 'confirme', 'annule']);
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const textLength = value => typeof value === 'string' && value.trim().length >= 2 && value.trim().length <= 80;
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);

class ApiError extends Error {
  constructor(status, code, message, fieldErrors) {
    super(message);
    Object.assign(this, { status, code, fieldErrors });
  }
}

async function readJson(req) {
  if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) {
    throw new ApiError(415, 'CONTENT_TYPE', 'Un corps JSON est attendu.');
  }
  let body = '';
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 16384) throw new ApiError(413, 'BODY_TOO_LARGE', 'Corps de requête trop volumineux.');
    body += chunk;
  }
  let parsed;
  try { parsed = JSON.parse(body); }
  catch { throw new ApiError(400, 'INVALID_JSON', 'Le corps JSON est invalide.'); }
  if (!isRecord(parsed)) throw new ApiError(400, 'INVALID_OBJECT', 'Un objet JSON est attendu.');
  return parsed;
}

export function createDemoServer({ origins = ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4173', 'http://127.0.0.1:4173'] } = {}) {
  const allowedOrigins = new Set(origins);
  let data = structuredClone(fixture);
  let scenario = defaultScenario();
  let sequence = 4;
  const reset = () => { data = structuredClone(fixture); scenario = defaultScenario(); sequence = 4; };

  return http.createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(status === 204 ? undefined : JSON.stringify(body));
    };
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    const origin = req.headers.origin;
    if (origin && !allowedOrigins.has(origin)) {
      send(403, { code: 'ORIGIN_DENIED', message: 'Origine de démonstration non autorisée.' });
      return;
    }
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    if (req.method === 'OPTIONS') { send(204); return; }
    try {
      const url = new URL(req.url, 'http://127.0.0.1');
      const path = url.pathname;
      if (req.method === 'GET' && path === '/health') { send(200, { status: 'ok' }); return; }
      if (req.method === 'POST' && path === '/__demo/reset') { reset(); send(200, { status: 'reset' }); return; }
      if (req.method === 'POST' && path === '/__demo/scenario') {
        const patch = await readJson(req);
        for (const [key, value] of Object.entries(patch)) {
          if (!Object.hasOwn(scenario, key)) throw new ApiError(400, 'INVALID_SCENARIO', 'Option de scénario inconnue.');
          const valid = key === 'delayMs' ? Number.isInteger(value) && value >= 0 && value <= 5000 : typeof value === 'boolean';
          if (!valid) throw new ApiError(400, 'INVALID_SCENARIO', 'Valeur de scénario invalide.');
        }
        scenario = { ...scenario, ...patch };
        send(200, scenario);
        return;
      }
      const businessPath = ['/cabinets', '/creneaux', '/rendez-vous'].includes(path);
      if (businessPath && scenario.delayMs) await new Promise(resolve => setTimeout(resolve, scenario.delayMs));
      if (businessPath && req.method === 'GET' && scenario.failGet) throw new ApiError(500, 'DEMO_GET_ERROR', 'Service de lecture temporairement indisponible.');
      if (req.method === 'GET' && path === '/cabinets') { send(200, data.cabinets); return; }
      if (req.method === 'GET' && path === '/creneaux') {
        const available = url.searchParams.get('available');
        if (available !== null && !['true', 'false'].includes(available)) throw new ApiError(400, 'INVALID_FILTER', 'Filtre de disponibilité invalide.');
        let rows = scenario.emptySlots ? [] : data.creneaux;
        const cabinetId = url.searchParams.get('cabinetId');
        const city = url.searchParams.get('city');
        const motif = url.searchParams.get('motif');
        if (cabinetId) rows = rows.filter(row => row.cabinetId === cabinetId);
        if (city) rows = rows.filter(row => data.cabinets.some(cabinet => cabinet.id === row.cabinetId && normalize(cabinet.city) === normalize(city.trim())));
        if (motif) rows = rows.filter(row => row.motif === motif);
        if (available !== null) rows = rows.filter(row => row.available === (available === 'true'));
        send(200, [...rows].sort((a, b) => a.startsAt.localeCompare(b.startsAt)));
        return;
      }
      if (req.method === 'GET' && path === '/rendez-vous') {
        const status = url.searchParams.get('status');
        if (status !== null && !statusValues.has(status)) throw new ApiError(400, 'INVALID_FILTER', 'Statut invalide.');
        const rows = scenario.emptyAppointments ? [] : data.rendezVous;
        send(200, status ? rows.filter(row => row.status === status) : rows);
        return;
      }
      if (req.method === 'POST' && path === '/rendez-vous') {
        const body = await readJson(req);
        if (scenario.failPost) throw new ApiError(500, 'DEMO_POST_ERROR', 'Enregistrement temporairement indisponible.');
        const errors = {};
        const patient = isRecord(body.patient) ? body.patient : {};
        if (!textLength(patient.firstName)) errors.firstName = 'Prénom : entre 2 et 80 caractères.';
        if (!textLength(patient.lastName)) errors.lastName = 'Nom : entre 2 et 80 caractères.';
        if (typeof patient.email !== 'string' || patient.email.trim().length < 5 || patient.email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patient.email.trim())) errors.email = 'Indiquez une adresse e-mail valide.';
        const phone = typeof patient.phone === 'string' ? patient.phone.replace(/[\s.()\-]/g, '') : '';
        if (!/^(?:0\d{9}|\+33\d{9})$/.test(phone)) errors.phone = 'Indiquez un téléphone français au format attendu.';
        if (typeof body.slotId !== 'string' || !body.slotId.trim()) errors.slotId = 'Choisissez un créneau.';
        if (body.privacyAcknowledged !== true) errors.privacyAcknowledged = 'Confirmez la lecture de l’information de démonstration.';
        if (body.reminders !== undefined && typeof body.reminders !== 'boolean') errors.reminders = 'Option de rappel invalide.';
        if (Object.keys(errors).length) throw new ApiError(422, 'VALIDATION_ERROR', 'Vérifiez les champs signalés.', errors);
        const slot = data.creneaux.find(row => row.id === body.slotId);
        if (!slot) throw new ApiError(404, 'SLOT_NOT_FOUND', 'Créneau introuvable.');
        if (scenario.conflictNextPost) {
          scenario.conflictNextPost = false;
          slot.available = false;
          throw new ApiError(409, 'SLOT_UNAVAILABLE', 'Ce créneau vient d’être réservé.');
        }
        if (!slot.available) throw new ApiError(409, 'SLOT_UNAVAILABLE', 'Ce créneau n’est plus disponible.');
        slot.available = false;
        const appointment = {
          id: `RDV-DEMO-${String(sequence++).padStart(3, '0')}`,
          cabinetId: slot.cabinetId, slotId: slot.id, startsAt: slot.startsAt,
          motif: slot.motif, status: 'en_attente', createdAt: new Date().toISOString(), reminders: body.reminders ?? false,
        };
        data.rendezVous.push(appointment);
        send(201, appointment);
        return;
      }
      throw new ApiError(404, 'NOT_FOUND', 'Ressource introuvable.');
    } catch (error) {
      const known = error instanceof ApiError;
      const response = { code: known ? error.code : 'INTERNAL_ERROR', message: known ? error.message : 'Erreur interne contrôlée.' };
      if (known && error.fieldErrors) response.fieldErrors = error.fieldErrors;
      send(known ? error.status : 500, response);
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 4010);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT invalide.');
  const originArg = process.argv.find(arg => arg.startsWith('--origins='));
  const server = createDemoServer(originArg ? { origins: originArg.slice('--origins='.length).split(',') } : {});
  server.listen(port, '127.0.0.1', () => console.info(`Mock ChapeauDent local : http://127.0.0.1:${port}`));
  server.on('error', error => { console.error(`Mock indisponible (${error.code ?? 'erreur'}).`); process.exitCode = 1; });
  process.on('SIGINT', () => server.close());
  process.on('SIGTERM', () => server.close());
}
