import { BEATS, BRIEFING, CLUES, KNOWN, PEOPLE, ROOMS, SUSPECT_ORDER, TOPICS, topicsFor } from '../game/case.js';
import { endingScript } from '../game/case.js';
import { coffeeRing, mapSvg, matchbookSvg, paperclip, pencilSvg, speakerIcon, splashSvg, watchSvg } from '../art/bits.js';
import { coverSvg } from '../art/cover.js';
import { defs } from '../art/defs.js';
import { panelArt } from '../art/panels.js';
import { DEFAULT_LOOK, PART_ROWS, optionGlyph, portrait } from '../art/portrait.js';
import { sceneSvg } from '../art/scenes.js';
import { closeupSvg } from '../art/closeups.js';
import { esc, formatClock } from '../util.js';

function mast(text) {
  const rots = [-2, 1.5, -1, 2.1, -1.4, 0.8, -2.2, 1.1, -0.5, 1.7];
  return `<div class="mast">${[...text].map((ch, i) => (
    ch === ' ' ? '<span class="sp"></span>' : `<span style="transform:rotate(${rots[i % rots.length]}deg)">${esc(ch)}</span>`
  )).join('')}</div>`;
}

function issue() {
  return `<article class="issue">
    <div class="unsolved">UNSOLVED</div>
    <div class="issue-art">${coverSvg()}</div>
    <div class="issue-band">
      <p class="issue-no">CALDER REACH</p>
      ${mast('MURDER')}
      ${mast('MYSTERY')}
      <p class="deck">The Marrow Well</p>
      <p class="deck-line">A killing on Lampblack Row. The last tram leaves at 1:10.</p>
    </div>
  </article>`;
}

function soundButton(on) {
  return `<button type="button" class="sound-btn" data-act="toggle-sound" aria-pressed="${on ? 'true' : 'false'}">${speakerIcon(on)}<span>${on ? 'SOUND' : 'QUIET'}</span></button>`;
}

function desk(folder, model) {
  return `<div class="desk">
    ${soundButton(model.soundOn)}
    ${issue()}
    <aside class="folder">
      <div class="folder-tab">CASE</div>
      <div class="folder-body">${folder}</div>
    </aside>
    ${coffeeRing()}
    ${paperclip()}
    ${pencilSvg()}
    ${matchbookSvg()}
  </div>`;
}

function menuFolder(model) {
  const face = model.detective
    ? `${portrait(model.detective, { id: 'menu-face', label: model.detective.name })}<p>${esc(model.detective.name)}</p><button type="button" class="texty" data-act="go-create">DRAW AGAIN</button>`
    : '<p>No face on file.</p><button type="button" class="slip" data-act="go-create">DRAW YOUR DETECTIVE</button>';
  const join = model.folder === 'join' ? `<label>ROOM CODE<input id="room-code" class="line" maxlength="4" autocomplete="off" value="${esc(model.joinDraft || '')}"></label>
    <button type="button" class="stamp" data-act="join-room">ENTER</button>
    <button type="button" class="texty" data-act="folder-main">BACK</button>` : `
    <button type="button" class="stamp" data-act="solo">WORK ALONE</button>
    <button type="button" class="ticket" data-act="open-room">OPEN A ROOM</button>
    <button type="button" class="match" data-act="show-join">JOIN WITH A CODE</button>`;
  return `${face}${join}${model.error ? `<p class="warn">${esc(model.error)}</p>` : ''}<p>Work the rooms. Compare notes. Charge once.</p>`;
}

function lobbyFolder(model) {
  const hostId = model.members[0]?.id;
  const members = model.members.map((member) => {
    const bits = [];
    if (member.id === model.selfId) bits.push('You');
    if (member.id === hostId) bits.push('Host');
    return `<div class="member-row">${portrait(member.look, { id: `mem-${member.id}`, label: member.name })}<div><p>${esc(member.name)}</p><p>${esc(bits.join(', ') || 'On the line')}</p></div></div>`;
  }).join('');
  const hostBit = model.isHost
    ? '<button type="button" class="stamp" data-act="start-case">START THE NIGHT</button><p>Same case, shared clock. This tab keeps the time.</p>'
    : '<p>Wait for the host to open the night.</p>';
  return `<p class="code-big">${esc(model.code)}</p>
    <button type="button" class="slip" data-act="copy-code">${model.copied ? 'COPIED' : 'COPY THE CODE'}</button>
    ${members || '<p>Just you on the line.</p>'}
    ${hostBit}
    <button type="button" class="texty" data-act="leave">DROP THE CASE</button>
    ${model.error ? `<p class="warn">${esc(model.error)}</p>` : ''}`;
}

