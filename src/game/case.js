// Original case: The Marrow Well, Calder Reach. Not taken from any other mystery.

export const LIMITS = {
  face: 7,
  tone: 3,
  brows: 3,
  eyes: 4,
  nose: 3,
  mouth: 2,
  hair: 5,
  hairInk: 3,
  whiskers: 4,
  hat: 4,
  coat: 3,
  coatInk: 3,
  extra: 7,
};

export function sanitizeLook(raw) {
  const look = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    let n = Number(raw?.[key]) || 0;
    if (n < 0 || n > max) n = 0;
    look[key] = Math.floor(n);
  }
  return look;
}

export const ROOMS = {
  hall: {
    name: 'Front hall',
    blurb: 'Nell has the desk. Coats hang on the rack. The shop door goes to the bay.',
  },
  bay: {
    name: 'Repair bay',
    blurb: 'Otto is still at the bench. The radio sits on a dead loop.',
  },
  jules: {
    name: "Jules's room",
    blurb: 'A narrow bed, dock paper on the wall, and Jules Calder not sitting still.',
  },
  ivo: {
    name: "Ivo's room",
    blurb: 'The horn is out. The case is open. Ivo Marsh is still in the room.',
  },
  roof: {
    name: 'Roof',
    blurb: 'Tar, wire, and the scuttle that skips Nell\'s desk.',
  },
  base: {
    name: 'Cellar',
    blurb: 'The boiler, the coal, and whoever needed the dark.',
  },
  street: {
    name: 'Lampblack Row',
    blurb: 'Sodium light, the last tram, and Ada\'s Kettle on the corner.',
  },
};

/** Lowercase log line after "went to". */
export function roomLogPhrase(loc) {
  const phrases = {
    hall: 'the front hall',
    bay: 'the repair bay',
    jules: "Jules's room",
    ivo: "Ivo's room",
    roof: 'the roof',
    base: 'the cellar',
    street: 'the Row',
  };
  return phrases[loc] || (ROOMS[loc] ? ROOMS[loc].name : 'another room');
}

