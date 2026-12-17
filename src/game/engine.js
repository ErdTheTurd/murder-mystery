import {
  BRIEFING,
  CLUES,
  PEOPLE,
  ROOMS,
  SPOTS,
  TOPICS,
  roomLogPhrase,
  spotOpen,
  sanitizeLook,
} from './case.js';
import { sanitizeName, sanitizeNote } from '../util.js';

export function initialState(members) {
  const roster = {};
  for (const member of members) {
    roster[member.id] = {
      name: sanitizeName(member.name) || 'Detective',
      look: sanitizeLook(member.look || {}),
      location: 'hall',
      joinedAt: member.joinedAt || 0,
    };
  }
  return {
    gameId: crypto.randomUUID(),
    phase: 'briefing',
    briefingPage: 0,
    clock: 0,
    roster,
    discovered: {},
    heard: {},
    notes: [],
    flags: {
      glovePlanted: false,
      slam: false,
      bramFound: false,
      bramSilenced: false,
    },
    beats: [],
    log: [],
    verdict: null,
    seq: 1,
  };
}

function pushLog(state, text) {
  state.log.push({ clock: state.clock, text });
  if (state.log.length > 16) state.log.shift();
}

function resolveBeats(state) {
  if (state.verdict || state.phase !== 'investigate') return;
  if (state.clock >= 40 && !state.flags.glovePlanted) {
    state.flags.glovePlanted = true;
    state.beats.push({ id: 'glove', clock: state.clock });
    pushLog(state, 'A glove shows up in Jules Calder\'s coat.');
  }
  if (state.clock >= 70 && !state.flags.slam) {
    state.flags.slam = true;
    const id = state.flags.bramFound ? 'slam-safe' : 'slam';
    state.beats.push({ id, clock: state.clock });
    pushLog(state, state.flags.bramFound
      ? 'A door slams in the cellar. Bram stays put.'
      : 'A door slams in the cellar.');
  }
  if (state.clock >= 85 && !state.flags.bramFound && !state.flags.bramSilenced) {
    state.flags.bramSilenced = true;
    state.beats.push({ id: 'bram', clock: state.clock });
    pushLog(state, 'Bram Elloway is gone. A badge is left in the coal.');
  }
  if (state.clock >= 120) {
    state.verdict = {
      result: 'lose',
      reason: 'flee',
      suspect: 'sera',
      proofs: [],
      by: null,
      clock: state.clock,
      bramSilenced: state.flags.bramSilenced,
      bramFound: state.flags.bramFound,
    };
    state.phase = 'ending';
    pushLog(state, 'The 1:10 tram leaves.');
  }
}

function advance(state, mins) {
  if (state.phase !== 'investigate' || state.verdict) return;
  state.clock += mins;
  resolveBeats(state);
}

function ensurePlayer(state, intent) {
  if (!intent?.id || state.roster[intent.id]) return;
  state.roster[intent.id] = {
    name: sanitizeName(intent.name) || 'Detective',
    look: sanitizeLook(intent.look || {}),
    location: 'hall',
    joinedAt: intent.joinedAt || 0,
  };
}

