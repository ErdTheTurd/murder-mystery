# Murder Mystery

A comic-noir detective game for the browser. You play a district detective on Lampblack Row in Calder Reach. Otto Fen is already dead. The person who killed him is still in the building, and they will not wait until 1:10.

## Play

```bash
npm install
npm run dev
```

Open the local address Vite prints. Draw a detective, then work the case alone, or open a room and give the four-letter code to someone else.

`npm test` checks the clock, the charge, and the killer's moves. `npm run build` writes a static site to `dist/`. `npm run preview` serves that build.

## The night

Examine the rooms. Question the people in them. File what you find. Pin a short note if you are sharing the case. The clock runs from 11:10 p.m. The last tram to Vellum Hill leaves at 1:10 a.m.

While you work, the killer can still plant a false lead, go after a witness, or leave. The room gets one charge. It holds if you name the right person and bring three proofs that actually hold.

Solo uses the same rules on your own machine. It does not open a network connection.

## Multiplayer

Online rooms use the owner's Supabase project, Realtime only:

- URL: `https://vlubgmlvelzqghlotiex.supabase.co`
- Channel: `murder-mystery:` plus the room code
- Transport: Broadcast for intents and snapshots, Presence for who is here
- No database tables. Nothing is written with the service key. The publishable key in `src/net/session.js` is the client key and is meant to ship with the page.

The earliest player in the room is the host. Other players send intents. The host applies them and broadcasts the snapshot. If the host leaves, the next earliest player keeps the last snapshot and becomes host. Leave the host's tab open. That tab is the clock.

There is no SQL to run. If a table is ever required, name it with the prefix `murder_mystery_` and turn on row level security before anyone can read or write it.

## GitHub Pages

`.github/workflows/pages.yml` builds the site and deploys it with GitHub Actions. The workflow does not turn Pages on. In the repo settings, enable Pages and set the source to GitHub Actions. Until that is on, the deploy job has nowhere to publish.

The Vite `base` is `./`, so the built files work in a project site subpath.

## Art and type

Original SVG, drawn in code. Four flat inks: paper, ink, blood, and sodium. Halftone and hatch carry the shading. No generated images.

The lettering is [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) by Patrick Wagesreiter, under the SIL Open Font License. See `src/fonts/OFL.txt`.