export const CLUES = {
  body: {
    title: "Otto's body",
    proof: false,
    text: 'Otto Fen is slumped on his own bench. Headphones still on. The wound is a burn as much as a cut. Nobody has moved him.',
  },
  broadcast: {
    title: 'Radio log',
    proof: true,
    text: 'The recorder stamp reads 11:12. The loop dies on one word, Marrow. The incoming line is the municipal night desk.',
  },
  notepad: {
    title: "Otto's note",
    proof: true,
    text: 'Pencil on a scrap: Marrow well. Solvent in the night log. S.V. signed. Bram says do not let her near the mic.',
  },
  iron: {
    title: 'Soldering iron',
    proof: false,
    text: 'Otto\'s own iron is on the floor. The tip is foul. The handle is wiped. The cord is still warm.',
  },
  matchbook: {
    title: "Ada's matchbook",
    proof: false,
    text: 'A matchbook from Ada\'s Kettle, shoved under the bench. The striker is worn smooth. It has lived in a pocket.',
  },
  tube: {
    title: 'Loose tube',
    proof: false,
    text: 'A vacuum tube on the floor, tagged I.M. It did not fall from the shelf. Those tubes are a different stock.',
  },
  smear: {
    title: 'Solvent smear',
    proof: true,
    text: 'A smear on the bench leg. Sharp and chemical, not solder flux. It smells like the water works, not the shop.',
  },
  shortwave: {
    title: 'Shortwave set',
    proof: false,
    text: 'A portable shortwave, not Otto\'s stock. S.V. is scratched in the lid. She did leave something on this bench.',
  },
  nail: {
    title: 'Empty nail',
    proof: false,
    text: 'The roof-key nail is empty. The varnish is scratched fresh. Nell says this nail is Pike\'s key, not her house ring.',
  },
  tramcard: {
    title: 'Tram card',
    proof: true,
    text: 'In Sera Venn\'s coat. A punch at 9:14 from Lampblack Row. No return punch. The coat is on the rack anyway.',
  },
  lamps: {
    title: 'Lamp pack',
    proof: false,
    text: 'A yellow pack of Lamp cigarettes in the same coat. Half empty. The same brand as the stub in the roof tar.',
  },
  boots: {
    title: "Pike's boots",
    proof: false,
    text: 'Dry inside. Roof tar on the soles, not solvent and not blood. He has not walked the hall in these since he went up.',
  },
  ledger: {
    title: 'Rent ledger',
    proof: false,
    text: 'Otto owed twelve weeks. In the margin, in Nell\'s hand, tonight: He promised the Friday job. Leave him be.',
  },
  wallclock: {
    title: 'Hall clock',
    proof: false,
    text: 'The hall clock agrees with the radio stamp. Time in this house is not the trick.',
  },
  manifests: {
    title: 'Dock sheets',
    proof: false,
    text: 'Jules Calder\'s manifests. Crate counts that do not match. A motive for a thief. Not a time of death.',
  },
  julescoat: {
    title: 'Empty pocket',
    proof: false,
    text: 'Jules\'s coat. Dock dust, a diner receipt from last week, and a pocket with nothing else in it.',
  },
  glove: {
    title: 'Planted glove',
    proof: true,
    text: 'A small work glove now sits in that pocket. Solder burn on the palm. Solvent on the cuff, not dock grease. Jules wears a size ten. This does not.',
  },
  casegap: {
    title: 'Open case',
    proof: false,
    text: 'Ivo\'s instrument case has one empty slot. The stamp matches the tube on the bay floor. The case has been open, not rifled.',
  },
  sax: {
    title: 'The horn',
    proof: false,
    text: 'The saxophone is out and the reed is wet. Somebody was playing it, not carrying it down the hall in a pocket.',
  },
  ivowindow: {
    title: 'Fire escape',
    proof: false,
    text: 'The fire escape runs to the roof. From here the tar patch is fresh, and the scuttle stands open a crack.',
  },
  tar: {
    title: 'Fresh tar',
    proof: false,
    text: 'A new patch on the north slope. The trowel is still sticky. Someone has been up here for hours, working.',
  },
  stub: {
    title: 'Lamp stub',
    proof: true,
    text: 'A Lamp cigarette crushed in the tar. A narrow shoe beside it, not a boot. The ash is dry and recent. Pike does not smoke Lamps.',
  },
  roofdoor: {
    title: 'Roof scuttle',
    proof: false,
    text: 'The scuttle drops to a side door on the row. That lock takes the roof key, not Nell\'s house ring. You can miss the desk entirely.',
  },
  boiler: {
    title: 'The boiler',
    proof: false,
    text: 'Pressure is up. The rake has been moved. The gauge faces the stair, so a person at the gauge has their back to the coal.',
  },
  keyash: {
    title: 'Key in the coal',
    proof: true,
    text: 'The roof key, in the coal dust by the door. The bow is scorched from the boiler heat. The teeth are intact. The nail upstairs is empty.',
  },
  bramtrace: {
    title: 'Dropped badge',
    proof: true,
    text: 'A municipal night-desk badge in the coal, and a scrap in a shaky hand: she came back. Bram Elloway is not here to finish it.',
  },
  timetable: {
    title: 'Tram card',
    proof: false,
    text: 'Last car to Vellum Hill leaves at 1:10. After that the row is a dead end.',
  },
  motorman: {
    title: "Motorman's card",
    proof: true,
    text: 'Tucked in the timetable box. 10:52. Dark coat, out the roof door, not a fare. Smelled like a laboratory.',
  },
  punchclock: {
    title: 'Punch clock',
    proof: true,
    text: 'The corner clock bites a clean hole. The plate on the side says repaired Tuesday, O. Fen. It does not stick.',
  },
  bram: {
    title: "Bram's account",
    proof: true,
    text: 'Bram Elloway, municipal night desk. He called Otto because the Marrow well log shows a solvent dump signed by Sera Venn. Through the coal grate he saw a dark coat on the service stair, then hid.',
  },
};

