// Curated collection of 36 iconic, locally playable 2D games
window.GAMES_DATA = [
  {
    id: "pacman",
    number: 1,
    title: "Pac-Man",
    category: "Arcade",
    difficulty: "Beginner",
    mechanics: ["Tile Maze Navigation", "Ghost Scatter/Chase AI", "Power Pellet Timer"],
    description: "The iconic 1980 arcade maze chase: gobble every pellet in the labyrinth while outmaneuvering four pursuing ghosts.",
    rules: [
      "Clear each stage by eating every pellet and power pellet in the maze.",
      "Power pellets temporarily turn all ghosts vulnerable so you can chomp them for combo points.",
      "Getting caught by a non-vulnerable ghost costs one life."
    ],
    howToPlay: "Controls: Arrow Keys, WASD, or swipe. Buffer turns slightly ahead of corners and use side tunnels to shake off Blinky and Pinky.",
    image: "assets/images/pacman.svg",
    fallbackImage: "assets/images/pacman.svg",
    prototypeUrl: "games/pacman/index.html"
  },
  {
    id: "tetris",
    number: 2,
    title: "Tetris",
    category: "Puzzle",
    difficulty: "Beginner",
    mechanics: ["7-Bag Randomizer", "Wall-Kick Rotation", "Ghost Drop & Hold Piece"],
    description: "The legendary falling-tetromino puzzle game featuring a 7-bag generator, ghost landing guide, Hold slot, and hard drops.",
    rules: [
      "Rotate and place falling 4-block tetrominoes to fill complete horizontal rows.",
      "Clearing 1 to 4 lines at once awards escalating points and speeds up gravity every 10 lines.",
      "If stacked blocks block the top spawn zone, the game ends."
    ],
    howToPlay: "Controls: Left/Right move, Up/W rotate, Down soft drop, Space hard drop, C hold piece, P pause. Save the I-piece in Hold for 4-line Tetrises.",
    image: "assets/images/tetris.svg",
    fallbackImage: "assets/images/tetris.svg",
    prototypeUrl: "games/tetris/index.html"
  },
  {
    id: "space-invaders",
    number: 3,
    title: "Space Invaders",
    category: "Arcade",
    difficulty: "Beginner",
    mechanics: ["Marching Formation", "Destructible Shields", "Dynamic Tempo Scaling"],
    description: "Defend Earth against rows of descending alien invaders using destructible pixel bunkers and precision laser shots.",
    rules: [
      "Destroy all 50 invaders in the formation to advance to the next wave.",
      "Remaining invaders accelerate as their numbers shrink.",
      "Protect your three lives and stop the aliens before they reach ground level."
    ],
    howToPlay: "Controls: Arrow Keys, A/D, or mouse to move; Space or Click to fire. Shoot the mystery UFO across the top for 100 bonus points.",
    image: "assets/images/space-invaders.svg",
    fallbackImage: "assets/images/space-invaders.svg",
    prototypeUrl: "games/space-invaders/index.html"
  },
  {
    id: "2048",
    number: 4,
    title: "2048",
    category: "Puzzle",
    difficulty: "Beginner",
    mechanics: ["4x4 Grid Merging", "Undo History", "Deadlock Detection"],
    description: "Slide numbered tiles across a 4x4 grid to combine matching powers of two until you forge the 2048 tile.",
    rules: [
      "Each move slides all tiles as far as possible in one direction.",
      "Touching tiles of equal value merge into their sum (2+2=4 up to 2048+).",
      "A new 2 or 4 spawns after every valid move; running out of merges ends the run."
    ],
    howToPlay: "Controls: Arrow Keys, WASD, or swipe (plus Undo button). Anchor your largest tile in one corner and build descending chains toward it.",
    image: "assets/images/2048.svg",
    fallbackImage: "assets/images/2048.svg",
    prototypeUrl: "games/2048/index.html"
  },
  {
    id: "snake",
    number: 5,
    title: "Snake",
    category: "Arcade",
    difficulty: "Beginner",
    mechanics: ["Buffered Input Queue", "Grid Growth", "Solid & Wrap Modes"],
    description: "Guide an ever-growing snake across a crisp grid to collect apples without colliding with walls or your own tail.",
    rules: [
      "Eating an apple adds 10 points and extends your snake by one segment.",
      "Speed gradually increases as your score climbs.",
      "Switch between classic Solid Walls and Wrap Walls in the top bar."
    ],
    howToPlay: "Controls: Arrow Keys, WASD, or swipe. Plan wide loops around the board so you never trap your head inside your own coils.",
    image: "assets/images/snake.svg",
    fallbackImage: "assets/images/snake.svg",
    prototypeUrl: "games/snake/index.html"
  },
  {
    id: "flappy-bird",
    number: 6,
    title: "Flappy Bird",
    category: "Arcade",
    difficulty: "Intermediate",
    mechanics: ["Tap Impulse Gravity", "Procedural Pipe Gaps", "Medal Tiers"],
    description: "A crisp, responsive take on the viral one-button flyer: time every tap to thread narrow gaps between green pipes.",
    rules: [
      "Gravity pulls the bird down continuously; each flap gives a fixed upward boost.",
      "Clearing each pipe pair scores 1 point and unlocks Bronze, Silver, or Gold medals.",
      "Touching any pipe or the ground ends the run immediately."
    ],
    howToPlay: "Controls: Space, Up Arrow, W, or Click/Tap to flap. Use short, rhythmic taps just beneath the middle of each upcoming gap.",
    image: "assets/images/flappy-bird.svg",
    fallbackImage: "assets/images/flappy-bird.svg",
    prototypeUrl: "games/flappy-bird/index.html"
  },
  {
    id: "dino-run",
    number: 7,
    title: "Chrome Dino Run",
    category: "Platformer",
    difficulty: "Beginner",
    mechanics: ["Variable Jump Gravity", "Ducking Hitbox", "Day/Night Cycle"],
    description: "The beloved offline desert runner: leap over cacti clusters, fast-fall, and duck under swooping pterodactyls as speed ramps up.",
    rules: [
      "Distance ticks up continuously as your running speed accelerates.",
      "Ducking mid-air drops you rapidly back to the sand; ducking on ground clears low flyers.",
      "Any collision with a cactus or pterodactyl ends the run."
    ],
    howToPlay: "Controls: Space or Up Arrow (or Click) to jump; Down Arrow or S to duck and fast-fall.",
    image: "assets/images/dino-run.svg",
    fallbackImage: "assets/images/dino-run.svg",
    prototypeUrl: "games/dino-run/index.html"
  },
  {
    id: "breakout",
    number: 8,
    title: "Breakout",
    category: "Arcade",
    difficulty: "Beginner",
    mechanics: ["Angle Deflection", "Multi-Hit Bricks", "Wide & Multi-Ball Drops"],
    description: "Bounce a fast-moving ball off your paddle to shatter rows of bricks and catch falling Wide Paddle and x3 Multi-Ball power-ups.",
    rules: [
      "Break all bricks on the board to advance to the next level.",
      "Where the ball strikes your paddle determines its rebound angle.",
      "Letting all active balls fall past the bottom costs one life."
    ],
    howToPlay: "Controls: Mouse pointer or A/D / Left/Right arrows to steer; Space or Click to launch the ball.",
    image: "assets/images/breakout.svg",
    fallbackImage: "assets/images/breakout.svg",
    prototypeUrl: "games/breakout/index.html"
  },
  {
    id: "minesweeper",
    number: 9,
    title: "Minesweeper",
    category: "Puzzle",
    difficulty: "Intermediate",
    mechanics: ["Flood-Fill Reveal", "Safe First Click", "3 Board Presets"],
    description: "Uncover every safe square on a hidden minefield using numerical neighbor clues and careful flagging.",
    rules: [
      "Your first click is always guaranteed safe and opens a clear region.",
      "Each revealed number tells you how many mines touch that tile (horizontally, vertically, or diagonally).",
      "Reveal all non-mine tiles to win; clicking a mine ends the round."
    ],
    howToPlay: "Controls: Left Click to reveal; Right Click (or toggle Flag Mode) to mark suspected mines. Choose Easy, Medium, or Hard boards.",
    image: "assets/images/minesweeper.svg",
    fallbackImage: "assets/images/minesweeper.svg",
    prototypeUrl: "games/minesweeper/index.html"
  },
  {
    id: "chess",
    number: 10,
    title: "Chess",
    category: "Board & Card",
    difficulty: "Advanced",
    mechanics: ["Full Legal Rules", "Alpha-Beta AI", "Castling & En Passant"],
    description: "Classic 8x8 strategy with complete rules—castling, en passant, pawn promotion, and checkmate—playable against AI or locally.",
    rules: [
      "Play White against an alpha-beta search AI or switch to 2 Players for local matches.",
      "Click a piece to highlight every legal move and capture square.",
      "Deliver checkmate to the opponent's king to win."
    ],
    howToPlay: "Controls: Click a piece to select it, then click any highlighted destination square. Use the top selector to switch between vs AI and 2 Players.",
    image: "assets/images/chess.svg",
    fallbackImage: "assets/images/chess.svg",
    prototypeUrl: "games/chess/index.html"
  },
  {
    id: "asteroids",
    number: 11,
    title: "Asteroids",
    category: "Arcade",
    difficulty: "Intermediate",
    mechanics: ["Inertia Thrust Physics", "Screen Wrap-Around", "Splitting Rocks"],
    description: "Pilot a vector starfighter through a drifting asteroid belt, blasting large boulders into faster medium and small fragments.",
    rules: [
      "Large asteroids split into two medium rocks, which split into two small rocks.",
      "Both your ship and asteroids wrap seamlessly across opposite screen edges.",
      "Clear all asteroids in the sector to advance to the next wave."
    ],
    howToPlay: "Controls: Left/Right (A/D) rotate, Up (W) thrust, Space fire, Shift for emergency hyperspace jump.",
    image: "assets/images/asteroids.svg",
    fallbackImage: "assets/images/asteroids.svg",
    prototypeUrl: "games/asteroids/index.html"
  },
  {
    id: "frogger",
    number: 12,
    title: "Frogger",
    category: "Arcade",
    difficulty: "Intermediate",
    mechanics: ["Lane Traffic", "Moving River Logs", "5 Home Bays"],
    description: "Guide your frog safely across four lanes of speeding traffic and ride floating river logs into all five home bays.",
    rules: [
      "Each forward hop earns 10 points; filling a home bay awards 100 points.",
      "On the river, you must ride logs—landing in open water costs a life.",
      "Fill all five bays to advance to a faster level."
    ],
    howToPlay: "Controls: Arrow Keys or WASD to hop one lane at a time. Watch river log speeds before leaping off the median.",
    image: "assets/images/frogger.svg",
    fallbackImage: "assets/images/frogger.svg",
    prototypeUrl: "games/frogger/index.html"
  },
  {
    id: "doodle-jump",
    number: 13,
    title: "Doodle Jump",
    category: "Platformer",
    difficulty: "Beginner",
    mechanics: ["Endless Vertical Camera", "Spring Boosts", "Screen-Edge Wrap"],
    description: "Bounce endlessly upward from platform to platform, hitting springs for mega-boosts while avoiding fragile crumbling ledges.",
    rules: [
      "Your character automatically bounces whenever landing on top of a solid or moving platform.",
      "Brown platforms shatter on contact; spring pads launch you high upward.",
      "Falling below the bottom of the screen ends the climb."
    ],
    howToPlay: "Controls: Left/Right Arrow Keys, A/D, or move pointer to steer mid-air. Wrap around the left/right edges to reach distant platforms.",
    image: "assets/images/doodle-jump.svg",
    fallbackImage: "assets/images/doodle-jump.svg",
    prototypeUrl: "games/doodle-jump/index.html"
  },
  {
    id: "geometry-dash",
    number: 14,
    title: "Geometry Dash",
    category: "Platformer",
    difficulty: "Advanced",
    mechanics: ["Auto-Scroll Precision", "Launch Pads", "Attempt Counter"],
    description: "A rhythm-driven one-button obstacle course packed with spikes, stepped platforms, and yellow launch pads.",
    rules: [
      "Your cube sprints forward automatically toward 100% completion.",
      "Touching any spike or slamming into the side of a block restarts the attempt.",
      "Hold jump to chain consecutive leaps across block stairs."
    ],
    howToPlay: "Controls: Space, Up Arrow, W, or hold Click/Touch to jump. Watch the top progress bar and memorize tricky spike triplets.",
    image: "assets/images/geometry-dash.svg",
    fallbackImage: "assets/images/geometry-dash.svg",
    prototypeUrl: "games/geometry-dash/index.html"
  },
  {
    id: "sudoku",
    number: 15,
    title: "Sudoku",
    category: "Puzzle",
    difficulty: "Intermediate",
    mechanics: ["Procedural 9x9 Generation", "Conflict Highlighting", "Built-In Hints"],
    description: "Fill every row, column, and 3x3 box with the digits 1 through 9 without repeating a number.",
    rules: [
      "Each row, column, and 3x3 subgrid must contain the digits 1–9 exactly once.",
      "Conflicting entries highlight immediately in soft terracotta so you can spot mistakes.",
      "Switch between Easy, Medium, and Hard puzzle presets anytime."
    ],
    howToPlay: "Controls: Click any blank square, then press 1–9 (or use the on-screen number pad). Press Backspace or Clear to erase.",
    image: "assets/images/sudoku.svg",
    fallbackImage: "assets/images/sudoku.svg",
    prototypeUrl: "games/sudoku/index.html"
  },
  {
    id: "wordle",
    number: 16,
    title: "Wordle",
    category: "Word & Quiz",
    difficulty: "Beginner",
    mechanics: ["5-Letter Deduction", "Color-Coded Hints", "Win Streak Tracker"],
    description: "Uncover the hidden 5-letter word in six guesses using green and amber tile clues.",
    rules: [
      "Green means the letter is in the word and in the exact right spot.",
      "Amber means the letter is in the word but in a different position.",
      "Gray means the letter does not appear in the target word."
    ],
    howToPlay: "Controls: Type letters on your physical keyboard or click the on-screen QWERTY keys; press Enter to submit and Backspace to edit.",
    image: "assets/images/wordle.svg",
    fallbackImage: "assets/images/wordle.svg",
    prototypeUrl: "games/wordle/index.html"
  },
  {
    id: "connect-four",
    number: 17,
    title: "Connect Four",
    category: "Board & Card",
    difficulty: "Beginner",
    mechanics: ["Gravity Column Drop", "Minimax Depth-4 AI", "2P Local Mode"],
    description: "Drop colored discs into a 7x6 vertical rack to form a horizontal, vertical, or diagonal line of four.",
    rules: [
      "Players alternate dropping one disc into any non-full column.",
      "Discs fall to the lowest unoccupied slot in that column.",
      "The first player to connect four discs in a row wins."
    ],
    howToPlay: "Controls: Click any column or press keys 1–7 to drop a disc. Control the center column early to build dual threats.",
    image: "assets/images/connect-four.svg",
    fallbackImage: "assets/images/connect-four.svg",
    prototypeUrl: "games/connect-four/index.html"
  },
  {
    id: "tower-defense",
    number: 18,
    title: "Tower Defense",
    category: "Strategy & Shooter",
    difficulty: "Intermediate",
    mechanics: ["3 Tower Types", "Splash & Slow Effects", "10-Wave Economy"],
    description: "Build Arrow, Cannon, and Frost towers on tactical pads along a winding road to stop 10 escalating waves of invaders.",
    rules: [
      "Defeating enemies earns gold to place additional towers on open build pads.",
      "Cannon towers deal area splash damage; Frost towers slow nearby enemies.",
      "Survive all 10 waves before losing your 15 base lives."
    ],
    howToPlay: "Controls: Select Arrow ($40), Cannon ($70), or Frost ($55) in the top bar, click a white pad to build, then click Send Wave.",
    image: "assets/images/tower-defense.svg",
    fallbackImage: "assets/images/tower-defense.svg",
    prototypeUrl: "games/tower-defense/index.html"
  },
  {
    id: "horde-survivor",
    number: 19,
    title: "Horde Survivor",
    category: "Strategy & Shooter",
    difficulty: "Intermediate",
    mechanics: ["Auto-Firing Arsenal", "Orbiting Blades", "Level-Up Upgrade Draft"],
    description: "A Vampire Survivors-inspired bullet-heaven arena: kite swarms, scoop up XP gems, and draft powerful weapon upgrades.",
    rules: [
      "Your projectiles and orbiting blades attack automatically so you focus on movement.",
      "Defeated enemies drop XP gems that magnetize toward you when nearby.",
      "Each level-up lets you choose 1 of 3 upgrades to stack your build."
    ],
    howToPlay: "Controls: WASD or Arrow Keys to move. Kite enemies in wide circles, then sweep back through the center to vacuum XP gems.",
    image: "assets/images/horde-survivor.svg",
    fallbackImage: "assets/images/horde-survivor.svg",
    prototypeUrl: "games/horde-survivor/index.html"
  },
  {
    id: "crossy-road",
    number: 20,
    title: "Crossy Road",
    category: "Platformer",
    difficulty: "Beginner",
    mechanics: ["Endless Procedural Lanes", "Train Crossings", "Log Riding"],
    description: "Hop endlessly forward across multi-lane highways, railway crossings with warning lights, and drifting river logs.",
    rules: [
      "Every new step forward increases your distance score.",
      "Watch for red lights on rail tracks before a fast train sweeps across.",
      "Stay ahead of the scrolling camera and avoid traffic and open water."
    ],
    howToPlay: "Controls: Arrow Keys or WASD to hop tile by tile. Don't hesitate too long—the camera pushes steadily forward.",
    image: "assets/images/crossy-road.svg",
    fallbackImage: "assets/images/crossy-road.svg",
    prototypeUrl: "games/crossy-road/index.html"
  },
  {
    id: "super-platformer",
    number: 21,
    title: "Super Platformer",
    category: "Platformer",
    difficulty: "Intermediate",
    mechanics: ["Side-Scrolling Physics", "?-Block Coins", "Stompable Enemies"],
    description: "Run and leap across classic gap-filled stages, bump ?-blocks for coins, stomp patrolling critters, and reach the flagpole.",
    rules: [
      "Jump onto the top of patrolling enemies to stomp them for 100 points.",
      "Bump ?-blocks from underneath to collect hidden bonus coins.",
      "Reach the flagpole at the end of each stage across 2 handcrafted levels."
    ],
    howToPlay: "Controls: A/D or Left/Right to run; Space, W, or Up Arrow to jump.",
    image: "assets/images/super-platformer.svg",
    fallbackImage: "assets/images/super-platformer.svg",
    prototypeUrl: "games/super-platformer/index.html"
  },
  {
    id: "sokoban",
    number: 22,
    title: "Sokoban",
    category: "Puzzle",
    difficulty: "Intermediate",
    mechanics: ["Crate Pushing Logic", "Unlimited Undo", "6 Handcrafted Levels"],
    description: "The classic Japanese warehouse puzzle: push every heavy crate onto its marked target without wedging it into a corner.",
    rules: [
      "You can push one crate forward at a time, never pull or push two at once.",
      "A level is cleared when every crate rests on a target ring.",
      "Use Undo (Z) or Restart (R) freely whenever a crate gets stuck."
    ],
    howToPlay: "Controls: Arrow Keys or WASD to move and push; Z to undo; R to reset the stage.",
    image: "assets/images/sokoban.svg",
    fallbackImage: "assets/images/sokoban.svg",
    prototypeUrl: "games/sokoban/index.html"
  },
  {
    id: "match-3",
    number: 23,
    title: "Match-3 Gems",
    category: "Puzzle",
    difficulty: "Beginner",
    mechanics: ["Adjacent Tile Swap", "Cascade Combos", "Stage Score Targets"],
    description: "Swap adjacent gems on an 8x8 board to form lines of 3 or more and trigger cascading chain reactions.",
    rules: [
      "Only swaps that create at least one horizontal or vertical match of 3+ gems are allowed.",
      "Cascading refills multiply your points per consecutive chain.",
      "Reach the stage target score within 25 moves to advance."
    ],
    howToPlay: "Controls: Click one gem, then click an adjacent gem to swap them.",
    image: "assets/images/match-3.svg",
    fallbackImage: "assets/images/match-3.svg",
    prototypeUrl: "games/match-3/index.html"
  },
  {
    id: "bubble-shooter",
    number: 24,
    title: "Bubble Shooter",
    category: "Puzzle",
    difficulty: "Beginner",
    mechanics: ["Bank-Shot Rebounds", "BFS Cluster Pop", "Floating Avalanche Drop"],
    description: "Aim bank shots off the walls to connect 3 or more matching bubbles and drop entire unanchored clusters below.",
    rules: [
      "Connecting 3+ bubbles of the same color pops the whole cluster.",
      "Any bubbles left disconnected from the top ceiling fall for bonus avalanche points.",
      "Every 6 shots, the ceiling shifts downward; don't let bubbles cross the bottom line."
    ],
    howToPlay: "Controls: Move your mouse or finger to aim the dotted sightline, then Click/Tap to fire.",
    image: "assets/images/bubble-shooter.svg",
    fallbackImage: "assets/images/bubble-shooter.svg",
    prototypeUrl: "games/bubble-shooter/index.html"
  },
  {
    id: "solitaire",
    number: 25,
    title: "Klondike Solitaire",
    category: "Board & Card",
    difficulty: "Intermediate",
    mechanics: ["7-Column Tableau", "Stock & Waste", "Double-Click Foundation"],
    description: "The timeless single-player card game: sort all 52 cards into four ascending suit foundations from Ace to King.",
    rules: [
      "Tableau columns build downward in alternating colors (e.g., red Queen on black King).",
      "Foundations build upward by suit from Ace through King.",
      "Empty tableau columns can only be filled starting with a King."
    ],
    howToPlay: "Controls: Click cards to select and move stacks; double-click an exposed card to send it straight to its foundation.",
    image: "assets/images/solitaire.svg",
    fallbackImage: "assets/images/solitaire.svg",
    prototypeUrl: "games/solitaire/index.html"
  },
  {
    id: "checkers",
    number: 26,
    title: "Checkers",
    category: "Board & Card",
    difficulty: "Beginner",
    mechanics: ["Mandatory Jumps", "Multi-Capture Chains", "King Promotion"],
    description: "Classic 8x8 diagonal draughts with forced captures, multi-jump chains, and crowned Kings against an AI opponent.",
    rules: [
      "Pieces move diagonally forward onto dark squares; Kings move both forward and backward.",
      "If a capture jump is available, it must be taken; chain jumps continue automatically.",
      "Capture all opponent pieces or leave them with no legal moves to win."
    ],
    howToPlay: "Controls: Click your terracotta piece to reveal valid moves, then click a highlighted square.",
    image: "assets/images/checkers.svg",
    fallbackImage: "assets/images/checkers.svg",
    prototypeUrl: "games/checkers/index.html"
  },
  {
    id: "reversi",
    number: 27,
    title: "Reversi (Othello)",
    category: "Board & Card",
    difficulty: "Intermediate",
    mechanics: ["Line Flanking Flips", "Corner-Weighted AI", "Live Legal Hints"],
    description: "Place discs to outflank and flip your opponent's line of pieces in a tense tactical battle for corners and edges.",
    rules: [
      "Every placement must trap at least one straight line of opponent discs between your new disc and an existing one.",
      "All trapped opponent discs flip to your color immediately.",
      "The player with more discs when the board fills (or neither side can move) wins."
    ],
    howToPlay: "Controls: Click any dotted valid square to place a dark disc. Prioritize corners—they can never be flipped back.",
    image: "assets/images/reversi.svg",
    fallbackImage: "assets/images/reversi.svg",
    prototypeUrl: "games/reversi/index.html"
  },
  {
    id: "battleship",
    number: 28,
    title: "Battleship",
    category: "Board & Card",
    difficulty: "Beginner",
    mechanics: ["10x10 Naval Grid", "5-Ship Fleet", "Hunt & Target AI"],
    description: "Trade salvoes across twin 10x10 naval grids to locate and sink the enemy fleet before the AI sinks yours.",
    rules: [
      "Both fleets contain 5 hidden ships of lengths 5, 4, 3, 3, and 2.",
      "Hits mark in terracotta (X); misses mark in slate (•).",
      "Sink all 5 enemy ships first to claim naval victory."
    ],
    howToPlay: "Controls: Click any square on the right-hand Enemy Waters grid to fire a shot.",
    image: "assets/images/battleship.svg",
    fallbackImage: "assets/images/battleship.svg",
    prototypeUrl: "games/battleship/index.html"
  },
  {
    id: "pong",
    number: 29,
    title: "Pong",
    category: "Sports & Racing",
    difficulty: "Beginner",
    mechanics: ["Spin Deflection", "AI & 2-Player Modes", "First to 7"],
    description: "The original 1972 table-tennis arcade classic: rally a speeding ball past your opponent's paddle to 7 points.",
    rules: [
      "Each rally accelerates the ball slightly on every paddle return.",
      "Hitting near the edges of your paddle sends the ball back at steeper angles.",
      "First side to score 7 points wins the match."
    ],
    howToPlay: "Controls: W/S, Up/Down, or Mouse in vs AI mode; W/S (Left) and Up/Down (Right) in 2-Player mode.",
    image: "assets/images/pong.svg",
    fallbackImage: "assets/images/pong.svg",
    prototypeUrl: "games/pong/index.html"
  },
  {
    id: "air-hockey",
    number: 30,
    title: "Air Hockey",
    category: "Sports & Racing",
    difficulty: "Beginner",
    mechanics: ["2D Elastic Impulse", "Friction Glide", "AI Goalie Striker"],
    description: "Fast-paced tabletop air hockey: sweep your striker across the rink to hammer the puck into the AI's goal.",
    rules: [
      "Strike the puck at speed to transfer momentum into rapid bank shots.",
      "Your mallet stays within your half of the rink.",
      "First player to 7 goals wins the match."
    ],
    howToPlay: "Controls: Move your mouse or finger across the left side of the rink to block and smash the puck.",
    image: "assets/images/air-hockey.svg",
    fallbackImage: "assets/images/air-hockey.svg",
    prototypeUrl: "games/air-hockey/index.html"
  },
  {
    id: "top-down-racer",
    number: 31,
    title: "Grand Prix Drift",
    category: "Sports & Racing",
    difficulty: "Intermediate",
    mechanics: ["Tarmac vs Grass Grip", "3-Lap Time Trial", "AI Rival Cars"],
    description: "Take tight apexes around a top-down Grand Prix oval circuit while managing momentum and racing two AI rivals over 3 laps.",
    rules: [
      "Running off the asphalt onto grass cuts your top speed significantly.",
      "Pass the far side checkpoint and cross the checkered line to log each lap.",
      "Complete 3 laps in the fastest time to set a new track record."
    ],
    howToPlay: "Controls: W / Up to accelerate, S / Down to brake/reverse, A/D or Left/Right to steer.",
    image: "assets/images/top-down-racer.svg",
    fallbackImage: "assets/images/top-down-racer.svg",
    prototypeUrl: "games/top-down-racer/index.html"
  },
  {
    id: "missile-command",
    number: 32,
    title: "Missile Command",
    category: "Arcade",
    difficulty: "Intermediate",
    mechanics: ["Lead-Target Interception", "Expanding Blast Radii", "6 Defended Cities"],
    description: "Defend six cities from descending missile barrages by timing anti-ballistic explosions directly in their flight paths.",
    rules: [
      "Interceptors detonate at the point you click, creating a lingering blast circle.",
      "Any incoming warhead touching an expanding blast is destroyed and triggers chain blasts.",
      "Survive each wave; losing all 6 cities ends the defense."
    ],
    howToPlay: "Controls: Click or Tap ahead of falling missiles to lead your interceptors into their path.",
    image: "assets/images/missile-command.svg",
    fallbackImage: "assets/images/missile-command.svg",
    prototypeUrl: "games/missile-command/index.html"
  },
  {
    id: "lode-runner",
    number: 33,
    title: "Lode Runner",
    category: "Platformer",
    difficulty: "Advanced",
    mechanics: ["Brick Pit Digging", "Regenerating Terrain", "Ladder & Rope Traversal"],
    description: "Collect every gold bar across brick-and-ladder vaults while digging temporary pits to trap pursuing guards.",
    rules: [
      "Grab all gold chests on a stage to open the escape ladder to the top.",
      "Dug brick pits regenerate after 4.5 seconds—lure guards into them safely.",
      "Getting caught by a guard or trapped inside regenerating brick costs a life."
    ],
    howToPlay: "Controls: Arrow Keys / WASD to run and climb; Z / Q to dig left, X / E to dig right.",
    image: "assets/images/lode-runner.svg",
    fallbackImage: "assets/images/lode-runner.svg",
    prototypeUrl: "games/lode-runner/index.html"
  },
  {
    id: "tank-combat",
    number: 34,
    title: "Tank Combat",
    category: "Strategy & Shooter",
    difficulty: "Intermediate",
    mechanics: ["Ricochet Shells", "Cover Walls", "Escalating AI Squads"],
    description: "A tactical top-down tank duel inspired by classic arcade Combat: bounce shells off arena walls to hit entrenched enemy tanks.",
    rules: [
      "Fired shells bounce once off arena borders and cover walls before vanishing.",
      "Clear all enemy tanks on the stage to advance to the next battle.",
      "Avoid enemy ricochets across 3 lives."
    ],
    howToPlay: "Controls: WASD or Arrow Keys to drive; Mouse to aim your turret; Click or Space to fire.",
    image: "assets/images/tank-combat.svg",
    fallbackImage: "assets/images/tank-combat.svg",
    prototypeUrl: "games/tank-combat/index.html"
  },
  {
    id: "alien-shooter",
    number: 35,
    title: "Twin-Stick Alien Shooter",
    category: "Strategy & Shooter",
    difficulty: "Intermediate",
    mechanics: ["360° Mouse Aim", "Dash Cooldown", "Wave Escalation"],
    description: "Strafe, aim freely in 360 degrees, and dash clear of closing alien swarms in a crisp top-down arena shooter.",
    rules: [
      "Hold click to fire rapid plasma bolts toward your cursor.",
      "Press Space to dash out of tight corners (1.4s cooldown).",
      "Waves intensify as your score rises; protect your 100 HP."
    ],
    howToPlay: "Controls: WASD or Arrow Keys to move; Mouse to aim; Hold Click to shoot; Space to dash.",
    image: "assets/images/alien-shooter.svg",
    fallbackImage: "assets/images/alien-shooter.svg",
    prototypeUrl: "games/alien-shooter/index.html"
  },
  {
    id: "sliding-15",
    number: 36,
    title: "15-Puzzle",
    category: "Puzzle",
    difficulty: "Beginner",
    mechanics: ["Solvable Shuffle", "Move & Time Counter", "Click & Keyboard Support"],
    description: "The classic 1874 sliding tile brainteaser: arrange numbered tiles 1 through 15 in ascending order using the single empty slot.",
    rules: [
      "Only tiles directly adjacent to the empty space can slide into it.",
      "Every generated board is guaranteed mathematically solvable.",
      "Tiles turn sage green when resting in their solved home position."
    ],
    howToPlay: "Controls: Click any tile next to the gap, or use Arrow Keys to slide tiles into the gap.",
    image: "assets/images/sliding-15.svg",
    fallbackImage: "assets/images/sliding-15.svg",
    prototypeUrl: "games/sliding-15/index.html"
  }
];
