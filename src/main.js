import './style.css';
import { audio, setMuted, unlockAudio } from './audio.js';
import { CLUES, SPOTS, TOPICS, sanitizeLook } from './game/case.js';
import { DEFAULT_LOOK, PART_ROWS } from './art/portrait.js';
import { createRoom, createSolo } from './net/session.js';
import { render } from './ui/screens.js';
import {
  clearActiveRoom,
  clearRoomSnap,
  joinStamp,
  loadActiveRoom,
  loadDetective,
  makeCode,
  playerId,
  sanitizeName,
  saveActiveRoom,
  saveDetective,
  setSoundPref,
  soundPref,
} from './util.js';

const app = document.querySelector('#app');
const SELF = playerId();
let net = null;
let ticket = 0;

function readFace() {
  const raw = loadDetective();
  if (!raw) return null;
  const name = sanitizeName(raw.name);
  if (!name) return null;
  return { name, ...sanitizeLook(raw) };
}

const ui = {
  screen: 'menu',
  detective: readFace(),
  draft: null,
  nameError: '',
  folder: 'main',
  joinDraft: '',
  noteDraft: '',
  error: '',
  conn: '',
  code: '',
  copied: false,
  talk: null,
  line: null,
  clueId: null,
  suspect: null,
  pins: [],
  warn: '',
  beat: null,
  queue: [],
  seen: [],
  gameId: null,
  sang: false,
  leaveArm: false,
  afterCreate: null,
  lastScreen: null,
  lastLoc: null,
  shake: false,
  splash: false,
  wipe: false,
  live: '',
  soundOn: soundPref(),
  pad: 'face',
};

setMuted(!ui.soundOn);

function me() {
  return {
    id: SELF,
    name: ui.detective.name,
    look: sanitizeLook(ui.detective),
    joinedAt: Date.now(),
  };
}

function followPhase() {
  const state = net?.state;
  if (state && state.gameId !== ui.gameId) {
    ui.gameId = state.gameId;
    ui.seen = [];
    ui.queue = [];
    ui.beat = null;
    ui.sang = false;
    ui.talk = null;
    ui.clueId = null;
    ui.suspect = null;
    ui.pins = [];
  }
  if (!state) return;
  if (ui.talk === 'bram' && state.flags.bramSilenced) ui.talk = null;
  if (state.phase === 'ending') ui.screen = 'ending';
  else if (state.phase === 'briefing') ui.screen = 'brief';
  else if (state.phase === 'investigate' && ['brief', 'lobby', 'menu', 'ending', 'create'].includes(ui.screen)) {
    ui.screen = 'play';
  }
  if (state.phase === 'ending' && !ui.sang) {
    ui.sang = true;
    const code = net?.code || ui.code;
    clearActiveRoom();
    if (code) clearRoomSnap(code);
    if (state.verdict?.result === 'win') audio.win();
    else audio.lose();
  }
}

function pullBeats() {
  const state = net?.state;
  if (!state) return;
  for (const beat of state.beats) {
    if (ui.seen.includes(beat.id)) continue;
    ui.seen.push(beat.id);
    if (state.phase !== 'ending') ui.queue.push(beat);
  }
  if (!ui.beat && ui.queue.length) {
    ui.beat = ui.queue.shift();
    ui.shake = true;
    ui.splash = true;
    audio.hit();
  }
}

function draw() {
  followPhase();
  if (ui.screen !== ui.lastScreen) {
    if (ui.lastScreen) {
      ui.wipe = true;
      audio.page();
    }
    ui.lastScreen = ui.screen;
  }
  pullBeats();
  const loc = net?.state?.roster?.[SELF]?.location || null;
  const locEnter = ui.screen === 'play' && loc !== ui.lastLoc;
  if (ui.screen === 'play' && loc) ui.lastLoc = loc;
  const focusId = document.activeElement?.id;
  const selStart = document.activeElement?.selectionStart;
  const selEnd = document.activeElement?.selectionEnd;
  const keep = document.querySelector('.scroll-keep');
  const scrollTop = keep?.scrollTop || 0;
  app.innerHTML = render({
    screen: ui.screen,
    detective: ui.detective,
    draft: ui.draft,
    nameError: ui.nameError,
    folder: ui.folder,
    joinDraft: ui.joinDraft,
    noteDraft: ui.noteDraft,
    error: ui.error,
    conn: ui.conn,
    code: net?.code || ui.code,
    copied: ui.copied,
    talk: ui.talk,
    line: ui.line,
    clueId: ui.clueId,
    suspect: ui.suspect,
    pins: ui.pins,
    warn: ui.warn,
    beat: ui.beat,
    leaveArm: ui.leaveArm,
    soundOn: ui.soundOn,
    pad: ui.pad,
    state: net?.state || null,
    members: net?.members || [],
    isHost: Boolean(net?.isHost),
    selfId: SELF,
    live: ui.live,
    fx: { shake: ui.shake, splash: ui.splash, wipe: ui.wipe, locEnter },
  });
  ui.shake = false;
  ui.splash = false;
  ui.wipe = false;
  const next = focusId && document.getElementById(focusId);
  if (next) {
    next.focus();
    if (selStart != null && next.setSelectionRange) next.setSelectionRange(selStart, selEnd);
  }
  const again = document.querySelector('.scroll-keep');
  if (again) again.scrollTop = scrollTop;
}