export const SPOTS = {
  body: { loc: 'bay', clue: 'body', label: 'BODY' },
  broadcast: { loc: 'bay', clue: 'broadcast', label: 'RADIO' },
  notepad: { loc: 'bay', clue: 'notepad', label: 'NOTE' },
  iron: { loc: 'bay', clue: 'iron', label: 'IRON' },
  matchbook: { loc: 'bay', clue: 'matchbook', label: 'MATCH' },
  tube: { loc: 'bay', clue: 'tube', label: 'TUBE' },
  smear: { loc: 'bay', clue: 'smear', label: 'SMEAR' },
  shortwave: { loc: 'bay', clue: 'shortwave', label: 'SET' },
  nail: { loc: 'hall', clue: 'nail', label: 'NAIL' },
  tramcard: { loc: 'hall', clue: 'tramcard', label: 'COAT' },
  lamps: { loc: 'hall', clue: 'lamps', label: 'PACK' },
  boots: { loc: 'hall', clue: 'boots', label: 'BOOTS' },
  ledger: { loc: 'hall', clue: 'ledger', label: 'LEDGER' },
  wallclock: { loc: 'hall', clue: 'wallclock', label: 'CLOCK' },
  manifests: { loc: 'jules', clue: 'manifests', label: 'SHEETS' },
  julescoat: { loc: 'jules', clue: 'julescoat', label: 'POCKET', unlessFlag: 'glovePlanted' },
  glove: { loc: 'jules', clue: 'glove', label: 'GLOVE', ifFlag: 'glovePlanted' },
  casegap: { loc: 'ivo', clue: 'casegap', label: 'CASE' },
  sax: { loc: 'ivo', clue: 'sax', label: 'HORN' },
  ivowindow: { loc: 'ivo', clue: 'ivowindow', label: 'WINDOW' },
  tar: { loc: 'roof', clue: 'tar', label: 'TAR' },
  stub: { loc: 'roof', clue: 'stub', label: 'STUB' },
  roofdoor: { loc: 'roof', clue: 'roofdoor', label: 'SCUTTLE' },
  boiler: { loc: 'base', clue: 'boiler', label: 'BOILER' },
  keyash: { loc: 'base', clue: 'keyash', label: 'COAL' },
  bramtrace: { loc: 'base', clue: 'bramtrace', label: 'BADGE', ifFlag: 'bramSilenced' },
  timetable: { loc: 'street', clue: 'timetable', label: 'TRAM' },
  motorman: { loc: 'street', clue: 'motorman', label: 'CARD' },
  punchclock: { loc: 'street', clue: 'punchclock', label: 'PUNCH' },
};

export function spotOpen(spot, state) {
  if (!spot) return false;
  if (spot.ifFlag && !state.flags[spot.ifFlag]) return false;
  if (spot.unlessFlag && state.flags[spot.unlessFlag]) return false;
  return true;
}

const LOOK = {
  nell: { face: 2, tone: 0, brows: 1, eyes: 0, nose: 1, mouth: 0, hair: 2, hairInk: 1, whiskers: 0, hat: 0, coat: 1, coatInk: 0, extra: 1 },
  jules: { face: 3, tone: 1, brows: 2, eyes: 1, nose: 2, mouth: 2, hair: 0, hairInk: 0, whiskers: 1, hat: 1, coat: 0, coatInk: 1, extra: 5 },
  ivo: { face: 1, tone: 2, brows: 0, eyes: 4, nose: 0, mouth: 2, hair: 3, hairInk: 2, whiskers: 4, hat: 0, coat: 3, coatInk: 1, extra: 6 },
  sera: { face: 1, tone: 0, brows: 0, eyes: 2, nose: 0, mouth: 0, hair: 2, hairInk: 3, whiskers: 0, hat: 0, coat: 2, coatInk: 2, extra: 2 },
  pike: { face: 0, tone: 3, brows: 3, eyes: 0, nose: 3, mouth: 1, hair: 5, hairInk: 0, whiskers: 2, hat: 4, coat: 1, coatInk: 0, extra: 4 },
  bram: { face: 3, tone: 1, brows: 2, eyes: 3, nose: 0, mouth: 1, hair: 1, hairInk: 2, whiskers: 0, hat: 3, coat: 3, coatInk: 0, extra: 0 },
  ada: { face: 3, tone: 1, brows: 1, eyes: 1, nose: 2, mouth: 2, hair: 2, hairInk: 1, whiskers: 0, hat: 0, coat: 1, coatInk: 2, extra: 0 },
};

