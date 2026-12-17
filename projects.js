/*
  The catalog. To add a project, copy an entry and put it at the TOP of the list.
  Entries appear on the page in the order they are listed here.

  Fields
    id          Required. Short slug, unique. Becomes the shareable link:
                https://benjaminwhiting.github.io/#your-id
    title       Required.
    year        Required. When it was built.
    kind        Required. One or two words, shown beside the entry.
    summary     Required. One sentence, shown in the collapsed row.
    description Optional. A paragraph of context, shown when the row is opened.
    highlights  Optional. The talking points: what was hard, what was clever,
                what you would do differently.
    stack       Optional. Languages, frameworks, tools.
    links       Optional. Any number of { label, url }. For a project with its
                own GitHub Pages site, the url is
                https://benjaminwhiting.github.io/<repo-name>/
    image       Optional. A picture shown beside the entry, which links to the
                first of its links. 720 x 480 (3:2), in assets/shots/.
    featured    Optional. true pins the entry to the top of the page.
*/
window.PROJECTS = [
  {
    id: "tidelight",
    title: "Tidelight",
    year: 2026,
    kind: "Game",
    summary:
      "A cozy night-time fishing game on a glowing shore that grows from a seed.",
    description:
      "You play a small white cat with a rod, an axe, a lantern and a journal, on a shore that grows from a seed. At night the fish show as streaks of light under the water, so you pick the one you want, cast beside it and read the bobber. Everything you land goes in the journal as a painted plate with a line of lore, while shapes with pale eyes watch from the dark and back away from the lantern. It is a solo project, still in development, with no public download yet.",
    highlights: [
      "Every shore is grown from a seed: a noise landscape of lakes, coasts and islands, rivers traced downhill and cut into the ground, and a camp site found by searching the land for open water and flat, dry ground.",
      "A raised diorama camera over a world rendered at a third of the screen's resolution, under a crisp full-resolution interface made of in-world objects: a leather journal, a brass astrolabe, paper catch cards.",
      "Fifteen fish species, each a model built by a Blender script with its own body plan and fins, then rendered as a naturalist's plate for the journal.",
      "The trees are grown in Blender by script too, from a branching skeleton with leaf clumps. They can be chopped down, and every felled tree is saved.",
      "The cat shows how it feels with its whole body: a hop with its ears up on a bite, a lean back on a hooked fish, a slump when one gets away, a shiver after a swim.",
      "Built with Claude Code in small steps, each one checked against screenshots the game takes of itself from the command line.",
    ],
    stack: ["Godot 4.5", "GDScript", "Blender", "Claude Code"],
    links: [
      { label: "Website", url: "https://benjaminwhiting.github.io/Tidelight-site/" },
    ],
    image: "assets/shots/tidelight.webp",
  },
  {
    id: "haunting-of-witchlight",
    title: "The Haunting of Witchlight",
    year: 2026,
    kind: "Game",
    summary:
      "A haunted-house party game for one TV and everyone's phones, where one of the players is secretly the traitor.",
    description:
      "Everyone watches one shared screen and plays from their own phone or computer in the browser, with nothing to install. The explorers wander a place built room by room from a shuffled deck, until the haunt begins and one of them is secretly working against the rest. There are two places so far, a mansion and a lighthouse, with eleven haunts between them. It is in development, heading for its first playtests with real people in December 2026.",
    highlights: [
      "Each game room is one Cloudflare Durable Object holding the whole game, so the TV and every phone stay in step over WebSockets with no server to look after.",
      "Content is data. A place is a folder of JSON (rooms, cards, haunts) plus one line of code, and a haunt is assembled from optional parts such as candles, relics, banishing or a round limit.",
      "The traitor's identity never reaches the TV or a hero's phone, and the tests check that it doesn't.",
      "Bots are real players at three levels. They play whole games on either side, using only what their own phone would show.",
      "A balance simulator plays hundreds of games of every haunt at every table size, and each haunt is tuned until the heroes win 40 to 60 percent of them.",
      "Written with Claude Code one pull request at a time, with over 3,000 automated tests. The art, music and sounds were made with PixelLab and checked against a style anchor for each set.",
    ],
    stack: ["TypeScript", "Phaser 3", "Vite", "Cloudflare Workers", "Durable Objects", "Vitest", "PixelLab", "Claude Code"],
    links: [
      { label: "Website", url: "https://benjaminwhiting.github.io/haunting-of-witchlight-site/" },
    ],
    image: "assets/shots/haunting-of-witchlight.webp",
  },
  {
    id: "fun-with-fishtanks",
    title: "Fun with Fishtanks",
    year: 2026,
    kind: "3D printing",
    summary:
      "An experiment in pairing a 3D printer with an AI, using a 36-inch aquarium as the test bench.",
    description:
      "I wanted to know what an AI coding assistant could do once the result had to exist in the real world, where a part either fits the glass or it doesn't. I described each part in plain words. The AI wrote it as code, checked it, sliced it and sent it to the printer. Then I held the result against the tank and said what was wrong. Two weeks of that made a riser for the light, a 1:48 Japanese boardwalk with a crooked bathhouse on its corner, and a floating ring for the plants.",
    highlights: [
      "Every part is an OpenSCAD file with its sizes as settings at the top, so changing a part means changing a number.",
      "A preflight script follows every move in a print file, arcs included, to make sure it stays inside what the printer can reach. It exists because one file carried another printer's start-up moves.",
      "An overhang check slices each model every 0.2 mm and reports anything that would start in mid-air, so nothing needs supports.",
      "The AI can upload a file and start it over the local network, but only after I have said go for that exact file.",
      "The bathhouse went through thirteen versions in three days, then was cut into seven parts that plug together without glue.",
      "A ring that looked fine in a render was far too chunky in the hand. Small fit tests now come before big prints.",
    ],
    stack: ["OpenSCAD", "Python", "Bambu Studio", "Bambu Lab A1 mini", "Claude Code"],
    links: [
      { label: "Website", url: "https://benjaminwhiting.github.io/fun-with-fishtanks/" },
      { label: "Source", url: "https://github.com/BenjaminWhiting/fun-with-fishtanks" },
    ],
    image: "assets/shots/fun-with-fishtanks.webp",
  },
  {
    id: "ramen-nights",
    title: "Ramen Nights",
    year: 2026,
    kind: "Game",
    summary:
      "A first-person ramen shop on a rainy, neon city block full of yokai.",
    description:
      "You are a ramen chef who sleeps in a cardboard box behind your own shop. Each night you walk the block to buy ingredients, prep the kitchen, flip the sign to OPEN, and cook every bowl by hand for the oni, kappa, kitsune and tanuki who take a stool. What you earn goes back into the shop. It is a solo project, still in development, with no public download yet.",
    highlights: [
      "Everything in it is original and generated from code: the city, the figures, the textures and the sound.",
      "A full night loop from dusk to 3am: shop the block, prep, service, close up, then the ledger and the reviews.",
      "Cooking is first-person and by hand, one bowl at a time. There are no batch buttons, so cooking faster means buying another stove.",
      "A build mode where every stool, stove and lamp is bought, carried in and placed, and a dish only goes on the menu once its equipment is standing in the kitchen.",
      "Thirteen kinds of yokai, twenty-two dishes, staff with shifts and wages, and three districts joined by one tram line.",
      "Plays with keyboard and mouse or a controller.",
    ],
    stack: ["Unity", "C#", "Windows"],
    links: [
      { label: "Website", url: "https://benjaminwhiting.github.io/ramen-nights-site/" },
    ],
    image: "assets/shots/ramen-nights.webp",
  },
  {
    id: "scorched-dom",
    title: "Scorched DOM",
    year: 2026,
    kind: "Browser extension",
    summary:
      "A Chrome extension where a viking occasionally wanders onto your page, torches a random element, laughs, and leaves.",
    description:
      "Cartoon vikings turn up uninvited on whatever page you are browsing, pick an element, and destroy it. The wrecked element keeps its exact shape and position but becomes a black husk with no working functionality. Reloading the page repairs everything.",
    highlights: [
      "Manifest V3 with plain JavaScript and CSS. There is no build step, so the repo folder is the extension.",
      "Three attack styles (torch, bow, longship), one picked per raid by weighted random.",
      "Nothing is written to storage and nothing leaves the browser. No uninvited raids run under prefers-reduced-motion.",
      "The demo page runs the real content script in an ordinary tab, so it can be watched without installing anything.",
    ],
    stack: ["JavaScript", "CSS", "Chrome Manifest V3"],
    links: [
      { label: "Live demo", url: "https://benjaminwhiting.github.io/scorched-dom/" },
      { label: "Source", url: "https://github.com/BenjaminWhiting/scorched-dom" },
    ],
    image: "assets/shots/scorched-dom.webp",
  },
  {
    id: "orbital-command",
    title: "Orbital Command",
    year: 2026,
    kind: "Web app",
    summary:
      "A self-service hub for registering and launching a team's internal web services from one grid of cards.",
    description:
      "A single entry point for a team's web services. Services are registered in the app through a form, so adding one needs no redeployment. One container serves both the API and the compiled frontend.",
    highlights: [
      "FastAPI serves the REST API and the React single-page app from the same container, with request bodies validated by Pydantic.",
      "Persists to one JSON file on a mounted volume. No database and no external dependencies.",
      "Three themes. Two have an animated scene drawn procedurally on a canvas, with no image assets, that stops when the browser asks for reduced motion.",
      "Multi-stage Dockerfile, Kustomize base with dev and prod overlays for EKS, and pipelines for both GitHub Actions and GitLab CI.",
      "The live demo is the same frontend with the server swapped for a stand-in that runs in the browser, since GitHub Pages cannot run a backend. It answers the same four API routes from localStorage.",
    ],
    stack: ["Python", "FastAPI", "React", "Vite", "Docker", "Kustomize"],
    links: [
      { label: "Live demo", url: "https://benjaminwhiting.github.io/orbital-command/" },
      { label: "Source", url: "https://github.com/BenjaminWhiting/orbital-command" },
    ],
    image: "assets/shots/orbital-command.webp",
  },
];
