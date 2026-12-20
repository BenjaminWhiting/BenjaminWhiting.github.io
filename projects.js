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
    id: "ironheist",
    title: "Ironheist",
    year: 2026,
    kind: "Game",
    summary:
      "A co-op train robbery for up to four frog outlaws.",
    description:
      "You and up to three friends ride up on giant frogs, leap onto the caboose and fight car by car toward the engine, grabbing loot, hauling strongboxes and blowing the vault as you go. Make it back before the trains part, or beat the conductor guarding the cab and take the whole train. Each player sets up their own outlaws, picks a gun and kit before every heist, and spends their share on skills. It is a solo project, an early prototype still in development.",
    stack: ["Godot 4.8", "GDScript", "Blender", "Claude Code"],
    links: [
      { label: "Website", url: "https://benjaminwhiting.github.io/Ironheist-site/" },
    ],
    image: "assets/shots/ironheist.webp",
  },
  {
    id: "tidelight",
    title: "Tidelight",
    year: 2026,
    kind: "Game",
    summary:
      "A cozy fishing game for the hours after dark.",
    description:
      "You play a small white cat with a rod, an axe, a lantern and a journal. At night the fish glow under the water, so you pick the one you want, cast beside it and wait for the bite. Everything you land goes in your journal, while shapes with pale eyes watch from the dark and back away from the lantern. It is a solo project, still in development.",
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
    stack: ["Python", "FastAPI", "React", "Vite", "Docker", "Kustomize"],
    links: [
      { label: "Live demo", url: "https://benjaminwhiting.github.io/orbital-command/" },
      { label: "Source", url: "https://github.com/BenjaminWhiting/orbital-command" },
    ],
    image: "assets/shots/orbital-command.webp",
  },
];