export const PEOPLE = {
  nell: {
    id: 'nell',
    name: 'Nell Harrow',
    short: 'Nell',
    role: 'Landlady',
    home: 'hall',
    suspect: true,
    look: LOOK.nell,
    greet: 'Nell Harrow keeps both hands on the ledger. "District, is it. He is in the bay. I have not moved him."',
  },
  jules: {
    id: 'jules',
    name: 'Jules Calder',
    short: 'Jules',
    role: 'Dock clerk',
    home: 'jules',
    suspect: true,
    look: LOOK.jules,
    greet: 'Jules Calder is on his feet before you finish the door. "I was at Ada\'s. Write that down before you write anything else."',
  },
  ivo: {
    id: 'ivo',
    name: 'Ivo Marsh',
    short: 'Ivo',
    role: 'Horn player',
    home: 'ivo',
    suspect: true,
    look: LOOK.ivo,
    greet: 'Ivo Marsh has the horn in his lap like he forgot to set it down. "If this is about the noise, Nell already had her say."',
  },
  sera: {
    id: 'sera',
    name: 'Sera Venn',
    short: 'Sera',
    role: 'Water works',
    home: 'hall',
    suspect: true,
    look: LOOK.sera,
    greet: 'Sera Venn stands by the coats with her hands visible. "I came back for the shortwave. I will not pretend I liked him."',
  },
  pike: {
    id: 'pike',
    name: 'Pike',
    short: 'Pike',
    role: 'Handyman',
    home: 'roof',
    suspect: true,
    look: LOOK.pike,
    greet: 'Pike does not stand up from the crate. "If Nell sent you about the leak, it is patched. If this is about Otto, say so."',
  },
  bram: {
    id: 'bram',
    name: 'Bram Elloway',
    short: 'Bram',
    role: 'Night desk',
    home: 'base',
    suspect: false,
    look: LOOK.bram,
    greet: 'A young man is wedged behind the coal door. He whispers. "Shut it. If she hears me I am done."',
  },
  ada: {
    id: 'ada',
    name: 'Ada Quinn',
    short: 'Ada',
    role: 'Night cook',
    home: 'street',
    suspect: false,
    look: LOOK.ada,
    greet: 'Ada Quinn talks through the service window and does not stop wiping the counter. "If you are buying, talk. If you are asking, talk faster."',
  },
};

export const SUSPECT_ORDER = ['nell', 'jules', 'ivo', 'sera', 'pike'];

