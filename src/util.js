export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

export function formatClock(offset) {
  const total = (23 * 60 + 10 + (offset || 0)) % (24 * 60);
  let h = Math.floor(total / 60);
  const m = total % 60;
  const ap = h >= 12 ? 'PM' : 'AM';
  h %= 12;
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, '0')} ${ap}`;
}

export function sanitizeName(value) {
  return String(value || '')
    .replace(/[^A-Za-z '\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 16);
}

export function sanitizeNote(value) {
  return String(value || '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

export function makeCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const buf = new Uint8Array(4);
  crypto.getRandomValues(buf);
  return [...buf].map((n) => alphabet[n % alphabet.length]).join('');
}

export function playerId() {
  const key = 'mm-id';
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(key, id);
  }
  return id;
}

export function joinStamp(code) {
  const key = `mm-at-${code}`;
  let value = sessionStorage.getItem(key);
  if (!value) {
    value = String(Date.now());
    sessionStorage.setItem(key, value);
  }
  return Number(value);
}

const ACTIVE_ROOM_KEY = 'mm-active-room';

export function saveActiveRoom(code) {
  const c = String(code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  if (c.length === 4) sessionStorage.setItem(ACTIVE_ROOM_KEY, c);
}

export function loadActiveRoom() {
  const c = String(sessionStorage.getItem(ACTIVE_ROOM_KEY) || '').toUpperCase();
  return /^[A-Z]{4}$/.test(c) ? c : '';
}

export function clearActiveRoom() {
  sessionStorage.removeItem(ACTIVE_ROOM_KEY);
}

export function clearRoomSnap(code) {
  if (!code) return;
  sessionStorage.removeItem(`mm-snap-${code.toUpperCase()}`);
}

export function loadDetective() {
  try {
    const raw = localStorage.getItem('mm-detective');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveDetective(look) {
  localStorage.setItem('mm-detective', JSON.stringify(look));
}

export function soundPref() {
  return localStorage.getItem('mm-sound') !== 'off';
}

export function setSoundPref(on) {
  localStorage.setItem('mm-sound', on ? 'on' : 'off');
}

export function listJoin(items) {
  if (!items.length) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items.at(-1)}`;
}
