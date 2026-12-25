// Expanded Classical Opening Lab Database (16 Repertoires) + Opening Book Builder
// Automatically feeds both the Opening Lab UI and the AI's Grandmaster Opening Book!

export const OPENING_LAB = [
  {
    id: 'italian',
    name: 'Italian Game',
    eco: 'C50',
    plan: 'Develop lightning fast, aim directly at f7, castle early, and strike the center with c3 + d4.',
    color: 'w',
    moves: [
      { uci: 'e2e4', note: 'Claim the center and open lines for Bf1 and Qd1.' },
      { uci: 'e7e5', note: 'Black mirrors, contesting d4 and f4.' },
      { uci: 'g1f3', note: 'Develop with tempo by attacking Black\'s e5 pawn.' },
      { uci: 'b8c6', note: 'Natural development defending e5.' },
      { uci: 'f1c4', note: 'The Italian Bishop targets f7 — the Achilles\' heel of Black\'s camp!' },
      { uci: 'f8c5', note: 'Black enters the Giuoco Piano ("Quiet Game") with active harmony.' },
      { uci: 'c2c3', note: 'Prepares a monster pawn center with d4 while creating a retreat square for the bishop.' },
      { uci: 'g8f6', note: 'Black develops and attacks e4.' },
      { uci: 'd2d4', note: 'Strike the center before Black castles to seize space and initiative.' },
      { uci: 'e5d4', note: 'Black relieves central tension.' },
      { uci: 'c3d4', note: 'Classical two-pawn center attacking Black\'s bishop with tempo!' }
    ]
  },
  {
    id: 'ruy-lopez',
    name: 'Ruy Lopez (Spanish)',
    eco: 'C60',
    plan: 'Build deep, long-term pressure against the knight defending e5, aiming for total central mastery.',
    color: 'w',
    moves: [
      { uci: 'e2e4', note: 'Open the center cleanly.' },
      { uci: 'e7e5', note: 'Classical central reply.' },
      { uci: 'g1f3', note: 'Attack e5 immediately.' },
      { uci: 'b8c6', note: 'Defend e5 with development.' },
      { uci: 'f1b5', note: 'The Spanish Torture: indirectly threaten e5 by targeting its defender on c6!' },
      { uci: 'a7a6', note: 'Morphy Defense — asks the bishop a question.' },
      { uci: 'b5a4', note: 'Maintain the diagonal pin pressure without trading needlessly.' },
      { uci: 'g8f6', note: 'Counter-attacks e4.' },
      { uci: 'e1g1', note: 'Castle first! King safety beats greedy pawn grabs.' },
      { uci: 'f8e7', note: 'Prepares Black\'s kingside castling.' },
      { uci: 'f1e1', note: 'Rook protects e4 so White truly threatens Bxc6 followed by Nxe5!' }
    ]
  },
  {
    id: 'scotch',
    name: 'Scotch Game',
    eco: 'C45',
    plan: 'Blast open the center on move 3 to unleash rapid piece activity and open bishop diagonals.',
    color: 'w',
    moves: [
      { uci: 'e2e4', note: 'Claim central space.' },
      { uci: 'e7e5', note: 'Symmetrical reply.' },
      { uci: 'g1f3', note: 'Develop attacking e5.' },
      { uci: 'b8c6', note: 'Defend e5.' },
      { uci: 'd2d4', note: 'Immediate central challenge! Forces open lines.' },
      { uci: 'e5d4', note: 'Best reply — Black takes to avoid falling cramped.' },
      { uci: 'f3d4', note: 'Strong centralized knight with open diagonals for both bishops.' },
      { uci: 'g8f6', note: 'Attacks e4.' },
      { uci: 'b1c3', note: 'Supports e4 and completes knight development.' }
    ]
  },
  {
    id: 'four-knights',
    name: 'Four Knights Game',
    eco: 'C47',
    plan: 'Ultra-clean development following every textbook opening principle before choosing a central break.',
    color: 'w',
    moves: [
      { uci: 'e2e4', note: 'Open center.' },
      { uci: 'e7e5', note: 'Mirrored reply.' },
      { uci: 'g1f3', note: 'Attack e5.' },
      { uci: 'b8c6', note: 'Defend e5.' },
      { uci: 'b1c3', note: 'Develop both knights first!' },
      { uci: 'g8f6', note: 'Classical Four Knights symmetry.' },
      { uci: 'f1b5', note: 'Spanish Four Knights — adds subtle pin pressure.' },
      { uci: 'f8b4', note: 'Double Ruy Lopez — both sides ready to castle.' },
      { uci: 'e1g1', note: 'King tucked safely!' },
      { uci: 'e8g8', note: 'Balanced, rock-solid middlegame ahead.' }
    ]
  },
  {
    id: 'petrov',
    name: 'Petrov Defense',
    eco: 'C42',
    plan: 'Counter-attack e4 immediately instead of defending e5 — a favorite draw-busting & solid grandmaster shield.',
    color: 'b',
    moves: [
      { uci: 'e2e4', note: 'White claims the center.' },
      { uci: 'e7e5', note: 'Black mirrors.' },
      { uci: 'g1f3', note: 'White hits e5.' },
      { uci: 'g8f6', note: 'The Petrov counter-attack: hit e4 right back!' },
      { uci: 'f3e5', note: 'White grabs e5.' },
      { uci: 'd7d6', note: 'CRITICAL: kick the knight FIRST (never Nxe4 yet due to Qe2!).' },
      { uci: 'e5f3', note: 'Knight retreats.' },
      { uci: 'f6e4', note: 'Black recovers the pawn cleanly with easy equality.' }
    ]
  },
  {
    id: 'kings-gambit',
    name: 'King\'s Gambit',
    eco: 'C30',
    plan: 'Romantic-era fire! Sacrifice the f4 pawn to rip open the f-file and swarm Black\'s king before it castles.',
    color: 'w',
    moves: [
      { uci: 'e2e4', note: 'Seize the center.' },
      { uci: 'e7e5', note: 'Classical reply.' },
      { uci: 'f2f4', note: 'The Gambit! Offer f4 to deflect Black\'s central e5 pawn.' },
      { uci: 'e5f4', note: 'Accepted.' },
      { uci: 'g1f3', note: 'Stops ...Qh4+ and develops with attacking energy.' },
      { uci: 'd7d5', note: 'Modern counter-strike in the center.' },
      { uci: 'e4d5', note: 'Open lines everywhere for a blazing tactical battle!' }
    ]
  },
  {
    id: 'vienna',
    name: 'Vienna Game',
    eco: 'C25',
    plan: 'Flexible 2.Nc3 supporting e4, setting up aggressive f4 setups or quiet positional squeezes.',
    color: 'w',
    moves: [
      { uci: 'e2e4', note: 'Open the king pawn.' },
      { uci: 'e7e5', note: 'Symmetric reply.' },
      { uci: 'b1c3', note: 'Guards e4 and keeps the f-pawn free to push!' },
      { uci: 'g8f6', note: 'Natural development.' },
      { uci: 'f2f4', note: 'Vienna Gambit! Attacks e5 fiercely.' },
      { uci: 'd7d5', note: 'Best reply — Black fights straight for the center.' },
      { uci: 'f4e5', note: 'White gains space and central activity.' },
      { uci: 'f6e4', note: 'Sharp central knight tension.' }
    ]
  },
  {
    id: 'sicilian',
    name: 'Sicilian Defense',
    eco: 'B20',
    plan: 'Black\'s sharpest weapon vs 1.e4 — trade a wing pawn (c) for White\'s center pawn (d) to seize counterplay.',
    color: 'b',
    moves: [
      { uci: 'e2e4', note: 'White claims the center.' },
      { uci: 'c7c5', note: 'Asymmetric fight! Denies White an easy d4 + e4 pair.' },
      { uci: 'g1f3', note: 'Prepares Open Sicilian.' },
      { uci: 'd7d6', note: 'Controls e5 and opens c8 bishop.' },
      { uci: 'd2d4', note: 'Open Sicilian!' },
      { uci: 'c5d4', note: 'Trade flank c-pawn for central d-pawn!' },
      { uci: 'f3d4', note: 'White centralizes knight.' },
      { uci: 'g8f6', note: 'Develops hitting e4.' },
      { uci: 'b1c3', note: 'Defends e4.' },
      { uci: 'a7a6', note: 'The legendary Sicilian Najdorf! Controls b5 forever.' }
    ]
  },
  {
    id: 'french',
    name: 'French Defense',
    eco: 'C00',
    plan: 'Build a rock-solid d5 outpost backed by e6, then undermine White\'s center with ...c5 and ...Nc6.',
    color: 'b',
    moves: [
      { uci: 'e2e4', note: 'White grabs central space.' },
      { uci: 'e7e6', note: 'Prepares a supported ...d5 challenge.' },
      { uci: 'd2d4', note: 'Full classical center.' },
      { uci: 'd7d5', note: 'Immediately challenges e4!' },
      { uci: 'e4e5', note: 'Advance Variation — grabs space and fixes a pawn chain.' },
      { uci: 'c7c5', note: 'Strike straight at the base of White\'s pawn chain (d4)!' },
      { uci: 'c2c3', note: 'Reinforces d4.' },
      { uci: 'b8c6', note: 'More pressure on d4!' },
      { uci: 'g1f3', note: 'Defends d4 again.' },
      { uci: 'd8b6', note: 'Piles onto both d4 and b2 simultaneously.' }
    ]
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann Defense',
    eco: 'B10',
    plan: 'Like the French, but keeps Black\'s light-squared bishop FREE outside the pawn chain before playing ...e6!',
    color: 'b',
    moves: [
      { uci: 'e2e4', note: 'White opens e4.' },
      { uci: 'c7c6', note: 'Prepares ...d5 without blocking the c8 bishop.' },
      { uci: 'd2d4', note: 'White builds the ideal center.' },
      { uci: 'd7d5', note: 'Challenges e4 directly.' },
      { uci: 'e4e5', note: 'Advance Variation.' },
      { uci: 'c8f5', note: 'Key Caro-Kann win: bishop gets OUTSIDE before ...e6!' },
      { uci: 'g1f3', note: 'Calm development.' },
      { uci: 'e7e6', note: 'Rock-solid dark-square triangle.' }
    ]
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian Defense',
    eco: 'B01',
    plan: 'Force immediate central contact on move 1 to eliminate White\'s e4 pawn early.',
    color: 'b',
    moves: [
      { uci: 'e2e4', note: 'White pushes e4.' },
      { uci: 'd7d5', note: 'Immediate central challenge!' },
      { uci: 'e4d5', note: 'White accepts.' },
      { uci: 'd8d5', note: 'Black recaptures directly (or plays ...Nf6).' },
      { uci: 'b1c3', note: 'Develops with tempo hitting the queen.' },
      { uci: 'd5a5', note: 'Safe classical queen retreat pinning c3 indirectly.' },
      { uci: 'd2d4', note: 'Claims strong central presence.' },
      { uci: 'c7c6', note: 'Opens a retreat hatch on c7 for the queen.' }
    ]
  },
  {
    id: 'queens-gambit',
    name: 'Queen\'s Gambit',
    eco: 'D06',
    plan: 'Use the c4 flank pawn to lure Black\'s d5 pawn away from the center, gaining massive central control.',
    color: 'w',
    moves: [
      { uci: 'd2d4', note: 'Stake a protected claim in the center.' },
      { uci: 'd7d5', note: 'Black clamps down symmetrically.' },
      { uci: 'c2c4', note: 'The Gambit! Offer a flank pawn to deflect Black\'s central d5 pawn.' },
      { uci: 'e7e6', note: 'Queen\'s Gambit Declined — solid fortress keeping d5 alive.' },
      { uci: 'b1c3', note: 'Develop and pile pressure onto d5.' },
      { uci: 'g8f6', note: 'Black develops naturally and reinforces d5.' },
      { uci: 'c1g5', note: 'Pin the f6 knight to intensify pressure on the center!' },
      { uci: 'f8e7', note: 'Unpins calmly and prepares castling.' },
      { uci: 'e2e3', note: 'Solid support for d4 and opens the f1 bishop.' }
    ]
  },
  {
    id: 'slav',
    name: 'Slav Defense',
    eco: 'D10',
    plan: 'Defend d5 solidly with c6 so Black\'s light-squared bishop stays active and free!',
    color: 'b',
    moves: [
      { uci: 'd2d4', note: 'Classical queen pawn opening.' },
      { uci: 'd7d5', note: 'Matches in the center.' },
      { uci: 'c2c4', note: 'Queen\'s Gambit!' },
      { uci: 'c7c6', note: 'Slav Defense — defends d5 while keeping c8 bishop unblocked!' },
      { uci: 'g1f3', note: 'Develops controlling e5.' },
      { uci: 'g8f6', note: 'Mirrors development.' },
      { uci: 'b1c3', note: 'Pressures d5 further.' },
      { uci: 'd5c4', note: 'Modern Slav — Black grabs c4 threatening ...b5!' }
    ]
  },
  {
    id: 'london',
    name: 'London System',
    eco: 'D02',
    plan: 'Ultra-solid universal pyramid setup (d4, Bf4, e3, c3, Nf3) ideal for mastering positional harmony.',
    color: 'w',
    moves: [
      { uci: 'd2d4', note: 'Anchor the center on the dark squares.' },
      { uci: 'd7d5', note: 'Black answers symmetrically.' },
      { uci: 'c1f4', note: 'Get the dark-squared bishop OUTSIDE the pawn chain before playing e3!' },
      { uci: 'g8f6', note: 'Healthy knight development.' },
      { uci: 'e2e3', note: 'Build the rock-solid London triangle.' },
      { uci: 'e7e6', note: 'Black prepares ...Bd6 and ...c5.' },
      { uci: 'g1f3', note: 'Controls e5 — preparing an eventual Ne5 outpost!' },
      { uci: 'c7c5', note: 'Black fights back for central space.' },
      { uci: 'c2c3', note: 'Completes the bulletproof pyramid defending d4 forever.' }
    ]
  },
  {
    id: 'kings-indian',
    name: 'King\'s Indian Defense',
    eco: 'E60',
    plan: 'Hypermodern warfare: invite White to build a giant center, castle safely, then blow it up with ...e5 or ...c5!',
    color: 'b',
    moves: [
      { uci: 'd2d4', note: 'White stakes a strong central claim.' },
      { uci: 'g8f6', note: 'Flexible — prevents e4 temporarily.' },
      { uci: 'c2c4', note: 'White expands further.' },
      { uci: 'g7g6', note: 'Prepares to fianchetto the monster dark-squared bishop on g7.' },
      { uci: 'b1c3', note: 'White dominates the center.' },
      { uci: 'f8g7', note: 'Sniper bishop aiming diagonally straight through the entire board!' },
      { uci: 'e2e4', note: 'White accepts the invitation to build a big center.' },
      { uci: 'd7d6', note: 'Prepares ...e5 counter-strike after castling.' },
      { uci: 'g1f3', note: 'Rapid development.' },
      { uci: 'e8g8', note: 'King safe! Now Black prepares ...e5 to unleash a fierce kingside storm.' }
    ]
  },
  {
    id: 'nimzo-indian',
    name: 'Nimzo-Indian Defense',
    eco: 'E20',
    plan: 'Control e4 with pieces instead of pawns! Pin c3 immediately to double White\'s pawns and seize dark squares.',
    color: 'b',
    moves: [
      { uci: 'd2d4', note: 'White plays d4.' },
      { uci: 'g8f6', note: 'Prevents e4 immediately.' },
      { uci: 'c2c4', note: 'Grabs queenside space.' },
      { uci: 'e7e6', note: 'Opens the dark-squared bishop.' },
      { uci: 'b1c3', note: 'Prepares e4.' },
      { uci: 'f8b4', note: 'The Nimzo-Indian! Pins c3 directly to stop e4!' },
      { uci: 'e2e3', note: 'Rubinstein Variation — solid development.' },
      { uci: 'e8g8', note: 'Castle early and keep maximum flexibility.' }
    ]
  }
];