export const TOPICS = {
  'nell-where': {
    id: 'nell-where',
    person: 'nell',
    label: 'Where were you at eleven',
    text: '"On the boiler from about eleven. The pressure drops when the night gets cold. My head was in the gauge. The cellar is loud. I heard the sax the whole time, no break in it."',
  },
  'nell-found': {
    id: 'nell-found',
    person: 'nell',
    label: 'How did you find him',
    text: '"I came up at 11:25. The bay door was shut. Otto was already gone. I shouted once. I do not shout twice in my own house."',
  },
  'nell-voices': {
    id: 'nell-voices',
    person: 'nell',
    label: 'The argument',
    text: '"Sera Venn and Otto had words at half past eight. She left by the front around nine. I saw that door shut behind her. I did not see her come back."',
  },
  'nell-sax': {
    id: 'nell-sax',
    person: 'nell',
    label: 'The saxophone',
    text: '"Ivo played without a hole in it. These walls are paper. I would have heard him stop. He did not stop until I shouted."',
  },
  'nell-rent': {
    id: 'nell-rent',
    person: 'nell',
    label: 'Press the rent',
    needs: ['ledger'],
    text: '"He owed me. He also fixed the boiler on Fridays for nothing. I wrote it in the book tonight so I would not forget I had already decided to leave him be."',
  },
  'nell-key': {
    id: 'nell-key',
    person: 'nell',
    label: 'Press the empty nail',
    needs: ['nail'],
    text: '"That nail is the roof key. Pike\'s. I have the front and the rooms on my own ring. I do not carry the scuttle key, and I do not climb that roof in December."',
  },
  'jules-where': {
    id: 'jules-where',
    person: 'jules',
    label: 'Where were you',
    text: '"Ada\'s. End stool. Stew, from 10:40 until just after eleven. I paid cash. These hands have not held a solder iron in my life."',
  },
  'jules-sheets': {
    id: 'jules-sheets',
    person: 'jules',
    label: 'Press the manifests',
    needs: ['manifests'],
    text: '"I skim a crate now and then. Otto saw the sheets. That makes me a thief. It does not put me in the bay at 11:12. I was holding a spoon."',
  },
  'jules-match': {
    id: 'jules-match',
    person: 'jules',
    label: 'Press the matchbook',
    needs: ['matchbook'],
    text: '"Everyone has Ada\'s matches. I leave them wherever I borrow a light. That one is old. Look at the striker. I was not in the bay tonight."',
  },
  'jules-glove': {
    id: 'jules-glove',
    person: 'jules',
    label: 'Press the glove',
    needs: ['glove'],
    text: '"That is not my glove. I wear a ten. That thing is a small, and it stinks of a lab, not the dock. Somebody put it in my coat after I hung it up."',
  },
  'ivo-where': {
    id: 'ivo-where',
    person: 'ivo',
    label: 'Where were you',
    text: '"In this room, from half past ten until Nell shouted. Same phrase, because the phrase was bad. I gave Otto a dead tube at ten and came back to the horn."',
  },
  'ivo-tube': {
    id: 'ivo-tube',
    person: 'ivo',
    label: 'Press the tube',
    needs: ['tube'],
    text: '"That is my tube. I handed it to him. I did not throw it on the floor. Somebody did that after, so you would look at me instead of the bench."',
  },
  'ivo-case': {
    id: 'ivo-case',
    person: 'ivo',
    label: 'The open case',
    needs: ['casegap'],
    text: '"The case is open because I was angry about the tube. I liked Otto. He listened to the whole song once. I do not kill a man over a part."',
  },
  'sera-where': {
    id: 'sera-where',
    person: 'sera',
    label: 'Where were you',
    text: '"I left at nine, toward Vellum Hill. I came back for the shortwave. I was on the street when Nell shouted. That is the whole of it."',
  },
  'sera-argue': {
    id: 'sera-argue',
    person: 'sera',
    label: 'The argument',
    text: '"We discussed a rumor about the well. Otto liked rumors on his radio. I did not. An argument is not blood, detective. Do not dress it up as one."',
  },
  'sera-tram': {
    id: 'sera-tram',
    person: 'sera',
    label: 'Press the tram card',
    needs: ['tramcard'],
    text: '"The punch clock on that corner sticks. Everyone knows that. It ate the return. I will not be hanged on a dull pin."',
  },
  'sera-clock': {
    id: 'sera-clock',
    person: 'sera',
    label: 'Press the punch clock',
    needs: ['punchclock'],
    text: 'She is quiet for a moment. "Otto serviced it. Then the clock is not the point. The point is I was outside."',
  },
  'sera-smoke': {
    id: 'sera-smoke',
    person: 'sera',
    label: 'Press the cigarettes',
    needs: ['lamps'],
    text: '"Plenty of people smoke Lamps. Ada sells them. A pack in a coat is not a confession."',
  },
  'sera-stub': {
    id: 'sera-stub',
    person: 'sera',
    label: 'Press the roof stub',
    needs: ['stub'],
    text: '"I do not go on roofs. If there is a stub up there, ask the man who lives on that roof. Pike has the tar on his hands."',
  },
  'sera-key': {
    id: 'sera-key',
    person: 'sera',
    label: 'Press the roof key',
    needs: ['keyash'],
    text: '"Keys get lost. Ash is just ash. I am a chemist, not a locksmith, and I am tired of this house."',
  },
  'sera-note': {
    id: 'sera-note',
    person: 'sera',
    label: 'Press Otto\'s note',
    needs: ['notepad'],
    text: '"Bram Elloway is a night clerk with a grudge and a habit of calling people who will listen. I would not trust his voice on a radio."',
  },
  'pike-where': {
    id: 'pike-where',
    person: 'pike',
    label: 'Where were you',
    text: '"Roof. Since eight. North slope. I left my boots downstairs so Nell would not skin me. I heard the sax the whole time. Somebody crossed the far side. Narrow steps. I did not see a face. I smelled those yellow cigarettes."',
  },
  'pike-key': {
    id: 'pike-key',
    person: 'pike',
    label: 'The roof key',
    text: '"I hung it on the nail at eight. I did not take it down. If it is gone, somebody else wanted the scuttle. I was already up here."',
  },
  'pike-stub': {
    id: 'pike-stub',
    person: 'pike',
    label: 'Press the stub',
    needs: ['stub'],
    text: '"That is not my smoke. I do not buy Lamps. They taste like a tram seat. And that print is a small shoe. Look at my feet when you go downstairs."',
  },
  'bram-who': {
    id: 'bram-who',
    person: 'bram',
    label: 'Who are you',
    text: '"Bram Elloway. Night desk, municipal works. I called Otto because somebody had to hear it. The line died on me, so I came in through the coal door. I am not proud of the hiding."',
  },
  'bram-saw': {
    id: 'bram-saw',
    person: 'bram',
    label: 'What did you see',
    clue: 'bram',
    text: '"The Marrow well log shows a solvent dump. Sera Venn signed it. I told Otto not to let her near the mic. Through the grate I saw a dark coat on the service stair. She walked over my head. I stayed down."',
  },
  'ada-jules': {
    id: 'ada-jules',
    person: 'ada',
    label: 'Jules Calder',
    text: '"End stool, 10:40 to 11:05. Stew, coffee, cash. His hands were clean. He smelled like onions, not a chemist. I do not misplace a regular."',
  },
  'ada-lamps': {
    id: 'ada-lamps',
    person: 'ada',
    label: 'Lamp cigarettes',
    text: '"I sell Lamps. Yellow pack. The chemist buys one a week. She was in three nights ago. Not tonight. Tonight was stew and tram crews."',
  },
  'ada-clock': {
    id: 'ada-clock',
    person: 'ada',
    label: 'The punch clock',
    text: '"Otto fixed that clock last Tuesday. It bites clean. I hear it from this window when somebody clocks out. It has not stuck since."',
  },
};

