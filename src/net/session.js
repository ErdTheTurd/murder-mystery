import { applyIntent, initialState, syncRoster } from '../game/engine.js';
import { sanitizeLook } from '../game/case.js';
import { sanitizeName } from '../util.js';

// Realtime only. Channel name is murder-mystery:<room>. No tables, no service key.
const SUPABASE_URL = 'https://vlubgmlvelzqghlotiex.supabase.co';
const SUPABASE_KEY = 'sb_publishable_nRs2SxPif7sDkQE3kk0tcA_OW2QTHQG';

let clientPromise;

function getClient() {
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    }));
  }
  return clientPromise;
}

function snapKey(code) {
  return `mm-snap-${code}`;
}

function loadSnap(code) {
  try {
    const raw = sessionStorage.getItem(snapKey(code));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSnap(code, state) {
  if (!code || !state) return;
  sessionStorage.setItem(snapKey(code), JSON.stringify({ seq: state.seq, state }));
}

function flattenPresence(presence) {
  const members = [];
  for (const [key, metas] of Object.entries(presence || {})) {
    const meta = metas[metas.length - 1];
    if (!meta) continue;
    members.push({
      id: meta.id || key,
      name: sanitizeName(meta.name) || 'Detective',
      look: sanitizeLook(meta.look || {}),
      joinedAt: Number(meta.joinedAt) || 0,
    });
  }
  return members.sort((a, b) => a.joinedAt - b.joinedAt || (a.id < b.id ? -1 : 1));
}

export function createSolo(player) {
  const session = {
    mode: 'solo',
    isHost: true,
    status: 'solo',
    error: '',
    code: '',
    members: [player],
    state: null,
    selfId: player.id,
    me: player,
  };
  let timer = null;
  let cb = () => {};
  session.onUpdate = (fn) => { cb = fn; };
  session.start = () => {
    session.state = initialState([player]);
    clearInterval(timer);
    timer = setInterval(() => {
      if (session.state?.phase === 'investigate' && applyIntent(session.state, { type: 'tick', n: 1, id: player.id })) cb();
    }, 10000);
    cb();
  };
  session.act = (intent) => {
    if (!session.state) return false;
    const changed = applyIntent(session.state, {
      ...intent,
      id: player.id,
      name: player.name,
      look: player.look,
    });
    if (changed) cb();
    return changed;
  };
  session.leave = () => {
    clearInterval(timer);
    session.state = null;
  };
  return session;
}

export async function createRoom({ code, player }) {
  const supabase = await getClient();
  const channel = supabase.channel(`murder-mystery:${code}`, {
    config: {
      presence: { key: player.id },
      broadcast: { self: false },
    },
  });
  const session = {
    mode: 'room',
    isHost: false,
    status: 'live',
    error: '',
    code,
    members: [],
    state: null,
    selfId: player.id,
    me: player,
  };
  let cb = () => {};
  let timer = null;
  session.onUpdate = (fn) => { cb = fn; };

  const broadcast = () => {
    if (!session.state) return;
    saveSnap(code, session.state);
    channel.send({
      type: 'broadcast',
      event: 'snapshot',
      payload: {
        hostId: player.id,
        seq: session.state.seq,
        state: JSON.parse(JSON.stringify(session.state)),
      },
    });
  };

  const ensureTimer = () => {
    if (timer || !session.isHost) return;
    timer = setInterval(() => {
      if (!session.isHost || session.state?.phase !== 'investigate') return;
      if (applyIntent(session.state, { type: 'tick', n: 1, id: player.id })) {
        broadcast();
        cb();
      }
    }, 10000);
  };

  const applyHost = () => {
    const earliest = session.members[0];
    const nowHost = earliest?.id === player.id;
    session.isHost = nowHost;
    if (!nowHost) {
      clearInterval(timer);
      timer = null;
      return;
    }
    if (!session.state) {
      const cached = loadSnap(code);
      if (cached?.state?.phase) session.state = cached.state;
    }
    if (session.state && session.members.length) {
      if (syncRoster(session.state, session.members)) broadcast();
    }
    ensureTimer();
  };

  channel.on('broadcast', { event: 'snapshot' }, ({ payload }) => {
    if (!payload?.state) return;
    if (session.isHost && payload.hostId !== player.id) return;
    const incoming = payload.state;
    const sameGame = session.state && session.state.gameId === incoming.gameId;
    if (!session.state || !sameGame || payload.seq >= session.state.seq) {
      session.state = incoming;
      saveSnap(code, session.state);
      cb();
    }
  });

  channel.on('broadcast', { event: 'intent' }, ({ payload }) => {
    if (!session.isHost || !session.state || !payload) return;
    if (applyIntent(session.state, payload)) {
      broadcast();
      cb();
    }
  });

  channel.on('broadcast', { event: 'request' }, () => {
    if (session.isHost && session.state) broadcast();
  });

  const refreshPresence = () => {
    session.members = flattenPresence(channel.presenceState());
    applyHost();
    cb();
  };

  channel.on('presence', { event: 'sync' }, refreshPresence);
  channel.on('presence', { event: 'join' }, refreshPresence);
  channel.on('presence', { event: 'leave' }, refreshPresence);

  await new Promise((resolve, reject) => {
    const timerId = setTimeout(() => reject(new Error('timeout')), 8000);
    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        clearTimeout(timerId);
        resolve();
      }
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        clearTimeout(timerId);
        reject(new Error(status));
      }
    });
  });

  session.members = flattenPresence(channel.presenceState());
  applyHost();
  cb();

  await channel.track({
    id: player.id,
    name: sanitizeName(player.name) || 'Detective',
    look: sanitizeLook(player.look || {}),
    joinedAt: player.joinedAt,
  });
  refreshPresence();
  channel.send({ type: 'broadcast', event: 'request', payload: { id: player.id } });

  session.start = () => {
    if (!session.isHost) return;
    const group = session.members.some((member) => member.id === player.id)
      ? session.members
      : [player, ...session.members];
    session.state = initialState(group);
    broadcast();
    ensureTimer();
    cb();
  };

  session.act = (intent) => {
    if (!session.state) return false;
    const full = {
      ...intent,
      id: player.id,
      name: player.name,
      look: player.look,
      joinedAt: player.joinedAt,
    };
    if (!session.isHost) {
      channel.send({ type: 'broadcast', event: 'intent', payload: full });
      return false;
    }
    const changed = applyIntent(session.state, full);
    if (changed) {
      broadcast();
      cb();
    }
    return changed;
  };

  session.leave = async () => {
    clearInterval(timer);
    session.state = null;
    await channel.unsubscribe();
    await supabase.removeChannel(channel);
  };

  return session;
}