function creator(model) {
  const draft = model.draft || { ...DEFAULT_LOOK, name: '' };
  const pad = model.pad || 'face';
  const row = PART_ROWS.find(([part]) => part === pad) || PART_ROWS[0];
  const [part, label, count] = row;
  const studies = Array.from({ length: count }, (_, index) => {
    const on = draft[part] === index;
    const rot = [-2.4, 1.6, -1.1, 2.2, 0.6, -1.8, 1.2][index % 7];
    return `<button type="button" class="study${on ? ' on' : ''}" style="transform:rotate(${rot}deg)" data-act="set" data-part="${part}" data-val="${index}" aria-pressed="${on ? 'true' : 'false'}">
      ${optionGlyph(part, index, draft)}
      ${on ? '<svg class="study-ring" viewBox="0 0 100 120"><path d="M18 18 C10 40, 14 90, 40 104 C70 116, 92 80, 84 40 C76 12, 40 8, 18 18 Z" fill="none" stroke="currentColor" stroke-width="3"/></svg>' : ''}
    </button>`;
  }).join('');
  const tabs = PART_ROWS.map(([id, name], i) => {
    const on = id === part ? ' on' : '';
    const rot = [-1.5, 1, -0.4, 1.6, -1, 0.5, -1.2, 0.8, -0.6, 1.3, -0.2, 0.7, -1][i];
    return `<button type="button" class="pad-tab${on}" style="transform:rotate(${rot}deg)" data-act="pad" data-arg="${id}">${name}</button>`;
  }).join('');
  return `<div class="pad">
    <div class="holes" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="pad-head"><p class="pad-kicker">ARTIST PAD / FILE 14</p><button type="button" class="texty" data-act="menu">BACK TO THE DESK</button></div>
    <div class="pad-main ${model.fx.shake ? 'shake' : ''}">
      <div class="tape"></div>
      ${portrait(draft, { id: 'draft', label: draft.name || 'Sketch' })}
      <label class="name-line">NAME ON THE FILE<input id="det-name" class="line" maxlength="16" value="${esc(draft.name || '')}" autocomplete="off"></label>
      ${model.nameError ? `<p class="warn">${esc(model.nameError)}</p>` : ''}
    </div>
    <aside class="pad-side">
      <p class="pad-now">${label}</p>
      <div class="studies">${studies}</div>
      <div class="row-actions">
        <button type="button" class="ticket" data-act="scratch">SCRATCH IT</button>
        <button type="button" class="stamp" data-act="save-face">FILE THIS FACE</button>
      </div>
    </aside>
    <nav class="pad-tabs">${tabs}</nav>
  </div>`;
}

function rail(model) {
  const state = model.state;
  const clock = state ? formatClock(state.clock) : '11:10 PM';
  const late = state && state.clock >= 100 ? ' late' : '';
  const me = state?.roster?.[model.selfId];
  const here = me ? Object.entries(state.roster).filter(([, row]) => row.location === me.location) : [];
  const also = here.map(([id, row]) => `<div class="member-row">${portrait(row.look, { id: `also-${id}`, label: row.name })}<p>${esc(row.name)}${id === model.selfId ? ' (you)' : ''}</p></div>`).join('');
  return `<aside class="rail">
    ${watchSvg(state?.clock || 0)}
    <p class="clock-read${late}">${clock}</p>
    <button type="button" class="ticket" data-act="open-notes">NOTES</button>
    <button type="button" class="stamp" data-act="open-accuse">CHARGE</button>
    <div class="also"><span class="capbox-h">HERE</span>${also}</div>
    <button type="button" class="sound-btn" data-act="toggle-sound">${speakerIcon(model.soundOn)}</button>
    <button type="button" class="texty" data-act="leave">${model.leaveArm ? 'REALLY DROP IT' : 'DROP THE CASE'}</button>
  </aside>`;
}

function margin(model, loc, letters) {
  const state = model.state;
  const clock = state ? formatClock(state.clock) : '11:10 PM';
  const late = state && state.clock >= 100 ? ' late' : '';
  const me = state?.roster?.[model.selfId];
  return `<aside class="margin-col">
    <div class="watch-pin">${watchSvg(state?.clock || 0)}<p class="clock-read${late}">${clock}</p></div>
    <div class="map-plate">${mapSvg(loc, letters)}</div>
    <button type="button" class="file-tag" data-act="open-notes">NOTES</button>
    <button type="button" class="stamp charge" data-act="open-accuse">CHARGE</button>
    ${me ? `<div class="pinned-face">${portrait(me.look, { id: 'you', label: me.name })}<p>${esc(me.name)}</p></div>` : ''}
    <button type="button" class="sound-quiet" data-act="toggle-sound">${speakerIcon(model.soundOn)}<span>${model.soundOn ? 'SOUND' : 'QUIET'}</span></button>
    <button type="button" class="texty" data-act="leave">${model.leaveArm ? 'REALLY DROP IT' : 'DROP THE CASE'}</button>
  </aside>`;
}