function needFace(next) {
  ui.afterCreate = next;
  ui.draft = { ...(ui.detective || DEFAULT_LOOK), name: ui.detective?.name || '' };
  ui.nameError = '';
  ui.screen = 'create';
  draw();
}

function startSolo() {
  if (!ui.detective) return needFace('solo');
  clearActiveRoom();
  if (net) net.leave();
  net = createSolo(me());
  net.onUpdate(draw);
  ui.error = '';
  ui.conn = '';
  net.start();
}

async function connect(code) {
  ticket += 1;
  const mine = ticket;
  if (net) await net.leave();
  net = null;
  ui.screen = 'lobby';
  ui.conn = 'connecting';
  ui.error = '';
  ui.code = code;
  draw();
  try {
    const session = await createRoom({
      code,
      player: { ...me(), joinedAt: joinStamp(code) },
    });
    if (mine !== ticket) {
      session.leave();
      return;
    }
    net = session;
    net.onUpdate(draw);
    ui.conn = 'live';
    saveActiveRoom(code);
    draw();
  } catch {
    if (mine !== ticket) return;
    ui.conn = '';
    ui.screen = 'menu';
    ui.error = 'The line is dead. Work alone, or try the code again.';
    draw();
  }
}

function leaveGame() {
  ticket += 1;
  const code = net?.code || ui.code;
  clearActiveRoom();
  if (code) clearRoomSnap(code);
  if (net) net.leave();
  net = null;
  ui.screen = 'menu';
  ui.conn = '';
  ui.code = '';
  ui.talk = null;
  ui.beat = null;
  ui.queue = [];
  ui.leaveArm = false;
  ui.clueId = null;
  draw();
}

function acted(intent) {
  if (!net) return false;
  return net.act(intent);
}