export const BRIEFING = [
  {
    art: 'street',
    kicker: 'CALDER REACH',
    text: 'Winter on Lampblack Row. The Halcyon Rooms sit over a radio shop that keeps the night net alive.',
  },
  {
    art: 'bay',
    kicker: '11:12 PM',
    text: 'Otto Fen is dead at his bench. The broadcast died on one word. Marrow. You were sent when the line went quiet.',
  },
  {
    art: 'lineup',
    kicker: 'STILL HERE',
    text: 'Nell Harrow. Jules Calder. Ivo Marsh. Sera Venn. Pike. One of them is not finished moving.',
  },
  {
    art: 'tram',
    kicker: '1:10 AM',
    text: 'The last tram leaves for Vellum Hill at 1:10. They can still plant a lie, silence a witness, or make that car. Three proofs, then the charge.',
  },
];

export const BEATS = {
  glove: {
    art: 'glove',
    text: 'A door on the upper hall clicks shut. In Jules Calder\'s room, a work glove is in a coat pocket that was empty.',
  },
  slam: {
    art: 'door',
    text: 'Something slams in the cellar. If anyone is hiding down there, they will not hide for long.',
  },
  'slam-safe': {
    art: 'bram',
    text: 'A door slams in the cellar. Bram Elloway flinches and stays behind the coal. He is not alone anymore.',
  },
  bram: {
    art: 'badge',
    text: 'The coal room is empty. Bram Elloway did not stay. His badge is in the dust, and a scrap that says she came back.',
  },
};

export const KNOWN = [
  'Victim: Otto Fen, night repairman.',
  'Place: the Halcyon Rooms, Lampblack Row.',
  'The radio died at 11:12 on the word Marrow.',
  'Five people are still in the building.',
  'Last tram to Vellum Hill: 1:10.',
];

export function topicsFor(personId, state) {
  return Object.values(TOPICS).filter((topic) => {
    if (topic.person !== personId) return false;
    if (topic.needs && !topic.needs.every((id) => state.discovered[id])) return false;
    return true;
  });
}