function play(model) {
  const state = model.state;
  const me = state.roster[model.selfId];
  const loc = me?.location || 'hall';
  const room = ROOMS[loc];
  const letters = {};
  for (const [id, row] of Object.entries(state.roster)) {
    if (id === model.selfId) continue;
    letters[row.location] = letters[row.location] || [];
    letters[row.location].push((row.name || 'D').slice(0, 1).toUpperCase());
  }
  let stage;
  if (model.talk && PEOPLE[model.talk] && !(model.talk === 'bram' && state.flags.bramSilenced)) {
    const person = PEOPLE[model.talk];
    const topics = topicsFor(person.id, state).map((topic, index) => {
      const tilt = [-0.8, 0.6, -0.3, 1.1, -0.5][index % 5];
      return `<button type="button" class="topic" style="transform:rotate(${tilt}deg)" data-act="topic" data-arg="${topic.id}">${esc(topic.label)}</button>`;
    }).join('');
    const line = model.line || person.greet;
    stage = `<div class="talk">
      <div class="talk-face">${portrait(person.look, { id: `talk-${person.id}`, label: person.name })}<p>${esc(person.role)}</p></div>
      <div class="talk-body">
        <span class="capbox-h">${esc(person.name)}</span>
        <div class="balloon"><p>${esc(line)}</p></div>
        ${topics}
        <button type="button" class="slip" data-act="close-talk">BACK</button>
      </div>
    </div>`;
  } else {
    const clue = model.clueId && CLUES[model.clueId];
    stage = `<div class="scene-wrap ${model.fx.shake ? 'shake' : ''}">
      <div class="panel-cap"><span class="capbox-h">${esc(room.name)}</span><p>${esc(room.blurb)}</p></div>
      ${sceneSvg(loc, state, model.fx.locEnter)}
      ${clue ? `<aside class="inset">
        ${closeupSvg(model.clueId)}
        <div class="capbox">
          <span class="capbox-h">${esc(clue.title)}</span>
          <p>${esc(clue.text)}</p>
          <button type="button" class="stamp" data-act="close-clue">POCKET IT</button>
        </div>
      </aside>` : ''}
    </div>
    <div class="log">${(state.log || []).slice(-3).map((line) => `<p class="log-line">${esc(formatClock(line.clock))} ${esc(line.text)}</p>`).join('') || '<p class="log-line">The file is open.</p>'}
      ${state.notes?.length ? `<p class="log-line">${esc(state.notes.at(-1).name)}: ${esc(state.notes.at(-1).text)}</p>` : ''}
    </div>`;
  }
  return `<div class="comic-spread">${stage}${margin(model, loc, letters)}</div>`;
}

function notes(model) {
  const state = model.state;
  const found = Object.entries(state.discovered).sort((a, b) => a[1].clock - b[1].clock);
  const cards = found.map(([id, info]) => {
    const clue = CLUES[id];
    const who = state.roster[info.by]?.name;
    return `<article class="evidence"><header>${esc(clue.title)}</header><p>${esc(clue.text)}</p><p>${who ? `${esc(who)}, ` : ''}${esc(formatClock(info.clock))}</p></article>`;
  }).join('');
  const said = Object.entries(state.heard).map(([key, info]) => {
    if (key.startsWith('greet:')) {
      const person = PEOPLE[key.slice(6)];
      if (!person) return '';
      return `<article class="statement"><header>${esc(person.short)}</header><p>${esc(person.greet)}</p></article>`;
    }
    const topic = TOPICS[key];
    if (!topic || topic.clue) return '';
    return `<article class="statement"><header>${esc(PEOPLE[topic.person].short)}</header><p>${esc(topic.text)}</p><p>${esc(formatClock(info.clock))}</p></article>`;
  }).join('');
  const scraps = (state.notes || []).map((note) => `<article class="note-scrap"><p>${esc(note.name)}</p><p>${esc(note.text)}</p></article>`).join('');
  return `<div class="spread wide">${rail(model)}<main class="file scroll-keep">
    <span class="capbox-h">THE FILE</span>
    <div class="known">${KNOWN.map((line) => `<p>${esc(line)}</p>`).join('')}</div>
    ${cards || '<p>Nothing filed yet.</p>'}
    ${said}
    <span class="capbox-h">PINNED NOTES</span>
    ${scraps || '<p>No notes on the file.</p>'}
    <div class="pin-row">
      <label>NOTE<input id="note-input" class="line" maxlength="80" value="${esc(model.noteDraft || '')}"></label>
      <button type="button" class="slip" data-act="pin-note">PIN IT</button>
    </div>
    <button type="button" class="texty" data-act="close-notes">BACK TO THE ROOM</button>
  </main></div>`;
}

