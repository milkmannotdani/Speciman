# Specimen: Breakout

A low-res reverse-horror browser game inspired by Carrion. You are the thing that escaped containment: a mass of red flesh with fanged maws and orange eyes that crawls the walls of an underground lab. Eat the staff, wear their skin, mutate in upgrade chambers, and claw your way up sixteen floors to an endless city, then infect the world and the worlds beyond it.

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
| E while holding someone | Pump air down the tentacle until they swell and burst, flinging pieces and knocking nearby people flying (let go early and they deflate, dazed) |
| Shake hard, both buttons, or C | Rip a held person in half: organs spill out, a gut string stretches between the halves until it snaps, and the halves spurt blood. Eat each half and every organ |
| F | Possess a grabbed or stunned human / burst back out |
| E | Use your selected ability |
| Hold Q | Ability wheel: point at an ability and let go to select it (time slows while it is open) |
| Tap Q, or mouse wheel | Step to the next ability |
| V | Voices on or off (people beg for their lives when grabbed) |
| X | Split in two / switch between your two bodies (touch the other one to merge) |
| S over a pipe mouth | Squeeze through the pipe to its twin |
| S at a locker or wall vent | Hide inside (S again to leave; grab someone who walks past to lunge out) |
| G while holding someone | Wrap them in a flesh cocoon and stick it to the ceiling or wall as stored food (worth 3 biomass) |
| Z | Knock at the pointer to lure people over; hold Z to mimic the scream of the last person you ate |
| Grab from a ceiling | If the person below has not seen you, the tentacle snatches them silently and reels them up |
| M | Map of the floor (what you have explored) |
| Esc | Pause: settings, save and quit |
| R | Restart the floor |
| Tab | On the surface: open the mutation grid |

**Change any key** in Controls (main menu, or from the pause menu mid-game): pick an action, press the new key. If that key was already used, the two actions swap. Del puts one key back, and Reset All restores the defaults. Esc (pause), Enter and the arrow keys stay fixed, and the on-screen hints show your keys.

**Controller.** Any standard gamepad works: left stick crawls, right stick aims the tentacle, RT grabs, A ability, B possess, X rip, Y split, LB ability wheel, RB lure, LT cocoon, L3 hide, R3 restart, Start pause, Back map. In menus the stick or d-pad moves, A selects, B goes back.

In the labs, abilities come from purple upgrade chambers. On the surface, eating earns DNA (1 per person, 2 per soldier, 3 per helicopter) that you spend in the **mutation grid** (Tab): seven rows of five mutations, each row unlocking left to right. Any unlocked tile can be bought again and again while you have the DNA. Every ability and upgrade stacks without limit and changes how the creature looks.

## The intro

Picking **Solo** plays a short pixel-art film first: a white-haired, red-eyed boy is taken off a rainy street, experimented on in the lab for years, and his anger finally tears him free as the creature. Click or press any key to skip it.

## The floors

Sixteen floors, each wider than the screen (the camera follows you): Containment, Specimen Tanks, Cryo Vault, Morgue, Sewer Tunnels, Waste Processing, Bioreactor, Quarantine Ward, Research Labs, Hydroponics, Incinerator, Reactor Core, Armory, Server Farm, Observation Deck and Security. Most are a hand-built map with a generated wing; the rest are generated from a fixed seed, so every player gets the same layout.

- **Vent grates** block some passages and **blast grates** seal every exit room. Tear them off by grabbing them with the tentacle and yanking (shake the mouse hard), or break them by smashing or throwing people into them, whipping, pouncing, spitting acid, or shooting them while disguised as a guard.
- **Steam vents** hiss, then fire a scalding jet that hurts you and kills anyone standing in it.
- People **plead for their lives** when grabbed: a shaking speech bubble and a spoken line in your browser's own voices (scientists, guards, soldiers and civilians each have their own lines). Press V to mute them.
- **Possessing** someone cuts to a low-res close-up of their face as the creature forces its way into their mouth. Click or press a key to skip it.

## Infecting the world

On the surface, once you reach **1000 biomass** you are too big to hide and the world infection meter starts (bottom right, with a turning globe and a news ticker). Every 10 people you eat plants a **hive** that spreads flesh, infects passers-by and raises the meter; infected people hunt and convert others; soldiers shoot hives when they cannot see you. At 100% the planet falls, spore pods launch, and you land on the next world: Mars Colony, Europa Station, Kepler-442b, Tau Ceti Prime, Gliese 581g, then an endless run of generated planets with alien inhabitants. Your biomass, DNA and mutations come with you.

Abilities: Roar (from the start), Vortex Maw, Tendril Whip, Acid Blood, Quill Burst, Pounce Limbs, Brood Sacs, Harpoon Spine, Spore Sacs, Chromatophores (camouflage), Blood Frenzy and Parasite.


## Everything else in the game

**Main menu.** A vertical list on living flesh, with the specimen watching from the right. Campaign (Continue, New Game, New Game+, Floor Select, Tutorial, Cinematics), Multiplayer (Co-op, Race, Survival, Hunter), The Pit, Level Editor, Extras (Achievements, Records, Cinematics), Settings (gore, volume, voices, slow-motion kill cams, best-run ghost, newspapers, erase save) and Controls. Arrow keys, mouse or controller. Everything is kept in your browser.

