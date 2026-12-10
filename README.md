# Specimen: Breakout

A low-res reverse-horror browser game inspired by Carrion. You are the thing that escaped containment: a mass of red flesh with fanged maws and orange eyes that crawls the walls of an underground lab. Eat the staff, wear their skin, mutate in upgrade chambers, and claw your way up ten floors to an endless city.

No build step, no dependencies to install: it is plain HTML, CSS and JavaScript, so it runs straight from GitHub Pages or from your own computer.

## Play it

**On GitHub Pages**

1. Create a new repository on GitHub and upload everything in this folder (keep the folder structure).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, pick your branch (usually `main`) and the `/ (root)` folder, then **Save**.
4. After a minute your game is live at `https://<your-username>.github.io/<repository-name>/`.

**On your own computer**

Double-click `index.html`. If your browser is fussy about local files, run a tiny local server from this folder instead:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Controls

| Key | Action |
| --- | --- |
| WASD | Crawl; push into a wall to climb it |
| Hold mouse | Tentacle: snakes to the cursor (even round corners), grabs people |
| Swing while holding | Smash them into walls, people or drones |
| Release | Throw |
| Shake hard, both buttons, or C | Rip a held person in half (eat each half) |
| F | Possess a grabbed or stunned human / burst back out |
| E | Use your selected ability |
| Hold Q | Ability wheel: point at an ability and let go to select it (time slows while it is open) |
| Tap Q, or mouse wheel | Step to the next ability |
| R | Restart the floor |
| Tab | On the surface: open the mutation grid |

In the labs, abilities come from purple upgrade chambers. On the surface, eating earns DNA (1 per person, 2 per soldier, 3 per helicopter) that you spend in the **mutation grid** (Tab): seven rows of five mutations, each row unlocking left to right. Any unlocked tile can be bought again and again while you have the DNA. Every ability and upgrade stacks without limit and changes how the creature looks.

Abilities: Roar (from the start), Vortex Maw, Tendril Whip, Acid Blood, Quill Burst, Pounce Limbs, Brood Sacs, Harpoon Spine, Spore Sacs, Chromatophores (camouflage), Blood Frenzy and Parasite.

## Multiplayer

From the title screen choose **Race VS** (first one out of B1 wins, with a vertical progress bar) or **Survival VS** (last one alive in the wrap-around city wins, with an arrow pointing at your rival). One player picks **Create room** and shares the 4-character code; the other picks **Join with code**.

- **On GitHub Pages or a local copy**, players connect browser to browser with [PeerJS](https://peerjs.com/) (bundled in `js/vendor/`). It uses the free public PeerJS server to introduce the two browsers, so both players need an internet connection. Some strict school or office networks block these direct connections.
- **On claude.ai**, the game uses the page's built-in room service instead.

**No one to play with?** Pick **Play VS Bot** (or press **B**) in either mode. In Race the bot climbs the floors on its own schedule, crawling toward the exit and eating staff whenever it is on your floor; it hurries when you pull ahead and eases off when it is far in front. In Survival it roams the same city eating civilians until the army brings it down. The bot needs no internet connection.

## How the code is organized

The scripts are classic (non-module) scripts loaded in order by `index.html`, so they share one global scope and you can open any file and edit it on its own.

```
index.html            page shell, loads everything below in order
css/style.css         layout: full-window canvas, touch buttons, room-code box
js/core.js            constants, shared game state, collision and helper functions
js/levels.js          the floor maps (ASCII) and per-floor lighting
js/audio.js           all sound: synthesized horror effects and ambience (no audio files)
js/city.js            the surface: city generator, civilians, army, helicopters
js/abilities.js       vortex, quills, pounce, brood, and the visible mutations
js/powers.js          the ability wheel (Q) and E to use; harpoon, spores, camo, frenzy and parasite
js/multiplayer.js     room codes, lobby, race and survival modes, PeerJS / claude.ai networking
js/bot.js             the bot rival for Race and Survival
js/perks.js           the surface's mutation grid: DNA, costs, icons, the menu
js/world.js           loading a floor and pre-rendering its background and lighting
js/actions.js         eating, grabbing, throwing, ripping, roaring, possession, upgrades
js/update.js          the per-frame simulation: player, people AI, drones, bullets, doors
js/creature.js        drawing the creature: tentacles, tail, maws, eyes
js/people.js          drawing people, doors, hatch, drones, chambers, the upgrade screen
js/render.js          the frame: world, lighting, HUD, title and overlays
js/input.js           keyboard, mouse, touch buttons
js/main.js            starts the game loop
js/vendor/peerjs.min.js   PeerJS 1.5.5 (MIT licence, see PEERJS-LICENSE.txt)
```

### Adding a floor

Floors live in `js/levels.js`, deepest first. Each is 40 columns by 24 rows:

| Char | Meaning |
| --- | --- |
| `#` | wall |
| `.` | open space |
| `S` | where the creature starts |
| `s` / `g` | scientist / guard |
| `T` | security drone |
| `X` | exit hatch |
| `D` | security door (opens only for a possessed human) |
| `A` | acid |

Add `amb:'#rrggbb'` to tint the floor's darkness and `lampc:'rgba(...)'` to colour its lamps. Make sure every person can be reached and that the exit can only be reached through a door.
