// Auto-generated verified dataset of 2D Game Project Ideas
window.GAMES_DATA = [
  {
    "id": "2048-classic",
    "number": 1,
    "title": "2048 Sliding Tile Puzzle",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "4x4 Grid State",
      "Tile Merge Tweening",
      "Win/Deadlock Check"
    ],
    "description": "A minimalist 4x4 sliding number puzzle where every swipe shifts all tiles across the board and merges equal powers of two.",
    "rules": [
      "Every move slides all tiles as far as possible in the chosen direction.",
      "Two adjacent tiles with the same value collide and merge into their sum (2+2=4, up to 2048+).",
      "After every valid move, a new 2 (90%) or 4 (10%) spawns on an empty cell.",
      "You win upon creating the 2048 tile and lose when the grid fills with no adjacent equal tiles."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD (Swipe on touchscreens). Pick a corner to anchor your highest tile, keep rows sorted in descending order, and chain merges without trapping small numbers in the corner.",
    "image": "assets/images/2048-classic.svg",
    "fallbackImage": "assets/images/2048-classic.svg",
    "prototypeUrl": "https://gabrielecirulli.github.io/2048/"
  },
  {
    "id": "clumsy-bird",
    "number": 2,
    "title": "Clumsy Bird",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Gravity Integration",
      "Scrolling Pipe Spawner",
      "AABB Collision"
    ],
    "description": "An open-source Flappy Bird recreation built in HTML5 where a single tap impulse battles constant downward gravity through tight pipe gaps.",
    "rules": [
      "Gravity pulls the bird downward every frame; each flap applies a fixed upward velocity impulse.",
      "Passing cleanly between a pair of vertical pipes awards 1 point.",
      "Touching any pipe or hitting the ground ends the run immediately."
    ],
    "howToPlay": "Controls: Spacebar, Up Arrow, or Left Click/Tap to flap. Time short, rhythmic taps just before dipping below the lower pipe lip to maintain a level flight arc.",
    "image": "assets/images/clumsy-bird.svg",
    "fallbackImage": "assets/images/clumsy-bird.svg",
    "prototypeUrl": "https://ellisonleao.github.io/clumsy-bird/"
  },
  {
    "id": "lode-runner",
    "number": 3,
    "title": "Lode Runner: Total Recall",
    "category": "Platformer",
    "difficulty": "Advanced",
    "mechanics": [
      "Tilemap Physics",
      "Destructible Terrain",
      "Enemy Chase AI"
    ],
    "description": "A faithful HTML5 remake of the 1983 puzzle-platformer where you collect all gold chests across brick-and-ladder stages while trapping pursuing guards in temporary pits.",
    "rules": [
      "Collect every gold pile on the stage to reveal the escape ladder at the top.",
      "You cannot jump; traverse stages using ladders, hand-over-hand bars, and dug pits.",
      "Dug brick holes regenerate after a few seconds—trapping guards inside safely, or crushing you if mistimed.",
      "Being caught by any guard costs one life."
    ],
    "howToPlay": "Controls: Arrow Keys to run and climb ladders/bars; Z / X (or Q / E) to dig a pit to your left or right. Lure guards into freshly dug holes, walk across their heads, and climb out before the bricks reform.",
    "image": "assets/images/lode-runner.svg",
    "fallbackImage": "assets/images/lode-runner.svg",
    "prototypeUrl": "https://simonhung.github.io/LodeRunner_TotalRecall/"
  },
  {
    "id": "tower-defense-canvas",
    "number": 4,
    "title": "Pathway Tower Defense",
    "category": "Strategy",
    "difficulty": "Intermediate",
    "mechanics": [
      "Waypoint Pathing",
      "Range Targeting",
      "Wave Economy"
    ],
    "description": "A classic 2D HTML5 Canvas tower defense prototype where players build defensive turrets on fixed pads along a winding enemy route.",
    "rules": [
      "Enemies spawn in escalating waves and march along the set path toward your base exit.",
      "Building a turret costs gold earned by defeating creeps.",
      "Each enemy that reaches the end reduces your remaining hearts; losing all hearts ends the defense."
    ],
    "howToPlay": "Controls: Left Click on highlighted build pads along the path to place turrets. Prioritize choke points and corners where towers cover maximum path length.",
    "image": "assets/images/tower-defense-canvas.svg",
    "fallbackImage": "assets/images/tower-defense-canvas.svg",
    "prototypeUrl": "https://chriscourses.github.io/tower-defense/"
  },
  {
    "id": "clawstrike",
    "number": 5,
    "title": "CLAWSTRIKE",
    "category": "Platformer",
    "difficulty": "Advanced",
    "mechanics": [
      "Precision Dash Combat",
      "Die-and-Retry Loop",
      "Speedrun Timer"
    ],
    "description": "js13kGames 2025 overall winner: a razor-sharp 2D die-and-retry action platformer starring a vengeful black cat slicing through guarded levels at breakneck speed.",
    "rules": [
      "Clear each stage by eliminating all targets with swift melee triple-strikes.",
      "One hit from hazards or enemy attacks resets the current room instantly.",
      "Faster clear times and unbroken strike chains earn higher rank medals."
    ],
    "howToPlay": "Controls: Arrow Keys to run, jump, and directional-strike through enemies. Chain strikes mid-air to cross gaps and reset momentum before hazards trigger.",
    "image": "https://play.js13kgames.com/clawstrike/.c.png",
    "fallbackImage": "assets/images/clawstrike.svg",
    "prototypeUrl": "https://play.js13kgames.com/clawstrike/"
  },
  {
    "id": "cat-survivors",
    "number": 6,
    "title": "Cat Survivors",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Auto-Fire Weapons",
      "Horde Wave Scaling",
      "XP Gem Upgrades"
    ],
    "description": "A minimalistic 2D bullet-heaven survival roguelike inspired by Vampire Survivors where a lone hunter cat battles relentless waves for 10 minutes.",
    "rules": [
      "Weapons fire automatically on cooldowns while you focus purely on positioning and kiting.",
      "Defeated monsters drop XP gems that fill your level bar.",
      "Each level-up offers 3 randomized weapon or passive upgrades; surviving until 10:00 wins the run."
    ],
    "howToPlay": "Controls: Mouse, WASD, or Arrow Keys to steer (on-screen joystick on touch); Click or press 1 / 2 / 3 to pick level-up upgrades. Circle tightly around swarms to herd enemies before sweeping back for XP.",
    "image": "https://play.js13kgames.com/cat-survivors/.c.png",
    "fallbackImage": "assets/images/cat-survivors.svg",
    "prototypeUrl": "https://play.js13kgames.com/cat-survivors/"
  },
  {
    "id": "witchcat",
    "number": 7,
    "title": "Witchcat",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Top-Down Grid World",
      "Season-Shift Puzzles",
      "Projectile Combat"
    ],
    "description": "A charming Zelda-inspired top-down 2D adventure where you rescue missing black cats by shifting seasons to reshape water, ice, and foliage obstacles.",
    "rules": [
      "Explore interconnected map screens to locate all lost black cats.",
      "Shifting seasons alters the environment (e.g., freezing water into walkable ice or opening blocked paths).",
      "Defeat roaming creatures with magic fireballs while conserving your health hearts."
    ],
    "howToPlay": "Controls: WASD or Arrow Keys to move; Spacebar to cast fireballs and interact. Experiment with seasonal triggers whenever a path appears impassable.",
    "image": "https://play.js13kgames.com/witchcat/.c.png",
    "fallbackImage": "assets/images/witchcat.svg",
    "prototypeUrl": "https://play.js13kgames.com/witchcat/"
  },
  {
    "id": "triska-ninja-cat",
    "number": 8,
    "title": "Triska the Ninja Cat",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Pendulum Rope Physics",
      "Momentum Conservation",
      "Collectible Routing"
    ],
    "description": "An agile 2D grappling-swing platformer where a ninja cat latches onto anchor nodes with its tail to fling across stylized hazard courses.",
    "rules": [
      "Attach to overhead anchor nodes to convert downward fall speed into forward swing momentum.",
      "Collect lucky clovers and reach the stage goal without falling into pits or spikes.",
      "Releasing at the 45-degree upswing peak maximizes horizontal launch distance."
    ],
    "howToPlay": "Controls: Left Click / Hold or Spacebar to grapple onto the nearest node and release to launch. Time each attachment cleanly so gravity assists your arc.",
    "image": "https://play.js13kgames.com/triska-the-ninja-cat/.c.png",
    "fallbackImage": "assets/images/triska-ninja-cat.svg",
    "prototypeUrl": "https://play.js13kgames.com/triska-the-ninja-cat/"
  },
  {
    "id": "black-cat-squadron",
    "number": 9,
    "title": "Black Cat Squadron",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Squadron Formation",
      "Bullet Patterns",
      "Scroll Parallax"
    ],
    "description": "An intense 2D arcade sky-shooter starring feline ace pilots weaving through enemy fire and taking down aerial dreadnoughts.",
    "rules": [
      "Dodge incoming enemy volleys while keeping your squadron's cannons trained on enemy waves.",
      "Destroy enemy formations to drop weapon power-ups and score multipliers.",
      "Losing all hull shields ends the sortie."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD or Mouse to pilot your aircraft; Spacebar or Left Click (or auto-fire) to shoot. Focus your eyes near your ship's hitbox to slip cleanly between bullet curtains.",
    "image": "https://play.js13kgames.com/black-cat-squadron/.c.png",
    "fallbackImage": "assets/images/black-cat-squadron.svg",
    "prototypeUrl": "https://play.js13kgames.com/black-cat-squadron/"
  },
  {
    "id": "catculus",
    "number": 10,
    "title": "Catculus",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Math Puzzle Mechanics",
      "Turn-Based Logic",
      "Resource Balancing"
    ],
    "description": "A clever 2D arithmetic puzzle-strategy game blending cat antics with quick mental calculation under escalating board pressure.",
    "rules": [
      "Combine number tokens or operators on the board to hit target values.",
      "Invalid operations or running out of valid moves ends the round.",
      "Chain multi-step calculations for bonus points."
    ],
    "howToPlay": "Controls: Mouse Click or Keyboard to select tiles and apply operations. Scan for high-value combinations before locking in early moves.",
    "image": "https://play.js13kgames.com/catculus/.c.png",
    "fallbackImage": "assets/images/catculus.svg",
    "prototypeUrl": "https://play.js13kgames.com/catculus/"
  },
  {
    "id": "ghosted",
    "number": 11,
    "title": "Ghosted",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "13-Step State Limit",
      "Dual Alive/Ghost States",
      "Sokoban Block Pushing"
    ],
    "description": "js13kGames 2024 Top-3 hit: a brilliant Sokoban twist where you only have 13 steps while alive to push crates before transforming into a ghost who can pass walls and grab coins.",
    "rules": [
      "You start alive with exactly 13 steps; only while alive can you push heavy blocks.",
      "Once your 13th step finishes, you become a ghost—unable to push blocks, but able to collect coins.",
      "Collect every coin on the board to clear the stage; press R anytime to retry."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD to move one tile per step; R to restart a puzzle. Plan your 13 living steps backward from where the ghost needs crates placed.",
    "image": "https://play.js13kgames.com/ghosted/.c.png",
    "fallbackImage": "assets/images/ghosted.svg",
    "prototypeUrl": "https://play.js13kgames.com/ghosted/"
  },
  {
    "id": "squad-13",
    "number": 12,
    "title": "SQUAD 13",
    "category": "Shooter",
    "difficulty": "Advanced",
    "mechanics": [
      "2D Helicopter Physics",
      "Rescue & Extraction",
      "Destructible Bases"
    ],
    "description": "A Choplifter-inspired 2D side-scrolling helicopter rescue shooter where you extract stranded squadmates across 13 hostile zones.",
    "rules": [
      "Fly across enemy territory, destroy turrets and interceptors, and land near stranded allies to load them aboard.",
      "Return rescued squadmates safely to your home base helipad to bank points.",
      "Crashing into terrain or running out of hull armor fails the mission."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to tilt and thrust the helicopter; Spacebar / Z to fire cannons and missiles. Feather vertical thrust when touching down to pick up allies safely.",
    "image": "https://play.js13kgames.com/squad-13/.c.png",
    "fallbackImage": "assets/images/squad-13.svg",
    "prototypeUrl": "https://play.js13kgames.com/squad-13/"
  },
  {
    "id": "sub13",
    "number": 13,
    "title": "SUB13",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "2D Submarine Buoyancy",
      "Sonar Detection",
      "Fuel & Oxygen Management"
    ],
    "description": "A tense 2D underwater expedition game where you pilot a fragile submarine through abyssal caverns full of mines and sea creatures.",
    "rules": [
      "Balance ballast buoyancy to navigate tight underwater tunnels without scraping rock walls.",
      "Watch your oxygen and sonar pulses to detect unseen hazards in dark depths.",
      "Reach the extraction depth safely to advance."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD to thrust and steer; Spacebar to ping sonar or fire torpedoes. Tap thrust gently rather than holding it to avoid over-shooting narrow gaps.",
    "image": "https://play.js13kgames.com/sub13/.c.png",
    "fallbackImage": "assets/images/sub13.svg",
    "prototypeUrl": "https://play.js13kgames.com/sub13/"
  },
  {
    "id": "brewing-disaster",
    "number": 14,
    "title": "Brewing Disaster",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Alchemy Recipe Matching",
      "Chain Combos",
      "Cauldron Overflow"
    ],
    "description": "A frantic 2D alchemy puzzle game where you juggle volatile ingredients in a bubbling cauldron without triggering an explosion.",
    "rules": [
      "Combine matching reagent types according to active potion recipes.",
      "Mistimed or incompatible ingredients increase cauldron instability.",
      "Complete orders quickly to rack up combo multipliers before the cauldron boils over."
    ],
    "howToPlay": "Controls: Mouse Click/Drag to drop ingredients into the cauldron or sort slots. Keep an eye on the instability meter and clear volatile ingredients first.",
    "image": "https://play.js13kgames.com/brewing-disaster/.c.png",
    "fallbackImage": "assets/images/brewing-disaster.svg",
    "prototypeUrl": "https://play.js13kgames.com/brewing-disaster/"
  },
  {
    "id": "the-way-of-the-dodo",
    "number": 15,
    "title": "The Way of the Dodo",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Momentum Platforming",
      "Hazard Avoidance",
      "Stage Progression"
    ],
    "description": "A charming yet devious 2D platformer where you guide a clumsy flightless dodo across treacherous cliffs, traps, and ancient ruins.",
    "rules": [
      "Reach the end-of-stage nest safely while avoiding spikes, predators, and bottomless drops.",
      "Limited flight/flutter means every jump commitment matters.",
      "Touching any deadly hazard resets you to the stage checkpoint."
    ],
    "howToPlay": "Controls: Left/Right Arrows (or A/D) to waddle, Spacebar or Up Arrow to jump/flutter. Time your flutter near the apex of jumps to stretch across wide gaps.",
    "image": "https://play.js13kgames.com/the-way-of-the-dodo/.c.png",
    "fallbackImage": "assets/images/the-way-of-the-dodo.svg",
    "prototypeUrl": "https://play.js13kgames.com/the-way-of-the-dodo/"
  },
  {
    "id": "coup-ahoo",
    "number": 16,
    "title": "Coup Ahoo",
    "category": "Strategy",
    "difficulty": "Intermediate",
    "mechanics": [
      "Tactical Turn Order",
      "Deck/Action Economy",
      "Grid Positioning"
    ],
    "description": "js13kGames 2024 runner-up: a compact tactical 2D strategy game packed with sharp risk-reward decisions and bluffing mechanics.",
    "rules": [
      "Outmaneuver rival units by spending limited action points each turn.",
      "Anticipate opponent counters before committing high-cost plays.",
      "Eliminate the opposing faction's leader or capture key objectives to win."
    ],
    "howToPlay": "Controls: Mouse Click to select units, tiles, or tactical cards. Read opponent positioning and conserve defensive counters for critical turns.",
    "image": "https://play.js13kgames.com/coup-ahoo/.c.png",
    "fallbackImage": "assets/images/coup-ahoo.svg",
    "prototypeUrl": "https://play.js13kgames.com/coup-ahoo/"
  },
  {
    "id": "spectral-horn",
    "number": 17,
    "title": "Spectral Horn",
    "category": "Arcade",
    "difficulty": "Advanced",
    "mechanics": [
      "Light-Spectrum Mechanics",
      "Arena Combat",
      "Wave Survival"
    ],
    "description": "js13kGames 2026 #1 overall winner: a vibrant 2D action game fusing unicorn-horn beam mechanics with fast tactical movement and colorful wave clearing.",
    "rules": [
      "Channel spectral horn attacks to defeat incoming shadow and prism threats.",
      "Match or chain spectral energies to amplify damage and clear crowded lanes.",
      "Survive escalating waves without letting your health drop to zero."
    ],
    "howToPlay": "Controls: WASD / Arrow Keys to move; Mouse or Spacebar to aim and unleash horn bursts. Keep moving along arena edges to line up multi-enemy pierces.",
    "image": "https://play.js13kgames.com/spectral-horn/.c.png",
    "fallbackImage": "assets/images/spectral-horn.svg",
    "prototypeUrl": "https://play.js13kgames.com/spectral-horn/"
  },
  {
    "id": "panzercorn",
    "number": 18,
    "title": "Panzercorn",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Tank Hull & Turret Aim",
      "2D Projectile Physics",
      "Destructible Arena"
    ],
    "description": "js13kGames 2026 #2 overall winner: pilot an armored combat unicorn tank across 2D battlefields, blasting enemy armor with cannons and rainbow shells.",
    "rules": [
      "Separate hull steering from turret aiming to strafe while firing accurately.",
      "Collect armor repairs and power shells dropped by defeated foes.",
      "Destroy all enemy waves while protecting your tank's hull integrity."
    ],
    "howToPlay": "Controls: WASD / Arrow Keys to drive the tank; Mouse Cursor to aim turret and Left Click to fire. Angle your approach behind cover while reloading.",
    "image": "https://play.js13kgames.com/panzercorn/.c.png",
    "fallbackImage": "assets/images/panzercorn.svg",
    "prototypeUrl": "https://play.js13kgames.com/panzercorn/"
  },
  {
    "id": "huecorn",
    "number": 19,
    "title": "HueCorn",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Color-Shift Mechanics",
      "Grid Clearing",
      "Combo Scoring"
    ],
    "description": "js13kGames 2026 #3 overall winner: a tactile color-manipulation puzzle game where aligning rainbow hues unlocks chain clears across the board.",
    "rules": [
      "Shift and align matching color segments to trigger board clears.",
      "Chain cascading color reactions within a single move for huge score multipliers.",
      "Running out of valid moves or hitting the board limit ends the round."
    ],
    "howToPlay": "Controls: Mouse Click or Arrow Keys to rotate/swap color elements. Set up multi-color cascades before triggering your first clear.",
    "image": "https://play.js13kgames.com/huecorn/.c.png",
    "fallbackImage": "assets/images/huecorn.svg",
    "prototypeUrl": "https://play.js13kgames.com/huecorn/"
  },
  {
    "id": "unicorn-fireball",
    "number": 20,
    "title": "Unicorn Fireball",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Ricochet Projectiles",
      "Combo Multipliers",
      "Fast Reflex Action"
    ],
    "description": "js13kGames 2026 top-10 hit: unleash blazing fireballs across frantic 2D stages, banking shots and juggling combos to rack up massive arcade scores.",
    "rules": [
      "Launch fireballs to shatter targets and chain hits before your combo timer decays.",
      "Avoid incoming hazards and keep control of the arena floor.",
      "Reach target score thresholds to unlock escalating stages."
    ],
    "howToPlay": "Controls: Mouse or Arrow Keys / Spacebar to aim, dash, and launch fireballs. Bank shots into dense target clusters to keep your multiplier alive.",
    "image": "https://play.js13kgames.com/unicorn-fireball/.c.png",
    "fallbackImage": "assets/images/unicorn-fireball.svg",
    "prototypeUrl": "https://play.js13kgames.com/unicorn-fireball/"
  },
  {
    "id": "underrun",
    "number": 21,
    "title": "UNDERRUN",
    "category": "Shooter",
    "difficulty": "Advanced",
    "mechanics": [
      "Twin-Stick Shooter",
      "256-Shade Lighting",
      "Objective Repair Loop"
    ],
    "description": "js13kGames 2018 overall champion by Phoboslab: a gritty, atmospheric top-down twin-stick shooter set inside a darkened underground facility overrun by alien spiders.",
    "rules": [
      "Navigate dark corridors to locate and reboot offline terminal nodes.",
      "Fend off relentless spider swarms using rapid-fire twin-stick plasma bursts.",
      "Reboot all system terminals across the sectors before your armor fails."
    ],
    "howToPlay": "Controls: WASD or Arrow Keys to move; Mouse Cursor to aim and Left Click to fire. Backpedal down narrow corridors to funnel spiders into your line of fire.",
    "image": "assets/images/underrun.svg",
    "fallbackImage": "assets/images/underrun.svg",
    "prototypeUrl": "https://js13kgames.com/games/underrun/index.html"
  },
  {
    "id": "path-to-glory",
    "number": 22,
    "title": "Path to Glory",
    "category": "Arcade",
    "difficulty": "Advanced",
    "mechanics": [
      "Side-Scroll Beat-Em-Up",
      "Light/Heavy/Roll Combat",
      "Enemy Telegraphing"
    ],
    "description": "js13kGames 2023 overall winner: a crisp 2D medieval beat 'em up featuring responsive dodges, parries, and charged heavy strikes.",
    "rules": [
      "Defeat waves of medieval knights, archers, and bosses across linear stages.",
      "Time directional rolls and blocks to evade telegraphed enemy swings.",
      "Maintain stamina and health until the final champion falls."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to move; Attack, Charge Heavy, Block, and Roll keys (shown on start screen, or tap on mobile). Bait an enemy swing, roll behind them, and punish with a charged heavy attack.",
    "image": "assets/images/path-to-glory.svg",
    "fallbackImage": "assets/images/path-to-glory.svg",
    "prototypeUrl": "https://js13kgames.com/games/path-to-glory/index.html"
  },
  {
    "id": "ninja-vs-evilcorp",
    "number": 23,
    "title": "Ninja vs EVILCORP",
    "category": "Platformer",
    "difficulty": "Advanced",
    "mechanics": [
      "Wall-Jump Momentum",
      "Stealth Cameras",
      "Speedrun Routing"
    ],
    "description": "js13kGames 2020 overall champion: a kinetic, Super-Meat-Boy-inspired stealth platformer where a nimble ninja scales skyscrapers to hack EvilCorp servers.",
    "rules": [
      "Reach and hack every target computer terminal on each floor.",
      "Avoid security camera sightlines, laser grids, and armed guards.",
      "Getting spotted or touching hazards triggers an instant retry."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD to run, wall-slide, and wall-jump. Chain continuous wall kicks to outpace camera sweeps and shave seconds off your run.",
    "image": "assets/images/ninja-vs-evilcorp.svg",
    "fallbackImage": "assets/images/ninja-vs-evilcorp.svg",
    "prototypeUrl": "https://js13kgames.com/games/ninja-vs-evilcorp/index.html"
  },
  {
    "id": "radius-raid",
    "number": 24,
    "title": "Radius Raid",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "360-Degree Shmup",
      "13 Enemy Archetypes",
      "Power-Up Drops"
    ],
    "description": "js13kGames 2013 overall winner: a slick vector-styled 2D space shoot-'em-up pitting your nimble fighter against 13 distinct enemy classes and 5 power-ups.",
    "rules": [
      "Pilot inside a bounded starfield and blast incoming waves of 13 unique enemy types.",
      "Collect power-ups such as spread shots, shields, and rapid-fire boosters.",
      "Survive as long as possible; colliding with enemies drains your shield."
    ],
    "howToPlay": "Controls: WASD or Arrow Keys to thrust; Mouse to aim and Left Click to fire. Keep circling the outer perimeter so enemies cluster near the center.",
    "image": "assets/images/radius-raid.svg",
    "fallbackImage": "assets/images/radius-raid.svg",
    "prototypeUrl": "https://js13kgames.com/games/radius-raid/index.html"
  },
  {
    "id": "space-garden",
    "number": 25,
    "title": "Space Garden",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Asteroids Inertia Physics",
      "Planetary Revival",
      "Ecosystem Restoration"
    ],
    "description": "js13kGames 2021 overall winner: a serene yet tactical 2D space physics game where you rescue barren gray planets and clear out crimson alien parasites.",
    "rules": [
      "Tow and plant floating life seeds onto dead gray planets to bloom them back to life.",
      "Blast hostile 'Evil Red Things' before they corrupt your revived worlds.",
      "Restore every planet in the sector to complete the garden."
    ],
    "howToPlay": "Controls: Left/Right Arrows (or A/D) to rotate, Up Arrow (W) to thrust, Spacebar to shoot. Use gentle counter-thrusts to brake cleanly beside drifting planets.",
    "image": "assets/images/space-garden.svg",
    "fallbackImage": "assets/images/space-garden.svg",
    "prototypeUrl": "https://js13kgames.com/games/space-garden/index.html"
  },
  {
    "id": "evil-glitch",
    "number": 26,
    "title": "Evil Glitch",
    "category": "Shooter",
    "difficulty": "Advanced",
    "mechanics": [
      "Bullet-Time Warp",
      "Sacred Geometry Shaders",
      "Base Destruction"
    ],
    "description": "js13kGames 2016 desktop winner: an intense 80s-synth vector arena shooter where you slow time to weave through geometric bullet-hell swarms and destroy glitch bases.",
    "rules": [
      "Destroy dimensional glitch spawners while surviving escalating geometric enemy waves.",
      "Use your Warp Time ability to slow down enemy bullets during chaotic moments.",
      "Losing all energy/lives ends the run."
    ],
    "howToPlay": "Controls: WASD to move, Mouse to aim, Left Click to shoot, Right Click to activate Warp Time. Save Warp Time for moments when multiple spawners fire simultaneously.",
    "image": "assets/images/evil-glitch.svg",
    "fallbackImage": "assets/images/evil-glitch.svg",
    "prototypeUrl": "https://js13kgames.com/games/evil-glitch/index.html"
  },
  {
    "id": "6oct",
    "number": 27,
    "title": "6 Octagons",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Hex/Octagon Grid",
      "Tile Rotation/Slide",
      "Pattern Matching"
    ],
    "description": "An intriguing geometric sliding puzzle played on interlocking octagonal tiles where spatial orientation matters just as much as position.",
    "rules": [
      "Slide octagonal tiles across open board channels to form target configurations.",
      "Tiles only fit along valid octagonal edges and block misaligned moves.",
      "Solve the board in as few moves as possible."
    ],
    "howToPlay": "Controls: Click/Tap or Swipe tiles adjacent to the empty slot to shift them into place.",
    "image": "assets/images/6oct.svg",
    "fallbackImage": "assets/images/6oct.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/6oct/index.html"
  },
  {
    "id": "rock-paper-scissors",
    "number": 28,
    "title": "Rock Paper Scissors Arena",
    "category": "Board",
    "difficulty": "Beginner",
    "mechanics": [
      "Finite State Choice",
      "Best-of-N Rounds",
      "AI Pattern Counter"
    ],
    "description": "A snappy animated take on the classic three-way hand game pitting your prediction skills against an AI opponent.",
    "rules": [
      "Rock beats Scissors, Scissors beats Paper, and Paper beats Rock.",
      "Identical choices result in a tie and replay.",
      "First player to reach the target round wins claims the match."
    ],
    "howToPlay": "Controls: Click Rock, Paper, or Scissors icons to lock in your throw each round.",
    "image": "assets/images/rock-paper-scissors.svg",
    "fallbackImage": "assets/images/rock-paper-scissors.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/board/rock-paper-scissors/index.html"
  },
  {
    "id": "sudoku",
    "number": 29,
    "title": "Sudoku Logic Grid",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Constraint Satisfaction",
      "9x9 Backtracking",
      "Conflict Highlighting"
    ],
    "description": "The timeless 9x9 number-placement logic puzzle featuring clean cell notes, conflict checks, and deterministic solvability.",
    "rules": [
      "Fill every empty cell with digits 1 through 9.",
      "Each row, column, and 3x3 sub-box must contain every digit 1–9 with no repeats.",
      "Complete all 81 cells without logical contradictions to win."
    ],
    "howToPlay": "Controls: Click any empty cell and type 1–9 (or tap the on-screen keypad) to enter a digit.",
    "image": "assets/images/sudoku.svg",
    "fallbackImage": "assets/images/sudoku.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/sudoku/index.html"
  },
  {
    "id": "alien-battle",
    "number": 30,
    "title": "Alien Battle",
    "category": "Shooter",
    "difficulty": "Beginner",
    "mechanics": [
      "Top-Down Aiming",
      "Wave Spawning",
      "Hitbox Collision"
    ],
    "description": "A fast-paced top-down 2D alien survival shooter where your lone trooper fights off relentless extraterrestrial swarms.",
    "rules": [
      "Eliminate incoming alien waves before they swarm your position.",
      "Collect dropped pickups or score streaks to survive longer rounds.",
      "Taking too many hits depletes your HP bar and ends the mission."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD to move; Mouse or Tap to aim and fire at incoming aliens.",
    "image": "assets/images/alien-battle.svg",
    "fallbackImage": "assets/images/alien-battle.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/alien-battle/index.html"
  },
  {
    "id": "antigravity",
    "number": 31,
    "title": "Anti-Gravity Runner",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Gravity Inversion",
      "Ceiling/Floor Collision",
      "Procedural Obstacles"
    ],
    "description": "A kinetic 2D gravity-flip platformer where tapping reverses gravity instantly, letting you sprint across floors and ceilings alike.",
    "rules": [
      "Flip between floor and ceiling tracks to dodge spikes, lasers, and gaps.",
      "Maintain forward momentum as scrolling speed gradually climbs.",
      "Colliding with obstacles or falling off-screen ends the run."
    ],
    "howToPlay": "Controls: Spacebar, Up Arrow, or Click/Tap anywhere to invert gravity mid-stride.",
    "image": "assets/images/antigravity.svg",
    "fallbackImage": "assets/images/antigravity.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/antigravity/index.html"
  },
  {
    "id": "archer",
    "number": 32,
    "title": "Bow & Target Archer",
    "category": "Sports",
    "difficulty": "Beginner",
    "mechanics": [
      "Projectile Gravity Arc",
      "Draw Tension Power",
      "Wind/Moving Targets"
    ],
    "description": "A tactile 2D archery challenge built around pull-back trajectory physics, steady aim, and bullseye streaks.",
    "rules": [
      "Pull back the bowstring to set launch angle and arrow velocity.",
      "Hit inner bullseye rings for maximum bonus points.",
      "Missing the target completely costs an arrow or ends your streak."
    ],
    "howToPlay": "Controls: Click and Drag backward to aim and charge bow tension, then release to shoot.",
    "image": "assets/images/archer.svg",
    "fallbackImage": "assets/images/archer.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/archer/index.html"
  },
  {
    "id": "balance-stack",
    "number": 33,
    "title": "Balance Stack",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Rigid-Body Stacking",
      "Timing Precision",
      "Center-of-Mass Physics"
    ],
    "description": "A nerve-wracking 2D precision stacking arcade game where misaligned drops trim your platform or topple your skyscraper.",
    "rules": [
      "Release swinging or sliding blocks directly atop the tower below.",
      "Overhanging edges may slice away or shift the tower's center of gravity.",
      "Build as high as possible before a block misses or the stack collapses."
    ],
    "howToPlay": "Controls: Spacebar or Click/Tap at the exact instant the moving block aligns with the stack.",
    "image": "assets/images/balance-stack.svg",
    "fallbackImage": "assets/images/balance-stack.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/balance-stack/index.html"
  },
  {
    "id": "basketball",
    "number": 34,
    "title": "Arcade Basketball Hoop",
    "category": "Sports",
    "difficulty": "Beginner",
    "mechanics": [
      "Parabolic Throw Arc",
      "Rim Bounce Physics",
      "Streak Multiplier"
    ],
    "description": "A brisk 2D basketball shooting challenge testing your flick accuracy and swish combos against a ticking shot clock.",
    "rules": [
      "Launch basketballs along a clean arc into the hoop before time runs out.",
      "Swishes without touching the rim award extra combo points.",
      "Chain consecutive baskets to build fever multipliers."
    ],
    "howToPlay": "Controls: Click/Drag or Swipe upward toward the hoop to set shot angle and power.",
    "image": "assets/images/basketball.svg",
    "fallbackImage": "assets/images/basketball.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/basketball/index.html"
  },
  {
    "id": "bird-shooter",
    "number": 35,
    "title": "Sky Bird Shooter",
    "category": "Shooter",
    "difficulty": "Beginner",
    "mechanics": [
      "Cursor Tracking",
      "Lead-Target Aiming",
      "Ammo Reload Timer"
    ],
    "description": "A reactive 2D gallery shooter where players track fast-flying silhouettes across scrolling skies and land crisp mid-air shots.",
    "rules": [
      "Click or tap airborne targets before they fly off the edge of the screen.",
      "Watch your magazine count and reload between waves.",
      "Missing too many targets or letting time expire ends the round."
    ],
    "howToPlay": "Controls: Move Mouse Cursor over flying targets and Left Click (or Tap) to fire.",
    "image": "assets/images/bird-shooter.svg",
    "fallbackImage": "assets/images/bird-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/bird-shooter/index.html"
  },
  {
    "id": "bomb-blast",
    "number": 36,
    "title": "Bomb Blast Chain",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Chain-Reaction Blast",
      "Fuse Timers",
      "Grid Blast Radius"
    ],
    "description": "An explosive 2D arcade timing game where placing bombs at intersections triggers cascading chain-reaction clearances.",
    "rules": [
      "Place or detonate bombs when moving targets enter the blast radius.",
      "Chain multiple eliminations in a single blast for bonus points.",
      "Getting caught in your own blast or missing targets ends the run."
    ],
    "howToPlay": "Controls: Click/Tap or press Spacebar to trigger bombs at peak enemy density.",
    "image": "assets/images/bomb-blast.svg",
    "fallbackImage": "assets/images/bomb-blast.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/bomb-blast/index.html"
  },
  {
    "id": "boom-dots",
    "number": 37,
    "title": "Boom Dots",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Timing Ring Launch",
      "One-Tap Arcade",
      "Escalating Speed"
    ],
    "description": "A clean minimalist 2D reflex game where you fire a projectile dot upward to intercept orbiting or patrolling target dots.",
    "rules": [
      "Launch your dot only when the moving target crosses your vertical firing lane.",
      "Direct center hits trigger combo streaks and faster next levels.",
      "Missing the target dot ends the run immediately."
    ],
    "howToPlay": "Controls: Click, Tap, or press Spacebar to launch your dot straight upward.",
    "image": "assets/images/boom-dots.svg",
    "fallbackImage": "assets/images/boom-dots.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/boom-dots/index.html"
  },
  {
    "id": "bowling",
    "number": 38,
    "title": "2D Strike Bowling",
    "category": "Sports",
    "difficulty": "Beginner",
    "mechanics": [
      "2D Rigid-Body Pins",
      "Spin Curve Impulse",
      "10-Frame Scoring"
    ],
    "description": "A smooth top-down 2D bowling alley simulation with lane spin, pin-to-pin collisions, and authentic frame scoring.",
    "rules": [
      "Set ball position, aim angle, and hook spin before releasing down the lane.",
      "Knock down all 10 pins in 1 shot for a Strike, or in 2 shots for a Spare.",
      "Complete 10 frames for your highest total score."
    ],
    "howToPlay": "Controls: Drag to position and swipe forward (or click power/angle bar) to roll the ball.",
    "image": "assets/images/bowling.svg",
    "fallbackImage": "assets/images/bowling.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/bowling/index.html"
  },
  {
    "id": "breakoid",
    "number": 39,
    "title": "Breakoid",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Paddle Reflection Angle",
      "Brick Health States",
      "Power-Up Capsules"
    ],
    "description": "A vibrant 2D Breakout tribute featuring angled paddle physics, multi-hit bricks, and arcade power-up drops.",
    "rules": [
      "Deflect the bouncing ball with your paddle to shatter every brick on screen.",
      "Ball bounce angle depends on where it strikes the paddle surface.",
      "Letting the ball drop past the bottom edge costs a life."
    ],
    "howToPlay": "Controls: Move Mouse or press Left/Right Arrows (A/D) to slide the paddle.",
    "image": "assets/images/breakoid.svg",
    "fallbackImage": "assets/images/breakoid.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/breakoid/index.html"
  },
  {
    "id": "bubble-pop",
    "number": 40,
    "title": "Bubble Pop Frenzy",
    "category": "Casual",
    "difficulty": "Beginner",
    "mechanics": [
      "Flood-Fill Cluster Detection",
      "Board Collapse Physics",
      "Score Exponential"
    ],
    "description": "A satisfying color-cluster popping puzzle where larger connected bubble groups yield exponentially higher scores.",
    "rules": [
      "Click any cluster of 2 or more adjacent same-colored bubbles to pop them.",
      "Remaining bubbles drop down and shift inward to close gaps.",
      "Clear as much of the board as possible before no valid pairs remain."
    ],
    "howToPlay": "Controls: Click or Tap any matching group of bubbles; hunt for large clusters before popping small ones.",
    "image": "assets/images/bubble-pop.svg",
    "fallbackImage": "assets/images/bubble-pop.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/bubble-pop/index.html"
  },
  {
    "id": "bubble-shooter",
    "number": 41,
    "title": "Bubble Shooter",
    "category": "Casual",
    "difficulty": "Intermediate",
    "mechanics": [
      "Ray Wall Bounce",
      "Hex-Grid Snap",
      "Island Drop Check"
    ],
    "description": "The classic arcade cannon puzzle where colored bubbles ricochet off side walls to form groups of three or more.",
    "rules": [
      "Aim and fire colored bubbles into the ceiling cluster.",
      "Matching 3+ identical bubbles pops them and drops any disconnected islands below.",
      "If the descending ceiling crosses the bottom danger line, game over."
    ],
    "howToPlay": "Controls: Move Mouse / Drag to aim the dotted trajectory line (bank off side walls!) and Click/Release to shoot.",
    "image": "assets/images/bubble-shooter.svg",
    "fallbackImage": "assets/images/bubble-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/bubble-shooter/index.html"
  },
  {
    "id": "bug-smasher",
    "number": 42,
    "title": "Bug Smasher",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Path Swarming",
      "Click Hitboxes",
      "Hazard Avoidance"
    ],
    "description": "A frantic 2D reflex defense game where swarms of scurrying bugs race toward your food stash while decoys punish careless taps.",
    "rules": [
      "Squash incoming bugs before they cross the defense boundary.",
      "Avoid clicking shielded/friendly critters or bombs that cost lives.",
      "Survive increasingly fast multi-lane swarms."
    ],
    "howToPlay": "Controls: Left Click or Tap rapidly on moving bugs; keep your cursor centered for quick reactions.",
    "image": "assets/images/bug-smasher.svg",
    "fallbackImage": "assets/images/bug-smasher.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/bug-smasher/index.html"
  },
  {
    "id": "buttermilk",
    "number": 43,
    "title": "Buttermilk Pour",
    "category": "Casual",
    "difficulty": "Beginner",
    "mechanics": [
      "Liquid Fill Timer",
      "Order Accuracy",
      "Idle Progression"
    ],
    "description": "A cozy 2D drink-mixing mini-game where you pour, froth, and serve buttermilk orders to happy customers.",
    "rules": [
      "Hold to pour until the cup reaches the exact target fill zone.",
      "Overfilling or underpouring lowers customer satisfaction tips.",
      "Serve consecutive clean orders to unlock upgrades."
    ],
    "howToPlay": "Controls: Click/Hold to pour ingredients and release right inside the target marker.",
    "image": "assets/images/buttermilk.svg",
    "fallbackImage": "assets/images/buttermilk.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/buttermilk/index.html"
  },
  {
    "id": "candy-crush",
    "number": 44,
    "title": "Candy Match-3",
    "category": "Casual",
    "difficulty": "Intermediate",
    "mechanics": [
      "Swap Validation",
      "Cascade Gravity Refill",
      "Special Tile Combos"
    ],
    "description": "A colorful 2D match-3 grid puzzle built around tile swapping, cascading refills, and combo chain reactions.",
    "rules": [
      "Swap two adjacent candies to line up 3 or more of the same color.",
      "Matched candies clear, letting upper tiles fall and new candies spawn.",
      "Reach the target score within the limited move budget."
    ],
    "howToPlay": "Controls: Click/Drag a candy toward an adjacent neighbor to swap them.",
    "image": "assets/images/candy-crush.svg",
    "fallbackImage": "assets/images/candy-crush.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/candy-crush/index.html"
  },
  {
    "id": "cannon-blaster",
    "number": 45,
    "title": "Cannon Blaster",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Ballistic Trajectory",
      "Destructible Blocks",
      "Ammo Budget"
    ],
    "description": "A physics-driven 2D artillery puzzle where you angle a heavy cannon to topple structures and shatter distant targets.",
    "rules": [
      "Adjust cannon elevation and firing power to hit every target.",
      "Use limited cannonballs wisely—ricochets and structural collapses save shots.",
      "Running out of ammo before clearing targets ends the stage."
    ],
    "howToPlay": "Controls: Drag/Aim from the cannon to preview shot angle and power, then click/release to fire.",
    "image": "assets/images/cannon-blaster.svg",
    "fallbackImage": "assets/images/cannon-blaster.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/cannon-blaster/index.html"
  },
  {
    "id": "cargo-stack",
    "number": 46,
    "title": "Cargo Stack",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Polyomino Packing",
      "Crane Drop Timing",
      "Weight Balance"
    ],
    "description": "A warehouse 2D spatial-packing game challenging players to fit odd-shaped cargo crates cleanly onto a limited freight bed.",
    "rules": [
      "Lower incoming cargo crates neatly onto the cargo platform.",
      "Avoid leaving gaps or letting crates tip past the edge boundary.",
      "Pack the required quota to clear each shipping manifest."
    ],
    "howToPlay": "Controls: Left/Right Arrows or Mouse to position the crane, Spacebar/Click to release cargo.",
    "image": "assets/images/cargo-stack.svg",
    "fallbackImage": "assets/images/cargo-stack.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/cargo-stack/index.html"
  },
  {
    "id": "carrom",
    "number": 47,
    "title": "Carrom Striker Board",
    "category": "Board",
    "difficulty": "Intermediate",
    "mechanics": [
      "2D Friction & Elastic Collision",
      "Pocket Trigger Zones",
      "Turn Rules"
    ],
    "description": "A faithful 2D tabletop Carrom simulation with smooth striker positioning, rebound physics, and corner pocket scoring.",
    "rules": [
      "Slide your striker along the baseline and strike coins of your assigned color into the 4 corner pockets.",
      "Pocketing the Queen requires covering it immediately with one of your own coins.",
      "Pocketing the striker incurs a foul penalty; clear all your pieces first to win."
    ],
    "howToPlay": "Controls: Drag striker along the baseline, then pull back from the striker to aim angle and power, and release to shoot.",
    "image": "assets/images/carrom.svg",
    "fallbackImage": "assets/images/carrom.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/board/carrom/index.html"
  },
  {
    "id": "chess",
    "number": 48,
    "title": "2D Tactical Chess",
    "category": "Board",
    "difficulty": "Advanced",
    "mechanics": [
      "Legal Move Generator",
      "Check/Checkmate Detection",
      "Minimax AI"
    ],
    "description": "A complete 2D browser Chess engine featuring legal move highlighting, castling, promotion, and an AI opponent.",
    "rules": [
      "Standard FIDE chess rules apply for every piece movement and capture.",
      "You cannot make a move that leaves your King in check.",
      "Deliver Checkmate to win, or beware Stalemate draws when winning."
    ],
    "howToPlay": "Controls: Click a piece to highlight valid destination squares, then click a highlighted square to move.",
    "image": "assets/images/chess.svg",
    "fallbackImage": "assets/images/chess.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/board/chess/index.html"
  },
  {
    "id": "circle-path",
    "number": 49,
    "title": "Circle Path",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Orbital Angular Velocity",
      "1-Tap Tangent Hop",
      "Path Switching"
    ],
    "description": "A hypnotic 2D orbital rhythm-arcade game where a glowing node hops from ring to ring along a winding circular track.",
    "rules": [
      "Your orb orbits the current circle continuously.",
      "Tap precisely when your orb crosses the intersection into the next circle.",
      "Missing the transfer window sends your orb flying off track."
    ],
    "howToPlay": "Controls: Spacebar, Click, or Tap at the exact overlap between the current ring and the next.",
    "image": "assets/images/circle-path.svg",
    "fallbackImage": "assets/images/circle-path.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/circle-path/index.html"
  },
  {
    "id": "circuit-bulb",
    "number": 50,
    "title": "Circuit Bulb Logic",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Graph Connectivity BFS",
      "Tile Rotation",
      "Power Source Routing"
    ],
    "description": "A clean electrical logic puzzle where rotating wire segments completes a closed circuit from battery to light bulb.",
    "rules": [
      "Rotate square wire tiles by 90-degree increments.",
      "Connect the power source to every bulb on the grid without open dead ends.",
      "Lighting all bulbs simultaneously unlocks the next circuit board."
    ],
    "howToPlay": "Controls: Click or Tap any wire tile to rotate it clockwise until current flows through to every bulb.",
    "image": "assets/images/circuit-bulb.svg",
    "fallbackImage": "assets/images/circuit-bulb.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/circuit-bulb/index.html"
  },
  {
    "id": "catch-me-if-you-can",
    "number": 51,
    "title": "Catch Me If You Can",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Steering AI Chasers",
      "Arena Boundaries",
      "Speed Pickups"
    ],
    "description": "A tense top-down 2D pursuit game where your runner weaves across an open arena while faster and smarter chasers close in.",
    "rules": [
      "Evade pursuing enemies while grabbing bonus score orbs across the arena.",
      "More chasers spawn over time as your survival timer climbs.",
      "Being tagged by any chaser ends the run."
    ],
    "howToPlay": "Controls: Arrow Keys, WASD, or Mouse/Touch drag to steer sharply and bait chasers into colliding.",
    "image": "assets/images/catch-me-if-you-can.svg",
    "fallbackImage": "assets/images/catch-me-if-you-can.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/catch-me-if-you-can/index.html"
  },
  {
    "id": "collector",
    "number": 52,
    "title": "Coin Collector Dash",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Spawn Timer",
      "Magnet Pickups",
      "Hazard Avoidance"
    ],
    "description": "A crisp 2D arcade scavenger dash where every second counts as you scoop up glittering coins before the round clock hits zero.",
    "rules": [
      "Collect all spawned coins and gems before the countdown timer expires.",
      "Dodge patrolling traps that stun you or drain remaining time.",
      "Complete waves quickly for time-bonus points."
    ],
    "howToPlay": "Controls: Arrow Keys, WASD, or Touch Joystick to dash between coin clusters.",
    "image": "assets/images/collector.svg",
    "fallbackImage": "assets/images/collector.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/collector/index.html"
  },
  {
    "id": "color-dash",
    "number": 53,
    "title": "Color Dash Gates",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Color State Matching",
      "Gate Collision Rules",
      "Reflex Switching"
    ],
    "description": "A vibrant 2D speed-reflex runner where you must match your character's hue to incoming barrier gates before passing through.",
    "rules": [
      "Pass only through gate segments matching your active color.",
      "Cross color-changer pickups to morph into a new hue mid-run.",
      "Hitting a mismatched barrier shatters your runner."
    ],
    "howToPlay": "Controls: Click, Tap, or press Spacebar/Arrows to hop or cycle your color ahead of each gate.",
    "image": "assets/images/color-dash.svg",
    "fallbackImage": "assets/images/color-dash.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/color-dash/index.html"
  },
  {
    "id": "colour-pour",
    "number": 54,
    "title": "Colour Pour Sort",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Stack LIFO Containers",
      "Valid Pour Rules",
      "Undo History Stack"
    ],
    "description": "A soothing yet brain-teasing liquid sorting puzzle built on stack data structures and color-matching constraints.",
    "rules": [
      "Pour top liquid layers from one tube into another.",
      "You can only pour onto an empty tube or onto the same top color if space remains.",
      "Sort every tube into a single pure color to clear the level."
    ],
    "howToPlay": "Controls: Click a source tube, then click a destination tube to pour its top matching liquid layer.",
    "image": "assets/images/colour-pour.svg",
    "fallbackImage": "assets/images/colour-pour.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/colour-pour/index.html"
  },
  {
    "id": "connected",
    "number": 55,
    "title": "Connected Nodes",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Non-Intersecting Paths",
      "Grid Flow Logic",
      "Pair Completion"
    ],
    "description": "A clean Numberlink-style 2D puzzle where you draw continuous paths connecting matching colored endpoints without crossing lines.",
    "rules": [
      "Link each pair of matching colored nodes with a continuous orthogonal path.",
      "Paths cannot overlap or cross each other.",
      "Cover the board cleanly with every node pair connected to win."
    ],
    "howToPlay": "Controls: Click and Drag from one colored node through empty grid cells to its matching partner.",
    "image": "assets/images/connected.svg",
    "fallbackImage": "assets/images/connected.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/connected/index.html"
  },
  {
    "id": "cooking",
    "number": 56,
    "title": "Kitchen Rush Cooking",
    "category": "Casual",
    "difficulty": "Beginner",
    "mechanics": [
      "Order Queue Timers",
      "Recipe Step State",
      "Station Multitasking"
    ],
    "description": "A brisk 2D time-management diner game where you prep ingredients, cook patties, and plate orders before impatient diners walk out.",
    "rules": [
      "Assemble each customer's requested dish in the exact ingredient order.",
      "Don't leave items on the grill too long or they burn and must be trashed.",
      "Meet the daily revenue target before the shift timer finishes."
    ],
    "howToPlay": "Controls: Click/Tap stations and ingredients in sequence to cook and drag finished plates to customers.",
    "image": "assets/images/cooking.svg",
    "fallbackImage": "assets/images/cooking.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/cooking/index.html"
  },
  {
    "id": "cool-platformer",
    "number": 57,
    "title": "Cool Platformer",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Coyote Time & Jump Buffer",
      "Dash Cooldown",
      "Moving Platforms"
    ],
    "description": "A tight, responsive 2D precision platformer packed with wall slides, air dashes, spikes, and collectible stars.",
    "rules": [
      "Navigate hazardous obstacle courses from start checkpoint to exit portal.",
      "Use mid-air dashes to cross wide chasms.",
      "Touching spikes or pits respawns you at the latest checkpoint."
    ],
    "howToPlay": "Controls: A/D or Left/Right Arrows to move, W/Up/Space to jump, Shift/X to dash.",
    "image": "assets/images/cool-platformer.svg",
    "fallbackImage": "assets/images/cool-platformer.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/cool-platformer/index.html"
  },
  {
    "id": "cricket-123",
    "number": 58,
    "title": "Cricket 1-2-3",
    "category": "Sports",
    "difficulty": "Beginner",
    "mechanics": [
      "Swing Timing Window",
      "Pitch Speed Variation",
      "Wicket Rules"
    ],
    "description": "A crisp 2D timing-based cricket batting game where reading delivery speed lets you smash sixes over the boundary.",
    "rules": [
      "Time your swing as the bowled ball enters the batting crease zone.",
      "Clean timing scores 4s and 6s; mistimed swings risk getting bowled or caught.",
      "Score as many runs as possible before losing all wickets."
    ],
    "howToPlay": "Controls: Spacebar or Left Click/Tap right as the ball reaches your crease.",
    "image": "assets/images/cricket-123.svg",
    "fallbackImage": "assets/images/cricket-123.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/cricket-123/index.html"
  },
  {
    "id": "crossy-road",
    "number": 59,
    "title": "2D Hopper Crossing",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Discrete Grid Hop",
      "Lane Traffic & Log Rafts",
      "Scrolling Camera Pressure"
    ],
    "description": "A Frogger-inspired 2D endless lane-hopper across busy highways, roaring trains, and drifting river logs.",
    "rules": [
      "Hop forward lane by lane while dodging speeding vehicles and trains.",
      "On rivers, land strictly on floating logs and turtles—water is fatal.",
      "Standing idle too long lets the bottom screen edge catch and end your run."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD (Swipe/Tap on mobile) to hop one tile forward, back, left, or right.",
    "image": "assets/images/crossy-road.svg",
    "fallbackImage": "assets/images/crossy-road.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/crossy-road/index.html"
  },
  {
    "id": "crowd-control",
    "number": 60,
    "title": "Crowd Control Runner",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Swarm Flocking",
      "Math Gate Multipliers",
      "Obstacle Attrition"
    ],
    "description": "A punchy 2D lane runner where you steer a growing squad through multiplier gates while dodging spinning blades.",
    "rules": [
      "Pass through positive math gates (+10, x2) to swell your crowd size.",
      "Sawblades, barriers, and rival squads reduce your unit count.",
      "Reach the finish line with at least one unit surviving to win."
    ],
    "howToPlay": "Controls: Move Mouse horizontally or press Left/Right Arrows (Drag on touch) to steer your crowd.",
    "image": "assets/images/crowd-control.svg",
    "fallbackImage": "assets/images/crowd-control.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/crowd-control/index.html"
  },
  {
    "id": "curve-snake",
    "number": 61,
    "title": "Curve Snake",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Continuous Polar Turning",
      "Trail Polyline Collision",
      "Pickup Growth"
    ],
    "description": "An Achtung-die-Kurve-inspired smooth-steering 2D snake game replacing rigid 90-degree turns with fluid analog arcs.",
    "rules": [
      "Steer continuously to collect glowing food orbs and lengthen your trail.",
      "Avoid crashing into arena walls or your own curving tail.",
      "Higher lengths raise speed and turn precision demands."
    ],
    "howToPlay": "Controls: Left/Right Arrows (or A/D) to curve smoothly counter-clockwise or clockwise.",
    "image": "assets/images/curve-snake.svg",
    "fallbackImage": "assets/images/curve-snake.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/curve-snake/index.html"
  },
  {
    "id": "cut-rope",
    "number": 62,
    "title": "Cut the Rope Physics",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Verlet Rope Constraints",
      "Pendulum Swing Momentum",
      "Star Collection"
    ],
    "description": "A clever 2D physics puzzle where slicing taut ropes in the right order swings a dangling candy straight into the goal.",
    "rules": [
      "Slice ropes to drop or swing the candy using gravity and tension.",
      "Collect up to 3 floating stars along the candy's flight path.",
      "Drop the candy safely into the goal without losing it off-screen."
    ],
    "howToPlay": "Controls: Click and Drag across any rope segment to slice it cleanly.",
    "image": "assets/images/cut-rope.svg",
    "fallbackImage": "assets/images/cut-rope.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/cut-rope/index.html"
  },
  {
    "id": "demon",
    "number": 63,
    "title": "Demon Horde Survival",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Arena Wave Spawner",
      "Dash Invulnerability",
      "Melee/Ranged Mix"
    ],
    "description": "A dark 2D arcade survival battle pitting your agile hero against encroaching waves of horned imps and fireballs.",
    "rules": [
      "Evade charging demons and counterattack to clear each wave.",
      "Manage dash cooldowns to escape tight corner traps.",
      "Survive as many demonic waves as possible."
    ],
    "howToPlay": "Controls: WASD / Arrow Keys to move; Spacebar or Click to attack and dodge.",
    "image": "assets/images/demon.svg",
    "fallbackImage": "assets/images/demon.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/demon/index.html"
  },
  {
    "id": "devil-king",
    "number": 64,
    "title": "Devil King Trials",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Hazard Gauntlet",
      "Precise Jump Arcs",
      "Checkpoint Respawns"
    ],
    "description": "A fiery 2D challenge platformer packed with crumbling ledges, moving saws, and tight jumps through the Devil King's fortress.",
    "rules": [
      "Reach the fortress gate at the end of each trial room.",
      "Avoid lava pools, spikes, and patrolling minions.",
      "Every fall returns you instantly to the start of the room."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to run and jump across treacherous platforms.",
    "image": "assets/images/devil-king.svg",
    "fallbackImage": "assets/images/devil-king.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/devil-king/index.html"
  },
  {
    "id": "dodge-enemy",
    "number": 65,
    "title": "Dodge Enemy Arena",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Seek/Intercept Vectors",
      "Score Survival Tick",
      "Near-Miss Bonus"
    ],
    "description": "A pure, stripped-down 2D survival test where enemies spawn from screen edges and lock onto your trail.",
    "rules": [
      "Stay inside the arena while weaving away from charging foes.",
      "Longer survival spawns faster enemies at steeper angles.",
      "One collision ends your survival timer."
    ],
    "howToPlay": "Controls: Mouse cursor, Touch drag, or Arrow Keys/WASD to weave out of harm's way.",
    "image": "assets/images/dodge-enemy.svg",
    "fallbackImage": "assets/images/dodge-enemy.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/dodge-enemy/index.html"
  },
  {
    "id": "doodle-jump",
    "number": 66,
    "title": "Vertical Bounce Jump",
    "category": "Platformer",
    "difficulty": "Beginner",
    "mechanics": [
      "One-Way Platforms",
      "Screen-Wrap Horizontal",
      "Spring Boosters"
    ],
    "description": "A bouncy vertical 2D endless climber with fragile platforms, moving ledges, jetpack springs, and screen-edge wraparound.",
    "rules": [
      "Your character bounces automatically whenever landing on a platform from above.",
      "Pass through platform undersides freely and wrap around left/right screen edges.",
      "Falling below the rising camera view ends the climb."
    ],
    "howToPlay": "Controls: Left/Right Arrows or A/D (Tilt/Tap sides on mobile) to steer between platforms.",
    "image": "assets/images/doodle-jump.svg",
    "fallbackImage": "assets/images/doodle-jump.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/doodle-jump/index.html"
  },
  {
    "id": "dream-weaver",
    "number": 67,
    "title": "Dream Weaver",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Ribbon Trail Physics",
      "Orbital Weaving",
      "Rhythm Flow"
    ],
    "description": "A serene yet demanding 2D arcade flight game where you weave luminous silk trails around dream-realm hazards.",
    "rules": [
      "Guide the glowing wisp cleanly through drifting obstacles and portals.",
      "Collect starlight motes to sustain your dream energy.",
      "Colliding with dark barriers breaks the dream."
    ],
    "howToPlay": "Controls: Hold/Move Mouse or Arrow Keys to curve smoothly along the glowing current.",
    "image": "assets/images/dream-weaver.svg",
    "fallbackImage": "assets/images/dream-weaver.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/dream-weaver/index.html"
  },
  {
    "id": "endless-mafia",
    "number": 68,
    "title": "Endless Mafia Brawl",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "2D Beat-Em-Up Lanes",
      "Combo Punch Timing",
      "Wave Scaling"
    ],
    "description": "A gritty 2D street-brawler where you fight off endless waves of suited thugs using quick punches, dodges, and crowd-control kicks.",
    "rules": [
      "Knock out incoming thugs from both left and right sides.",
      "Chain hits without getting flanked to boost your combo multiplier.",
      "Losing all health bars ends your street run."
    ],
    "howToPlay": "Controls: Left/Right Arrows or A/D to face and strike incoming thugs; Spacebar for special attacks.",
    "image": "assets/images/endless-mafia.svg",
    "fallbackImage": "assets/images/endless-mafia.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/endless-mafia/index.html"
  },
  {
    "id": "endless-runner",
    "number": 69,
    "title": "Endless Runner",
    "category": "Racing",
    "difficulty": "Beginner",
    "mechanics": [
      "Variable Jump Height",
      "Slide Duck Hitbox",
      "Speed Curve Scaling"
    ],
    "description": "A crisp 2D side-scrolling obstacle sprint inspired by classic auto-runners with jumping, ducking, and rising pace.",
    "rules": [
      "Leap over low barriers and duck beneath overhead hazards.",
      "Speed increases steadily the further you run.",
      "A single collision ends the sprint."
    ],
    "howToPlay": "Controls: Up Arrow / Spacebar / Tap to jump; Down Arrow to slide or fast-fall.",
    "image": "assets/images/endless-runner.svg",
    "fallbackImage": "assets/images/endless-runner.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/endless-runner/index.html"
  },
  {
    "id": "fighter-fury",
    "number": 70,
    "title": "Fighter Fury",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Horizontal Shmup",
      "Parallax Clouds",
      "Boss Phases"
    ],
    "description": "A classic side-scrolling 2D jet shooter packed with missile salvos, enemy squadrons, and sweeping aerial dogfights.",
    "rules": [
      "Blast enemy interceptors and incoming rockets from left to right.",
      "Pick up weapon upgrades and shield repairs mid-flight.",
      "Survive wave bosses without letting hull health hit zero."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to fly; Spacebar or Left Click to fire cannons and missiles.",
    "image": "assets/images/fighter-fury.svg",
    "fallbackImage": "assets/images/fighter-fury.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/fighter-fury/index.html"
  },
  {
    "id": "fighter-jet",
    "number": 71,
    "title": "Fighter Jet Top-Down",
    "category": "Shooter",
    "difficulty": "Beginner",
    "mechanics": [
      "Vertical Scroll Shmup",
      "Spread Shot Powerups",
      "Hitflash Feedback"
    ],
    "description": "A vertical-scrolling 2D arcade jet shooter with crisp sprite feedback, rapid-fire upgrades, and enemy bombing runs.",
    "rules": [
      "Weave between incoming enemy bullets while firing upward.",
      "Collect glowing power-up crates to widen your bullet spread.",
      "Crashing into enemy jets or bullets reduces lives."
    ],
    "howToPlay": "Controls: Mouse/Touch drag or Arrow Keys/WASD to steer your jet; Spacebar/Auto-fire shoots.",
    "image": "assets/images/fighter-jet.svg",
    "fallbackImage": "assets/images/fighter-jet.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/fighter-jet/index.html"
  },
  {
    "id": "flip-jump",
    "number": 72,
    "title": "Flip Jump Gravity",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "World Flip Mechanics",
      "Synchronized Hazards",
      "Rhythm Timing"
    ],
    "description": "A sleek 2D platformer where jumping flips the world perspective, demanding sharp spatial reading ahead of every spike.",
    "rules": [
      "Time jumps to clear pits and invert surface alignment safely.",
      "Anticipate inverted landings on opposite sides of platforms.",
      "Touching spikes resets the current run."
    ],
    "howToPlay": "Controls: Spacebar, Up Arrow, or Click/Tap to jump and flip.",
    "image": "assets/images/flip-jump.svg",
    "fallbackImage": "assets/images/flip-jump.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/flip-jump/index.html"
  },
  {
    "id": "fly-monkey",
    "number": 73,
    "title": "Canopy Swing Monkey",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Vine/Flight Momentum",
      "Gap Navigation",
      "Banana Combos"
    ],
    "description": "A lively jungle 2D arcade flier where a nimble monkey swings and glides past ancient temple pillars while snatching bananas.",
    "rules": [
      "Keep the monkey airborne between upper and lower jungle hazards.",
      "Collect bananas along risky paths for bonus points.",
      "Hitting trunks or the jungle floor ends the run."
    ],
    "howToPlay": "Controls: Spacebar or Click/Tap repeatedly to boost upward through gaps.",
    "image": "assets/images/fly-monkey.svg",
    "fallbackImage": "assets/images/fly-monkey.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/fly-monkey/index.html"
  },
  {
    "id": "football",
    "number": 74,
    "title": "2D Top-Down Football",
    "category": "Sports",
    "difficulty": "Intermediate",
    "mechanics": [
      "Ball Kick Impulse",
      "Goalkeeper AI",
      "Match Clock"
    ],
    "description": "A fast, punchy 2D top-down arcade soccer match where quick dribbles and angled power shots beat the rival keeper.",
    "rules": [
      "Dribble the ball up-field and shoot past the opposing goalkeeper.",
      "Defend your own net against AI counterattacks before the match timer ends.",
      "Highest goal total when the whistle blows wins."
    ],
    "howToPlay": "Controls: WASD or Arrow Keys to run and dribble; Spacebar / Click to pass or shoot toward the net.",
    "image": "assets/images/football.svg",
    "fallbackImage": "assets/images/football.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/football/index.html"
  },
  {
    "id": "forest-runner",
    "number": 75,
    "title": "Forest Trail Runner",
    "category": "Racing",
    "difficulty": "Beginner",
    "mechanics": [
      "Multi-Layer Parallax",
      "Obstacle Spawning",
      "Double-Jump Arc"
    ],
    "description": "An atmospheric 2D woodland sprint leaping over fallen logs, boulders, and misty ravines beneath layered pine silhouettes.",
    "rules": [
      "Jump cleanly over ground logs and chasm gaps as pace accelerates.",
      "Collect glowing fireflies or berries along high jump arcs.",
      "Tripping over a hazard ends the forest run."
    ],
    "howToPlay": "Controls: Spacebar, Up Arrow, or Click/Tap to jump (tap twice if double-jump is active).",
    "image": "assets/images/forest-runner.svg",
    "fallbackImage": "assets/images/forest-runner.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/forest-runner/index.html"
  },
  {
    "id": "four-dots",
    "number": 76,
    "title": "Four Dots Pattern",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Simon-Says Sequence",
      "Audio-Visual Cues",
      "Memory Length Scaling"
    ],
    "description": "A snappy 2D pattern-recall and reflex puzzle built around four glowing colored quadrants that test your focus under speed.",
    "rules": [
      "Watch and remember the highlighted sequence across the four colored dots.",
      "Repeat the exact sequence back without a single misclick.",
      "Each completed round adds one more step to the pattern."
    ],
    "howToPlay": "Controls: Click/Tap the colored dots (or press 1–4 / Arrow keys) in the exact order shown.",
    "image": "assets/images/four-dots.svg",
    "fallbackImage": "assets/images/four-dots.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/four-dots/index.html"
  },
  {
    "id": "fruit-basket",
    "number": 77,
    "title": "Fruit Basket Catch",
    "category": "Casual",
    "difficulty": "Beginner",
    "mechanics": [
      "Falling Object Spawner",
      "Basket Catch Hitbox",
      "Bomb Penalty"
    ],
    "description": "A cheerful 2D catch-'em-all arcade game where you slide a woven basket to scoop ripe falling fruit while dodging rotten bombs.",
    "rules": [
      "Catch falling apples, oranges, and berries to build your score.",
      "Avoid catching bombs or spoiled hazards that cost hearts.",
      "Missing too many good fruits ends the harvest."
    ],
    "howToPlay": "Controls: Move Mouse horizontally or press Left/Right Arrows (Drag on mobile) to slide the basket.",
    "image": "assets/images/fruit-basket.svg",
    "fallbackImage": "assets/images/fruit-basket.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/fruit-basket/index.html"
  },
  {
    "id": "fruit-cosmics",
    "number": 78,
    "title": "Fruit Cosmics",
    "category": "Casual",
    "difficulty": "Beginner",
    "mechanics": [
      "Zero-G Drift",
      "Slice/Pop Combo",
      "Wave Clearing"
    ],
    "description": "A playful space-themed 2D fruit smasher mixing colorful cosmic produce with satisfying pop combos.",
    "rules": [
      "Pop or slice floating cosmic fruits before they drift away or spoil.",
      "Trigger multi-fruit combos for bonus star points.",
      "Avoid explosive asteroids mixed into the fruit waves."
    ],
    "howToPlay": "Controls: Click or Swipe across cosmic fruits to smash them while steering clear of hazards.",
    "image": "assets/images/fruit-cosmics.svg",
    "fallbackImage": "assets/images/fruit-cosmics.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/fruit-cosmics/index.html"
  },
  {
    "id": "luma-bounce",
    "number": 79,
    "title": "LumaBounce",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Elastic Bounce Physics",
      "Light Target Hits",
      "Momentum Control"
    ],
    "description": "A glowing neon 2D bounce arcade challenge where controlling rebound angles keeps your luminous orb climbing.",
    "rules": [
      "Bounce your glowing orb off paddles and glowing pads to reach higher targets.",
      "Chain crisp rebounds without falling into the dark void below.",
      "Collect light shards to boost your multiplier."
    ],
    "howToPlay": "Controls: Left/Right Arrows or Mouse/Touch drag to steer the orb or rebound pad.",
    "image": "assets/images/luma-bounce.svg",
    "fallbackImage": "assets/images/luma-bounce.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/luma-bounce/index.html"
  },
  {
    "id": "glass-step",
    "number": 80,
    "title": "Glass Step Crossing",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Binary Probability Path",
      "Memory Recall",
      "Timed Crossing"
    ],
    "description": "A tense 2D bridge-crossing survival challenge where every pair of tiles hides one tempered pane and one fragile pane.",
    "rules": [
      "Choose left or right glass panels to advance step by step across the bridge.",
      "Stepping on fragile glass drops you; tempered glass holds and reveals the safe path.",
      "Reach the far platform before the round timer expires."
    ],
    "howToPlay": "Controls: Click Left/Right tile (or press Left/Right Arrows) to hop onto your chosen glass pane.",
    "image": "assets/images/glass-step.svg",
    "fallbackImage": "assets/images/glass-step.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/glass-step/index.html"
  },
  {
    "id": "gunman",
    "number": 81,
    "title": "High Noon Gunman",
    "category": "Shooter",
    "difficulty": "Beginner",
    "mechanics": [
      "Reaction-Time Duel",
      "Draw Signal Cue",
      "False-Start Penalty"
    ],
    "description": "A razor-sharp 2D wild-west quick-draw duel testing pure reaction speed against rival outlaws.",
    "rules": [
      "Wait steadily until the 'DRAW!' signal flashes on screen.",
      "Firing early counts as a foul and forfeits the duel.",
      "Out-draw increasingly fast rivals across progressive rounds."
    ],
    "howToPlay": "Controls: Click or press Spacebar the millisecond the draw indicator appears.",
    "image": "assets/images/gunman.svg",
    "fallbackImage": "assets/images/gunman.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/gunman/index.html"
  },
  {
    "id": "gun-run",
    "number": 82,
    "title": "Gun Run Side-Scroller",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Run-and-Gun Physics",
      "Directional Aiming",
      "Enemy Patrol AI"
    ],
    "description": "An energetic 2D run-and-gun action platformer blending rapid platform leaps with relentless horizontal gunfire.",
    "rules": [
      "Blast soldiers, drones, and turrets while sprinting across elevated platforms.",
      "Duck or jump over incoming enemy fire.",
      "Reach the extraction zone with health remaining."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to run and jump; Spacebar or Click to fire continuously.",
    "image": "assets/images/gun-run.svg",
    "fallbackImage": "assets/images/gun-run.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/gun-run/index.html"
  },
  {
    "id": "hex-puzzle",
    "number": 83,
    "title": "Hex Block Puzzle",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Axial Hex Coordinates",
      "Line Clear Detection",
      "Piece Queue"
    ],
    "description": "A clean 1010!-style hexagonal grid puzzle where dragging polyhex pieces completes full diagonal or horizontal rows.",
    "rules": [
      "Drag offered 3-piece hex clusters onto open spots on the honeycomb board.",
      "Completing any full line across any of the 3 hex axes clears those tiles.",
      "The game ends when none of the remaining pieces fit on the board."
    ],
    "howToPlay": "Controls: Click and Drag hex pieces onto valid empty honeycomb cells.",
    "image": "assets/images/hex-puzzle.svg",
    "fallbackImage": "assets/images/hex-puzzle.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/hex-puzzle/index.html"
  },
  {
    "id": "hungry-player",
    "number": 84,
    "title": "Hungry Chomper",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Growth Scaling",
      "Predator/Prey Sizing",
      "Arena Wrap"
    ],
    "description": "An addictive 2D grow-and-eat arcade loop where every bite expands your character while larger predators lurk nearby.",
    "rules": [
      "Eat smaller snacks and orbs to grow larger and faster.",
      "Avoid hazards and larger predators until you outgrow them.",
      "Reach the target mass or survive for a new high score."
    ],
    "howToPlay": "Controls: Mouse/Touch drag or WASD/Arrows to steer toward smaller food pickups.",
    "image": "assets/images/hungry-player.svg",
    "fallbackImage": "assets/images/hungry-player.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/hungry-player/index.html"
  },
  {
    "id": "jump-dot",
    "number": 85,
    "title": "Jump Dot Orbit",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Radial Sweeper Collision",
      "Hop Arc Timing",
      "Combo Rings"
    ],
    "description": "A crisp 1-button 2D circular reflex game where you hop a nimble dot over sweeping radial hazards.",
    "rules": [
      "Tap to hop cleanly over approaching spikes or rotating laser bars.",
      "Land safely back onto the track without colliding mid-arc.",
      "Survive escalating rotation speeds and reverse sweeps."
    ],
    "howToPlay": "Controls: Spacebar, Click, or Tap to jump over each incoming hazard.",
    "image": "assets/images/jump-dot.svg",
    "fallbackImage": "assets/images/jump-dot.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/jump-dot/index.html"
  },
  {
    "id": "kaiju-krush",
    "number": 86,
    "title": "Kaiju Krush",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Destructible Tile City",
      "Stomp AoE Shockwave",
      "Escalating Defense"
    ],
    "description": "A gleeful 2D monster-rampage game where you stomp through pixel city blocks while swatting tanks and helicopters.",
    "rules": [
      "Smash skyscrapers and military units before the timer or monster health runs out.",
      "Chain city block demolitions for rampage multipliers.",
      "Dodge heavy artillery barrages to keep your kaiju stomping."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to stomp across the city; Spacebar or Click to smash.",
    "image": "assets/images/kaiju-krush.svg",
    "fallbackImage": "assets/images/kaiju-krush.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/kaiju-krush/index.html"
  },
  {
    "id": "laser-bounce",
    "number": 87,
    "title": "Laser Bounce Mirrors",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Ray-Segment Reflection",
      "45-Degree Mirror Grid",
      "Target Activation"
    ],
    "description": "A crisp optical 2D puzzle where rotating angled mirrors routes a continuous laser beam around walls to ignite every prism target.",
    "rules": [
      "Rotate or place 45-degree mirrors on the grid to redirect the laser beam.",
      "Hit every target crystal simultaneously without blocking the beam on walls.",
      "Solve each stage cleanly to unlock multi-beam puzzles."
    ],
    "howToPlay": "Controls: Click/Tap mirrors to rotate their 45-degree angle and watch the beam update live.",
    "image": "assets/images/laser-bounce.svg",
    "fallbackImage": "assets/images/laser-bounce.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/laser-bounce/index.html"
  },
  {
    "id": "link",
    "number": 88,
    "title": "Tile Link Match",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "BFS Max-2-Turn Path",
      "Pair Clearing",
      "Board Deadlock Check"
    ],
    "description": "A classic Mahjong-Connect-style 2D pairing puzzle where matching tiles vanish only if connected by a path with at most two 90-degree bends.",
    "rules": [
      "Select two identical tiles that can be linked by an unobstructed path of 3 or fewer straight segments.",
      "Clear every tile from the grid before the countdown clock runs out.",
      "Use reshuffles sparingly if no valid links remain."
    ],
    "howToPlay": "Controls: Click two matching tiles in sequence; look along outer edges first to open inner lanes.",
    "image": "assets/images/link.svg",
    "fallbackImage": "assets/images/link.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/link/index.html"
  },
  {
    "id": "ludo",
    "number": 89,
    "title": "Classic 4-Player Ludo",
    "category": "Board",
    "difficulty": "Intermediate",
    "mechanics": [
      "Circular Track Mapping",
      "Safe Star Squares",
      "Capture & Extra Roll"
    ],
    "description": "A complete 2D digital tabletop Ludo board pitting you against 3 AI opponents in a race to bring all four tokens home.",
    "rules": [
      "Roll a 6 to deploy a token from your yard onto the starting square (and earn a bonus roll).",
      "Landing on an opponent's token outside safe star tiles sends it back to its yard.",
      "First player to march all 4 tokens around the track and into the center home wins."
    ],
    "howToPlay": "Controls: Click the Dice to roll, then click a highlighted token to advance it.",
    "image": "assets/images/ludo.svg",
    "fallbackImage": "assets/images/ludo.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/board/ludo/index.html"
  },
  {
    "id": "mario",
    "number": 90,
    "title": "Retro Plumber Adventure",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Tile Collision Resolution",
      "Stomp Enemy Hitbox",
      "Coin & Question Blocks"
    ],
    "description": "A nostalgic 2D side-scrolling platformer inspired by 8-bit classics with brick-breaking jumps, patrol enemies, and goal flags.",
    "rules": [
      "Run and leap across platforms, hitting question blocks from below for coins.",
      "Stomp onto patrolling enemies from above to defeat them safely.",
      "Reach the end-of-level flagpole without falling into pits or touching enemies side-on."
    ],
    "howToPlay": "Controls: Left/Right Arrows (A/D) to run, Spacebar or Up Arrow (W) to jump.",
    "image": "assets/images/mario.svg",
    "fallbackImage": "assets/images/mario.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/mario/index.html"
  },
  {
    "id": "math-quest",
    "number": 91,
    "title": "Math Quest Sprint",
    "category": "Word & Quiz",
    "difficulty": "Beginner",
    "mechanics": [
      "Procedural Equations",
      "Speed Timer Bonus",
      "Streak Multiplier"
    ],
    "description": "A brisk 2D mental-arithmetic challenge where solving rapid-fire equations keeps your quest timer alive.",
    "rules": [
      "Evaluate each equation and select the correct answer before the bar empties.",
      "Correct answers add seconds and boost your streak multiplier.",
      "Wrong answers cost time or hearts."
    ],
    "howToPlay": "Controls: Click the correct answer button or type the solution via number keys.",
    "image": "assets/images/math-quest.svg",
    "fallbackImage": "assets/images/math-quest.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/word-quiz/math-quest/index.html"
  },
  {
    "id": "memory",
    "number": 92,
    "title": "Memory Card Pairs",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Shuffled Grid State",
      "Flip Lock Delay",
      "Move Efficiency"
    ],
    "description": "A crisp 2D card-flipping concentration puzzle built with smooth flip animations and move-efficiency tracking.",
    "rules": [
      "Flip two face-down cards per turn to inspect their hidden symbols.",
      "Matching pairs stay revealed; mismatched cards flip back face-down.",
      "Reveal the entire board in the fewest turns possible."
    ],
    "howToPlay": "Controls: Click or Tap any two face-down cards to test for a match.",
    "image": "assets/images/memory.svg",
    "fallbackImage": "assets/images/memory.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/memory/index.html"
  },
  {
    "id": "number-merge",
    "number": 93,
    "title": "Number Merge Drop",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Column Gravity Merge",
      "Combo Cascades",
      "Board Overflow"
    ],
    "description": "A smart 2D number-dropping puzzle where matching falling values fuse into double-value blocks.",
    "rules": [
      "Drop numbered blocks into columns so identical numbers touch vertically or horizontally.",
      "Touching equal blocks merge upward into the next power/tier.",
      "Prevent any column from overflowing past the top boundary."
    ],
    "howToPlay": "Controls: Click a column or use Left/Right Arrows + Spacebar to drop the active number block.",
    "image": "assets/images/number-merge.svg",
    "fallbackImage": "assets/images/number-merge.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/number-merge/index.html"
  },
  {
    "id": "one-car",
    "number": 94,
    "title": "One Car Highway",
    "category": "Racing",
    "difficulty": "Beginner",
    "mechanics": [
      "Discrete Lane Switch",
      "Traffic Spawner",
      "Near-Miss Speedup"
    ],
    "description": "A streamlined 2D top-down lane-dodger where crisp steering weaves a speeding sports car through dense traffic.",
    "rules": [
      "Switch lanes cleanly to avoid slower traffic cars ahead.",
      "Grab fuel cans or coins along risky middle lanes.",
      "A single crash ends the highway run."
    ],
    "howToPlay": "Controls: Left/Right Arrows (A/D) or Tap left/right halves of the screen to shift lanes.",
    "image": "assets/images/one-car.svg",
    "fallbackImage": "assets/images/one-car.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/one-car/index.html"
  },
  {
    "id": "pacman",
    "number": 95,
    "title": "Maze Dot Muncher",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Tile Maze Graph",
      "Ghost Scatter/Chase AI",
      "Power Pellet State"
    ],
    "description": "An iconic 2D arcade maze chase featuring dot trails, energizer pellets, and four distinct patrolling ghosts.",
    "rules": [
      "Eat every pellet in the maze while avoiding roaming ghosts.",
      "Swallowing a large power pellet turns ghosts vulnerable blue briefly for bonus points.",
      "Clear all pellets to advance; losing all lives ends the game."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD (Swipe on mobile) to turn cleanly at maze intersections.",
    "image": "assets/images/pacman.svg",
    "fallbackImage": "assets/images/pacman.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/pacman/index.html"
  },
  {
    "id": "pairing",
    "number": 96,
    "title": "Speed Tile Pairing",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Symbol Recognition",
      "Countdown Pressure",
      "Combo Streak"
    ],
    "description": "A brisk 2D visual-scanning game where finding and pairing matching icons beats a shrinking countdown clock.",
    "rules": [
      "Spot and click matching pairs across a cluttered symbol board.",
      "Consecutive quick pairs build time extensions and multipliers.",
      "Finish clearing sets before the timer reaches zero."
    ],
    "howToPlay": "Controls: Click or Tap two identical items anywhere on the board to pair and clear them.",
    "image": "assets/images/pairing.svg",
    "fallbackImage": "assets/images/pairing.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/pairing/index.html"
  },
  {
    "id": "parkour",
    "number": 97,
    "title": "Rooftop Parkour Sprint",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Vault & Slide States",
      "Momentum Conservation",
      "Procedural Rooftops"
    ],
    "description": "A fluid 2D silhouette parkour runner where chaining vaults, wall-climbs, and low slides keeps your momentum blazing.",
    "rules": [
      "Jump gaps between skyscrapers and slide under rooftop HVAC ducts.",
      "Maintaining rhythm builds top running speed.",
      "Mistiming a vault or dropping between buildings ends the sprint."
    ],
    "howToPlay": "Controls: Up/Space to jump/vault, Down Arrow to slide through tight gaps.",
    "image": "assets/images/parkour.svg",
    "fallbackImage": "assets/images/parkour.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/parkour/index.html"
  },
  {
    "id": "pathfinder",
    "number": 98,
    "title": "Maze Pathfinder",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Procedural Maze Gen",
      "Fog/Time Challenge",
      "Shortest Path Bonus"
    ],
    "description": "A crisp 2D maze navigation puzzle pitting your spatial memory and routing speed against winding labyrinths.",
    "rules": [
      "Guide your marker from the start cell through branching corridors to the exit.",
      "Backtracking wastes precious seconds against the stage par timer.",
      "Reach the exit gate before time expires."
    ],
    "howToPlay": "Controls: Arrow Keys, WASD, or Swipe/Drag along corridors toward the glowing exit.",
    "image": "assets/images/pathfinder.svg",
    "fallbackImage": "assets/images/pathfinder.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/pathfinder/index.html"
  },
  {
    "id": "perfect-square",
    "number": 99,
    "title": "Perfect Square Fit",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Hold-to-Grow Scaling",
      "Gap Tolerance Check",
      "Precision Arcade"
    ],
    "description": "A zen-like 1-button 2D precision game: hold to inflate a spinning square until it matches the exact gap width below.",
    "rules": [
      "Hold input to expand your square block steadily.",
      "Release so the falling square clears the narrow pedestal walls yet catches the ledge.",
      "Too narrow drops through; too wide shatters on the rim."
    ],
    "howToPlay": "Controls: Press and Hold Click/Tap or Spacebar to grow the square, then release to drop.",
    "image": "assets/images/perfect-square.svg",
    "fallbackImage": "assets/images/perfect-square.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/perfect-square/index.html"
  },
  {
    "id": "pirates",
    "number": 100,
    "title": "High Seas Pirate Brawl",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Broadside Cannon Arc",
      "2D Ship Steering",
      "Treasure Plunder"
    ],
    "description": "A swashbuckling top-down 2D naval combat game where broadside cannons and tight rudder turns rule the archipelago.",
    "rules": [
      "Sail past rival galleons and fire broadside cannon volleys.",
      "Collect floating gold chests dropped by sunken ships.",
      "Avoid reefs and enemy cannonballs to keep your hull afloat."
    ],
    "howToPlay": "Controls: WASD or Arrow Keys to steer and adjust sail speed; Spacebar or Click to fire cannons.",
    "image": "assets/images/pirates.svg",
    "fallbackImage": "assets/images/pirates.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/pirates/index.html"
  },
  {
    "id": "projectile-enemy",
    "number": 101,
    "title": "Projectile Dodge & Counter",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Predictive Enemy Aim",
      "Bullet Reflection",
      "Arena Positioning"
    ],
    "description": "A tight 2D arena duel against ranged turrets and snipers where timing dodges creates clean counterattack windows.",
    "rules": [
      "Sidestep incoming enemy projectiles while lining up your countershots.",
      "Use arena spacing so enemy volleys miss cleanly.",
      "Clear all ranged threats without losing your health."
    ],
    "howToPlay": "Controls: WASD / Arrows to move; Mouse Click or Spacebar to fire back.",
    "image": "assets/images/projectile-enemy.svg",
    "fallbackImage": "assets/images/projectile-enemy.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/projectile-enemy/index.html"
  },
  {
    "id": "quiz",
    "number": 102,
    "title": "Interactive Trivia Quiz",
    "category": "Word & Quiz",
    "difficulty": "Beginner",
    "mechanics": [
      "JSON Question Bank",
      "Timed Answer Scoring",
      "Category Filtering"
    ],
    "description": "A clean, snappy 2D trivia web game featuring timed multiple-choice rounds, streak bonuses, and instant answer feedback.",
    "rules": [
      "Select the right answer among four choices before the question timer runs out.",
      "Faster correct answers award higher speed bonuses.",
      "Complete the full quiz set to view your accuracy grade."
    ],
    "howToPlay": "Controls: Click/Tap one of the four answer cards (or press 1–4) to lock in your choice.",
    "image": "assets/images/quiz.svg",
    "fallbackImage": "assets/images/quiz.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/word-quiz/quiz/index.html"
  },
  {
    "id": "red-light-green-light",
    "number": 103,
    "title": "Red Light, Green Light",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "State Machine Signal",
      "Input Lock Check",
      "Countdown Finish"
    ],
    "description": "A tense 2D stop-and-go sprint where sprinting during Green Light and freezing instantaneously on Red Light decides survival.",
    "rules": [
      "Advance toward the finish line only while the signal shows Green.",
      "Freeze completely before the watcher turns on Red—any movement eliminates you.",
      "Cross the finish line before the overall match clock runs out."
    ],
    "howToPlay": "Controls: Hold Spacebar, Up Arrow, or Click/Touch to run; release immediately before Red Light.",
    "image": "assets/images/red-light-green-light.svg",
    "fallbackImage": "assets/images/red-light-green-light.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/red-light-green-light/index.html"
  },
  {
    "id": "road-cross",
    "number": 104,
    "title": "Busy Road Cross",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Multi-Lane Traffic",
      "Timing Gaps",
      "Score Progression"
    ],
    "description": "A clean 2D arcade street-crosser where reading multi-speed traffic lanes gets pedestrians safely to the far curb.",
    "rules": [
      "Step across traffic lanes by spotting gaps between speeding sedans and trucks.",
      "Each safe crossing advances to faster, denser road layouts.",
      "Getting clipped by any vehicle ends the run."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD or Tap/Click ahead to step across each lane.",
    "image": "assets/images/road-cross.svg",
    "fallbackImage": "assets/images/road-cross.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/road-cross/index.html"
  },
  {
    "id": "road-fighter",
    "number": 105,
    "title": "Retro Road Fighter",
    "category": "Racing",
    "difficulty": "Intermediate",
    "mechanics": [
      "Top-Down Racing Scroll",
      "Fuel Bar Drain",
      "Slipstream Hazards"
    ],
    "description": "A tribute to the classic 1984 vertical arcade racer featuring high-speed overtaking, slick oil patches, and fuel pickups.",
    "rules": [
      "Accelerate up the highway while weaving past slower cars and oil slicks.",
      "Collect colored fuel pickups to prevent your tank from running dry.",
      "Reaching the checkered finish line before fuel hits zero wins the stage."
    ],
    "howToPlay": "Controls: Left/Right Arrows to steer; Up/Down Arrows (or auto-accelerate) to control speed.",
    "image": "assets/images/road-fighter.svg",
    "fallbackImage": "assets/images/road-fighter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/road-fighter/index.html"
  },
  {
    "id": "robot-destruction",
    "number": 106,
    "title": "Robot Destruction",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Mecha Wave AI",
      "Explosive Knockback",
      "Weapon Upgrades"
    ],
    "description": "A high-impact 2D mech-blaster where rogue factory bots swarm from every side and shatter into flying sparks.",
    "rules": [
      "Blast waves of armored bots before they overwhelm your firing position.",
      "Prioritize fast charger bots and shielded heavy units.",
      "Survive wave after wave to set a high scrap score."
    ],
    "howToPlay": "Controls: WASD / Arrows to strafe; Mouse Aim + Left Click to fire heavy lasers.",
    "image": "assets/images/robot-destruction.svg",
    "fallbackImage": "assets/images/robot-destruction.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/robot-destruction/index.html"
  },
  {
    "id": "screw-master",
    "number": 107,
    "title": "Screw Master Unbolt",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "2D Hinge Constraints",
      "Layer Dependency",
      "Buffer Slot Management"
    ],
    "description": "A surprisingly clever 2D mechanical disassembly puzzle where removing colored bolts drops overlapping metal plates in strict order.",
    "rules": [
      "Unscrew bolts into matching color toolboxes or temporary holding holes.",
      "Plates drop freely once every supporting bolt is removed.",
      "If all temporary holding slots fill with mismatched bolts, you fail the stage."
    ],
    "howToPlay": "Controls: Click/Tap bolts carefully so matching color toolboxes clear before buffer slots fill up.",
    "image": "assets/images/screw-master.svg",
    "fallbackImage": "assets/images/screw-master.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/screw-master/index.html"
  },
  {
    "id": "shadow-runner",
    "number": 108,
    "title": "Shadow Silhouette Runner",
    "category": "Racing",
    "difficulty": "Beginner",
    "mechanics": [
      "High-Contrast Silhouette Art",
      "Parallax Foreground",
      "Spike Jump Timing"
    ],
    "description": "A stylish atmospheric 2D silhouette runner set against glowing twilight gradients with razor-sharp jump timing.",
    "rules": [
      "Sprint across shadowed rooftops and jagged cliffs without hitting spikes.",
      "Use short taps for low hops and held inputs for longer leaps.",
      "One mistake ends the silhouette run."
    ],
    "howToPlay": "Controls: Spacebar, Up Arrow, or Click/Tap to leap over obstacles.",
    "image": "assets/images/shadow-runner.svg",
    "fallbackImage": "assets/images/shadow-runner.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/shadow-runner/index.html"
  },
  {
    "id": "shadow-shooter",
    "number": 109,
    "title": "Shadow Cover Shooter",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Line-of-Sight Cover",
      "Peek-and-Fire Timing",
      "Ammo Economy"
    ],
    "description": "A tactical 2D cover-shooter where peeking out between enemy volleys lets you pick off shadowy assailants safely.",
    "rules": [
      "Duck behind cover blocks when enemies wind up their shots.",
      "Pop out during reload windows to land accurate counterfire.",
      "Eliminate every wave without losing all health."
    ],
    "howToPlay": "Controls: Mouse Aim + Click to fire; cover/peek keys or movement keys to dodge incoming shots.",
    "image": "assets/images/shadow-shooter.svg",
    "fallbackImage": "assets/images/shadow-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/shadow-shooter/index.html"
  },
  {
    "id": "shape-collector",
    "number": 110,
    "title": "Shape Collector",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Shape Classification",
      "Filter Catching",
      "Escalating Drop Rate"
    ],
    "description": "A crisp 2D sorting-reflex arcade game where you catch only the requested geometric shapes and dodge mismatched decoys.",
    "rules": [
      "Catch falling shapes matching the active target silhouette.",
      "Catching a wrong shape breaks your combo or costs a life.",
      "Adapt quickly whenever the requested target shape switches."
    ],
    "howToPlay": "Controls: Move Mouse or Left/Right Arrows to slide the collector tray beneath matching shapes.",
    "image": "assets/images/shape-collector.svg",
    "fallbackImage": "assets/images/shape-collector.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/shape-collector/index.html"
  },
  {
    "id": "shape-fitter",
    "number": 111,
    "title": "Shape Fitter",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Rotation & Translation",
      "Slot Boundary Fit",
      "Speed Reaction"
    ],
    "description": "A clean spatial-matching 2D puzzle where rotating and shifting geometric pieces through matching wall cutouts tests quick eyes.",
    "rules": [
      "Rotate or shift your piece to match the incoming barrier cutout.",
      "Fitting cleanly through awards speed points and streak multipliers.",
      "Any edge collision breaks your piece."
    ],
    "howToPlay": "Controls: Click/Tap or Arrow Keys to cycle shape orientation and align with the slot.",
    "image": "assets/images/shape-fitter.svg",
    "fallbackImage": "assets/images/shape-fitter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/shape-fitter/index.html"
  },
  {
    "id": "shooter",
    "number": 112,
    "title": "Neon Arena Shooter",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Twin-Stick Controls",
      "Particle Explosions",
      "Screen-Shake Juice"
    ],
    "description": "A punchy top-down 2D twin-stick arcade shooter packed with glowing neon shapes, crisp particle bursts, and escalating waves.",
    "rules": [
      "Strafe continuously inside the arena while firing at encroaching geometric foes.",
      "Chain rapid kills to multiply your arcade score.",
      "Avoid enemy contact—losing all health ends the run."
    ],
    "howToPlay": "Controls: WASD / Arrow Keys to move; Mouse Cursor to aim and Left Click to fire.",
    "image": "assets/images/shooter.svg",
    "fallbackImage": "assets/images/shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/shooter/index.html"
  },
  {
    "id": "signal-circuit",
    "number": 113,
    "title": "Signal Logic Circuit",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Boolean Logic Gates",
      "Signal Propagation",
      "Toggle Inputs"
    ],
    "description": "An educational yet deeply engaging 2D digital-logic puzzle using AND, OR, XOR, and NOT gates to power target outputs.",
    "rules": [
      "Toggle input switches or route logic gate outputs to match the target state.",
      "Understand how each gate transforms incoming binary signals.",
      "Power all destination nodes green to solve the circuit."
    ],
    "howToPlay": "Controls: Click input switches or gate nodes to toggle states and trace signal flow.",
    "image": "assets/images/signal-circuit.svg",
    "fallbackImage": "assets/images/signal-circuit.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/signal-circuit/index.html"
  },
  {
    "id": "sky-high",
    "number": 114,
    "title": "Sky High Climber",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Infinite Vertical Scroll",
      "Moving Clouds",
      "Altitude Score"
    ],
    "description": "A breezy 2D sky-climbing arcade game bouncing higher through floating cloud platforms and wind currents.",
    "rules": [
      "Leap from cloud to cloud to climb higher into the stratosphere.",
      "Watch out for vanishing storm clouds and gusty side winds.",
      "Falling off the bottom edge ends the ascent."
    ],
    "howToPlay": "Controls: Left/Right Arrows or A/D (or Touch sides) to steer mid-air onto higher ledges.",
    "image": "assets/images/sky-high.svg",
    "fallbackImage": "assets/images/sky-high.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/sky-high/index.html"
  },
  {
    "id": "slide-puzzle",
    "number": 115,
    "title": "15-Tile Slide Puzzle",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Solvable Permutation Check",
      "Tile Slide Tween",
      "Move Counter"
    ],
    "description": "The classic 4x4 sliding tile puzzle implemented cleanly in 2D with guaranteed solvable shuffles and move tracking.",
    "rules": [
      "Slide numbered or image tiles into the single empty grid space.",
      "Arrange all tiles into ascending row-major order (1–15).",
      "Finish in as few moves and as quickly as possible."
    ],
    "howToPlay": "Controls: Click any tile adjacent to the empty slot (or use Arrow Keys) to slide it.",
    "image": "assets/images/slide-puzzle.svg",
    "fallbackImage": "assets/images/slide-puzzle.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/slide-puzzle/index.html"
  },
  {
    "id": "snake",
    "number": 116,
    "title": "Classic Grid Snake",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Deque Body Segments",
      "Self-Collision Check",
      "Food Spawn Exclusion"
    ],
    "description": "The timeless 2D grid-based arcade essential: guide an ever-growing serpent to apples without biting walls or your own tail.",
    "rules": [
      "Eat apples to grow one segment longer and score points.",
      "180-degree instant reversals are blocked to prevent accidental self-hits.",
      "Colliding with walls or any body segment ends the game."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD (Swipe on mobile) to steer up, down, left, or right.",
    "image": "assets/images/snake.svg",
    "fallbackImage": "assets/images/snake.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/snake/index.html"
  },
  {
    "id": "snake-and-ladder",
    "number": 117,
    "title": "Snakes & Ladders",
    "category": "Board",
    "difficulty": "Beginner",
    "mechanics": [
      "10x10 Serpentine Path",
      "Jump Teleport Links",
      "Exact-100 Finish"
    ],
    "description": "A lively digital 2D adaptation of the classic Snakes & Ladders board race featuring animated climbs, slides, and AI rivals.",
    "rules": [
      "Take turns rolling the die to advance along tiles 1 through 100.",
      "Landing at the foot of a ladder climbs straight up; landing on a snake head slides down.",
      "First player to reach square 100 wins the race."
    ],
    "howToPlay": "Controls: Click the Roll Dice button on your turn and watch your token hop across the board.",
    "image": "assets/images/snake-and-ladder.svg",
    "fallbackImage": "assets/images/snake-and-ladder.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/board/snake-and-ladder/index.html"
  },
  {
    "id": "sniper",
    "number": 118,
    "title": "Scope Sniper Challenge",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Scope Zoom Viewport",
      "Breath Sway Oscillation",
      "Moving Targets"
    ],
    "description": "A steady-hand 2D sniper gallery game featuring scope sway, zoom masking, and distant moving targets.",
    "rules": [
      "Track distant targets through a magnified circular sniper scope.",
      "Compensate for subtle scope sway before squeezing the trigger.",
      "Hit all assigned targets within the ammo and time limits."
    ],
    "howToPlay": "Controls: Move Mouse to pan the scope; Left Click cleanly when crosshairs cross the target.",
    "image": "assets/images/sniper.svg",
    "fallbackImage": "assets/images/sniper.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/sniper/index.html"
  },
  {
    "id": "space-fighter",
    "number": 119,
    "title": "Space Fighter Dogfight",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Asteroid Belt Physics",
      "Laser Spread Upgrades",
      "Boss Encounters"
    ],
    "description": "A crisp 2D deep-space dogfighter weaving through tumbling asteroid fields while trading laser fire with alien cruisers.",
    "rules": [
      "Blast incoming asteroids and enemy fighters before they breach your hull.",
      "Collect floating energy cores to upgrade cannons and repair shields.",
      "Survive escalating sectors to beat your top score."
    ],
    "howToPlay": "Controls: Arrow Keys / WASD to pilot; Spacebar or Click to fire dual plasma cannons.",
    "image": "assets/images/space-fighter.svg",
    "fallbackImage": "assets/images/space-fighter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/space-fighter/index.html"
  },
  {
    "id": "spaceman",
    "number": 120,
    "title": "Zero-G Spaceman",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Zero-Gravity Thrust",
      "Oxygen Pickup Loop",
      "Debris Collision"
    ],
    "description": "A floating 2D EVA survival game where careful jetpack bursts steer an astronaut past drifting satellite wreckage.",
    "rules": [
      "Use short jetpack puffs to adjust altitude and avoid space debris.",
      "Grab floating oxygen canisters before your suit air gauge runs dry.",
      "Hitting wreckage or losing oxygen ends the spacewalk."
    ],
    "howToPlay": "Controls: Hold/Tap Spacebar or Click to fire suit thrusters; steer around incoming debris.",
    "image": "assets/images/spaceman.svg",
    "fallbackImage": "assets/images/spaceman.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/spaceman/index.html"
  },
  {
    "id": "space-waves",
    "number": 121,
    "title": "Space Waves",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Diagonal Wave Steering",
      "Sine Tunnel Corridors",
      "Tight Hitbox"
    ],
    "description": "A razor-tight Geometry-Dash-wave-style 2D tunnel flyer where holding climbs at 45° and releasing dives at 45°.",
    "rules": [
      "Navigate zig-zagging neon space corridors without touching top or bottom walls.",
      "Collect portals that alter speed or invert wave direction.",
      "A single wall scrape restarts the run instantly."
    ],
    "howToPlay": "Controls: Hold Click / Spacebar to angle upward; release immediately to angle downward.",
    "image": "assets/images/space-waves.svg",
    "fallbackImage": "assets/images/space-waves.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/space-waves/index.html"
  },
  {
    "id": "square-one",
    "number": 122,
    "title": "Square One Clear",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Slide-All-Way Mechanics",
      "Block Clearing",
      "Minimal Moves"
    ],
    "description": "A minimalist 2D sliding block puzzle where color blocks glide until blocked, clearing pairs or goals along sleek grids.",
    "rules": [
      "Slide blocks orthogonally until they hit a wall or another block.",
      "Align matching squares or reach target pads to clear the board.",
      "Solve each puzzle within the par move count."
    ],
    "howToPlay": "Controls: Click/Drag or Arrow Keys to slide squares across the grid.",
    "image": "assets/images/square-one.svg",
    "fallbackImage": "assets/images/square-one.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/square-one/index.html"
  },
  {
    "id": "stick-game",
    "number": 123,
    "title": "Stick Bridge Builder",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Hold-Duration Length",
      "Gap Distance Estimation",
      "Perfect-Center Bonus"
    ],
    "description": "A beloved Stick-Hero-style 2D bridge builder: hold to extend a bridge pole, then release so it lands squarely on the next pillar.",
    "rules": [
      "Hold input to grow a vertical stick upwards from the edge of your pillar.",
      "Release to tip the stick forward—if it lands on the next platform, your hero crosses.",
      "Too short or too long drops your hero into the abyss; hitting the red center dot awards bonus points."
    ],
    "howToPlay": "Controls: Hold Left Click, Touch, or Spacebar to extend the stick, then release at the right length.",
    "image": "assets/images/stick-game.svg",
    "fallbackImage": "assets/images/stick-game.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/stick-game/index.html"
  },
  {
    "id": "stick-toss",
    "number": 124,
    "title": "Spinning Wheel Stick Toss",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Angular Rotation Collision",
      "Pin Spacing Check",
      "Boss Wheel Speedups"
    ],
    "description": "A Knife-Hit-style 2D timing challenge where you fire pins into a spinning central wheel without clipping previously stuck pins.",
    "rules": [
      "Launch all queued pins into the spinning target core to clear the stage.",
      "If a newly thrown pin collides with an existing pin on the wheel, the run ends.",
      "Watch for sudden wheel speed changes and direction reversals."
    ],
    "howToPlay": "Controls: Click, Tap, or press Spacebar when a wide gap rotates into the bottom firing lane.",
    "image": "assets/images/stick-toss.svg",
    "fallbackImage": "assets/images/stick-toss.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/stick-toss/index.html"
  },
  {
    "id": "straight-rush",
    "number": 125,
    "title": "Straight Rush",
    "category": "Racing",
    "difficulty": "Beginner",
    "mechanics": [
      "Forward Lane Dodging",
      "Speed Scaling",
      "Reaction Barriers"
    ],
    "description": "A sleek, stripped-back 2D lane sprint built for pure reflexes as obstacles race toward you down narrow channels.",
    "rules": [
      "Shift rapidly between lanes to clear incoming gates and barriers.",
      "Speed climbs continuously with distance traveled.",
      "Any collision ends the rush immediately."
    ],
    "howToPlay": "Controls: Left/Right Arrows (A/D) or Tap sides to snap cleanly between lanes.",
    "image": "assets/images/straight-rush.svg",
    "fallbackImage": "assets/images/straight-rush.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/straight-rush/index.html"
  },
  {
    "id": "survival-run",
    "number": 126,
    "title": "Survival Run",
    "category": "Racing",
    "difficulty": "Beginner",
    "mechanics": [
      "Chase Wall Pressure",
      "Obstacle Hurdles",
      "Stamina Pickups"
    ],
    "description": "A relentless 2D escape sprint where a pursuing hazard wall punishes every stumble over boxes and crates.",
    "rules": [
      "Vault cleanly over debris so you never lose ground to the advancing hazard.",
      "Grab energy boosts to widen your safety lead.",
      "Tripping repeatedly lets the threat catch you."
    ],
    "howToPlay": "Controls: Spacebar / Up Arrow / Click to jump cleanly over approaching obstacles.",
    "image": "assets/images/survival-run.svg",
    "fallbackImage": "assets/images/survival-run.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/survival-run/index.html"
  },
  {
    "id": "survivor",
    "number": 127,
    "title": "Horde Survivor 2D",
    "category": "Shooter",
    "difficulty": "Advanced",
    "mechanics": [
      "Auto-Target Weapons",
      "Swarm Spatial Hash",
      "Level-Up Drafts"
    ],
    "description": "A full-featured 2D roguelite horde-survival prototype inspired by Vampire Survivors with auto-firing gear and XP leveling.",
    "rules": [
      "Kite hundreds of encroaching enemies while your weapons fire automatically.",
      "Sweep up dropped XP gems to level up and choose from 3 random upgrades.",
      "Survive escalating elite waves as long as possible."
    ],
    "howToPlay": "Controls: WASD or Arrow Keys (or Mouse/Touch steer) to weave through swarms; Click upgrades on level-up.",
    "image": "assets/images/survivor.svg",
    "fallbackImage": "assets/images/survivor.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/survivor/index.html"
  },
  {
    "id": "table-tennis",
    "number": 128,
    "title": "2D Ping Pong Volley",
    "category": "Sports",
    "difficulty": "Beginner",
    "mechanics": [
      "Paddle Velocity Spin",
      "Angle Deflection",
      "First-to-11 Rules"
    ],
    "description": "A crisp 2D Pong/Table-Tennis duel with responsive mouse paddle control, ball spin physics, and escalating rallies.",
    "rules": [
      "Deflect the ping-pong ball past your opponent's baseline to score.",
      "Swinging the paddle laterally at impact imparts spin and speed.",
      "First player to 11 points (win by 2) claims the match."
    ],
    "howToPlay": "Controls: Move Mouse or Drag paddle smoothly to intercept and angle shots past the AI.",
    "image": "assets/images/table-tennis.svg",
    "fallbackImage": "assets/images/table-tennis.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/table-tennis/index.html"
  },
  {
    "id": "tap-target",
    "number": 129,
    "title": "Tap Target Reflex",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Shrink Timer Circles",
      "Accuracy Percentage",
      "Combo Decay"
    ],
    "description": "An osu!-style 2D aim-and-click trainer where shrinking target rings test cursor speed and click accuracy.",
    "rules": [
      "Click each target ring before its shrinking outer circle vanishes.",
      "Hitting closer to the center beat grants higher accuracy points.",
      "Missing consecutive targets drains your streak bar."
    ],
    "howToPlay": "Controls: Left Click or Tap targets rapidly as they pop in around the arena.",
    "image": "assets/images/tap-target.svg",
    "fallbackImage": "assets/images/tap-target.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/tap-target/index.html"
  },
  {
    "id": "tee-shooter",
    "number": 130,
    "title": "Tee Trick-Shot Shooter",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Banked Ricochet Shots",
      "Limited Ammo Puzzle",
      "Obstacle Geometry"
    ],
    "description": "A clever 2D trick-shot shooter combining golf-style angle planning with ricocheting projectiles.",
    "rules": [
      "Line up shots that bounce off walls to hit tucked-away targets.",
      "Clear every target within the stage's shot limit.",
      "Use angled surfaces to strike multiple targets in one volley."
    ],
    "howToPlay": "Controls: Drag to aim trajectory angle and power, then release to fire.",
    "image": "assets/images/tee-shooter.svg",
    "fallbackImage": "assets/images/tee-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/tee-shooter/index.html"
  },
  {
    "id": "tetris",
    "number": 131,
    "title": "Classic Falling Tetrominoes",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "7-Bag Randomizer",
      "Wall-Kick Rotation",
      "Line Clear & Level Speed"
    ],
    "description": "The quintessential 2D falling-block puzzle featuring seven tetromino shapes, piece rotation, hard drops, and row clears.",
    "rules": [
      "Rotate and position falling tetrominoes to build solid horizontal rows.",
      "Completed rows vanish and drop upper blocks down; clearing 4 rows at once scores a Tetris.",
      "If stacked blocks lock above the top playfield boundary, the game ends."
    ],
    "howToPlay": "Controls: Left/Right Arrows to shift, Up Arrow to rotate, Down Arrow to soft-drop, Spacebar to hard-drop.",
    "image": "assets/images/tetris.svg",
    "fallbackImage": "assets/images/tetris.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/tetris/index.html"
  },
  {
    "id": "that-level-again-1",
    "number": 132,
    "title": "That Level Again (Trick Puzzle)",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Fourth-Wall Rule Twists",
      "Single-Room Loop",
      "Spike Physics"
    ],
    "description": "A witty single-room 2D puzzle-platformer where the room layout stays identical while the rule to unlock the exit changes every stage.",
    "rules": [
      "Inspect the stage hint and discover the hidden trick to unlock the exit door.",
      "Sometimes you must press the button, ignore the button, or think outside standard controls.",
      "Touching spikes resets you back to the entrance."
    ],
    "howToPlay": "Controls: Arrow Keys or WASD to move and jump—read each room's clue carefully for lateral solutions.",
    "image": "assets/images/that-level-again-1.svg",
    "fallbackImage": "assets/images/that-level-again-1.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/that-level-again-1/index.html"
  },
  {
    "id": "thunder-god",
    "number": 133,
    "title": "Thunder God Smite",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Sky-Bolt AoE Strikes",
      "Charge Meter",
      "Wave Defense"
    ],
    "description": "A dramatic 2D elemental defense game where you hurl crackling lightning bolts from the heavens onto advancing enemy legions.",
    "rules": [
      "Strike incoming enemy squads with direct or chain lightning bolts.",
      "Manage storm mana cooldowns between heavy thunderclaps.",
      "Prevent enemies from breaching your sacred shrine."
    ],
    "howToPlay": "Controls: Click/Tap on enemy clusters to call down lightning strikes from above.",
    "image": "assets/images/thunder-god.svg",
    "fallbackImage": "assets/images/thunder-god.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/thunder-god/index.html"
  },
  {
    "id": "tic-tac-toe",
    "number": 134,
    "title": "Tic-Tac-Toe Minimax",
    "category": "Board",
    "difficulty": "Beginner",
    "mechanics": [
      "3x3 Win Matrix",
      "Minimax Unbeatable AI",
      "Turn Alternation"
    ],
    "description": "The classic 3x3 X-and-O grid game powered by clean turn state and an AI opponent.",
    "rules": [
      "Players alternate placing X and O marks into empty squares of the 3x3 grid.",
      "First player to align 3 marks horizontally, vertically, or diagonally wins.",
      "Filling all 9 squares with no line of 3 results in a draw."
    ],
    "howToPlay": "Controls: Click any open square on the 3x3 board to place your mark.",
    "image": "assets/images/tic-tac-toe.svg",
    "fallbackImage": "assets/images/tic-tac-toe.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/board/tic-tac-toe/index.html"
  },
  {
    "id": "tile-tap",
    "number": 135,
    "title": "Piano Tile Tap",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Scrolling Column Lanes",
      "Mistap Game-Over",
      "Tempo Acceleration"
    ],
    "description": "A brisk 4-lane 2D rhythm-reflex game where tapping only dark descending tiles builds an ever-faster tempo.",
    "rules": [
      "Tap every dark tile as it scrolls down through the 4 vertical columns.",
      "Never tap a white background tile or let a dark tile pass the bottom edge.",
      "Survive accelerating scroll speeds for a top score."
    ],
    "howToPlay": "Controls: Click/Tap the 4 lanes directly (or use D / F / J / K style column timing).",
    "image": "assets/images/tile-tap.svg",
    "fallbackImage": "assets/images/tile-tap.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/tile-tap/index.html"
  },
  {
    "id": "tower-shooter",
    "number": 136,
    "title": "Last Stand Tower Shooter",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Central Turret Aim",
      "360-Degree Waves",
      "Upgrade Economy"
    ],
    "description": "A crisp 2D turret-defense shooter where you manually aim a fortified tower's cannon against 360-degree enemy assaults.",
    "rules": [
      "Rotate your tower cannon to blast advancing waves before they hit your walls.",
      "Spend earned coins on fire-rate, damage, and wall repair upgrades.",
      "Your defense ends if the tower's HP reaches zero."
    ],
    "howToPlay": "Controls: Point Mouse toward incoming threats and hold/click Left Mouse to fire.",
    "image": "assets/images/tower-shooter.svg",
    "fallbackImage": "assets/images/tower-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/tower-shooter/index.html"
  },
  {
    "id": "trench-defence",
    "number": 137,
    "title": "Trench Defence",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Lane Defense Line",
      "Reload & Suppression",
      "Wave Progression"
    ],
    "description": "A gritty 2D bunker-defense shooter holding a fortified trench line against waves of advancing infantry and armor.",
    "rules": [
      "Pick off advancing troops before they cross the barbed wire into your trench.",
      "Time reloads between waves so you aren't caught empty during a charge.",
      "Hold out through escalating assaults to clear each battle."
    ],
    "howToPlay": "Controls: Aim with Mouse Cursor and Left Click to fire downrange; R to reload if prompted.",
    "image": "assets/images/trench-defence.svg",
    "fallbackImage": "assets/images/trench-defence.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/trench-defence/index.html"
  },
  {
    "id": "two-cars",
    "number": 138,
    "title": "Two Cars Split-Brain",
    "category": "Racing",
    "difficulty": "Intermediate",
    "mechanics": [
      "Dual Simultaneous Input",
      "2x2 Lane Grid",
      "Split Attention"
    ],
    "description": "A deviously addictive split-brain 2D reflex racer where you steer two cars simultaneously across four lanes.",
    "rules": [
      "Collect every glowing circle while dodging every square roadblock on both tracks.",
      "Missing a circle or hitting a square with either car ends the run immediately.",
      "Both sides demand independent, simultaneous lane switches."
    ],
    "howToPlay": "Controls: Left/Right Arrows (or tap left/right halves of screen) to flip each car independently between its two lanes.",
    "image": "assets/images/two-cars.svg",
    "fallbackImage": "assets/images/two-cars.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/racing/two-cars/index.html"
  },
  {
    "id": "unruly",
    "number": 139,
    "title": "Unruly Binary Grid",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "No-Three-In-A-Row Constraint",
      "Equal Row/Col Balance",
      "Constraint Logic"
    ],
    "description": "A crisp 2D binary logic puzzle (also known as Takuzu/Binairo) balancing black and white tiles without three consecutive matches.",
    "rules": [
      "Fill every cell with either color A or color B.",
      "No row or column may have 3 identical tiles consecutively.",
      "Each row and column must contain an equal count of both colors."
    ],
    "howToPlay": "Controls: Click a cell once for color A, twice for color B, or three times to clear.",
    "image": "assets/images/unruly.svg",
    "fallbackImage": "assets/images/unruly.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/unruly/index.html"
  },
  {
    "id": "vaccine-shooter",
    "number": 140,
    "title": "Vaccine Virus Shooter",
    "category": "Shooter",
    "difficulty": "Beginner",
    "mechanics": [
      "Radial Virus Splitting",
      "Microscope Arena",
      "Combo Shots"
    ],
    "description": "A snappy 2D arcade shooter inside a petri-dish arena blasting mutating viral cells before they multiply.",
    "rules": [
      "Fire vaccine shots at floating viruses to shrink and neutralize them.",
      "Dodge splitting viral fragments inside the petri dish.",
      "Clear all pathogens to advance to denser waves."
    ],
    "howToPlay": "Controls: Mouse Aim + Click or Arrow Keys + Spacebar to blast viruses.",
    "image": "assets/images/vaccine-shooter.svg",
    "fallbackImage": "assets/images/vaccine-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/vaccine-shooter/index.html"
  },
  {
    "id": "whack-a-bug",
    "number": 141,
    "title": "Whack-a-Bug Arcade",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Pop-Up Grid Timers",
      "Mallet Hitbox",
      "Decoy Avoidance"
    ],
    "description": "A cheerful 2D whack-a-mole arcade reflex game testing speed across a 3x3 or 4x4 hole grid.",
    "rules": [
      "Bonk popping bugs swiftly before they duck back underground.",
      "Avoid hitting friendly critters or hazards that penalize your score.",
      "Score as high as possible before the round timer finishes."
    ],
    "howToPlay": "Controls: Left Click or Tap rapidly on holes the moment a bug pops up.",
    "image": "assets/images/whack-a-bug.svg",
    "fallbackImage": "assets/images/whack-a-bug.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/whack-a-bug/index.html"
  },
  {
    "id": "wordle",
    "number": 142,
    "title": "Wordlee 5-Letter Puzzle",
    "category": "Word & Quiz",
    "difficulty": "Beginner",
    "mechanics": [
      "5x6 Guess Grid",
      "Exact/Misplaced Letter Logic",
      "Keyboard Status Coloring"
    ],
    "description": "A faithful 2D vanilla-web take on the daily 5-letter word deduction puzzle with color-coded tile feedback.",
    "rules": [
      "Guess the hidden 5-letter English word within 6 attempts.",
      "Green tiles mark correct letters in the exact spot; Yellow marks letters in the wrong spot; Gray marks absent letters.",
      "Deduce the secret word before exhausting all 6 rows."
    ],
    "howToPlay": "Controls: Type 5 letters on your Keyboard (or on-screen keys) and press Enter to submit a guess.",
    "image": "assets/images/wordle.svg",
    "fallbackImage": "assets/images/wordle.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/word-quiz/wordle/index.html"
  },
  {
    "id": "words-of-wonder",
    "number": 143,
    "title": "Words of Wonder Wheel",
    "category": "Word & Quiz",
    "difficulty": "Intermediate",
    "mechanics": [
      "Letter Wheel Drag",
      "Crossword Intersection",
      "Dictionary Validation"
    ],
    "description": "A relaxing 2D word-connect puzzle where dragging across a wheel of letters fills interlocking crossword boards.",
    "rules": [
      "Connect letters around the wheel to spell valid words that fit the crossword grid.",
      "Bonus valid words not on the board earn extra hint coins.",
      "Complete every word slot on the board to advance."
    ],
    "howToPlay": "Controls: Click and Drag smoothly from letter to letter around the bottom wheel, then release to submit.",
    "image": "assets/images/words-of-wonder.svg",
    "fallbackImage": "assets/images/words-of-wonder.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/word-quiz/words-of-wonder/index.html"
  },
  {
    "id": "penalty",
    "number": 144,
    "title": "Penalty Shootout 1v1",
    "category": "Sports",
    "difficulty": "Beginner",
    "mechanics": [
      "Aim Reticle & Power",
      "Keeper Dive Prediction",
      "5-Kick Tiebreaker"
    ],
    "description": "A tense 2D penalty-kick showdown pitting striker placement and curve against a diving goalkeeper.",
    "rules": [
      "Pick a corner and shot power to fire past the diving keeper.",
      "On defense (if two-way), guess which corner to dive and block.",
      "Score more goals across 5 rounds (or sudden death) to win."
    ],
    "howToPlay": "Controls: Click/Drag toward your chosen corner inside the goal frame to kick.",
    "image": "assets/images/penalty.svg",
    "fallbackImage": "assets/images/penalty.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/sports/penalty/index.html"
  },
  {
    "id": "swipe-assassin",
    "number": 145,
    "title": "Swipe Assassin",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Gesture Dash Vector",
      "Backstab Stealth Zone",
      "Combo Chain"
    ],
    "description": "A sleek 2D stealth-dash action game where flicking your assassin between shadows slices unaware targets.",
    "rules": [
      "Dash across rooms in crisp bursts to eliminate targets before alarms trigger.",
      "Stay outside enemy flashlight cones while lining up your next angle.",
      "Clear every target in the stage to advance."
    ],
    "howToPlay": "Controls: Click and Drag (or Arrow Keys) to aim your dash trajectory and slice through enemies.",
    "image": "assets/images/swipe-assassin.svg",
    "fallbackImage": "assets/images/swipe-assassin.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/swipe-assassin/index.html"
  },
  {
    "id": "level-devil",
    "number": 146,
    "title": "Level Devil Trapformer",
    "category": "Platformer",
    "difficulty": "Intermediate",
    "mechanics": [
      "Triggered Fake Floors",
      "Subverted Expectations",
      "Instant Retry Loop"
    ],
    "description": "A hilarious, mischievous 2D troll-platformer where floors collapse, spikes slide, and walls shift the moment you trust them.",
    "rules": [
      "Make it from the starting platform to the exit door alive.",
      "Expect seemingly safe floors, ceilings, and coins to spring surprise traps.",
      "Learn each trap trigger through quick retries to outsmart the level."
    ],
    "howToPlay": "Controls: Left/Right Arrows (A/D) to move, Space/Up Arrow to jump—be ready to bait traps and reverse!",
    "image": "assets/images/level-devil.svg",
    "fallbackImage": "assets/images/level-devil.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/platformer/level-devil/index.html"
  },
  {
    "id": "line-trap",
    "number": 147,
    "title": "Line Trap Containment",
    "category": "Puzzle",
    "difficulty": "Intermediate",
    "mechanics": [
      "Dynamic Flood-Fill Area",
      "Bounce Particle Physics",
      "Territory Capture"
    ],
    "description": "A clever Qix/JezzBall-inspired 2D geometric containment puzzle where drawing lines boxes in bouncing energy dots.",
    "rules": [
      "Draw barrier lines across open space to shrink the bouncing dot's territory.",
      "If the dot collides with your active unfinished line, the attempt fails.",
      "Trap the dot inside a tiny target area percentage to clear the level."
    ],
    "howToPlay": "Controls: Click and Drag across the arena to draw containment lines while the dot is far away.",
    "image": "assets/images/line-trap.svg",
    "fallbackImage": "assets/images/line-trap.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/line-trap/index.html"
  },
  {
    "id": "window-shooter",
    "number": 148,
    "title": "Window Shooter",
    "category": "Shooter",
    "difficulty": "Intermediate",
    "mechanics": [
      "Pop-Out Target Windows",
      "Hostage Distinction",
      "Reaction Reload"
    ],
    "description": "A sharp 2D urban gallery shooter tracking silhouettes popping behind apartment windows while sparing innocent bystanders.",
    "rules": [
      "Shoot hostile silhouettes appearing in lit windows before they fire back.",
      "Do not shoot civilian silhouettes or you lose a life/points.",
      "Clear the building threat wave before time runs out."
    ],
    "howToPlay": "Controls: Move Mouse Cursor over windows and Left Click quickly on armed threats.",
    "image": "assets/images/window-shooter.svg",
    "fallbackImage": "assets/images/window-shooter.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/window-shooter/index.html"
  },
  {
    "id": "abhita",
    "number": 149,
    "title": "Abhita Reflex Dodger",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Radial Hazard Dodge",
      "Tight Hitbox",
      "Score Timer"
    ],
    "description": "A brisk 2D minimalist reflex test challenging players to slip a fragile orb past rhythmic sweeping dangers.",
    "rules": [
      "Keep moving cleanly through safe gaps as hazards close in.",
      "Grab score bonuses without greedily clipping edges.",
      "Survive as long as possible on a single life."
    ],
    "howToPlay": "Controls: Arrow Keys, Mouse, or Touch drag to steer away from incoming hazards.",
    "image": "assets/images/abhita.svg",
    "fallbackImage": "assets/images/abhita.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/abhita/index.html"
  },
  {
    "id": "dodge-master",
    "number": 150,
    "title": "Dodge Master",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Multi-Vector Spawns",
      "Dash Burst",
      "Speed Escalation"
    ],
    "description": "An intense 2D survival arena where projectiles and seekers accelerate every 10 seconds.",
    "rules": [
      "Weave through crossfire patterns without touching any hazard.",
      "Use brief sprint bursts to escape corner pinches.",
      "Set a new survival duration record."
    ],
    "howToPlay": "Controls: WASD / Arrow Keys or Mouse/Touch to maneuver inside the arena.",
    "image": "assets/images/dodge-master.svg",
    "fallbackImage": "assets/images/dodge-master.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/dodge-master/index.html"
  },
  {
    "id": "ellars",
    "number": 151,
    "title": "Ellars Surreal Dodger",
    "category": "Arcade",
    "difficulty": "Intermediate",
    "mechanics": [
      "Surreal Visual Loops",
      "Pattern Reading",
      "Single-Hit Rule"
    ],
    "description": "A stylized 2D arcade dodger built around hypnotic geometric rhythms and tight spatial gaps.",
    "rules": [
      "Read incoming geometric obstacle rhythms and slip through openings.",
      "Chain clean dodges to elevate score multipliers.",
      "One hit ends the run."
    ],
    "howToPlay": "Controls: Arrow Keys or Mouse/Touch steering to thread between patterns.",
    "image": "assets/images/ellars.svg",
    "fallbackImage": "assets/images/ellars.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/ellars/index.html"
  },
  {
    "id": "shoot-enemy",
    "number": 152,
    "title": "Shoot Enemy Defense",
    "category": "Shooter",
    "difficulty": "Beginner",
    "mechanics": [
      "Perimeter Defense",
      "Target Priority",
      "Reload Timing"
    ],
    "description": "A straightforward, responsive 2D perimeter defense shooter ideal for learning projectile pooling and wave scaling.",
    "rules": [
      "Eliminate advancing enemies before they cross your defense line.",
      "Manage fire rate and prioritize fast runners.",
      "Hold the line as long as possible."
    ],
    "howToPlay": "Controls: Mouse Aim + Left Click (or Tap) to shoot advancing enemies.",
    "image": "assets/images/shoot-enemy.svg",
    "fallbackImage": "assets/images/shoot-enemy.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/shooter/shoot-enemy/index.html"
  },
  {
    "id": "candy-crusher",
    "number": 153,
    "title": "Candy Crusher Pop",
    "category": "Casual",
    "difficulty": "Beginner",
    "mechanics": [
      "Pattern Clearing",
      "Combo Cascades",
      "Timer Rush"
    ],
    "description": "A sweet, snappy 2D candy-smashing arcade puzzler focused on fast visual pattern clears under clock pressure.",
    "rules": [
      "Spot and crush matching candy patterns to rack up points.",
      "Trigger cascades to add bonus seconds to the timer.",
      "Beat the stage target score before time runs out."
    ],
    "howToPlay": "Controls: Click or Swipe across matching candy patterns rapidly.",
    "image": "assets/images/candy-crusher.svg",
    "fallbackImage": "assets/images/candy-crusher.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/casual/candy-crusher/index.html"
  },
  {
    "id": "memory-cards",
    "number": 154,
    "title": "Memory Cards Flip",
    "category": "Puzzle",
    "difficulty": "Beginner",
    "mechanics": [
      "Card Grid Shuffle",
      "Flip State Machine",
      "Best-Time Tracking"
    ],
    "description": "A clean themed deck-matching 2D puzzle practicing card flip transitions, shuffle algorithms, and pair matching.",
    "rules": [
      "Flip two cards each turn to uncover matching artwork.",
      "Matched pairs lock face-up; mismatches hide again.",
      "Match every pair in minimum flips."
    ],
    "howToPlay": "Controls: Click or Tap cards to flip and memorize positions.",
    "image": "assets/images/memory-cards.svg",
    "fallbackImage": "assets/images/memory-cards.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/puzzle/memory-cards/index.html"
  },
  {
    "id": "flappy",
    "number": 155,
    "title": "Flappy Pipes Classic",
    "category": "Arcade",
    "difficulty": "Beginner",
    "mechanics": [
      "Impulse Gravity Loop",
      "Pipe Pool Recycling",
      "High-Score Storage"
    ],
    "description": "A stripped-down, ultra-clean Flappy Bird clone built specifically for rapid 2D physics study and score chasing.",
    "rules": [
      "Tap to flap upward against constant gravity.",
      "Pass through vertical pipe openings for 1 point each.",
      "Any pipe or ground contact ends the attempt."
    ],
    "howToPlay": "Controls: Spacebar, Up Arrow, or Click/Tap to flap.",
    "image": "assets/images/flappy.svg",
    "fallbackImage": "assets/images/flappy.svg",
    "prototypeUrl": "https://sausi-7.github.io/games/games/arcade/flappy/index.html"
  }
];