export function endingScript(verdict, detectiveName) {
  const name = detectiveName || 'You';
  const titles = (verdict.proofs || []).map((id) => CLUES[id]?.title).filter(Boolean);
  const brought = titles.length ? `You brought ${joinLower(titles)}.` : 'You brought almost nothing.';
  if (verdict.reason === 'convicted') {
    let extra = 'You did not need the man in the cellar. The paper was enough.';
    if (verdict.bramFound) extra = 'Bram Elloway will say it again in daylight.';
    if (verdict.bramSilenced) extra = 'Bram Elloway did not get to speak. The badge had to stand in.';
    if (verdict.clock < 36) extra = 'You moved fast. The charge held anyway.';
    return [
      { art: 'bench', kicker: 'THE BENCH', text: `You lay the proof on Otto's bench. ${brought}` },
      { art: 'sera', kicker: 'SERA VENN', text: 'Sera Venn keeps her voice level. She says the punch clock sticks. The card in her coat does not agree.' },
      { art: 'tram', kicker: '1:10', text: 'The last tram for Vellum Hill leaves half empty. She is not on it.' },
      { art: 'file', kicker: 'THE FILE', text: `${name} closes the night. The Marrow well stays on paper, not in the ground. ${extra}` },
    ];
  }
  if (verdict.reason === 'thin') {
    return [
      { art: 'clock', kicker: 'TOO THIN', text: 'You name Sera Venn before the file is heavy enough.' },
      { art: 'sera', kicker: 'SERA VENN', text: 'She listens. She does not bolt. She waits to see what you can actually prove.' },
      { art: 'tram', kicker: '1:10', text: 'Three proofs would hold her. You did not have them. She takes the tram.' },
      { art: 'file', kicker: 'THE FILE', text: 'The well stays poisoned. Otto\'s note is still in the bay, if anyone goes back for it.' },
    ];
  }
  if (verdict.reason === 'flee') {
    return [
      { art: 'clock', kicker: '1:10 AM', text: 'The hall clock hits 1:10. You are still in the house.' },
      { art: 'street', kicker: 'THE ROW', text: 'A dark coat crosses Lampblack Row and does not look back.' },
      { art: 'tram', kicker: 'VELLUM HILL', text: 'The tram door shuts. The city takes her out of reach.' },
      { art: 'file', kicker: 'THE FILE', text: 'You still have a notebook. You do not have her. The Marrow well stays a rumor.' },
    ];
  }
  const who = PEOPLE[verdict.suspect]?.name || 'The wrong person';
  const lines = {
    jules: [
      'Jules Calder sleeps in a holding cell. Ada\'s book puts him on a stool with a spoon, hands clean, at the minute Otto died.',
      'Sera Venn does not stay to correct the record. The 1:10 does that for her.',
    ],
    nell: [
      'Nell Harrow is held for the rent and the key. Neither one puts her in the bay at 11:12.',
      'The chemist is already on the tram. The boiler keeps its heat anyway.',
    ],
    ivo: [
      'Ivo Marsh goes quiet. The sax was still playing when Otto died. The tube on the floor was left there for you.',
      'You kept the tube and lost the chemist. She makes the tram.',
    ],
    pike: [
      'Pike\'s boots never left the hall. The tar on the roof is still sticky. Those are not the hands that wiped the iron.',
      'The roof is empty now. So is the seat she takes on the 1:10.',
    ],
  };
  const pair = lines[verdict.suspect] || lines.jules;
  return [
    { art: 'file', kicker: 'THE CHARGE', text: `${name} charges ${who}. The room gets one charge. This was it.` },
    { art: verdict.suspect === 'ivo' ? 'sax' : verdict.suspect === 'pike' ? 'roof' : 'cell', kicker: who.toUpperCase(), text: pair[0] },
    { art: 'street', kicker: 'WRONG NAME', text: 'The night captain takes the person you gave him. The wrong one.' },
    { art: 'tram', kicker: '1:10', text: pair[1] },
  ];
}

function joinLower(items) {
  const nice = items.map((item, i) => (i === 0 ? item : item.charAt(0).toLowerCase() + item.slice(1)));
  if (nice.length === 1) return nice[0];
  if (nice.length === 2) return `${nice[0]} and ${nice[1]}`;
  return `${nice.slice(0, -1).join(', ')}, and ${nice.at(-1)}`;
}

export function collectStrings() {
  const bag = [];
  const walk = (value) => {
    if (typeof value === 'string') bag.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  };
  walk({ CLUES, PEOPLE, TOPICS, BRIEFING, BEATS, ROOMS, KNOWN });
  return bag;
}