**Stealth.** Nobody looks up: cling to a ceiling above someone who hasn't seen you and grab them for a silent kill that leaves no blood trail for others to find (a red marker shows who you can take). Hide in lockers and wall vents. Smash ceiling lamps with the tentacle (or roar near them) to plunge a room into darkness; people can barely see you in the dark, scientists panic and guards switch on flashlights, whose beams still find you. Knock on walls (Z) to draw someone over, or hold Z to scream in the voice of your last victim. Cocoon people (G) to eat later; anyone who finds a cocoon reacts to it.

**Security.** Each floor has an alarm: *calm*, *searching* (guards sweep your last known position and open lockers to check them) and *lockdown* (sirens, red light, doors open only for a guard's keycard, search teams drop in). Being seen, heard, found out or caught on camera raises it; staying hidden lets it cool. Ceiling cameras sweep the rooms; rip them off with the tentacle. Some scientists fight back with tranquilizer darts (you slow down) and freeze grenades (mash WASD to break the ice). A PA system and radio chatter react to what you do.

**Things to break.** Red barrels explode (shoot them, throw them, or let a guard's stray bullet do it), green barrels spill acid, crates smash. Grab a barrel, crate, torn-off grate, ripped-off camera or a sealed door you tore off its hinges (needs 12 biomass) and let go mid-swing to throw it. Thin walls between rooms are sometimes glass. Burst a water pipe and the room floods; snap a power box and its live wire electrifies any water it touches (and anyone you touch with it), then the breaker trips and the lights go out. Smash specimen tanks to set loose whatever is inside.

**Kill cams and films.** Big kills (bursting someone, explosions that take two or more, a boss's armor breaking) slow time and zoom in. Each boss gets an entrance with its name card. Between floors a newspaper spins in with a headline about what you just did and a still from the security footage.

**Modes.** *New Game+* (after any ending): start again with every mutation you finished with, against better-armed staff. *The Pit*: endless waves of staff, soldiers, dogs, drones and a boss every fifth wave; the upgrade chamber recharges every third. *Floor Select* to practise any floor you've reached. *Tutorial*: eleven steps on one safe floor. A translucent ghost shows your best run of each floor.

**Level editor.** Paint a 40 by 24 floor (walls, people, drones, acid, water, grates, doors, vents, glass, barrels, crates, lockers, tanks, pipes, power boxes), pick a theme and play it. Share it as a code that starts with `SPX1`; anyone can paste it in from the menu to play your floor. Your draft is kept in the browser.

**Your body.**
- *Evolution:* at 20, 50, 150, 400 and 1000 biomass you grow bone legs, a mouth on your tail, a second head, a crown of horns and finally an apex form.
- *Absorbing:* what you eat lends you its strength for a while: guards give armor, scientists a keycard that opens sealed doors, soldiers and dogs adrenaline, hazmat staff toxin-proofing, flamethrower troopers fireproofing. The Director gives you all of it.
- *Splitting (X):* leave half your biomass behind as a second body that eats anyone who wanders into it; X jumps between bodies, touching merges them.

**Staff react.** Everyone keeps an eye out. If they spot your tentacle reaching around, a corpse, a torn-off half, spilled organs or the blood where someone was eaten, they say something in a speech bubble (often calling the dead by name) and act on it: scientists, hazmat staff and civilians run (some freeze in shock first) and their screams bring guards; guards and soldiers shoot at the tentacle, and a hit makes it let go; flamethrower troopers walk up and torch it; others go check the body and stand watch. Staff killed any way other than being eaten now leave a corpse, which you can still eat.

**Enemies.** Flamethrower troopers (fire burns off a chunk of biomass and drives you back), hazmat scientists (their suits can't be possessed), attack dogs (they smell you through camouflage and disguises; roar to stun them before eating), failed clones (purple rival blobs that eat staff and fight you once they're big enough).

**Bosses.** The Warden on B8, Subject 1 on B10 (the first failed specimen: it crawls the walls like you, lashes, spits acid, eats the staff to heal and screeches when it's losing) and the Armory Mech on B4 guard the exit rooms; on the surface a Siege Tank arrives at threat 5 and a Titan Walker at threat 10. Break their armor (smash or throw people into them, whip, spit, quills, pounce, roar, shoot them while disguised), then crawl onto them to devour them.

**Floors.** Flooded rooms (swim fast, unseen below the surface), pipe pairs, cracked walls hiding secret rooms with biomass vials and one lore note per floor (16 in all), a service elevator and a maintenance train with a squad aboard between some floors, and a map (M).

**The surface.** A six-minute day (night, dawn, day, dusk), rain with lightning and fog that shortens how far soldiers see, cars you can flip to spill their passengers, and three landmarks to tear down (radio tower, stadium, army base) that feed the world infection.

**Story.** The Director waits in B1. Release someone gently instead of throwing them and you spare them. Escaping plays one of four ending films (Vengeance, Mercy, Swift, Hunger), memory flashbacks play the first time you reach B13, B8, B5 and B2, and a short film plays as each planet falls.

**Co-op and Hunter.** In Co-op both of you climb the same floors; meals count for both of you and throwing someone into your partner passes it to them. In Hunter the room creator is the creature (eat 8 and reach the hatch within 4 minutes) and the other player is a soldier with a jetpack and a motion tracker. Both have a bot option.

## Multiplayer

From the title screen choose **Race VS** (six floors, first one out of B1 wins, with a vertical progress bar) or **Survival VS** (last one alive in the wrap-around city wins, with an arrow pointing at your rival). One player picks **Create room** and shares the 4-character code; the other picks **Join with code**.

- **On GitHub Pages or a local copy**, players connect browser to browser with [PeerJS](https://peerjs.com/) (bundled in `js/vendor/`). It uses the free public PeerJS server to introduce the two browsers, so both players need an internet connection. Some strict school or office networks block these direct connections.
- **On claude.ai**, the game uses the page's built-in room service instead.

**No one to play with?** Pick **Play VS Bot** (or press **B**) in either mode. In Race the bot climbs the floors on its own schedule, crawling toward the exit and eating staff whenever it is on your floor; it hurries when you pull ahead and eases off when it is far in front. In Survival it roams the same city eating civilians until the army brings it down. The bot needs no internet connection.

## How the code is organized

The scripts are classic (non-module) scripts loaded in order by `index.html`, so they share one global scope and you can open any file and edit it on its own.

```
index.html            page shell, loads everything below in order
css/style.css         layout: full-window canvas, touch buttons, room-code box
js/core.js            constants, shared game state, collision and helper functions
js/levels.js          hand-built floor maps, the seeded floor generator and the 16-floor list
js/audio.js           all sound: synthesized horror effects and ambience (no audio files)
js/city.js            the surface: city generator, civilians, army, helicopters
js/abilities.js       vortex, quills, pounce, brood, and the visible mutations
js/powers.js          the ability wheel (Q) and E to use; harpoon, spores, camo, frenzy and parasite
js/multiplayer.js     room codes, lobby, race and survival modes, PeerJS / claude.ai networking
js/bot.js             the bot rival for Race and Survival
js/perks.js           the surface's mutation grid: DNA, costs, icons, the menu
js/obstacles.js       breakable grates, steam vents, flying debris
js/voice.js           pleading: speech bubbles and spoken voices
js/decor.js           themed back walls, props and small animations for each floor
js/gore.js            organs, gut strings, arterial spray, bone shards, splatter
js/meta.js            settings storage, save game, achievements, records
js/evolve.js          evolution stages, absorbed powers, splitting
js/enemies.js         flamers, hazmat, dogs, clones and the four bosses
js/features.js        water, pipes, secret rooms, lore notes, elevator and train, the map
js/surface.js         time of day, weather, cars, landmarks
js/modes.js           co-op and Hunter modes
js/story.js           the Director, sparing, endings, flashbacks, film scenes
js/react.js           staff reactions to tentacles, bodies and blood; corpses; shooting the tentacle loose
js/possess.js         the possession face close-up
js/intro.js           the Solo intro film
js/infect.js          world infection, hives, the globe, the planet jump
js/world.js           loading a floor and pre-rendering its background and lighting
js/actions.js         eating, grabbing, throwing, ripping, roaring, possession, upgrades
js/update.js          the per-frame simulation: player, people AI, drones, bullets, doors
js/creature.js        drawing the creature: tentacles, tail, maws, eyes
js/people.js          drawing people, doors, hatch, drones, chambers, the upgrade screen
js/render.js          the frame: world, lighting, HUD, title and overlays
js/input.js           keyboard, mouse, touch buttons
js/stealth.js         lights and darkness, flashlights, ceiling ambushes, hiding, lures, cocoons
js/security.js        alarm levels, cameras, PA and radio, armed scientists, tranq darts, freeze grenades
js/props.js           barrels, crates, lockers, tanks, pipes, power boxes, glass, throwing, flooding, electrified water
js/subject.js         Subject 1, the B10 boss
js/cine.js            slow-motion kill cams, boss entrances, newspapers
js/modes2.js          New Game+, the Pit, floor select, best-run ghosts
js/editor.js          the level editor and share codes
js/tutorial.js        the tutorial floor
js/pad.js             gamepad support
js/menu.js            the main menu, settings and pause screens
js/keybinds.js        rebindable keys and the controls page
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
| `W` | water |
| `G` / `H` | vent grate / heavy blast grate |
| `L` | glass wall |
| `R` / `U` | red barrel / crate |
| `J` / `Z` | locker / wall vent (hiding places) |
| `Y` | specimen tank (something inside) |
| `P` / `E` | water pipe / power box |
| `f` `z` `k` `m` | flamethrower trooper, hazmat scientist, dog, clone |

Add `amb:'#rrggbb'` to tint the floor's darkness and `lampc:'rgba(...)'` to colour its lamps. Make sure every person can be reached and that the exit can only be reached through a door.
