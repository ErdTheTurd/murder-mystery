import test from 'node:test';
import assert from 'node:assert/strict';
import { applyIntent, initialState, syncRoster } from '../src/game/engine.js';
import { collectStrings, endingScript, roomLogPhrase } from '../src/game/case.js';
import {
  clearActiveRoom,
  formatClock,
  joinStamp,
  loadActiveRoom,
  saveActiveRoom,
} from '../src/util.js';

const player = {
  id: 'p1',
  name: 'Ida Pell',
  look: { face: 0, tone: 0, brows: 0, eyes: 0, nose: 0, mouth: 0, hair: 0, hairInk: 0, whiskers: 0, hat: 1, coat: 0, coatInk: 0, extra: 0 },
  joinedAt: 1,
};

function start() {
  const state = initialState([player]);
  for (let i = 0; i < 4; i += 1) applyIntent(state, { type: 'brief-next', id: 'p1' });
  assert.equal(state.phase, 'investigate');
  assert.equal(state.clock, 0);
  return state;
}

test('clock labels cross midnight', () => {
  assert.equal(formatClock(0), '11:10 PM');
  assert.equal(formatClock(40), '11:50 PM');
  assert.equal(formatClock(50), '12:00 AM');
  assert.equal(formatClock(120), '1:10 AM');
});

test('briefing opens the night on the fourth step', () => {
  const state = initialState([player]);
  applyIntent(state, { type: 'brief-next' });
  applyIntent(state, { type: 'brief-next' });
  applyIntent(state, { type: 'brief-next' });
  assert.equal(state.phase, 'briefing');
  assert.equal(state.briefingPage, 3);
  applyIntent(state, { type: 'brief-next' });
  assert.equal(state.phase, 'investigate');
});

test('verdict keeps charger name after roster sync drops them', () => {
  const charger = { ...player, id: 'p-charge', name: 'Ada Reeds' };
  const witness = { ...player, id: 'p-stay', name: 'Ida Pell', joinedAt: 2 };
  const state = initialState([charger, witness]);
  for (let i = 0; i < 4; i += 1) applyIntent(state, { type: 'brief-next', id: charger.id });
  for (const spot of ['notepad', 'broadcast', 'smear']) {
    applyIntent(state, { type: 'exam', spot, id: charger.id });
  }
  applyIntent(state, {
    type: 'accuse',
    suspect: 'sera',
    proofs: ['notepad', 'broadcast', 'smear'],
    id: charger.id,
    name: charger.name,
  });
  assert.equal(state.verdict.byName, 'Ada Reeds');
  syncRoster(state, [witness]);
  assert.equal(state.roster['p-charge'], undefined);
  assert.equal(state.verdict.byName, 'Ada Reeds');
});

