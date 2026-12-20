// Recibe los pasos y el sueño que envía el atajo del iPhone
// y los guarda en el archivo gym-fitbit.json de tu Google Drive.
const CLAVE = 'CAMBIAR_POR_UNA_CLAVE_ALEATORIA'; // la misma que en el atajo del iPhone
const ARCHIVO = 'gym-fitbit.json';

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.k !== CLAVE) return salida_({ ok: false, error: 'clave' });
  const d = String(p.d || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return salida_({ ok: false, error: 'fecha' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const f = archivo_();
    let data;
    try { data = JSON.parse(f.getBlob().getDataAsString()); } catch (err) { data = null; }
    if (!data || typeof data.days !== 'object' || !data.days) data = { v: 1, days: {} };
    const fila = data.days[d] || {};
    const pasos = entero_(p.steps), sueno = decimal_(p.sleep), peso = decimal_(p.weight);
    if (pasos !== null && pasos > 0 && pasos < 100000) fila.steps = pasos;
    if (sueno !== null && sueno > 0 && sueno <= 16) fila.sleep = Math.round(sueno * 100) / 100;
    if (peso !== null && peso > 30 && peso < 300) fila.weight = Math.round(peso * 10) / 10;
    const pulso = entero_(p.rhr);
    if (pulso !== null && pulso >= 30 && pulso <= 120) fila.rhr = pulso;
    const ayer = entero_(p.ysteps);
    if (ayer !== null && ayer > 0 && ayer < 100000) {
      const a = new Date(new Date(d + 'T12:00:00Z').getTime() - 864e5).toISOString().slice(0, 10);
      const filaA = data.days[a] || {};
      filaA.steps = Math.max(filaA.steps || 0, ayer);
      data.days[a] = filaA;
    }
    data.days[d] = fila;
    data.v = 1;
    data.updated = new Date().toISOString();
    const dias = Object.keys(data.days).sort();
    while (dias.length > 120) delete data.days[dias.shift()];
    f.setContent(JSON.stringify(data));
    return salida_({ ok: true, dia: d, datos: fila });
  } finally {
    lock.releaseLock();
  }
}

// Ejecuta esta función una vez desde el editor para dar permiso a Drive.
function probar() {
  Logger.log(doGet({ parameter: { k: CLAVE, d: '2000-01-01', steps: '1', sleep: '1' } }).getContent());
}

function archivo_() {
  const it = DriveApp.getFilesByName(ARCHIVO);
  while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) return f; }
  return DriveApp.createFile(ARCHIVO, JSON.stringify({ v: 1, days: {} }), 'application/json');
}
function entero_(s) {
  const t = String(s == null ? '' : s).trim().split(/[.,](?=\d{1,2}$)/)[0].replace(/\D/g, '');
  return t ? parseInt(t, 10) : null;
}
function decimal_(s) {
  const t = String(s == null ? '' : s).trim().replace(',', '.').replace(/[^\d.]/g, '');
  const n = parseFloat(t);
  return t && isFinite(n) ? n : null;
}
function salida_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
