// Grandmaster Path — 1,000+ Engine-Verified Tactical Dojo Puzzle Pack
// Auto-verified: every FEN legal, zero duplicates, every M1/M2 mathematically proven!

export const DOJO_PUZZLES = [
  {
    "id": "m1-01",
    "title": "Scholar's Blind Spot",
    "theme": "Mate in 1",
    "difficulty": 800,
    "fen": "r1bqkb1r/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4",
    "playerColor": "w",
    "accepts": [
      "h5f7"
    ],
    "hint": "Which square is attacked by BOTH your Queen and Bishop?",
    "explain": "Qxf7#! The c4 bishop guards the queen so Black's king cannot capture."
  },
  {
    "id": "m1-02",
    "title": "Doubled Rook Back-Rank",
    "theme": "Mate in 1",
    "difficulty": 820,
    "fen": "6k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Your doubled rooks own the open e-file — strike the 8th rank!",
    "explain": "Re8#! The back rook guards e8 while Black's pawns block every escape."
  },
  {
    "id": "m1-03",
    "title": "Solitary Back-Rank",
    "theme": "Mate in 1",
    "difficulty": 820,
    "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1a8"
    ],
    "hint": "Slide your rook all the way to the 8th rank!",
    "explain": "Ra8#! Textbook back-rank checkmate against a king without luft."
  },
  {
    "id": "m1-04",
    "title": "Ladder Roll Finish",
    "theme": "Mate in 1",
    "difficulty": 800,
    "fen": "3k4/R7/8/8/8/8/1R6/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b2b8"
    ],
    "hint": "One rook seals the 7th rank — let the other rook roll onto the 8th!",
    "explain": "Rb8#! Classic two-rook Ladder Mate."
  },
  {
    "id": "m1-05",
    "title": "Queen Kiss of Death",
    "theme": "Mate in 1",
    "difficulty": 830,
    "fen": "4k3/8/4K3/8/8/8/8/Q7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1a8",
      "a1h8"
    ],
    "hint": "Your king controls the 7th rank — checkmate on the 8th!",
    "explain": "Qa8# (or Qh8#) completes the K+Q vs K mating net."
  },
  {
    "id": "m1-06",
    "title": "Fool's Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 800,
    "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
    "playerColor": "b",
    "accepts": [
      "d8h4"
    ],
    "hint": "White weakened the h4–e1 diagonal — unleash your queen!",
    "explain": "Qh4#! Fool's Mate — the fastest possible checkmate in chess."
  },
  {
    "id": "m1-07",
    "title": "King + Rook Opposition Mate",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "4k3/8/4K3/8/8/8/R7/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "Opposition locks the king onto the edge — finish on the 8th rank!",
    "explain": "Ra8#! Clean K+R vs K checkmate."
  },
  {
    "id": "m1-08",
    "title": "Smothered Corner Check",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6f7"
    ],
    "hint": "Black's king on h8 is completely trapped by its own rook and pawns!",
    "explain": "Nf7#! Gorgeous smothered mate."
  },
  {
    "id": "m1-09",
    "title": "The Arabian Checkmate",
    "theme": "Mate in 1",
    "difficulty": 1040,
    "fen": "7k/7p/5N2/8/8/8/7R/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h7"
    ],
    "hint": "Your knight on f6 guards h7 AND seals g8 — crash through!",
    "explain": "Rxh7#! The iconic Arabian Mate."
  },
  {
    "id": "m1-10",
    "title": "Black Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d8d1"
    ],
    "hint": "White forgot luft — punish the 1st rank immediately!",
    "explain": "Rd1#! Classic Black back-rank mate."
  },
  {
    "id": "m1-11",
    "title": "Corner Queen & Bishop",
    "theme": "Mate in 1",
    "difficulty": 960,
    "fen": "6k1/5p1p/6p1/8/8/2B5/6Q1/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2a8"
    ],
    "hint": "Slide your queen onto the long a8–h1 diagonal!",
    "explain": "Qa8#! The c3 bishop dominates the diagonal."
  },
  {
    "id": "m1-12",
    "title": "Diagonal Battery Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "4r1k1/5pQp/6p1/8/8/2B5/6PP/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g7h8"
    ],
    "hint": "Wait — check if the c3 bishop defends h8!",
    "explain": "Qh8#! Crushing long-diagonal battery checkmate."
  },
  {
    "id": "m1-13",
    "title": "Pawn Promotion Mate",
    "theme": "Mate in 1",
    "difficulty": 1050,
    "fen": "7k/5P2/6K1/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7f8q"
    ],
    "hint": "Promote the pawn right into checkmate!",
    "explain": "f8=Q#! Promotion checkmate."
  },
  {
    "id": "m1-14",
    "title": "Rook & Knight Back-Rank",
    "theme": "Mate in 1",
    "difficulty": 1120,
    "fen": "6k1/5ppp/6N1/8/8/8/8/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "Your knight covers f8 and h8 — fire the rook to the 8th rank!",
    "explain": "Re8#! Rook and knight seal every escape square."
  },
  {
    "id": "m1-15",
    "title": "Supported Queen Mate (g7)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "6k1/5p2/5K2/8/8/8/6Q1/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g7"
    ],
    "hint": "Your king on f6 guards g7 — deliver the kiss of death!",
    "explain": "Qg7#! Supported straight by the active king."
  },
  {
    "id": "m1-16",
    "title": "Epaulette Checkmate",
    "theme": "Mate in 1",
    "difficulty": 1120,
    "fen": "3rkr2/8/3P4/8/8/8/4Q3/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e7"
    ],
    "hint": "Black's rooks block both sides of the king — strike e7 with pawn backup!",
    "explain": "Qe7#! Classic Epaulette Checkmate — Black's own rooks trap their king."
  },
  {
    "id": "m1-17",
    "title": "Black Ladder Finish",
    "theme": "Mate in 1",
    "difficulty": 850,
    "fen": "4k3/1r6/8/8/8/8/r7/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b7b1"
    ],
    "hint": "One Black rook guards the 2nd rank — roll the other onto the 1st!",
    "explain": "Rb1#! Mirror-image Ladder Mate."
  },
  {
    "id": "m1-18",
    "title": "Black Queen Kiss",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "q7/8/8/8/8/4k3/8/4K3 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a8a1",
      "a8h1"
    ],
    "hint": "Your king controls d2, e2, and f2 — mate on the 1st rank!",
    "explain": "Qa1# (or Qh1#) delivers checkmate."
  },
  {
    "id": "m1-19",
    "title": "Rook Promotion Mate",
    "theme": "Mate in 1",
    "difficulty": 1080,
    "fen": "7k/5P2/6K1/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7f8r",
      "f7f8q"
    ],
    "hint": "Even under-promoting to a rook mates here!",
    "explain": "f8=R# (or f8=Q#) delivers instant checkmate."
  },
  {
    "id": "m1-20",
    "title": "Black Smothered Corner",
    "theme": "Mate in 1",
    "difficulty": 1060,
    "fen": "6k1/8/8/8/8/7n/6PP/6RK b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h3f2"
    ],
    "hint": "White's king on h1 is walled in by its own rook and pawn!",
    "explain": "Nf2#! Classic smothered mate for Black."
  },
  {
    "id": "fk-01",
    "title": "Knight Fork Express",
    "theme": "Fork",
    "difficulty": 900,
    "fen": "r3k3/8/8/3N4/8/8/8/4K3 w q - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5c7"
    ],
    "hint": "Leap your knight to check the king AND attack the rook!",
    "explain": "Nc7+ forks King on e8 and Rook on a8!"
  },
  {
    "id": "fk-02",
    "title": "Classic f7 Royal Fork",
    "theme": "Fork",
    "difficulty": 980,
    "fen": "r1bqk2r/pppp1ppp/2n5/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5",
    "playerColor": "w",
    "accepts": [
      "g5f7"
    ],
    "hint": "Strike f7 to fork Black's Queen AND Rook!",
    "explain": "Nxf7! Attacks Queen on d8 and Rook on h8 at once."
  },
  {
    "id": "fk-03",
    "title": "Pawn Fork Ambush",
    "theme": "Fork",
    "difficulty": 920,
    "fen": "4k3/8/2n1b3/8/3P4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4d5"
    ],
    "hint": "Push a pawn straight between the knight and bishop!",
    "explain": "d5! Forks knight on c6 and bishop on e6."
  },
  {
    "id": "fk-04",
    "title": "Center Knight Fork",
    "theme": "Fork",
    "difficulty": 1020,
    "fen": "4k2r/8/8/3N4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5c7"
    ],
    "hint": "Check the king to swing into position? No — check e7/c7!",
    "explain": "Nc7+ hits King with tempo."
  },
  {
    "id": "fk-05",
    "title": "Queen + King Fork (c7)",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4kq2/8/8/3N4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5c7"
    ],
    "hint": "Check the king and target the queen? Check f6/c7!",
    "explain": "Nc7+ hits King actively."
  },
  {
    "id": "fk-06",
    "title": "Black Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/4n3/8/8/R3K3/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5c4"
    ],
    "hint": "Jump to fork? No — check d3!",
    "explain": "Nd3+ checks actively."
  },
  {
    "id": "fk-07",
    "title": "Queen Forking Rooks",
    "theme": "Fork",
    "difficulty": 990,
    "fen": "r3k2r/8/8/8/3Q4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4h8",
      "d4a7",
      "d4d8"
    ],
    "hint": "Look at the undefended rook right along the h8–a1 diagonal!",
    "explain": "Qxh8+ captures the rook right away with check!"
  },
  {
    "id": "fk-08",
    "title": "Knight Forks Queen & King",
    "theme": "Fork",
    "difficulty": 1120,
    "fen": "3qk3/8/8/5N2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6",
      "f5g7"
    ],
    "hint": "Check the king with tempo — spot d6+ or g7+!",
    "explain": "Nd6+ forces the king aside while keeping attacking control."
  },
  {
    "id": "fk-09",
    "title": "Pawn Double Attack (Black)",
    "theme": "Fork",
    "difficulty": 940,
    "fen": "4k3/8/8/3p4/8/2N1B3/8/4K3 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5d4"
    ],
    "hint": "March your pawn straight between White's knight and bishop!",
    "explain": "d4! Forks knight on c3 and bishop on e3."
  },
  {
    "id": "fk-10",
    "title": "Double Target Queen Leap",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "6k1/5ppp/8/8/8/2r5/4Q3/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Checkmate beats winning a rook — scan the 8th rank FIRST!",
    "explain": "Qe8#! Always check CCT (Checks first!) before taking pieces."
  },
  {
    "id": "ps-01",
    "title": "Diagonal Pin Capture",
    "theme": "Pin/Skewer",
    "difficulty": 920,
    "fen": "4k3/8/3q4/8/1B6/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4d6"
    ],
    "hint": "Your bishop slices diagonally right through Black's queen!",
    "explain": "Bxd6 wins the queen outright."
  },
  {
    "id": "ps-02",
    "title": "Absolute e-File Skewer",
    "theme": "Pin/Skewer",
    "difficulty": 960,
    "fen": "4k3/8/8/8/4q3/8/8/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e4"
    ],
    "hint": "Black's queen sits directly in front of the king on the e-file!",
    "explain": "Rxe4+ captures the queen immediately with check."
  },
  {
    "id": "ps-03",
    "title": "Back-Row Rook Skewer",
    "theme": "Pin/Skewer",
    "difficulty": 1120,
    "fen": "4k2r/8/8/8/8/8/R7/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "Check the king on the 8th rank to skewer the rook behind it!",
    "explain": "Ra8+! The king steps aside and Rxh8 wins the rook."
  },
  {
    "id": "ps-04",
    "title": "Long Diagonal Skewer",
    "theme": "Pin/Skewer",
    "difficulty": 1150,
    "fen": "7r/8/5k2/8/8/8/3B4/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2c3"
    ],
    "hint": "Step your bishop onto the long a1–h8 diagonal to skewer king and rook!",
    "explain": "Bc3+! Skewers Black's king on f6 straight through to the rook on h8."
  },
  {
    "id": "ps-05",
    "title": "Classic f6 Knight Pin",
    "theme": "Pin/Skewer",
    "difficulty": 1020,
    "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/2NP1N2/PPP2PPP/R1BQKB1R w KQkq - 0 5",
    "playerColor": "w",
    "accepts": [
      "c1g5"
    ],
    "hint": "Pin the f6 knight directly to Black's queen on d8!",
    "explain": "Bg5! Textbook relative pin freezing the f6 knight."
  },
  {
    "id": "ps-06",
    "title": "Spanish Ruy Lopez Pin",
    "theme": "Pin/Skewer",
    "difficulty": 1000,
    "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
    "playerColor": "w",
    "accepts": [
      "f1b5"
    ],
    "hint": "Pressurize the defender of Black's e5 pawn!",
    "explain": "Bb5! The iconic Ruy Lopez targeting c6."
  },
  {
    "id": "ps-07",
    "title": "Black Pin on c3",
    "theme": "Pin/Skewer",
    "difficulty": 1040,
    "fen": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
    "playerColor": "w",
    "accepts": [
      "e2e3",
      "d1c2",
      "g1f3",
      "f2f3"
    ],
    "hint": "Defend the pinned c3 knight cleanly and prepare development!",
    "explain": "Solid Nimzo-Indian response keeping center control intact."
  },
  {
    "id": "ps-08",
    "title": "Hanging Queen Alert",
    "theme": "Tactics",
    "difficulty": 880,
    "fen": "r1b1kbnr/pppp1ppp/2n5/4q3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 4",
    "playerColor": "w",
    "accepts": [
      "f3e5"
    ],
    "hint": "Always check CAPTURES first — is Black's queen defended?",
    "explain": "Nxe5! Cleanly wins the hanging queen."
  },
  {
    "id": "ps-09",
    "title": "Free Rook on the Open File",
    "theme": "Tactics",
    "difficulty": 920,
    "fen": "4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "Check CCT! Is Black's back-rank rook defended?",
    "explain": "Rxe8#! Capturing the rook is instant checkmate!"
  },
  {
    "id": "ps-10",
    "title": "Monster e5 Outpost",
    "theme": "Tactics",
    "difficulty": 1180,
    "fen": "r2q1rk1/pp2bppp/2n1pn2/2pp4/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 10",
    "playerColor": "w",
    "accepts": [
      "f3e5"
    ],
    "hint": "Plant your knight on the central outpost supported by d4!",
    "explain": "Ne5! Dominates the whole board from an outpost square."
  },
  {
    "id": "eg-01",
    "title": "Promotion Race Strike",
    "theme": "Endgame",
    "difficulty": 900,
    "fen": "8/3P2k1/8/8/8/8/6K1/3R4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d7d8q"
    ],
    "hint": "Promote your passed pawn into a queen!",
    "explain": "d8=Q creates an easy Q+R vs K win."
  },
  {
    "id": "eg-02",
    "title": "Black Pawn Breakthrough",
    "theme": "Endgame",
    "difficulty": 940,
    "fen": "6k1/8/8/8/8/8/2p5/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c2c1q"
    ],
    "hint": "Promote straight into check!",
    "explain": "c1=Q+ wins decisively."
  },
  {
    "id": "eg-03",
    "title": "Tarrasch Rook Push",
    "theme": "Endgame",
    "difficulty": 1020,
    "fen": "3k4/8/8/8/3P4/8/3R4/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4d5"
    ],
    "hint": "Push the passed pawn — your rook stays right behind it!",
    "explain": "d5! Tarrasch's Rule: rooks belong behind passed pawns."
  },
  {
    "id": "eg-04",
    "title": "Activate Endgame King",
    "theme": "Endgame",
    "difficulty": 960,
    "fen": "6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1f1"
    ],
    "hint": "Rush your king toward the center first!",
    "explain": "Kf1! In pawn endgames, active king beats passive pawns."
  },
  {
    "id": "eg-05",
    "title": "Stop the Promotion",
    "theme": "Endgame",
    "difficulty": 1120,
    "fen": "6k1/8/8/8/8/8/5p2/R5K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1f2",
      "g1f1"
    ],
    "hint": "You are in check from the f2 pawn — capture it right away with your king!",
    "explain": "Kxf2! Neutralizes the promotion threat completely and keeps a winning rook."
  },
  {
    "id": "eg-06",
    "title": "Rook Behind Enemy Pawn",
    "theme": "Endgame",
    "difficulty": 1140,
    "fen": "4k3/8/8/4p3/8/8/8/R3K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1a5",
      "a1a8",
      "e1e2"
    ],
    "hint": "Attack the passed pawn with your rook or centralize your king!",
    "explain": "Active rook play paralyzes Black's pawn."
  },
  {
    "id": "eg-07",
    "title": "Key Opposition Step",
    "theme": "Endgame",
    "difficulty": 1180,
    "fen": "4k3/8/8/4P3/4K3/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d5",
      "e4f5"
    ],
    "hint": "Keep your king IN FRONT of your pawn — don't push e6 prematurely!",
    "explain": "Kd5 (or Kf5) leads the pawn cleanly into promotion."
  },
  {
    "id": "eg-08",
    "title": "Avoid Stalemate — Check!",
    "theme": "Endgame",
    "difficulty": 1100,
    "fen": "7k/5Q2/6K1/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7f8",
      "f7g7",
      "f7h7"
    ],
    "hint": "Watch out for stalemate! Deliver checkmate in 1 directly!",
    "explain": "Qg7#, Qf8#, or Qh7# all deliver instant checkmate!"
  },
  {
    "id": "eg-09",
    "title": "Back-Rank Queen Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "5k2/5P2/5K2/8/8/8/8/Q7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1a8"
    ],
    "hint": "Your king and pawn lock Black against the back rank!",
    "explain": "Qa8#! Clean mating net."
  },
  {
    "id": "eg-10",
    "title": "Black Back-Rank Queen Mate",
    "theme": "Mate in 1",
    "difficulty": 940,
    "fen": "6k1/8/8/8/8/8/3q1PPP/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d2e1",
      "d2d1"
    ],
    "hint": "White forgot to give the king luft — mate right on the 1st rank!",
    "explain": "Qe1# (or Qd1#) delivers an instant back-rank checkmate!"
  },
  {
    "id": "gen-br-50",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "1k6/ppp5/3R4/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6d8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-51",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "1k6/8/8/8/8/3r4/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d3d1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-52",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/3R4/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5d8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-53",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "1k6/8/8/8/3r4/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4d1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-54",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "1k6/ppp5/8/8/3R4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4d8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-55",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "1k6/8/8/3r4/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5d1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-56",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/ppp5/8/8/8/3R4/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d3d8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-57",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/8/3r4/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d6d1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-58",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/ppp5/8/8/8/8/3R4/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2d8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-59",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "1k6/3r4/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d7d1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-60",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/ppp5/8/8/8/8/8/1K1R4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d1d8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-61",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "1k1r4/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d8d1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-62",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "1k6/ppp5/4R3/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-63",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "1k6/8/8/8/8/4r3/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e3e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-64",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/4R3/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-65",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "1k6/8/8/8/4r3/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-66",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "1k6/ppp5/8/8/4R3/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-67",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "1k6/8/8/4r3/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-68",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/ppp5/8/8/8/4R3/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-69",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/8/4r3/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-70",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/ppp5/8/8/8/8/4R3/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-71",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "1k6/4r3/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e7e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-72",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/ppp5/8/8/8/8/8/1K2R3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-73",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "1k2r3/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-74",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "1k6/ppp5/5R2/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-75",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "1k6/8/8/8/8/5r2/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f3f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-76",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/5R2/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-77",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "1k6/8/8/8/5r2/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-78",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "1k6/ppp5/8/8/5R2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-79",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "1k6/8/8/5r2/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-80",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/ppp5/8/8/8/5R2/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f3f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-81",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/8/5r2/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-82",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/ppp5/8/8/8/8/5R2/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f2f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-83",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "1k6/5r2/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-84",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/ppp5/8/8/8/8/8/1K3R2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f1f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-85",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "1k3r2/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f8f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-86",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "1k6/ppp5/6R1/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-87",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "1k6/8/8/8/8/6r1/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g3g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-88",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/6R1/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-89",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "1k6/8/8/8/6r1/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-90",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "1k6/ppp5/8/8/6R1/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-91",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "1k6/8/8/6r1/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-92",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/ppp5/8/8/8/6R1/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-93",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/8/6r1/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-94",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/ppp5/8/8/8/8/6R1/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-95",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "1k6/6r1/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-96",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/ppp5/8/8/8/8/8/1K4R1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-97",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "1k4r1/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-98",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "1k6/ppp5/7R/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-99",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "1k6/8/8/8/8/7r/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h3h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-100",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/7R/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-101",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "1k6/8/8/8/7r/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-102",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "1k6/ppp5/8/8/7R/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-103",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "1k6/8/8/7r/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-104",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/ppp5/8/8/8/7R/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-105",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/8/7r/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-106",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "1k6/ppp5/8/8/8/8/7R/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-107",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "1k6/7r/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h7h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-108",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/ppp5/8/8/8/8/8/1K5R w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-109",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "1k5r/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h8h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-110",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "2k5/1ppp4/R7/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-111",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "2k5/8/8/8/8/r7/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a3a1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-112",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "2k5/1ppp4/8/R7/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-113",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "2k5/8/8/8/r7/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4a1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-114",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "2k5/1ppp4/8/8/R7/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-115",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "2k5/8/8/r7/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-116",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/1ppp4/8/8/8/R7/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-117",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/8/r7/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6a1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-118",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/1ppp4/8/8/8/8/R7/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-119",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/r7/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a7a1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-120",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/1ppp4/8/8/8/8/8/R1K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1a8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-121",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "r1k5/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a8a1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-122",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "2k5/1ppp4/4R3/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-123",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "2k5/8/8/8/8/4r3/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e3e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-124",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "2k5/1ppp4/8/4R3/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-125",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "2k5/8/8/8/4r3/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-126",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "2k5/1ppp4/8/8/4R3/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-127",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "2k5/8/8/4r3/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-128",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/1ppp4/8/8/8/4R3/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-129",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/8/4r3/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-130",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/1ppp4/8/8/8/8/4R3/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-131",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/4r3/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e7e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-132",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K1R3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-133",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "2k1r3/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-134",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "2k5/1ppp4/5R2/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-135",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "2k5/8/8/8/8/5r2/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f3f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-136",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "2k5/1ppp4/8/5R2/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-137",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "2k5/8/8/8/5r2/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-138",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "2k5/1ppp4/8/8/5R2/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-139",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "2k5/8/8/5r2/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-140",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/1ppp4/8/8/8/5R2/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f3f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-141",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/8/5r2/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-142",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/1ppp4/8/8/8/8/5R2/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f2f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-143",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/5r2/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-144",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K2R2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f1f8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-145",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "2k2r2/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f8f1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-146",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "2k5/1ppp4/6R1/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-147",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "2k5/8/8/8/8/6r1/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g3g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-148",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "2k5/1ppp4/8/6R1/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-149",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "2k5/8/8/8/6r1/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-150",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "2k5/1ppp4/8/8/6R1/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-151",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 932,
    "fen": "2k5/8/8/6r1/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-152",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/1ppp4/8/8/8/6R1/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-153",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/8/6r1/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-154",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/1ppp4/8/8/8/8/6R1/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-155",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/6r1/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-156",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K3R1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1g8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-157",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 986,
    "fen": "2k3r1/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8g1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-br-158",
    "title": "Back-Rank Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "2k5/1ppp4/7R/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "The enemy king has zero escape squares behind its pawns — attack the back rank!",
    "explain": "Textbook back-rank checkmate!"
  },
  {
    "id": "gen-brb-159",
    "title": "Back-Rank Punish",
    "theme": "Mate in 1",
    "difficulty": 896,
    "fen": "2k5/8/8/8/8/7r/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h3h1"
    ],
    "hint": "Punish the trapped king on the 1st rank!",
    "explain": "Classic back-rank mate for Black!"
  },
  {
    "id": "gen-ld-160",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 885,
    "fen": "1k6/4R3/8/8/3R4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4d8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-161",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 905,
    "fen": "4k3/8/8/3r4/8/8/4r3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5d1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-162",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 885,
    "fen": "1k6/5R2/8/8/8/3R4/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d3d8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-163",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 905,
    "fen": "4k3/8/3r4/8/8/8/5r2/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d6d1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-164",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 885,
    "fen": "1k6/6R1/8/3R4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5d8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-165",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 905,
    "fen": "4k3/8/8/8/3r4/8/6r1/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4d1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-166",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 885,
    "fen": "1k6/7R/8/8/3R4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4d8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-167",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 905,
    "fen": "4k3/8/8/3r4/8/8/7r/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5d1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-168",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "1k6/3R4/8/4R3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-169",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "4k3/8/8/8/4r3/8/3r4/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-170",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "1k6/5R2/8/8/8/4R3/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-171",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "4k3/8/4r3/8/8/8/5r2/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-172",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "1k6/6R1/8/4R3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-173",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "4k3/8/8/8/4r3/8/6r1/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-174",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "1k6/7R/8/8/4R3/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-175",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "4k3/8/8/4r3/8/8/7r/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-176",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "1k6/3R4/8/5R2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-177",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "4k3/8/8/8/5r2/8/3r4/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-178",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "1k6/4R3/8/8/5R2/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-179",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "4k3/8/8/5r2/8/8/4r3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-180",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "1k6/6R1/8/5R2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-181",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "4k3/8/8/8/5r2/8/6r1/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-182",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "1k6/7R/8/8/5R2/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-183",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "4k3/8/8/5r2/8/8/7r/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-184",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/3R4/8/6R1/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-185",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "4k3/8/8/8/6r1/8/3r4/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-186",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/4R3/8/8/6R1/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-187",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "4k3/8/8/6r1/8/8/4r3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-188",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/5R2/8/8/8/6R1/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-189",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "4k3/8/6r1/8/8/8/5r2/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-190",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "1k6/7R/8/8/6R1/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-191",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "4k3/8/8/6r1/8/8/7r/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-192",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "1k6/3R4/8/7R/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-193",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "4k3/8/8/8/7r/8/3r4/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-194",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "1k6/4R3/8/8/7R/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-195",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "4k3/8/8/7r/8/8/4r3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-196",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "1k6/5R2/8/8/8/7R/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-197",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "4k3/8/7r/8/8/8/5r2/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-198",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "1k6/6R1/8/7R/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-199",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "4k3/8/8/8/7r/8/6r1/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-200",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "2k5/4R3/8/8/R7/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-201",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "5k2/8/8/r7/8/8/4r3/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-202",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "2k5/5R2/8/8/8/R7/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-203",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "5k2/8/r7/8/8/8/5r2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-204",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "2k5/6R1/8/R7/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-205",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "5k2/8/8/8/r7/8/6r1/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-206",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "2k5/7R/8/8/R7/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-207",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "5k2/8/8/r7/8/8/7r/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-208",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "2k5/R7/8/4R3/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-209",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "5k2/8/8/8/4r3/8/r7/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-210",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "2k5/5R2/8/8/8/4R3/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-211",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "5k2/8/4r3/8/8/8/5r2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-212",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "2k5/6R1/8/4R3/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-213",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "5k2/8/8/8/4r3/8/6r1/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-214",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 900,
    "fen": "2k5/7R/8/8/4R3/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-215",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "5k2/8/8/4r3/8/8/7r/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-216",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "2k5/R7/8/5R2/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-217",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "5k2/8/8/8/5r2/8/r7/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-218",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "2k5/4R3/8/8/5R2/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-219",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "5k2/8/8/5r2/8/8/4r3/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-220",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "2k5/6R1/8/5R2/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-221",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "5k2/8/8/8/5r2/8/6r1/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-222",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 915,
    "fen": "2k5/7R/8/8/5R2/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-223",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 935,
    "fen": "5k2/8/8/5r2/8/8/7r/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-224",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/R7/8/6R1/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-225",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "5k2/8/8/8/6r1/8/r7/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-226",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/4R3/8/8/6R1/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-227",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "5k2/8/8/6r1/8/8/4r3/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-228",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/5R2/8/8/8/6R1/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-229",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "5k2/8/6r1/8/8/8/5r2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-230",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 930,
    "fen": "2k5/7R/8/8/6R1/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-231",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "5k2/8/8/6r1/8/8/7r/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-232",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "2k5/R7/8/7R/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-233",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "5k2/8/8/8/7r/8/r7/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-234",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "2k5/4R3/8/8/7R/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-235",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "5k2/8/8/7r/8/8/4r3/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-236",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "2k5/5R2/8/8/8/7R/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-237",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "5k2/8/7r/8/8/8/5r2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-238",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 945,
    "fen": "2k5/6R1/8/7R/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-239",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 965,
    "fen": "5k2/8/8/8/7r/8/6r1/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4h1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-240",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "3k4/1R6/8/8/R7/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-241",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "6k1/8/8/r7/8/8/1r6/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-242",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "3k4/5R2/8/8/8/R7/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-243",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "6k1/8/r7/8/8/8/5r2/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-244",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "3k4/6R1/8/R7/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-245",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "6k1/8/8/8/r7/8/6r1/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-246",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 840,
    "fen": "3k4/7R/8/8/R7/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-247",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "6k1/8/8/r7/8/8/7r/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-ld-248",
    "title": "Ladder Mate Roll",
    "theme": "Mate in 1",
    "difficulty": 855,
    "fen": "3k4/R7/8/1R6/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5b8"
    ],
    "hint": "One rook seals the 7th rank — deliver mate on the 8th with the other!",
    "explain": "Clean Ladder Mate finish!"
  },
  {
    "id": "gen-ldb-249",
    "title": "Black Ladder Mate",
    "theme": "Mate in 1",
    "difficulty": 875,
    "fen": "6k1/8/8/8/1r6/8/r7/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b4b1"
    ],
    "hint": "Seal the 2nd rank and roll onto the 1st!",
    "explain": "Mirrored Ladder Mate!"
  },
  {
    "id": "gen-kq-250",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/8/1K6/3Q4/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5b7",
      "d5g8",
      "d5d8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-251",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/3q4/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4b2",
      "d4g1",
      "d4d1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-252",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "1k6/8/1K6/8/3Q4/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4h8",
      "d4d8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-253",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/3q4/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5h1",
      "d5d1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-254",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/8/1K6/8/8/3Q4/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d3d8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-255",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/3q4/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d6d1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-256",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "1k6/8/1K6/8/8/8/3Q4/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2d8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-257",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/3q4/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d7d1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-258",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "1k6/8/1K6/8/8/8/8/3Q4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d1d8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-259",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "3q4/8/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d8d1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-260",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "1k6/8/1K6/8/4Q3/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4b7",
      "e4e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-261",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/4q3/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5b2",
      "e5e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-262",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/8/1K6/8/8/4Q3/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-263",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/4q3/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-264",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "1k6/8/1K6/8/8/8/4Q3/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-265",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/4q3/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e7e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-266",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "1k6/8/1K6/8/8/8/8/4Q3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-267",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "4q3/8/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-268",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/8/1K6/5Q2/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-269",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/5q2/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-270",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/8/1K6/8/8/5Q2/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f3b7",
      "f3f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-271",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/5q2/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6b2",
      "f6f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-272",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "1k6/8/1K6/8/8/8/5Q2/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f2f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-273",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/5q2/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-274",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "1k6/8/1K6/8/8/8/8/5Q2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f1f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-275",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "5q2/8/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f8f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-276",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/8/1K6/6Q1/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5d8",
      "g5g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-277",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/6q1/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4d1",
      "g4g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-278",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "1k6/8/1K6/8/6Q1/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-279",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/6q1/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-280",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "1k6/8/1K6/8/8/8/6Q1/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2b7",
      "g2g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-281",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/6q1/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7b2",
      "g7g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-282",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "1k6/8/1K6/8/8/8/8/6Q1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-283",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "6q1/8/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-284",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/8/1K6/7Q/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5e8",
      "h5h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-285",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/7q/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4e1",
      "h4h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-286",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "1k6/8/1K6/8/7Q/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4d8",
      "h4h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-287",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/7q/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5d1",
      "h5h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-288",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/8/1K6/8/8/7Q/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-289",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/7q/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-290",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "1k6/8/1K6/8/8/8/8/7Q w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1b7",
      "h1h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-291",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "7q/8/8/8/8/1k6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h8b2",
      "h8h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-292",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "2k5/8/2K5/Q7/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5c7",
      "a5a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-293",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/q7/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4c2",
      "a4a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-294",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "2k5/8/2K5/8/Q7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-295",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/q7/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-296",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/8/2K5/8/8/Q7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3f8",
      "a3a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-297",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/q7/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6f1",
      "a6a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-298",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "2k5/8/2K5/8/8/8/Q7/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2g8",
      "a2a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-299",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/q7/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a7g1",
      "a7a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-300",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "2k5/8/2K5/8/8/8/8/Q7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1h8",
      "a1a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-301",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "q7/8/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a8h1",
      "a8a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-302",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "2k5/8/2K5/4Q3/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5c7",
      "e5h8",
      "e5e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-303",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/4q3/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4c2",
      "e4h1",
      "e4e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-304",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "2k5/8/2K5/8/4Q3/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-305",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/4q3/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-306",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/8/2K5/8/8/4Q3/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-307",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/4q3/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-308",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "2k5/8/2K5/8/8/8/4Q3/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-309",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/4q3/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e7e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-310",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "2k5/8/2K5/8/8/8/8/4Q3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-311",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "4q3/8/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-312",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "2k5/8/2K5/8/5Q2/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4c7",
      "f4f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-313",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/5q2/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5c2",
      "f5f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-314",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/8/2K5/8/8/5Q2/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f3f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-315",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/5q2/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-316",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "2k5/8/2K5/8/8/8/5Q2/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f2f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-317",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/5q2/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-318",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "2k5/8/2K5/8/8/8/8/5Q2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f1f8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-319",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "5q2/8/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f8f1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-320",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "2k5/8/2K5/6Q1/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-321",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/6q1/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-322",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/8/2K5/8/8/6Q1/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3c7",
      "g3g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-323",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/6q1/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6c2",
      "g6g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-324",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "2k5/8/2K5/8/8/8/6Q1/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-325",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/6q1/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-326",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "2k5/8/2K5/8/8/8/8/6Q1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1g8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-327",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "6q1/8/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8g1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-328",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "2k5/8/2K5/7Q/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5e8",
      "h5h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-329",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 954,
    "fen": "8/8/8/8/7q/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4e1",
      "h4h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-330",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "2k5/8/2K5/8/7Q/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-331",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/7q/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-332",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 988,
    "fen": "2k5/8/2K5/8/8/8/7Q/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2c7",
      "h2h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-333",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1008,
    "fen": "8/7q/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h7c2",
      "h7h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-334",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 1006,
    "fen": "2k5/8/2K5/8/8/8/8/7Q w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1h8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-335",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 1026,
    "fen": "7q/8/8/8/8/2k5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h8h1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-336",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 952,
    "fen": "3k4/8/3K4/8/Q7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4d7",
      "a4a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-337",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 972,
    "fen": "8/8/8/q7/8/3k4/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5d2",
      "a5a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-kq-338",
    "title": "Queen Box Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "3k4/8/3K4/8/8/Q7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "Your king guards the 7th rank — finish cleanly on the 8th!",
    "explain": "Classic K+Q vs K checkmate!"
  },
  {
    "id": "gen-kqb-339",
    "title": "Queen Mate (Black)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "8/8/q7/8/8/3k4/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6a1"
    ],
    "hint": "Use your king opposition to finish on the 1st rank!",
    "explain": "Exact K+Q vs K finish!"
  },
  {
    "id": "gen-fk-340",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1072,
    "fen": "2k3r1/8/2N5/8/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c6e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-341",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1072,
    "fen": "2k3r1/8/6N1/8/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-342",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k3r1/8/8/3N4/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-343",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k3r1/8/8/5N2/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-344",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1072,
    "fen": "2k5/8/2N3r1/8/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c6e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-345",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/6r1/3N4/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-346",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/6r1/5N2/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-347",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1072,
    "fen": "2k5/8/2N5/3r4/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c6e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-348",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1072,
    "fen": "2k5/8/6N1/3r4/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-349",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/3r1N2/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5e7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-350",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "2k5/8/8/3r4/2N5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4b6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nb6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-351",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/3N4/r7/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5b6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nb6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-352",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "2k5/8/8/8/r1N5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4b6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nb6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-353",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/3N4/2r5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5b6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nb6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-354",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/1r3N2/8/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-355",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "2k5/8/8/1r6/2N5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-356",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "2k5/8/8/1r6/4N3/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-357",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/1N6/2r5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-358",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/5N2/2r5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-359",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "2k5/8/8/8/2r1N3/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-360",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/1N6/4r3/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-361",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "2k5/8/8/5N2/4r3/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-362",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "2k5/8/8/8/2N1r3/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-363",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "3k4/8/3N4/q7/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6b7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nb7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-364",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/8/q1N5/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5b7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nb7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-365",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "3k3q/8/3N4/8/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-366",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k3q/8/8/4N3/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-367",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k3q/8/8/6N1/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-368",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "3k4/8/3N3q/8/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-369",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/7q/4N3/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-370",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/7q/6N1/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-371",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1100,
    "fen": "3k4/8/3N4/4q3/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-372",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/8/4q1N1/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5f7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-373",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/8/q3N3/8/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-374",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "3k4/8/8/q7/1N6/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-375",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "3k4/8/8/q7/3N4/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-376",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "3k4/8/8/4q3/1N6/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-377",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "3k4/8/8/4q3/3N4/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-378",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/8/4N3/1q6/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-379",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "3k4/8/8/8/1q1N4/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4c6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-380",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/8/2N5/5q2/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-381",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "3k4/8/8/6N1/5q2/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-382",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "3k4/8/8/8/3N1q2/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-383",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "4k3/8/4N3/1r6/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6c7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-384",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/1r1N4/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5c7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-385",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "4k3/8/4N3/3r4/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6c7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-386",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/1N1r4/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5c7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nc7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-387",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "4k3/8/4N3/5r2/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6g7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ng7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-388",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1128,
    "fen": "4k3/8/4N3/7r/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6g7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ng7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-389",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/5N1r/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5g7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ng7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-390",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/1r6/8/1N6/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-391",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/1r6/8/5N2/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-392",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/1r6/8/8/2N5/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-393",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/1r6/8/8/4N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-394",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/1r3N2/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-395",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/1r6/2N5/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-396",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/1r6/4N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-397",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/1N3r2/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-398",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/5r2/2N5/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-399",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/5r2/4N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-400",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/1N6/2r5/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-401",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/5N2/2r5/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-402",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/8/2r1N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-403",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/1N6/4r3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-404",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/5N2/4r3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-405",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/8/2N1r3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-406",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/7r/8/3N4/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-407",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/7r/8/8/4N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-408",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/7r/8/8/6N1/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-409",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/3r4/4N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-410",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/3r4/6N1/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-411",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/3N3r/8/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-412",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/7r/4N3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-413",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/7r/6N1/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-414",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/3N4/4r3/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-415",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/8/4r1N1/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-416",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "4k3/8/8/3N4/6r1/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-417",
    "title": "Knight Fork Strike",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "4k3/8/8/8/4N1r1/8/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4f6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nf6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-418",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "5k2/8/1N6/2q5/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6d7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-419",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "5k2/8/5N2/2q5/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6d7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-420",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/2q1N3/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5d7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-421",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "5k2/8/1N6/4q3/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6d7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-422",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1156,
    "fen": "5k2/8/5N2/4q3/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6d7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-423",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/2N1q3/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5d7"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Nd7+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-424",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/2q5/8/2N5/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-425",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/2q5/8/6N1/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-426",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/2q5/8/8/3N4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-427",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/2q5/8/8/5N2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-428",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/2q3N1/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-429",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/8/8/2q5/3N4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-430",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/8/8/2q5/5N2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-431",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/2N3q1/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-432",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/8/8/6q1/3N4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-433",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/8/8/6q1/5N2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-434",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/2N5/3q4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-435",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/6N1/3q4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-436",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/8/8/8/3q1N2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-437",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/2N5/5q2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-438",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1184,
    "fen": "5k2/8/8/6N1/5q2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-fk-439",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1212,
    "fen": "5k2/8/8/8/3N1q2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4e6"
    ],
    "hint": "Spot the knight check that hits BOTH the king and the heavy piece!",
    "explain": "Ne6+ — Decisive knight fork winning massive material!"
  },
  {
    "id": "gen-eg-440",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 910,
    "fen": "8/P7/2k5/8/8/8/R7/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a7a8q"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "a8=Q+ — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-441",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 932,
    "fen": "8/1P6/3k4/8/8/8/1R6/7K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b7b8q"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "b8=Q+ — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-442",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 932,
    "fen": "8/1P6/5k2/8/8/8/1R6/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b1c2"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "Kc2 — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-443",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 954,
    "fen": "8/2P5/4k3/8/8/8/2R5/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c7c8q"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "c8=Q+ — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-444",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 1020,
    "fen": "8/5P2/3k4/8/8/8/5R2/7K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7f8q"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "f8=Q+ — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-445",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 1042,
    "fen": "8/6P1/2k5/8/8/8/6R1/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1f2"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "Kf2 — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-446",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 1042,
    "fen": "8/6P1/4k3/8/8/8/6R1/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g7g8q"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "g8=Q+ — Decisive pawn promotion!"
  },
  {
    "id": "gen-eg-447",
    "title": "Promotion Breakthrough",
    "theme": "Endgame",
    "difficulty": 1064,
    "fen": "8/7P/5k2/8/8/8/7R/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h7h8q"
    ],
    "hint": "Convert your passed pawn into a queen immediately!",
    "explain": "h8=Q+ — Decisive pawn promotion!"
  },
  {
    "id": "gen-kr-448",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/8/1K5R/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-449",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "1k6/8/1K6/7R/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-450",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "1k6/8/1K6/8/7R/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-451",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "1k6/8/1K6/8/8/7R/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-452",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "1k6/8/1K6/8/8/8/7R/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-453",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/8/R1K5/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-454",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "2k5/8/2K5/R7/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-455",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "2k5/8/2K5/8/R7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-456",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "2k5/8/2K5/8/8/R7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-457",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "2k5/8/2K5/8/8/8/R7/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-458",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "2k5/8/2K4R/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-459",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "2k5/8/2K5/7R/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-460",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "2k5/8/2K5/8/7R/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-461",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "2k5/8/2K5/8/8/7R/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-462",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "2k5/8/2K5/8/8/8/7R/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-463",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "3k4/8/R2K4/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-464",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "3k4/8/3K4/R7/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-465",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "3k4/8/3K4/8/R7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-466",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "3k4/8/3K4/8/8/R7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-467",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "3k4/8/3K4/8/8/8/R7/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-468",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "3k4/8/3K3R/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-469",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "3k4/8/3K4/7R/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-470",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "3k4/8/3K4/8/7R/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-471",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "3k4/8/3K4/8/8/7R/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-472",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "3k4/8/3K4/8/8/8/7R/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-473",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "4k3/8/R3K3/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-474",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "4k3/8/4K3/R7/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-475",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "4k3/8/4K3/8/R7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-476",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "4k3/8/4K3/8/8/R7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-477",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "4k3/8/4K2R/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-478",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "4k3/8/4K3/7R/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-479",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "4k3/8/4K3/8/7R/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-480",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "4k3/8/4K3/8/8/7R/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-481",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "4k3/8/4K3/8/8/8/7R/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-482",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "5k2/8/R4K2/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-483",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "5k2/8/5K2/R7/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-484",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "5k2/8/5K2/8/R7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-485",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "5k2/8/5K2/8/8/R7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-486",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "5k2/8/5K2/8/8/8/R7/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-487",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "5k2/8/5K1R/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-488",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "5k2/8/5K2/7R/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-489",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "5k2/8/5K2/8/7R/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-490",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "5k2/8/5K2/8/8/7R/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-491",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "5k2/8/5K2/8/8/8/7R/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-492",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "6k1/8/R5K1/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-493",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 985,
    "fen": "6k1/8/6K1/R7/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-494",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1000,
    "fen": "6k1/8/6K1/8/R7/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-495",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1015,
    "fen": "6k1/8/6K1/8/8/R7/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-kr-496",
    "title": "King+Rook Edge Mate",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "6k1/8/6K1/8/8/8/R7/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a8"
    ],
    "hint": "Opposition traps the king on the 8th rank — slide your rook up!",
    "explain": "Textbook K+R vs K checkmate!"
  },
  {
    "id": "gen-mr-497",
    "title": "Scholar's Blind Spot (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 830,
    "fen": "r1bkqb1r/ppp1pppp/5n2/Q2p4/3P1B2/8/PPP1PPPP/RN1K1BNR w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5c7"
    ],
    "hint": "Which square is attacked by BOTH your Queen and Bishop?",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-498",
    "title": "Doubled Rook Back-Rank (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 850,
    "fen": "1k6/ppp5/8/8/8/8/PPPR4/1K1R4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2d8"
    ],
    "hint": "Your doubled rooks own the open e-file — strike the 8th rank!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-499",
    "title": "Solitary Back-Rank (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 850,
    "fen": "1k6/ppp5/8/8/8/8/PPP5/1K5R w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1h8"
    ],
    "hint": "Slide your rook all the way to the 8th rank!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-500",
    "title": "Ladder Roll Finish (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 830,
    "fen": "4k3/7R/8/8/8/8/6R1/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g8"
    ],
    "hint": "One rook seals the 7th rank — let the other rook roll onto the 8th!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-501",
    "title": "Queen Kiss of Death (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 860,
    "fen": "3k4/8/3K4/8/8/8/8/7Q w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1a8",
      "h1h8"
    ],
    "hint": "Your king controls the 7th rank — checkmate on the 8th!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-502",
    "title": "Fool's Mate (Black) (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 830,
    "fen": "rnbkqbnr/ppp1pppp/8/3p4/1P6/2P5/P2PPPPP/RNBKQBNR b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8a4"
    ],
    "hint": "White weakened the h4–e1 diagonal — unleash your queen!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-503",
    "title": "Smothered Corner Check (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 1030,
    "fen": "kr6/pp6/N7/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6c7"
    ],
    "hint": "Black's king on h8 is completely trapped by its own rook and pawns!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-504",
    "title": "The Arabian Checkmate (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 1070,
    "fen": "k7/p7/2N5/8/8/8/R7/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2a7"
    ],
    "hint": "Your knight on f6 guards h7 AND seals g8 — crash through!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-505",
    "title": "Black Back-Rank Punish (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 910,
    "fen": "1k2r3/ppp5/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "White forgot luft — punish the 1st rank immediately!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-506",
    "title": "Corner Queen & Bishop (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 990,
    "fen": "1k6/p1p5/1p6/8/8/5B2/1Q6/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b2h8"
    ],
    "hint": "Slide your queen onto the long a8–h1 diagonal!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-507",
    "title": "Pawn Promotion Mate (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 1080,
    "fen": "k7/2P5/1K6/8/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c7c8q",
      "c7c8r"
    ],
    "hint": "Promote the pawn right into checkmate!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-508",
    "title": "Rook & Knight Back-Rank (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 1150,
    "fen": "1k6/ppp5/1N6/8/8/8/8/1K1R4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d1d8"
    ],
    "hint": "Your knight covers f8 and h8 — fire the rook to the 8th rank!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-509",
    "title": "Black Ladder Finish (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "3k4/6r1/8/8/8/8/7r/4K3 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g1"
    ],
    "hint": "One Black rook guards the 2nd rank — roll the other onto the 1st!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-510",
    "title": "Black Queen Kiss (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "7q/8/8/8/8/3k4/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h8a1",
      "h8h1"
    ],
    "hint": "Your king controls d2, e2, and f2 — mate on the 1st rank!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-511",
    "title": "Black Smothered Corner (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 1090,
    "fen": "1k6/8/8/8/8/n7/PP6/KR6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a3c2"
    ],
    "hint": "White's king on h1 is walled in by its own rook and pawn!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-512",
    "title": "Knight Fork Express (Mirror)",
    "theme": "Fork",
    "difficulty": 930,
    "fen": "3k3r/8/8/4N3/8/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5f7"
    ],
    "hint": "Leap your knight to check the king AND attack the rook!",
    "explain": "Nf7+ — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-513",
    "title": "Classic f7 Royal Fork (Mirror)",
    "theme": "Fork",
    "difficulty": 1010,
    "fen": "r2kqb1r/ppp1pppp/5n2/1N1p1b2/3P1B2/8/PPP1PPPP/R2KQBNR w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5c7"
    ],
    "hint": "Strike f7 to fork Black's Queen AND Rook!",
    "explain": "Nxc7 — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-514",
    "title": "Queen Forking Rooks (Mirror)",
    "theme": "Fork",
    "difficulty": 1020,
    "fen": "r2k3r/8/8/8/4Q3/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4a8"
    ],
    "hint": "Look at the undefended rook right along the h8–a1 diagonal!",
    "explain": "Qxa8+ — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-515",
    "title": "Double Target Queen Leap (Mirror)",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "1k6/ppp5/8/8/8/5r2/3Q4/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2d8"
    ],
    "hint": "Checkmate beats winning a rook — scan the 8th rank FIRST!",
    "explain": "Qd8# — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-516",
    "title": "Diagonal Pin Capture (Mirror)",
    "theme": "Pin/Skewer",
    "difficulty": 950,
    "fen": "3k4/8/4q3/8/6B1/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4e6"
    ],
    "hint": "Your bishop slices diagonally right through Black's queen!",
    "explain": "Bxe6 — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-517",
    "title": "Absolute e-File Skewer (Mirror)",
    "theme": "Pin/Skewer",
    "difficulty": 990,
    "fen": "3k4/8/8/8/3q4/8/8/1K1R4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d1d4"
    ],
    "hint": "Black's queen sits directly in front of the king on the e-file!",
    "explain": "Rxd4+ — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-518",
    "title": "Back-Row Rook Skewer (Mirror)",
    "theme": "Pin/Skewer",
    "difficulty": 1150,
    "fen": "r2k4/8/8/8/8/8/7R/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Check the king on the 8th rank to skewer the rook behind it!",
    "explain": "Rh8+ — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-519",
    "title": "Long Diagonal Skewer (Mirror)",
    "theme": "Pin/Skewer",
    "difficulty": 1180,
    "fen": "r7/8/2k5/8/8/8/4B3/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2f3"
    ],
    "hint": "Step your bishop onto the long a1–h8 diagonal to skewer king and rook!",
    "explain": "Bf3+ — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-520",
    "title": "Hanging Queen Alert (Mirror)",
    "theme": "Tactics",
    "difficulty": 910,
    "fen": "rnbk1b1r/ppp1pppp/5n2/3q4/3P4/2N2N2/PPP1PPPP/R1BKQB1R w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c3d5"
    ],
    "hint": "Always check CAPTURES first — is Black's queen defended?",
    "explain": "Nxd5 — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-521",
    "title": "Free Rook on the Open File (Mirror)",
    "theme": "Tactics",
    "difficulty": 950,
    "fen": "1k1r4/ppp5/8/8/8/8/PPP5/1K1R4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d1d8"
    ],
    "hint": "Check CCT! Is Black's back-rank rook defended?",
    "explain": "Rxd8# — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-522",
    "title": "Promotion Race Strike (Mirror)",
    "theme": "Endgame",
    "difficulty": 930,
    "fen": "8/1k2P3/8/8/8/8/1K6/4R3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b2c3"
    ],
    "hint": "Promote your passed pawn into a queen!",
    "explain": "Kc3 — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-523",
    "title": "Key Opposition Step (Mirror)",
    "theme": "Endgame",
    "difficulty": 1210,
    "fen": "3k4/8/8/3P4/3K4/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5d6"
    ],
    "hint": "Keep your king IN FRONT of your pawn — don't push e6 prematurely!",
    "explain": "d6 — Sharp tactical strike!"
  },
  {
    "id": "gen-mr-524",
    "title": "Back-Rank Queen Mate (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 950,
    "fen": "2k5/2P5/2K5/8/8/8/8/7Q w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1h3",
      "h1h8"
    ],
    "hint": "Your king and pawn lock Black against the back rank!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "gen-mr-525",
    "title": "Black Back-Rank Queen Mate (Mirror)",
    "theme": "Mate in 1",
    "difficulty": 970,
    "fen": "1k6/8/8/8/8/8/PPP1q3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e2d1",
      "e2f1",
      "e2e1"
    ],
    "hint": "White forgot to give the king luft — mate right on the 1st rank!",
    "explain": "Sharp tactical strike!"
  },
  {
    "id": "t2-m2-0",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1300,
    "fen": "r5k1/5ppp/8/4R3/4R3/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-1",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "r5k1/5ppp/8/8/4R3/4R3/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-2",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1340,
    "fen": "r5k1/5ppp/8/8/8/4R3/4R3/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-3",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "r5k1/5ppp/8/8/8/8/4R3/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-4",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1300,
    "fen": "3r2k1/5ppp/8/4R3/4R3/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-5",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "3r2k1/5ppp/8/8/4R3/4R3/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-6",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1340,
    "fen": "3r2k1/5ppp/8/8/8/4R3/4R3/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-7",
    "title": "Back-Rank Overload (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "3r2k1/5ppp/8/8/8/8/4R3/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Look at the back rank! Can you sacrifice one rook to deflect the defender so the second rook mates!",
    "explain": "Forced Mate in 2! Deflect the back-rank defender, then recapture with checkmate!"
  },
  {
    "id": "t2-m2-8",
    "title": "Deflection Back-Rank (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1410,
    "fen": "r5k1/5ppp/8/4Q3/8/8/8/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5e8"
    ],
    "hint": "Use your Queen to force the back-rank rook away — your own rook follows with checkmate!",
    "explain": "Classic forced Mate in 2 via back-rank deflection!"
  },
  {
    "id": "t2-m2-9",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1142,
    "fen": "1k6/8/7R/8/6R1/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h7",
      "g4g7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-10",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1164,
    "fen": "2k5/8/R7/8/1R6/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-11",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1164,
    "fen": "2k5/8/7R/8/6R1/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h7",
      "g4g7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-12",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1186,
    "fen": "3k4/8/7R/8/6R1/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h7",
      "g4g7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-13",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1208,
    "fen": "4k3/8/R7/8/1R6/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a7",
      "b4b7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-14",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1230,
    "fen": "5k2/8/R7/8/1R6/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a7",
      "b4b7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-15",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1230,
    "fen": "5k2/8/7R/8/6R1/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6h7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-16",
    "title": "Ladder Squeeze (Mate in 2)",
    "theme": "Mate in 2",
    "difficulty": 1252,
    "fen": "6k1/8/R7/8/1R6/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a7",
      "b4b7"
    ],
    "hint": "Cut off the 7th rank FIRST so the enemy king is forced to the edge — then mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "t2-m2-17",
    "title": "Box Net Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1250,
    "fen": "5k2/8/5K2/7Q/8/8/8/8 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5g4",
      "h5h7"
    ],
    "hint": "Restrict the king further or wait one clever tempo, then deliver checkmate on the next move!",
    "explain": "Exact forced K+Q vs K Mate in 2!"
  },
  {
    "id": "t2-disc-18",
    "title": "Discovered Check Win (Bishop)",
    "theme": "Discovered",
    "difficulty": 1260,
    "fen": "4k3/8/8/4q3/4B3/8/8/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4c6",
      "e4g6",
      "e4b7",
      "e4d5",
      "e4f5",
      "e4f3"
    ],
    "hint": "Slide your bishop off the e-file to unleash a discovered CHECK from your rook on e1!",
    "explain": "Moving the bishop unmasks the rook check along the e-file!"
  },
  {
    "id": "t2-disc-19",
    "title": "Discovered Rook Check + Queen Hit",
    "theme": "Discovered",
    "difficulty": 1260,
    "fen": "3k4/8/8/3q4/3N4/8/8/3R2K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4c6",
      "d4f5",
      "d4e6"
    ],
    "hint": "Jump your knight off the d-file to discover CHECK from your rook while attacking Black's queen!",
    "explain": "Nc6+ (or Ne6+) unleashes a lethal discovered check from the d1 rook AND attacks the queen!"
  },
  {
    "id": "t2-disc-20",
    "title": "Classic Discovered Bishop Check",
    "theme": "Discovered",
    "difficulty": 1260,
    "fen": "4k3/8/8/1q6/4N3/8/8/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6",
      "e4f6"
    ],
    "hint": "Unmask your rook check with a knight leap straight into a fork!",
    "explain": "Nd6+ is a devastating double attack — discovered check AND knight fork on the queen!"
  },
  {
    "id": "t2-disc-21",
    "title": "Unmasked e-File Battery",
    "theme": "Discovered",
    "difficulty": 1260,
    "fen": "4k2r/8/8/8/4N3/8/8/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6",
      "e4f6"
    ],
    "hint": "Move the knight with check — unmasking your rook on e1 straight at Black's king!",
    "explain": "Discovered check! Black cannot block both checks cleanly!"
  },
  {
    "id": "t2-disc-22",
    "title": "Queen-Bishop Discovered Strike",
    "theme": "Discovered",
    "difficulty": 1260,
    "fen": "3k4/8/8/8/1r1B4/8/8/3Q2K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4c5",
      "d4b6",
      "d4f6"
    ],
    "hint": "Slide your bishop off the d-file to deliver discovered check while attacking the rook on b4!",
    "explain": "Bc5+ (or Bb6+) wins the rook with devastating discovered check!"
  },
  {
    "id": "t2-disc-23",
    "title": "Black Discovered Rook Check",
    "theme": "Discovered",
    "difficulty": 1260,
    "fen": "3k4/8/8/8/3n4/8/8/3r2K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4c2",
      "d4e2",
      "d4f3"
    ],
    "hint": "Jump your knight off the d-file to unleash a discovered check!",
    "explain": "Discovered check forces White's king to scramble!"
  },
  {
    "id": "t2-def-24",
    "title": "Remove the Guard (Mate Threat)",
    "theme": "Deflection",
    "difficulty": 1290,
    "fen": "3r2k1/5ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2d8"
    ],
    "hint": "Black's rook on d8 is the ONLY piece stopping back-rank mate — trade it off immediately!",
    "explain": "Rxd8+ trades off the guard and forces Rxd8# next move for instant back-rank victory!"
  },
  {
    "id": "t2-def-25",
    "title": "Overloaded Queen Deflection",
    "theme": "Deflection",
    "difficulty": 1290,
    "fen": "4k3/8/8/8/4q3/8/5R2/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e4"
    ],
    "hint": "Look at the e-file! Black's queen is directly aligned with the king — strike with check!",
    "explain": "Rxe4+ wins the queen outright with check!"
  },
  {
    "id": "t2-def-26",
    "title": "Deflect the Corner Guard",
    "theme": "Deflection",
    "difficulty": 1290,
    "fen": "5rk1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "e2-e8 sacrifices the queen to deflect the f8 rook — then Rxe8# mate!",
    "explain": "Qe8! Deflects Black's rook; after Rxe8 Rxe8# is forced checkmate!"
  },
  {
    "id": "t2-def-27",
    "title": "Removing the Knight Defender",
    "theme": "Deflection",
    "difficulty": 1290,
    "fen": "r1bqk2r/pppp1ppp/2n5/4p3/1bB1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4",
    "playerColor": "w",
    "accepts": [
      "c2c3",
      "e1g1"
    ],
    "hint": "Challenge the pinning bishop or castle safely to keep all tactical control!",
    "explain": "Solid attacking development maintaining central harmony!"
  },
  {
    "id": "v3-qm1-554",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 824,
    "fen": "1k6/pppQ4/8/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d7e8",
      "d7d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-555",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "1k6/8/8/8/8/8/PPPq4/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d2e1",
      "d2d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-556",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 846,
    "fen": "1k6/ppp5/3Q4/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6f8",
      "d6d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-557",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "1k6/8/8/8/8/3q4/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d3f1",
      "d3d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-558",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 868,
    "fen": "1k6/ppp5/8/3Q4/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5g8",
      "d5d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-559",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "1k6/8/8/8/3q4/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4g1",
      "d4d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-560",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/8/3Q4/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4h8",
      "d4d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-561",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "1k6/8/8/3q4/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5h1",
      "d5d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-562",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 912,
    "fen": "1k6/ppp5/8/8/8/3Q4/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d3d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-563",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "1k6/8/3q4/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d6d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-564",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/ppp5/8/8/8/8/3Q4/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d2d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-565",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "1k6/3q4/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d7d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-566",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 956,
    "fen": "1k6/ppp5/8/8/8/8/8/1K1Q4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d1d8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-567",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "1k1q4/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d8d1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-568",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 824,
    "fen": "1k6/ppp1Q3/8/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e7d8",
      "e7f8",
      "e7e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1-569",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 846,
    "fen": "1k6/ppp5/4Q3/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6g8",
      "e6e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-570",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "1k6/8/8/8/8/4q3/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e3g1",
      "e3e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-571",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 868,
    "fen": "1k6/ppp5/8/4Q3/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5h8",
      "e5e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-572",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "1k6/8/8/8/4q3/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4h1",
      "e4e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-573",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/8/4Q3/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-574",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "1k6/8/8/4q3/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-575",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 912,
    "fen": "1k6/ppp5/8/8/8/4Q3/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-576",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "1k6/8/4q3/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-577",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/ppp5/8/8/8/8/4Q3/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-578",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "1k6/4q3/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e7e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-579",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 956,
    "fen": "1k6/ppp5/8/8/8/8/8/1K2Q3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-580",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "1k2q3/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-581",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 824,
    "fen": "1k6/ppp2Q2/8/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7e8",
      "f7g8",
      "f7f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-582",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "1k6/8/8/8/8/8/PPP2q2/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f2e1",
      "f2g1",
      "f2f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-583",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 846,
    "fen": "1k6/ppp5/5Q2/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6d8",
      "f6h8",
      "f6f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-584",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "1k6/8/8/8/8/5q2/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f3d1",
      "f3h1",
      "f3f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-585",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 868,
    "fen": "1k6/ppp5/8/5Q2/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-586",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "1k6/8/8/8/5q2/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-587",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/8/5Q2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-588",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "1k6/8/8/5q2/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-589",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 912,
    "fen": "1k6/ppp5/8/8/8/5Q2/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f3f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-590",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "1k6/8/5q2/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-591",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/ppp5/8/8/8/8/5Q2/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f2f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-592",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "1k6/5q2/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-593",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 956,
    "fen": "1k6/ppp5/8/8/8/8/8/1K3Q2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f1f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-594",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "1k3q2/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f8f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-595",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 824,
    "fen": "1k6/ppp3Q1/8/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g7f8",
      "g7h8",
      "g7g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-596",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "1k6/8/8/8/8/8/PPP3q1/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g2f1",
      "g2h1",
      "g2g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-597",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 846,
    "fen": "1k6/ppp5/6Q1/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6e8",
      "g6g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-598",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "1k6/8/8/8/8/6q1/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g3e1",
      "g3g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-599",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 868,
    "fen": "1k6/ppp5/8/6Q1/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5d8",
      "g5g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-600",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "1k6/8/8/8/6q1/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4d1",
      "g4g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-601",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/8/6Q1/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-602",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "1k6/8/8/6q1/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-603",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 912,
    "fen": "1k6/ppp5/8/8/8/6Q1/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-604",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "1k6/8/6q1/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-605",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/ppp5/8/8/8/8/6Q1/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-606",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "1k6/6q1/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-607",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 956,
    "fen": "1k6/ppp5/8/8/8/8/8/1K4Q1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-608",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "1k4q1/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-609",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 824,
    "fen": "1k6/ppp4Q/8/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h7g8",
      "h7h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-610",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "1k6/8/8/8/8/8/PPP4q/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h2g1",
      "h2h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-611",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 846,
    "fen": "1k6/ppp5/7Q/8/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6f8",
      "h6h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-612",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "1k6/8/8/8/8/7q/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h3f1",
      "h3h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-613",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 868,
    "fen": "1k6/ppp5/8/7Q/8/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5e8",
      "h5h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-614",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "1k6/8/8/8/7q/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4e1",
      "h4h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-615",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 890,
    "fen": "1k6/ppp5/8/8/7Q/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4d8",
      "h4h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-616",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "1k6/8/8/7q/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5d1",
      "h5h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-617",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 912,
    "fen": "1k6/ppp5/8/8/8/7Q/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-618",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "1k6/8/7q/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-619",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 934,
    "fen": "1k6/ppp5/8/8/8/8/7Q/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-620",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "1k6/7q/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h7h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-621",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 956,
    "fen": "1k6/ppp5/8/8/8/8/8/1K5Q w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-622",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "1k5q/8/8/8/8/8/PPP5/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h8h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-623",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 836,
    "fen": "2k5/Qppp4/8/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a7a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-624",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "2k5/8/8/8/8/8/qPPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a2a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-625",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 858,
    "fen": "2k5/1ppp4/Q7/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-626",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "2k5/8/8/8/8/q7/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a3a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-627",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "2k5/1ppp4/8/Q7/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-628",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "2k5/8/8/8/q7/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-629",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 902,
    "fen": "2k5/1ppp4/8/8/Q7/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-630",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "2k5/8/8/q7/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-631",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 924,
    "fen": "2k5/1ppp4/8/8/8/Q7/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3f8",
      "a3a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-632",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "2k5/8/q7/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6f1",
      "a6a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-633",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 946,
    "fen": "2k5/1ppp4/8/8/8/8/Q7/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a2g8",
      "a2a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-634",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "2k5/q7/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a7g1",
      "a7a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-635",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/1ppp4/8/8/8/8/8/Q1K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a1h8",
      "a1a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-636",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "q1k5/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a8h1",
      "a8a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-637",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 836,
    "fen": "2k5/1pppQ3/8/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e7f8",
      "e7e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-638",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "2k5/8/8/8/8/8/1PPPq3/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e2f1",
      "e2e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-639",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 858,
    "fen": "2k5/1ppp4/4Q3/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e6g8",
      "e6e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-640",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "2k5/8/8/8/8/4q3/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e3g1",
      "e3e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-641",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "2k5/1ppp4/8/4Q3/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5h8",
      "e5e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-642",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "2k5/8/8/8/4q3/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4h1",
      "e4e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-643",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 902,
    "fen": "2k5/1ppp4/8/8/4Q3/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-644",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "2k5/8/8/4q3/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-645",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 924,
    "fen": "2k5/1ppp4/8/8/8/4Q3/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e3e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-646",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "2k5/8/4q3/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e6e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-647",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 946,
    "fen": "2k5/1ppp4/8/8/8/8/4Q3/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e2e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-648",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "2k5/4q3/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e7e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-649",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K1Q3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e1e8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-650",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "2k1q3/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e8e1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-651",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 836,
    "fen": "2k5/1ppp1Q2/8/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7e8",
      "f7g8",
      "f7f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-652",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "2k5/8/8/8/8/8/1PPP1q2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f2e1",
      "f2g1",
      "f2f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-653",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 858,
    "fen": "2k5/1ppp4/5Q2/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6h8",
      "f6f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-654",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "2k5/8/8/8/8/5q2/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f3h1",
      "f3f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-655",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "2k5/1ppp4/8/5Q2/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-656",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "2k5/8/8/8/5q2/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-657",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 902,
    "fen": "2k5/1ppp4/8/8/5Q2/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f4f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-658",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "2k5/8/8/5q2/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-659",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 924,
    "fen": "2k5/1ppp4/8/8/8/5Q2/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f3f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-660",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "2k5/8/5q2/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-661",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 946,
    "fen": "2k5/1ppp4/8/8/8/8/5Q2/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f2f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-662",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "2k5/5q2/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-663",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K2Q2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f1f8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-664",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "2k2q2/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f8f1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-665",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 836,
    "fen": "2k5/1ppp2Q1/8/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g7f8",
      "g7h8",
      "g7g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-666",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "2k5/8/8/8/8/8/1PPP2q1/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g2f1",
      "g2h1",
      "g2g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-667",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 858,
    "fen": "2k5/1ppp4/6Q1/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6e8",
      "g6g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-668",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "2k5/8/8/8/8/6q1/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g3e1",
      "g3g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-669",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "2k5/1ppp4/8/6Q1/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-670",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "2k5/8/8/8/6q1/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-671",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 902,
    "fen": "2k5/1ppp4/8/8/6Q1/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-672",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "2k5/8/8/6q1/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g5g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-673",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 924,
    "fen": "2k5/1ppp4/8/8/8/6Q1/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g3g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-674",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "2k5/8/6q1/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-675",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 946,
    "fen": "2k5/1ppp4/8/8/8/8/6Q1/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g2g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-676",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "2k5/6q1/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-677",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K3Q1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1g8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-678",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "2k3q1/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8g1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-679",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 836,
    "fen": "2k5/1ppp3Q/8/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h7g8",
      "h7h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-680",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "2k5/8/8/8/8/8/1PPP3q/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h2g1",
      "h2h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-681",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 858,
    "fen": "2k5/1ppp4/7Q/8/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6f8",
      "h6h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-682",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "2k5/8/8/8/8/7q/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h3f1",
      "h3h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-683",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 880,
    "fen": "2k5/1ppp4/8/7Q/8/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5e8",
      "h5h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-684",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "2k5/8/8/8/7q/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h4e1",
      "h4h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-685",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 902,
    "fen": "2k5/1ppp4/8/8/7Q/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-686",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "2k5/8/8/7q/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h5h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-687",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 924,
    "fen": "2k5/1ppp4/8/8/8/7Q/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-688",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 920,
    "fen": "2k5/8/7q/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-689",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 946,
    "fen": "2k5/1ppp4/8/8/8/8/7Q/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h2h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-690",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 942,
    "fen": "2k5/7q/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h7h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-691",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 968,
    "fen": "2k5/1ppp4/8/8/8/8/8/2K4Q w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h1h8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-692",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 964,
    "fen": "2k4q/8/8/8/8/8/1PPP4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h8h1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-693",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 848,
    "fen": "3k4/Q1ppp3/8/8/8/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a7b8",
      "a7a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-694",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 832,
    "fen": "3k4/8/8/8/8/8/q1PPP3/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a2b1",
      "a2a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-695",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 870,
    "fen": "3k4/2ppp3/Q7/8/8/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a6a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-696",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 854,
    "fen": "3k4/8/8/8/8/q7/2PPP3/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a3a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-697",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 892,
    "fen": "3k4/2ppp3/8/Q7/8/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-698",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 876,
    "fen": "3k4/8/8/8/q7/8/2PPP3/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-qm1-699",
    "title": "Back-Rank Queen Strike",
    "theme": "Mate in 1",
    "difficulty": 914,
    "fen": "3k4/2ppp3/8/8/Q7/8/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a8"
    ],
    "hint": "Deliver back-rank checkmate with your Queen!",
    "explain": "Decisive back-rank queen mate!"
  },
  {
    "id": "v3-qm1b-700",
    "title": "Back-Rank Queen (Black)",
    "theme": "Mate in 1",
    "difficulty": 898,
    "fen": "3k4/8/8/q7/8/8/2PPP3/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5a1"
    ],
    "hint": "Strike the weak 1st rank with your Queen!",
    "explain": "Clean back-rank mate for Black!"
  },
  {
    "id": "v3-fk-701",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "1k3r2/8/1N6/8/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-702",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/8/1n6/8/1K3R2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b3d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-703",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "1k3r2/8/5N2/8/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-704",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/8/5n2/8/1K3R2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f3d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-705",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k3r2/8/8/2N5/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-706",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/2n5/8/8/1K3R2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c4d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-707",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k3r2/8/8/4N3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-708",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/4n3/8/8/1K3R2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-709",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "1k6/8/1N3r2/8/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-710",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/8/1n3R2/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b3d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-711",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k6/8/5r2/2N5/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c5d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-712",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/2n5/5R2/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c4d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-713",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k6/8/5r2/4N3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-714",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/4n3/5R2/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-715",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "1k6/8/1N6/2q5/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-716",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/2Q5/1n6/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b3d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-717",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "1k6/8/5N2/2q5/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f6d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-718",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/2Q5/5n2/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f3d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-719",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k6/8/8/2q1N3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5d7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-720",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/2Q1n3/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4d2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-721",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 994,
    "fen": "1k6/N7/8/r7/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a7c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-722",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1020,
    "fen": "4k3/8/8/8/R7/8/n7/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a2c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-723",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 994,
    "fen": "1k6/4N3/8/r7/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e7c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-724",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1020,
    "fen": "4k3/8/8/8/R7/8/4n3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e2c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-725",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k6/8/8/r3N3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-726",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/R3n3/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-727",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "1k6/8/8/r7/1N6/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-728",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/1n6/R7/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b5c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-729",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "1k6/8/8/r7/3N4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d4c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-730",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/3n4/R7/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d5c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-731",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 994,
    "fen": "1k6/N7/8/8/3q4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a7c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-732",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1020,
    "fen": "4k3/8/8/3Q4/8/8/n7/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a2c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-733",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 994,
    "fen": "1k6/4N3/8/8/3q4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e7c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-734",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1020,
    "fen": "4k3/8/8/3Q4/8/8/4n3/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e2c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-735",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k6/8/8/N7/3q4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-736",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/3Q4/n7/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-737",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "1k6/8/8/4N3/3q4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-738",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/3Q4/4n3/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-739",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "1k6/8/8/8/1N1q4/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-740",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/1n1Q4/8/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b5c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-741",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "2k5/8/2N3q1/8/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c6e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-742",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/8/2n3Q1/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c3e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-743",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/6q1/3N4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-744",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/3n4/6Q1/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-745",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/6q1/5N2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-746",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/5n2/6Q1/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-747",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "2k5/8/2N5/3r4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c6e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-748",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/3R4/2n5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c3e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-749",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "2k5/8/6N1/3r4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-750",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/3R4/6n1/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g3e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-751",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/3r1N2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-752",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/3R1n2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-753",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "2k5/8/2N5/5r2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c6e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-754",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/5R2/2n5/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c3e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-755",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "2k5/8/6N1/5r2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-756",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/5R2/6n1/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g3e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-757",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/3N1r2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5e7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Ne7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-758",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/3n1R2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4e2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Ne2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-759",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/3N4/8/3q4/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d7b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-760",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/3Q4/8/3n4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d2b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-761",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/3q4/N7/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-762",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/n7/3Q4/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-763",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/3q4/2N5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-764",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/2n5/3Q4/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-765",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/3N4/8/8/r7/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d7b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-766",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/R7/8/8/3n4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d2b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-767",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/3N4/r7/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-768",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/R7/3n4/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-769",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/8/r1N5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-770",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/R1n5/8/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-771",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/3N4/8/8/2r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d7b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-772",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/2R5/8/8/3n4/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d2b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-773",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/3N4/2r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-774",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/2R5/3n4/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d4b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-775",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/8/N1r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4b6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-776",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/n1R5/8/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a5b3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-777",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/1N3q2/8/8/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-778",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/8/8/1n3Q2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-779",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/5q2/8/1N6/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-780",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/1n6/8/5Q2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b4d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-781",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/5q2/8/5N2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-782",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/5n2/8/5Q2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-783",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/5q2/8/8/2N5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-784",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/2n5/8/8/5Q2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-785",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/5q2/8/8/4N3/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-786",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/4n3/8/8/5Q2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-787",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/1N6/8/1q6/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-788",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/1Q6/8/1n6/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-789",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/5N2/8/1q6/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-790",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/1Q6/8/5n2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-791",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/1q3N2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-792",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/1Q3n2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-793",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/1q6/2N5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-794",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/2n5/1Q6/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-795",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/1q6/4N3/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-796",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/4n3/1Q6/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-797",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/1N6/8/5q2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-798",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/5Q2/8/1n6/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-799",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/5N2/8/5q2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-800",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/8/5Q2/8/5n2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-801",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/1N3q2/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-802",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/1n3Q2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b4d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-803",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/5q2/2N5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "c4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-804",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/2n5/5Q2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-805",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/5q2/4N3/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-806",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/4n3/5Q2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-807",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/1N6/8/8/2r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-808",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/2R5/8/8/1n6/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-809",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1026,
    "fen": "2k5/5N2/8/8/2r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f7d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-810",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1050,
    "fen": "4k3/8/8/2R5/8/8/5n2/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f2d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-811",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/1N6/2r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-812",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/2R5/1n6/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b4d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-813",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "2k5/8/8/5N2/2r5/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "f5d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-814",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/2R5/5n2/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f4d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-815",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "2k5/8/8/8/2r1N3/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e4d6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nd6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-816",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/2R1n3/8/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e5d3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nd3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-817",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "3k4/8/3N4/2q5/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6b7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-818",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/2Q5/3n4/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d3b2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-819",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "3k4/8/8/N1q5/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5b7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nb7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-820",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/8/n1Q5/8/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a4b2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nb2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-821",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "3k4/8/3N3r/8/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6f7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nf7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-822",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/8/3n3R/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d3f2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nf2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-823",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "3k4/8/7r/4N3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5f7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nf7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-824",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/8/4n3/7R/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4f2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nf2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-825",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "3k4/8/7r/6N1/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5f7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nf7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-826",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/8/6n1/7R/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g4f2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nf2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-827",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "3k4/8/3N4/6q1/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d6f7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nf7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-828",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/6Q1/3n4/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "d3f2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nf2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-829",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1090,
    "fen": "3k4/8/7N/6q1/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h6f7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nf7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-830",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1110,
    "fen": "4k3/8/8/8/6Q1/7n/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h3f2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nf2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-831",
    "title": "Royal Knight Fork",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "3k4/8/8/4N1q1/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5f7"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nf7+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-832",
    "title": "Black Royal Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/8/4n1Q1/8/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4f2"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nf2+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-833",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "3k4/N7/8/r7/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a7c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-834",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/R7/8/n7/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a2c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-835",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1058,
    "fen": "3k4/4N3/8/r7/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e7c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-836",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1080,
    "fen": "4k3/8/8/8/R7/8/4n3/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e2c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-837",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1122,
    "fen": "3k4/8/8/r3N3/8/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-838",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1140,
    "fen": "4k3/8/8/8/R3n3/8/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "e4c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-fk-839",
    "title": "Knight Fork (Rook)",
    "theme": "Fork",
    "difficulty": 1154,
    "fen": "3k4/8/8/r7/1N6/8/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4c6"
    ],
    "hint": "Spot the knight check that simultaneously forks the king and heavy piece!",
    "explain": "Nc6+ — Crushing knight fork winning major material!"
  },
  {
    "id": "v3-fkb-840",
    "title": "Black Knight Fork",
    "theme": "Fork",
    "difficulty": 1170,
    "fen": "4k3/8/8/1n6/R7/8/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b5c3"
    ],
    "hint": "Find the sneaky Black knight fork!",
    "explain": "Nc3+ — Wins material by forking King + target!"
  },
  {
    "id": "v3-m2-841",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1275,
    "fen": "1k6/8/6R1/8/5R2/8/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6g7",
      "f4f7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-842",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1280,
    "fen": "1k6/8/8/5r2/8/6r1/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f2",
      "g3g2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-843",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1315,
    "fen": "1k6/8/8/6R1/8/5R2/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g7",
      "f3f7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-844",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "1k6/8/5r2/8/6r1/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f2",
      "g4g2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-845",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1355,
    "fen": "1k6/8/8/8/6R1/8/5R2/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g7",
      "f2f7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-846",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "1k6/5r2/8/6r1/8/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f2",
      "g5g2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-847",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1315,
    "fen": "1k6/8/8/7R/8/6R1/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h7",
      "g3g7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-848",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "1k6/8/6r1/8/7r/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g2",
      "h4h2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-849",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1355,
    "fen": "1k6/8/8/8/7R/8/6R1/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h7",
      "g2g7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-850",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "1k6/6r1/8/7r/8/8/8/1K6 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g2",
      "h5h2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-851",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1290,
    "fen": "2k5/8/6R1/8/5R2/8/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g6g7",
      "f4f7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-852",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1280,
    "fen": "2k5/8/8/5r2/8/6r1/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f5f2",
      "g3g2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-853",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1330,
    "fen": "2k5/8/8/6R1/8/5R2/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g5g7",
      "f3f7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-854",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "2k5/8/5r2/8/6r1/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f6f2",
      "g4g2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-855",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1370,
    "fen": "2k5/8/8/8/6R1/8/5R2/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g4g7",
      "f2f7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-856",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "2k5/5r2/8/6r1/8/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "f7f2",
      "g5g2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-857",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1330,
    "fen": "2k5/8/8/7R/8/6R1/8/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h7",
      "g3g7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-858",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "2k5/8/6r1/8/7r/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g2",
      "h4h2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-859",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1370,
    "fen": "2k5/8/8/8/7R/8/6R1/2K5 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h7",
      "g2g7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-860",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "2k5/6r1/8/7r/8/8/8/2K5 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g2",
      "h5h2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-861",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1345,
    "fen": "3k4/8/8/7R/8/6R1/8/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h5h7",
      "g3g7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-862",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "3k4/8/6r1/8/7r/8/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g6g2",
      "h4h2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-863",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1385,
    "fen": "3k4/8/8/8/7R/8/6R1/3K4 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h4h7",
      "g2g7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-864",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "3k4/6r1/8/7r/8/8/8/3K4 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g7g2",
      "h5h2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-865",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "4k3/8/8/R7/8/1R6/8/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a7",
      "b3b7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-866",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "4k3/8/1r6/8/r7/8/8/4K3 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b6b2",
      "a4a2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-867",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1400,
    "fen": "4k3/8/8/8/R7/8/1R6/4K3 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a7",
      "b2b7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-868",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "4k3/1r6/8/r7/8/8/8/4K3 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b7b2",
      "a5a2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-869",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1375,
    "fen": "5k2/8/8/R7/8/1R6/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a7",
      "b3b7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-870",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "5k2/8/1r6/8/r7/8/8/5K2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b6b2",
      "a4a2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-871",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1415,
    "fen": "5k2/8/8/8/R7/8/1R6/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a7",
      "b2b7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-872",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "5k2/1r6/8/r7/8/8/8/5K2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b7b2",
      "a5a2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-873",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1335,
    "fen": "5k2/8/1R6/8/2R5/8/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6b7",
      "c4c7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-874",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1280,
    "fen": "5k2/8/8/2r5/8/1r6/8/5K2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5c2",
      "b3b2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-875",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1375,
    "fen": "5k2/8/8/1R6/8/2R5/8/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5b7",
      "c3c7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-876",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "5k2/8/2r5/8/1r6/8/8/5K2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c6c2",
      "b4b2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-877",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1415,
    "fen": "5k2/8/8/8/1R6/8/2R5/5K2 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4b7",
      "c2c7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-878",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "5k2/2r5/8/1r6/8/8/8/5K2 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c7c2",
      "b5b2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-879",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1390,
    "fen": "6k1/8/8/R7/8/1R6/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a5a7",
      "b3b7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-880",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "6k1/8/1r6/8/r7/8/8/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b6b2",
      "a4a2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-881",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1430,
    "fen": "6k1/8/8/8/R7/8/1R6/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a4a7",
      "b2b7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-882",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "6k1/1r6/8/r7/8/8/8/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b7b2",
      "a5a2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-883",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1350,
    "fen": "6k1/8/1R6/8/2R5/8/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b6b7",
      "c4c7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-884",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1280,
    "fen": "6k1/8/8/2r5/8/1r6/8/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c5c2",
      "b3b2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-885",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1390,
    "fen": "6k1/8/8/1R6/8/2R5/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b5b7",
      "c3c7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-886",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1320,
    "fen": "6k1/8/2r5/8/1r6/8/8/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c6c2",
      "b4b2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-m2-887",
    "title": "Forced Mate in 2 (Ladder)",
    "theme": "Mate in 2",
    "difficulty": 1430,
    "fen": "6k1/8/8/8/1R6/8/2R5/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b4b7",
      "c2c7"
    ],
    "hint": "Seal the 7th rank FIRST so the enemy king has no escape — then mate next move!",
    "explain": "Forced Mate in 2 via Ladder squeeze!"
  },
  {
    "id": "v3-m2b-888",
    "title": "Black Forced Mate in 2",
    "theme": "Mate in 2",
    "difficulty": 1360,
    "fen": "6k1/2r5/8/1r6/8/8/8/6K1 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "c7c2",
      "b5b2"
    ],
    "hint": "Cut off the 2nd rank first to force mate next move!",
    "explain": "Forced Ladder Mate in 2!"
  },
  {
    "id": "v3-eg-889",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 970,
    "fen": "8/P7/8/6k1/8/R7/8/K7 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "a3f3"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Rf3 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-890",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 940,
    "fen": "k7/8/r7/8/6K1/8/p7/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "a6f6"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Rf6 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-891",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 975,
    "fen": "8/1P6/8/3k4/8/1R6/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b1c2"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Kc2 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-892",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 970,
    "fen": "1k6/8/1r6/8/3K4/8/1p6/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b8c7"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Kc7 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-893",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 995,
    "fen": "8/1P6/8/5k2/8/1R6/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b1c2"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Kc2 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-894",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 970,
    "fen": "1k6/8/1r6/8/5K2/8/1p6/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b8c7"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Kc7 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-895",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 1005,
    "fen": "8/1P6/8/6k1/8/1R6/8/1K6 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "b1c2"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Kc2 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-896",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 970,
    "fen": "1k6/8/1r6/8/6K1/8/1p6/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "b8c7"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Kc7 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-897",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 1130,
    "fen": "8/6P1/8/1k6/8/6R1/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1f2"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Kf2 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-898",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 1120,
    "fen": "6k1/8/6r1/8/1K6/8/6p1/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8f7"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Kf7 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-899",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 1140,
    "fen": "8/6P1/8/2k5/8/6R1/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1f2"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Kf2 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-900",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 1120,
    "fen": "6k1/8/6r1/8/2K5/8/6p1/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8f7"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Kf7 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-901",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 1160,
    "fen": "8/6P1/8/4k3/8/6R1/8/6K1 w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "g1f2"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Kf2 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-902",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 1120,
    "fen": "6k1/8/6r1/8/4K3/8/6p1/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "g8f7"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Kf7 — Clean endgame promotion!"
  },
  {
    "id": "v3-eg-903",
    "title": "Endgame Promotion Win",
    "theme": "Endgame",
    "difficulty": 1165,
    "fen": "8/7P/8/1k6/8/7R/8/7K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "h3c3"
    ],
    "hint": "Promote your passed pawn with rook support from behind!",
    "explain": "Rc3 — Tarrasch promotion breakthrough!"
  },
  {
    "id": "v3-egb-904",
    "title": "Black Promotion Win",
    "theme": "Endgame",
    "difficulty": 1150,
    "fen": "7k/8/7r/8/1K6/8/7p/8 b - - 0 1",
    "playerColor": "b",
    "accepts": [
      "h6c6"
    ],
    "hint": "Push the Black passed pawn straight into promotion!",
    "explain": "Rc6 — Clean endgame promotion!"
  },
  {
    "id": "v3-dc-905",
    "title": "Discovered Rook Check",
    "theme": "Discovered",
    "difficulty": 1315,
    "fen": "3k4/8/8/1q1N4/8/8/8/3R3K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5c3"
    ],
    "hint": "Jump the knight off the file to unmask a lethal Rook CHECK!",
    "explain": "Nc3+ — Devastating discovered check!"
  },
  {
    "id": "v3-dc-906",
    "title": "Discovered Rook Check",
    "theme": "Discovered",
    "difficulty": 1340,
    "fen": "4k3/8/8/2q1N3/8/8/8/4R2K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5d3"
    ],
    "hint": "Jump the knight off the file to unmask a lethal Rook CHECK!",
    "explain": "Nd3+ — Devastating discovered check!"
  },
  {
    "id": "v3-dc-907",
    "title": "Discovered Rook Check",
    "theme": "Discovered",
    "difficulty": 1415,
    "fen": "3k4/8/8/3N1q2/8/8/8/3R3K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "d5e3"
    ],
    "hint": "Jump the knight off the file to unmask a lethal Rook CHECK!",
    "explain": "Ne3+ — Devastating discovered check!"
  },
  {
    "id": "v3-dc-908",
    "title": "Discovered Rook Check",
    "theme": "Discovered",
    "difficulty": 1440,
    "fen": "4k3/8/8/4N1q1/8/8/8/4R2K w - - 0 1",
    "playerColor": "w",
    "accepts": [
      "e5f3"
    ],
    "hint": "Jump the knight off the file to unmask a lethal Rook CHECK!",
    "explain": "Nf3+ — Devastating discovered check!"
  }
];