test('room log uses proper place names', () => {
  const state = start();
  applyIntent(state, { type: 'move', loc: 'ivo', id: 'p1', name: 'Ida Pell' });
  const line = state.log.at(-1)?.text || '';
  assert.match(line, /went to Ivo's room\./);
  assert.equal(roomLogPhrase('base'), 'the cellar');
  assert.equal(roomLogPhrase('street'), 'the Row');
});

test('active room code persists in sessionStorage for reload', () => {
  const store = {};
  global.sessionStorage = {
    getItem: (k) => store[k] ?? null,
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
  };
  clearActiveRoom();
  assert.equal(loadActiveRoom(), '');
  saveActiveRoom('hjkz');
  assert.equal(loadActiveRoom(), 'HJKZ');
  const stampA = joinStamp('HJKZ');
  const stampB = joinStamp('HJKZ');
  assert.equal(stampA, stampB);
  clearActiveRoom();
  assert.equal(loadActiveRoom(), '');
});

test('three proofs hold Sera and two do not', () => {
  const state = start();
  for (const spot of ['notepad', 'broadcast', 'smear']) {
    applyIntent(state, { type: 'exam', spot, id: 'p1' });
  }
  applyIntent(state, { type: 'accuse', suspect: 'sera', proofs: ['notepad', 'smear'], id: 'p1' });
  assert.equal(state.verdict.reason, 'thin');

  const held = start();
  for (const spot of ['notepad', 'broadcast', 'smear']) {
    applyIntent(held, { type: 'exam', spot, id: 'p1' });
  }
  applyIntent(held, { type: 'accuse', suspect: 'sera', proofs: ['notepad', 'broadcast', 'smear', 'matchbook'], id: 'p1' });
  assert.equal(held.verdict.result, 'win');
  assert.equal(held.verdict.reason, 'convicted');
  assert.equal(held.verdict.byName, 'Ida Pell');
  assert.deepEqual(held.verdict.proofs, ['notepad', 'broadcast', 'smear']);
  assert.equal(applyIntent(held, { type: 'accuse', suspect: 'nell', proofs: ['notepad'], id: 'p1' }), false);
});

test('the wrong name loses even with real proof', () => {
  const state = start();
  for (const spot of ['notepad', 'broadcast', 'smear']) {
    applyIntent(state, { type: 'exam', spot, id: 'p1' });
  }
  applyIntent(state, { type: 'accuse', suspect: 'jules', proofs: ['notepad', 'broadcast', 'smear'], id: 'p1' });
  assert.equal(state.verdict.reason, 'wrong');
});

test('the killer plants, warns, and runs on the clock', () => {
  const state = start();
  state.clock = 39;
  applyIntent(state, { type: 'tick', n: 1 });
  assert.equal(state.flags.glovePlanted, true);
  assert.equal(applyIntent(state, { type: 'exam', spot: 'glove', id: 'p1' }), true);
  assert.ok(state.discovered.glove);

  const early = start();
  assert.equal(applyIntent(early, { type: 'exam', spot: 'glove', id: 'p1' }), false);

  const saved = start();
  applyIntent(saved, { type: 'move', loc: 'base', id: 'p1' });
  applyIntent(saved, { type: 'greet', person: 'bram', id: 'p1' });
  saved.clock = 84;
  applyIntent(saved, { type: 'tick', n: 1 });
  assert.equal(saved.flags.bramSilenced, false);
  assert.equal(saved.flags.bramFound, true);

  const lost = start();
  lost.clock = 84;
  applyIntent(lost, { type: 'tick', n: 1 });
  assert.equal(lost.flags.bramSilenced, true);
  assert.ok(lost.beats.some((beat) => beat.id === 'bram'));

  const flee = start();
  flee.clock = 119;
  applyIntent(flee, { type: 'tick', n: 1 });
  assert.equal(flee.phase, 'ending');
  assert.equal(flee.verdict.reason, 'flee');
});

test('Bram\'s account becomes proof only after he speaks', () => {
  const state = start();
  applyIntent(state, { type: 'greet', person: 'bram', id: 'p1' });
  assert.equal(state.discovered.bram, undefined);
  applyIntent(state, { type: 'talk', topic: 'bram-saw', id: 'p1' });
  assert.ok(state.discovered.bram);
});

test('copy has no em dash, emoji, or shout', () => {
  const bag = collectStrings();
  const samples = [
    { result: 'win', reason: 'convicted', suspect: 'sera', proofs: ['notepad', 'broadcast', 'smear'], clock: 20, bramSilenced: false, bramFound: true },
    { result: 'win', reason: 'convicted', suspect: 'sera', proofs: ['bramtrace'], clock: 10, bramSilenced: true, bramFound: false },
    { result: 'lose', reason: 'thin', suspect: 'sera', proofs: ['notepad'], clock: 12, bramSilenced: false, bramFound: false },
    { result: 'lose', reason: 'flee', suspect: 'sera', proofs: [], clock: 120, bramSilenced: false, bramFound: false },
    { result: 'lose', reason: 'wrong', suspect: 'nell', proofs: [], clock: 40, bramSilenced: false, bramFound: false },
    { result: 'lose', reason: 'wrong', suspect: 'jules', proofs: [], clock: 40, bramSilenced: false, bramFound: false },
    { result: 'lose', reason: 'wrong', suspect: 'ivo', proofs: [], clock: 40, bramSilenced: false, bramFound: false },
    { result: 'lose', reason: 'wrong', suspect: 'pike', proofs: [], clock: 40, bramSilenced: false, bramFound: false },
  ];
  for (const verdict of samples) {
    for (const panel of endingScript(verdict, 'Ida Pell')) {
      bag.push(panel.kicker, panel.text);
    }
  }
  const bad = /[\u2014\u2013\u2012\u{1F000}-\u{1FAFF}]/u;
  for (const line of bag) {
    assert.equal(bad.test(line), false, line);
    assert.equal(line.includes('!'), false, line);
  }
});