function accuse(model) {
  const state = model.state;
  const cards = SUSPECT_ORDER.map((id) => {
    const person = PEOPLE[id];
    const on = model.suspect === id ? ' on' : '';
    return `<button type="button" class="suspect${on}" data-act="pick-suspect" data-arg="${id}">${portrait(person.look, { id: `acc-${id}`, label: person.name })}<span>${esc(person.name)}</span><small>${esc(person.role)}</small></button>`;
  }).join('');
  const proofs = Object.keys(state.discovered).map((id) => {
    const on = model.pins.includes(id) ? ' on' : '';
    return `<button type="button" class="ticket${on}" data-act="pin-proof" data-arg="${id}">${esc(CLUES[id].title)}</button>`;
  }).join('');
  return `<div class="spread wide">${rail(model)}<main class="file">
    <span class="capbox-h">THE CHARGE</span>
    <p class="warn">Three proofs that hold, or the charge fails. The room gets one charge.</p>
    <div class="board">${cards}</div>
    <div class="proofs">${proofs || '<p>File something before you charge.</p>'}</div>
    ${model.warn ? `<p class="warn">${esc(model.warn)}</p>` : ''}
    <button type="button" class="stamp" data-act="file-charge">FILE THE CHARGE</button>
    <button type="button" class="texty" data-act="close-accuse">BACK TO THE ROOM</button>
  </main></div>`;
}

function ending(model) {
  const state = model.state;
  const verdict = state.verdict;
  const name = verdict.byName || state.roster[verdict.by]?.name || 'A detective';
  const look = PEOPLE[verdict.suspect]?.look;
  const pages = endingScript(verdict, name);
  const panels = pages.map((page) => `<figure class="comic-panel">${panelArt(page.art, look)}<figcaption class="capbox"><span class="capbox-h">${esc(page.kicker)}</span><p>${esc(page.text)}</p></figcaption></figure>`).join('');
  const stamp = verdict.result === 'win' ? 'HELD' : verdict.reason === 'thin' ? 'THIN' : verdict.reason === 'flee' ? 'GONE' : 'WRONG';
  return `<div class="comic-page">
    <p class="clock-read">STOPPED ${esc(formatClock(verdict.clock || 0))}</p>
    <div class="panel-grid">${panels}</div>
    <p class="stamp-mark">${stamp}</p>
    <div><button type="button" class="slip" data-act="menu">BACK TO THE DESK</button></div>
  </div>`;
}

function briefing(model) {
  const page = BRIEFING[model.state.briefingPage] || BRIEFING[0];
  const last = model.state.briefingPage >= BRIEFING.length - 1;
  return `<div class="brief">
    <span class="capbox-h">${esc(page.kicker)} ${model.state.briefingPage + 1} / ${BRIEFING.length}</span>
    ${panelArt(page.art)}
    <div class="capbox"><p>${esc(page.text)}</p></div>
    <button type="button" class="corner-turn slip" data-act="brief-next">${last ? 'OPEN THE CASE' : 'NEXT'}</button>
  </div>`;
}

function beatOverlay(model) {
  const beat = BEATS[model.beat.id];
  if (!beat) return '';
  return `<div class="beat" data-act="dismiss-beat" role="button" tabindex="0">
    <div class="beat-panel">
      ${panelArt(beat.art)}
      <div class="capbox"><span class="capbox-h">${esc(formatClock(model.beat.clock))}</span><p>${esc(beat.text)}</p><p>TURN THE PAGE</p></div>
    </div>
  </div>`;
}

export function render(model) {
  let body = '';
  if (!model.state && model.screen === 'lobby') body = desk(lobbyFolder(model), model);
  else if (model.screen === 'create') body = creator(model);
  else if (model.screen === 'brief' && model.state) body = briefing(model);
  else if (model.screen === 'play' && model.state) body = play(model);
  else if (model.screen === 'notes' && model.state) body = notes(model);
  else if (model.screen === 'accuse' && model.state) body = accuse(model);
  else if (model.screen === 'ending' && model.state?.verdict) body = ending(model);
  else body = desk(menuFolder(model), model);
  if (model.screen === 'lobby' && model.conn === 'connecting') {
    body = desk(`<p>Opening the line.</p><button type="button" class="texty" data-act="leave">BACK</button>`, model);
  }
  return `${defs()}
    ${model.fx.wipe ? '<div class="wipe" aria-hidden="true"></div>' : ''}
    ${model.fx.splash ? `<div class="splash on" aria-hidden="true">${splashSvg()}</div>` : ''}
    ${body}
    ${model.beat ? beatOverlay(model) : ''}
    ${(model.screen === 'create' || model.screen === 'brief' || model.screen === 'ending') ? soundButton(model.soundOn) : ''}
    <div class="sr" aria-live="polite">${esc(model.live || '')}</div>`;
}