function onAct(act, el) {
  unlockAudio();
  if (act !== 'leave') ui.leaveArm = false;
  const arg = el.dataset.arg || '';

  if (act === 'toggle-sound') {
    ui.soundOn = !ui.soundOn;
    setSoundPref(ui.soundOn);
    setMuted(!ui.soundOn);
    if (ui.soundOn) audio.tap();
    draw();
    return;
  }
  if (act === 'menu' || act === 'folder-main') {
    ui.folder = 'main';
    ui.screen = 'menu';
    ui.error = '';
    draw();
    return;
  }
  if (act === 'go-create') return needFace(null);
  if (act === 'show-join') {
    ui.folder = 'join';
    ui.error = '';
    draw();
    return;
  }
  if (act === 'solo') return startSolo();
  if (act === 'open-room') {
    if (!ui.detective) return needFace('host');
    return connect(makeCode());
  }
  if (act === 'join-room') {
    const code = (document.getElementById('room-code')?.value || ui.joinDraft || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    ui.joinDraft = code;
    if (code.length !== 4) {
      ui.error = 'Use four letters.';
      draw();
      return;
    }
    ui.error = '';
    if (!ui.detective) return needFace('join');
    return connect(code);
  }
  if (act === 'copy-code') {
    const code = net?.code || ui.code;
    navigator.clipboard?.writeText(code).then(() => {
      ui.copied = true;
      draw();
      setTimeout(() => {
        ui.copied = false;
        draw();
      }, 900);
    }).catch(() => {});
    return;
  }
  if (act === 'leave') {
    if (!ui.leaveArm && net?.state?.phase === 'investigate') {
      ui.leaveArm = true;
      draw();
      return;
    }
    leaveGame();
    return;
  }
  if (act === 'pad') {
    ui.pad = arg || 'face';
    draw();
    return;
  }
  if (act === 'set' && ui.draft) {
    ui.draft[el.dataset.part] = Number(el.dataset.val);
    draw();
    return;
  }
  if (act === 'scratch' && ui.draft) {
    for (const [part, , count] of PART_ROWS) ui.draft[part] = Math.floor(Math.random() * count);
    ui.shake = true;
    audio.scratch();
    draw();
    return;
  }
  if (act === 'save-face') {
    const name = sanitizeName(document.getElementById('det-name')?.value || ui.draft?.name || '');
    if (!name) {
      ui.nameError = 'The file needs a name.';
      draw();
      return;
    }
    ui.draft.name = name;
    ui.detective = { name, ...sanitizeLook(ui.draft) };
    saveDetective(ui.detective);
    audio.stamp();
    const next = ui.afterCreate;
    ui.afterCreate = null;
    ui.nameError = '';
    if (next === 'solo') return startSolo();
    if (next === 'host') return connect(makeCode());
    if (next === 'join') {
      ui.folder = 'join';
      ui.screen = 'menu';
      draw();
      return;
    }
    ui.screen = 'menu';
    draw();
    return;
  }
  if (act === 'start-case') {
    net?.start();
    return;
  }
  if (act === 'brief-next') {
    audio.tap();
    if (!acted({ type: 'brief-next' })) draw();
    return;
  }
  if (act === 'move') {
    ui.talk = null;
    ui.clueId = null;
    audio.foot();
    if (arg === 'bay') audio.static();
    if (!acted({ type: 'move', loc: arg })) draw();
    return;
  }
  if (act === 'exam') {
    const spot = SPOTS[arg];
    if (!spot) return;
    ui.clueId = spot.clue;
    ui.talk = null;
    ui.live = CLUES[spot.clue].title;
    ui.shake = true;
    ui.splash = true;
    if (net?.state?.discovered[spot.clue]) audio.tap();
    else audio.pocket();
    if (arg === 'broadcast') audio.static();
    if (arg === 'boiler') audio.metal();
    if (!acted({ type: 'exam', spot: arg })) draw();
    return;
  }
  if (act === 'person') {
    ui.talk = arg;
    ui.line = null;
    ui.clueId = null;
    audio.tap();
    if (!acted({ type: 'greet', person: arg })) draw();
    return;
  }
  if (act === 'topic') {
    ui.line = TOPICS[arg]?.text || ui.line;
    audio.tap();
    if (!acted({ type: 'talk', topic: arg })) draw();
    return;
  }
  if (act === 'close-talk' || act === 'close-clue') {
    ui.talk = null;
    ui.clueId = null;
    draw();
    return;
  }
  if (act === 'open-notes') {
    ui.screen = 'notes';
    draw();
    return;
  }
  if (act === 'close-notes' || act === 'close-accuse') {
    ui.screen = 'play';
    draw();
    return;
  }
  if (act === 'open-accuse') {
    ui.screen = 'accuse';
    ui.warn = '';
    draw();
    return;
  }
  if (act === 'pick-suspect') {
    ui.suspect = arg;
    ui.warn = '';
    draw();
    return;
  }
  if (act === 'pin-proof') {
    ui.pins = ui.pins.includes(arg) ? ui.pins.filter((id) => id !== arg) : [...ui.pins, arg];
    draw();
    return;
  }
  if (act === 'file-charge') {
    if (!ui.suspect) {
      ui.warn = 'Pin a name first.';
      draw();
      return;
    }
    audio.stamp();
    if (!acted({ type: 'accuse', suspect: ui.suspect, proofs: ui.pins })) draw();
    return;
  }
  if (act === 'pin-note') {
    const text = document.getElementById('note-input')?.value || ui.noteDraft;
    ui.noteDraft = '';
    if (!acted({ type: 'note', text })) draw();
    return;
  }
  if (act === 'dismiss-beat') {
    ui.beat = ui.queue.shift() || null;
    if (ui.beat) {
      ui.shake = true;
      ui.splash = true;
      audio.hit();
    }
    draw();
  }
}

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-act]');
  if (!el) return;
  onAct(el.dataset.act, el);
});

app.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    const id = event.target?.id;
    if (id === 'det-name') onAct('save-face', event.target);
    else if (id === 'room-code') onAct('join-room', event.target);
    else if (id === 'note-input') onAct('pin-note', event.target);
    else if (event.target.tagName !== 'BUTTON' && event.target.tagName !== 'INPUT') {
      const el = event.target.closest?.('[data-act]');
      if (el) onAct(el.dataset.act, el);
    }
  }
  if (event.key === 'Escape') {
    if (ui.beat) onAct('dismiss-beat', app);
    else if (ui.clueId || ui.talk) onAct('close-clue', app);
    else if (ui.screen === 'notes') onAct('close-notes', app);
    else if (ui.screen === 'accuse') onAct('close-accuse', app);
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'det-name' && ui.draft) ui.draft.name = event.target.value;
  if (event.target.id === 'note-input') ui.noteDraft = event.target.value;
  if (event.target.id === 'room-code') ui.joinDraft = event.target.value.toUpperCase();
});

async function resumeRoomIfSaved() {
  const code = loadActiveRoom();
  if (!code) return;
  if (!ui.detective) {
    clearActiveRoom();
    return;
  }
  await connect(code);
}

draw();
void resumeRoomIfSaved();