export function applyIntent(state, intent) {
  if (!state || !intent?.type || state.verdict) return false;
  let changed = false;

  if (intent.type === 'brief-next' && state.phase === 'briefing') {
    if (state.briefingPage < BRIEFING.length - 1) state.briefingPage += 1;
    else {
      state.phase = 'investigate';
      state.clock = 0;
    }
    changed = true;
  }

  if (intent.type === 'tick' && state.phase === 'investigate') {
    const n = Math.max(1, Math.min(3, Number(intent.n) || 1));
    advance(state, n);
    changed = true;
  }

  if (intent.type === 'move' && state.phase === 'investigate') {
    ensurePlayer(state, intent);
    const who = state.roster[intent.id];
    if (who && ROOMS[intent.loc] && who.location !== intent.loc) {
      who.location = intent.loc;
      pushLog(state, `${who.name} went to ${roomLogPhrase(intent.loc)}.`);
      advance(state, 2);
      changed = true;
    }
  }

  if (intent.type === 'exam' && state.phase === 'investigate') {
    ensurePlayer(state, intent);
    const spot = SPOTS[intent.spot];
    if (spot && spotOpen(spot, state)) {
      const first = !state.discovered[spot.clue];
      if (first) {
        state.discovered[spot.clue] = { by: intent.id, clock: state.clock };
        const who = state.roster[intent.id]?.name || 'Someone';
        pushLog(state, `${who} filed ${CLUES[spot.clue].title}.`);
      }
      advance(state, first ? 4 : 1);
      changed = true;
    }
  }

  if (intent.type === 'greet' && state.phase === 'investigate') {
    ensurePlayer(state, intent);
    const person = PEOPLE[intent.person];
    if (person && !(person.id === 'bram' && state.flags.bramSilenced)) {
      const key = `greet:${person.id}`;
      if (!state.heard[key]) {
        state.heard[key] = { by: intent.id, clock: state.clock };
        if (person.id === 'bram') state.flags.bramFound = true;
        const who = state.roster[intent.id]?.name || 'Someone';
        pushLog(state, `${who} spoke with ${person.short}.`);
        advance(state, 2);
        changed = true;
      }
    }
  }

  if (intent.type === 'talk' && state.phase === 'investigate') {
    ensurePlayer(state, intent);
    const topic = TOPICS[intent.topic];
    const locked = topic?.needs && !topic.needs.every((id) => state.discovered[id]);
    const hidden = topic?.person === 'bram' && state.flags.bramSilenced;
    if (topic && !locked && !hidden) {
      const first = !state.heard[topic.id];
      if (first) {
        state.heard[topic.id] = { by: intent.id, clock: state.clock };
        if (topic.clue && !state.discovered[topic.clue]) {
          state.discovered[topic.clue] = { by: intent.id, clock: state.clock };
        }
        const who = state.roster[intent.id]?.name || 'Someone';
        pushLog(state, `${who} pressed ${PEOPLE[topic.person].short}.`);
      }
      advance(state, first ? 3 : 1);
      changed = true;
    }
  }

  if (intent.type === 'note' && state.phase === 'investigate') {
    ensurePlayer(state, intent);
    const text = sanitizeNote(intent.text);
    if (text) {
      const who = state.roster[intent.id]?.name || sanitizeName(intent.name) || 'Detective';
      state.notes.push({
        id: `${state.seq}-${intent.id}`,
        by: intent.id,
        name: who,
        text,
        clock: state.clock,
      });
      if (state.notes.length > 24) state.notes.shift();
      pushLog(state, `${who} pinned a note.`);
      advance(state, 1);
      changed = true;
    }
  }

  if (intent.type === 'accuse' && state.phase === 'investigate') {
    ensurePlayer(state, intent);
    const person = PEOPLE[intent.suspect];
    if (person?.suspect) {
      const proofs = [...new Set((intent.proofs || []).filter((id) => state.discovered[id] && CLUES[id]?.proof))];
      let result = 'lose';
      let reason = 'wrong';
      if (person.id === 'sera' && proofs.length >= 3) {
        result = 'win';
        reason = 'convicted';
      } else if (person.id === 'sera') {
        reason = 'thin';
      }
      state.verdict = {
        result,
        reason,
        suspect: person.id,
        proofs,
        by: intent.id,
        byName: state.roster[intent.id]?.name || sanitizeName(intent.name) || 'A detective',
        clock: state.clock,
        bramSilenced: state.flags.bramSilenced,
        bramFound: state.flags.bramFound,
      };
      state.phase = 'ending';
      const who = state.roster[intent.id]?.name || 'Someone';
      pushLog(state, `${who} filed a charge.`);
      changed = true;
    }
  }

  if (changed) state.seq += 1;
  return changed;
}

export function syncRoster(state, members) {
  let changed = false;
  const live = new Set(members.map((member) => member.id));
  for (const member of members) {
    if (!state.roster[member.id]) {
      state.roster[member.id] = {
        name: sanitizeName(member.name) || 'Detective',
        look: sanitizeLook(member.look || {}),
        location: 'hall',
        joinedAt: member.joinedAt || 0,
      };
      changed = true;
    } else {
      const row = state.roster[member.id];
      const name = sanitizeName(member.name) || row.name;
      if (name !== row.name) {
        row.name = name;
        changed = true;
      }
      row.look = sanitizeLook(member.look || row.look);
      row.joinedAt = member.joinedAt || row.joinedAt;
    }
  }
  for (const id of Object.keys(state.roster)) {
    if (!live.has(id)) {
      delete state.roster[id];
      changed = true;
    }
  }
  if (changed) state.seq += 1;
  return changed;
}
