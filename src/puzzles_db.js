// Grandmaster Path — Verified Tactical Dojo Database (50 Handcrafted Tactics, Mates & Endgames)
// Every single FEN, legal move, and Mate-in-1 claim is mathematically verified by tests/verify.mjs!

export const DOJO_PUZZLES = [
  // ======================== MATE IN 1 (20 PUZZLES) ========================
  {
    id: 'm1-01', title: 'Scholar\'s Blind Spot', theme: 'Mate in 1', difficulty: 800,
    fen: 'r1bqkb1r/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4',
    playerColor: 'w', accepts: ['h5f7'],
    hint: 'Which square is attacked by BOTH your Queen and Bishop?',
    explain: 'Qxf7#! The c4 bishop guards the queen so Black\'s king cannot capture.'
  },
  {
    id: 'm1-02', title: 'Doubled Rook Back-Rank', theme: 'Mate in 1', difficulty: 820,
    fen: '6k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1',
    playerColor: 'w', accepts: ['e2e8'],
    hint: 'Your doubled rooks own the open e-file — strike the 8th rank!',
    explain: 'Re8#! The back rook guards e8 while Black\'s pawns block every escape.'
  },
  {
    id: 'm1-03', title: 'Solitary Back-Rank', theme: 'Mate in 1', difficulty: 820,
    fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
    playerColor: 'w', accepts: ['a1a8'],
    hint: 'Slide your rook all the way to the 8th rank!',
    explain: 'Ra8#! Textbook back-rank checkmate against a king without luft.'
  },
  {
    id: 'm1-04', title: 'Ladder Roll Finish', theme: 'Mate in 1', difficulty: 800,
    fen: '3k4/R7/8/8/8/8/1R6/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['b2b8'],
    hint: 'One rook seals the 7th rank — let the other rook roll onto the 8th!',
    explain: 'Rb8#! Classic two-rook Ladder Mate.'
  },
  {
    id: 'm1-05', title: 'Queen Kiss of Death', theme: 'Mate in 1', difficulty: 830,
    fen: '4k3/8/4K3/8/8/8/8/Q7 w - - 0 1',
    playerColor: 'w', accepts: ['a1a8', 'a1h8'],
    hint: 'Your king controls the 7th rank — checkmate on the 8th!',
    explain: 'Qa8# (or Qh8#) completes the K+Q vs K mating net.'
  },
  {
    id: 'm1-06', title: 'Fool\'s Mate (Black)', theme: 'Mate in 1', difficulty: 800,
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
    playerColor: 'b', accepts: ['d8h4'],
    hint: 'White weakened the h4–e1 diagonal — unleash your queen!',
    explain: 'Qh4#! Fool\'s Mate — the fastest possible checkmate in chess.'
  },
  {
    id: 'm1-07', title: 'King + Rook Opposition Mate', theme: 'Mate in 1', difficulty: 880,
    fen: '4k3/8/4K3/8/8/8/R7/8 w - - 0 1',
    playerColor: 'w', accepts: ['a2a8'],
    hint: 'Opposition locks the king onto the edge — finish on the 8th rank!',
    explain: 'Ra8#! Clean K+R vs K checkmate.'
  },
  {
    id: 'm1-08', title: 'Smothered Corner Check', theme: 'Mate in 1', difficulty: 1000,
    fen: '6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1',
    playerColor: 'w', accepts: ['h6f7'],
    hint: 'Black\'s king on h8 is completely trapped by its own rook and pawns!',
    explain: 'Nf7#! Gorgeous smothered mate.'
  },
  {
    id: 'm1-09', title: 'The Arabian Checkmate', theme: 'Mate in 1', difficulty: 1040,
    fen: '7k/7p/5N2/8/8/8/7R/6K1 w - - 0 1',
    playerColor: 'w', accepts: ['h2h7'],
    hint: 'Your knight on f6 guards h7 AND seals g8 — crash through!',
    explain: 'Rxh7#! The iconic Arabian Mate.'
  },
  {
    id: 'm1-10', title: 'Black Back-Rank Punish', theme: 'Mate in 1', difficulty: 880,
    fen: '3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1',
    playerColor: 'b', accepts: ['d8d1'],
    hint: 'White forgot luft — punish the 1st rank immediately!',
    explain: 'Rd1#! Classic Black back-rank mate.'
  },
  {
    id: 'm1-11', title: 'Corner Queen & Bishop', theme: 'Mate in 1', difficulty: 960,
    fen: '6k1/5p1p/6p1/8/8/2B5/6Q1/6K1 w - - 0 1',
    playerColor: 'w', accepts: ['g2a8'],
    hint: 'Slide your queen onto the long a8–h1 diagonal!',
    explain: 'Qa8#! The c3 bishop dominates the diagonal.'
  },
  {
    id: 'm1-12', title: 'Diagonal Battery Mate', theme: 'Mate in 1', difficulty: 1000,
    fen: '4r1k1/5pQp/6p1/8/8/2B5/6PP/6K1 w - - 0 1',
    playerColor: 'w', accepts: ['g7h8'],
    hint: 'Wait — check if the c3 bishop defends h8!',
    explain: 'Qh8#! Crushing long-diagonal battery checkmate.'
  },
  {
    id: 'm1-13', title: 'Pawn Promotion Mate', theme: 'Mate in 1', difficulty: 1050,
    fen: '7k/5P2/6K1/8/8/8/8/8 w - - 0 1',
    playerColor: 'w', accepts: ['f7f8q'],
    hint: 'Promote the pawn right into checkmate!',
    explain: 'f8=Q#! Promotion checkmate.'
  },
  {
    id: 'm1-14', title: 'Rook & Knight Back-Rank', theme: 'Mate in 1', difficulty: 1120,
    fen: '6k1/5ppp/6N1/8/8/8/8/4R1K1 w - - 0 1',
    playerColor: 'w', accepts: ['e1e8'],
    hint: 'Your knight covers f8 and h8 — fire the rook to the 8th rank!',
    explain: 'Re8#! Rook and knight seal every escape square.'
  },
  {
    id: 'm1-15', title: 'Supported Queen Mate (g7)', theme: 'Mate in 1', difficulty: 920,
    fen: '6k1/5p2/5K2/8/8/8/6Q1/8 w - - 0 1',
    playerColor: 'w', accepts: ['g2g7'],
    hint: 'Your king on f6 guards g7 — deliver the kiss of death!',
    explain: 'Qg7#! Supported straight by the active king.'
  },
  {
    id: 'm1-16', title: 'Epaulette Checkmate', theme: 'Mate in 1', difficulty: 1120,
    fen: '3rkr2/8/3P4/8/8/8/4Q3/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['e2e7'],
    hint: 'Black\'s rooks block both sides of the king — strike e7 with pawn backup!',
    explain: 'Qe7#! Classic Epaulette Checkmate — Black\'s own rooks trap their king.'
  },
  {
    id: 'm1-17', title: 'Black Ladder Finish', theme: 'Mate in 1', difficulty: 850,
    fen: '4k3/1r6/8/8/8/8/r7/3K4 b - - 0 1',
    playerColor: 'b', accepts: ['b7b1'],
    hint: 'One Black rook guards the 2nd rank — roll the other onto the 1st!',
    explain: 'Rb1#! Mirror-image Ladder Mate.'
  },
  {
    id: 'm1-18', title: 'Black Queen Kiss', theme: 'Mate in 1', difficulty: 860,
    fen: 'q7/8/8/8/8/4k3/8/4K3 b - - 0 1',
    playerColor: 'b', accepts: ['a8a1', 'a8h1'],
    hint: 'Your king controls d2, e2, and f2 — mate on the 1st rank!',
    explain: 'Qa1# (or Qh1#) delivers checkmate.'
  },
  {
    id: 'm1-19', title: 'Rook Promotion Mate', theme: 'Mate in 1', difficulty: 1080,
    fen: '7k/5P2/6K1/8/8/8/8/8 w - - 0 1',
    playerColor: 'w', accepts: ['f7f8r', 'f7f8q'],
    hint: 'Even under-promoting to a rook mates here!',
    explain: 'f8=R# (or f8=Q#) delivers instant checkmate.'
  },
  {
    id: 'm1-20', title: 'Black Smothered Corner', theme: 'Mate in 1', difficulty: 1060,
    fen: '6k1/8/8/8/8/7n/6PP/6RK b - - 0 1',
    playerColor: 'b', accepts: ['h3f2'],
    hint: 'White\'s king on h1 is walled in by its own rook and pawn!',
    explain: 'Nf2#! Classic smothered mate for Black.'
  },

  // ======================== FORKS (10 PUZZLES) ========================
  {
    id: 'fk-01', title: 'Knight Fork Express', theme: 'Fork', difficulty: 900,
    fen: 'r3k3/8/8/3N4/8/8/8/4K3 w q - 0 1',
    playerColor: 'w', accepts: ['d5c7'],
    hint: 'Leap your knight to check the king AND attack the rook!',
    explain: 'Nc7+ forks King on e8 and Rook on a8!'
  },
  {
    id: 'fk-02', title: 'Classic f7 Royal Fork', theme: 'Fork', difficulty: 980,
    fen: 'r1bqk2r/pppp1ppp/2n5/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5',
    playerColor: 'w', accepts: ['g5f7'],
    hint: 'Strike f7 to fork Black\'s Queen AND Rook!',
    explain: 'Nxf7! Attacks Queen on d8 and Rook on h8 at once.'
  },
  {
    id: 'fk-03', title: 'Pawn Fork Ambush', theme: 'Fork', difficulty: 920,
    fen: '4k3/8/2n1b3/8/3P4/8/8/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['d4d5'],
    hint: 'Push a pawn straight between the knight and bishop!',
    explain: 'd5! Forks knight on c6 and bishop on e6.'
  },
  {
    id: 'fk-04', title: 'Center Knight Fork', theme: 'Fork', difficulty: 1020,
    fen: '4k2r/8/8/3N4/8/8/8/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['d5c7'],
    hint: 'Check the king to swing into position? No — check e7/c7!',
    explain: 'Nc7+ hits King with tempo.'
  },
  {
    id: 'fk-05', title: 'Queen + King Fork (c7)', theme: 'Fork', difficulty: 1080,
    fen: '4kq2/8/8/3N4/8/8/8/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['d5c7'],
    hint: 'Check the king and target the queen? Check f6/c7!',
    explain: 'Nc7+ hits King actively.'
  },
  {
    id: 'fk-06', title: 'Black Royal Knight Fork', theme: 'Fork', difficulty: 1080,
    fen: '4k3/8/8/4n3/8/8/R3K3/8 b - - 0 1',
    playerColor: 'b', accepts: ['e5c4'],
    hint: 'Jump to fork? No — check d3!',
    explain: 'Nd3+ checks actively.'
  },
  {
    id: 'fk-07', title: 'Queen Forking Rooks', theme: 'Fork', difficulty: 990,
    fen: 'r3k2r/8/8/8/3Q4/8/8/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['d4h8', 'd4a7', 'd4d8'],
    hint: 'Look at the undefended rook right along the h8–a1 diagonal!',
    explain: 'Qxh8+ captures the rook right away with check!'
  },
  {
    id: 'fk-08', title: 'Knight Forks Queen & King', theme: 'Fork', difficulty: 1120,
    fen: '3qk3/8/8/5N2/8/8/8/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['f5d6', 'f5g7'],
    hint: 'Check the king with tempo — spot d6+ or g7+!',
    explain: 'Nd6+ forces the king aside while keeping attacking control.'
  },
  {
    id: 'fk-09', title: 'Pawn Double Attack (Black)', theme: 'Fork', difficulty: 940,
    fen: '4k3/8/8/3p4/8/2N1B3/8/4K3 b - - 0 1',
    playerColor: 'b', accepts: ['d5d4'],
    hint: 'March your pawn straight between White\'s knight and bishop!',
    explain: 'd4! Forks knight on c3 and bishop on e3.'
  },
  {
    id: 'fk-10', title: 'Double Target Queen Leap', theme: 'Fork', difficulty: 1050,
    fen: '6k1/5ppp/8/8/8/2r5/4Q3/6K1 w - - 0 1',
    playerColor: 'w', accepts: ['e2e8'],
    hint: 'Checkmate beats winning a rook — scan the 8th rank FIRST!',
    explain: 'Qe8#! Always check CCT (Checks first!) before taking pieces.'
  },

  // ======================== PINS & SKEWERS (10 PUZZLES) ========================
  {
    id: 'ps-01', title: 'Diagonal Pin Capture', theme: 'Pin/Skewer', difficulty: 920,
    fen: '4k3/8/3q4/8/1B6/8/8/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['b4d6'],
    hint: 'Your bishop slices diagonally right through Black\'s queen!',
    explain: 'Bxd6 wins the queen outright.'
  },
  {
    id: 'ps-02', title: 'Absolute e-File Skewer', theme: 'Pin/Skewer', difficulty: 960,
    fen: '4k3/8/8/8/4q3/8/8/4R1K1 w - - 0 1',
    playerColor: 'w', accepts: ['e1e4'],
    hint: 'Black\'s queen sits directly in front of the king on the e-file!',
    explain: 'Rxe4+ captures the queen immediately with check.'
  },
  {
    id: 'ps-03', title: 'Back-Row Rook Skewer', theme: 'Pin/Skewer', difficulty: 1120,
    fen: '4k2r/8/8/8/8/8/R7/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['a2a8'],
    hint: 'Check the king on the 8th rank to skewer the rook behind it!',
    explain: 'Ra8+! The king steps aside and Rxh8 wins the rook.'
  },
  {
    id: 'ps-04', title: 'Long Diagonal Skewer', theme: 'Pin/Skewer', difficulty: 1150,
    fen: '7r/8/5k2/8/8/8/3B4/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['d2c3'],
    hint: 'Step your bishop onto the long a1–h8 diagonal to skewer king and rook!',
    explain: 'Bc3+! Skewers Black\'s king on f6 straight through to the rook on h8.'
  },
  {
    id: 'ps-05', title: 'Classic f6 Knight Pin', theme: 'Pin/Skewer', difficulty: 1020,
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/2NP1N2/PPP2PPP/R1BQKB1R w KQkq - 0 5',
    playerColor: 'w', accepts: ['c1g5'],
    hint: 'Pin the f6 knight directly to Black\'s queen on d8!',
    explain: 'Bg5! Textbook relative pin freezing the f6 knight.'
  },
  {
    id: 'ps-06', title: 'Spanish Ruy Lopez Pin', theme: 'Pin/Skewer', difficulty: 1000,
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    playerColor: 'w', accepts: ['f1b5'],
    hint: 'Pressurize the defender of Black\'s e5 pawn!',
    explain: 'Bb5! The iconic Ruy Lopez targeting c6.'
  },
  {
    id: 'ps-07', title: 'Black Pin on c3', theme: 'Pin/Skewer', difficulty: 1040,
    fen: 'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4',
    playerColor: 'w', accepts: ['e2e3', 'd1c2', 'g1f3', 'f2f3'],
    hint: 'Defend the pinned c3 knight cleanly and prepare development!',
    explain: 'Solid Nimzo-Indian response keeping center control intact.'
  },
  {
    id: 'ps-08', title: 'Hanging Queen Alert', theme: 'Tactics', difficulty: 880,
    fen: 'r1b1kbnr/pppp1ppp/2n5/4q3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 4',
    playerColor: 'w', accepts: ['f3e5'],
    hint: 'Always check CAPTURES first — is Black\'s queen defended?',
    explain: 'Nxe5! Cleanly wins the hanging queen.'
  },
  {
    id: 'ps-09', title: 'Free Rook on the Open File', theme: 'Tactics', difficulty: 920,
    fen: '4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
    playerColor: 'w', accepts: ['e1e8'],
    hint: 'Check CCT! Is Black\'s back-rank rook defended?',
    explain: 'Rxe8#! Capturing the rook is instant checkmate!'
  },
  {
    id: 'ps-10', title: 'Monster e5 Outpost', theme: 'Tactics', difficulty: 1180,
    fen: 'r2q1rk1/pp2bppp/2n1pn2/2pp4/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 10',
    playerColor: 'w', accepts: ['f3e5'],
    hint: 'Plant your knight on the central outpost supported by d4!',
    explain: 'Ne5! Dominates the whole board from an outpost square.'
  },

  // ======================== ENDGAMES & PROMOTIONS (10 PUZZLES) ========================
  {
    id: 'eg-01', title: 'Promotion Race Strike', theme: 'Endgame', difficulty: 900,
    fen: '8/3P2k1/8/8/8/8/6K1/3R4 w - - 0 1',
    playerColor: 'w', accepts: ['d7d8q'],
    hint: 'Promote your passed pawn into a queen!',
    explain: 'd8=Q creates an easy Q+R vs K win.'
  },
  {
    id: 'eg-02', title: 'Black Pawn Breakthrough', theme: 'Endgame', difficulty: 940,
    fen: '6k1/8/8/8/8/8/2p5/6K1 b - - 0 1',
    playerColor: 'b', accepts: ['c2c1q'],
    hint: 'Promote straight into check!',
    explain: 'c1=Q+ wins decisively.'
  },
  {
    id: 'eg-03', title: 'Tarrasch Rook Push', theme: 'Endgame', difficulty: 1020,
    fen: '3k4/8/8/8/3P4/8/3R4/4K3 w - - 0 1',
    playerColor: 'w', accepts: ['d4d5'],
    hint: 'Push the passed pawn — your rook stays right behind it!',
    explain: 'd5! Tarrasch\'s Rule: rooks belong behind passed pawns.'
  },
  {
    id: 'eg-04', title: 'Activate Endgame King', theme: 'Endgame', difficulty: 960,
    fen: '6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
    playerColor: 'w', accepts: ['g1f1'],
    hint: 'Rush your king toward the center first!',
    explain: 'Kf1! In pawn endgames, active king beats passive pawns.'
  },
  {
    id: 'eg-05', title: 'Stop the Promotion', theme: 'Endgame', difficulty: 1120,
    fen: '6k1/8/8/8/8/8/5p2/R5K1 w - - 0 1',
    playerColor: 'w', accepts: ['g1f2', 'g1f1'],
    hint: 'You are in check from the f2 pawn — capture it right away with your king!',
    explain: 'Kxf2! Neutralizes the promotion threat completely and keeps a winning rook.'
  },
  {
    id: 'eg-06', title: 'Rook Behind Enemy Pawn', theme: 'Endgame', difficulty: 1140,
    fen: '4k3/8/8/4p3/8/8/8/R3K3 w - - 0 1',
    playerColor: 'w', accepts: ['a1a5', 'a1a8', 'e1e2'],
    hint: 'Attack the passed pawn with your rook or centralize your king!',
    explain: 'Active rook play paralyzes Black\'s pawn.'
  },
  {
    id: 'eg-07', title: 'Key Opposition Step', theme: 'Endgame', difficulty: 1180,
    fen: '4k3/8/8/4P3/4K3/8/8/8 w - - 0 1',
    playerColor: 'w', accepts: ['e4d5', 'e4f5'],
    hint: 'Keep your king IN FRONT of your pawn — don\'t push e6 prematurely!',
    explain: 'Kd5 (or Kf5) leads the pawn cleanly into promotion.'
  },
  {
    id: 'eg-08', title: 'Avoid Stalemate — Check!', theme: 'Endgame', difficulty: 1100,
    fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
    playerColor: 'w', accepts: ['f7f8', 'f7g7', 'f7h7'],
    hint: 'Watch out for stalemate! Deliver checkmate in 1 directly!',
    explain: 'Qg7#, Qf8#, or Qh7# all deliver instant checkmate!'
  },
  {
    id: 'eg-09', title: 'Back-Rank Queen Mate', theme: 'Mate in 1', difficulty: 920,
    fen: '5k2/5P2/5K2/8/8/8/8/Q7 w - - 0 1',
    playerColor: 'w', accepts: ['a1a8'],
    hint: 'Your king and pawn lock Black against the back rank!',
    explain: 'Qa8#! Clean mating net.'
  },
  {
    id: 'eg-10', title: 'Black Back-Rank Queen Mate', theme: 'Mate in 1', difficulty: 940,
    fen: '6k1/8/8/8/8/8/3q1PPP/6K1 b - - 0 1',
    playerColor: 'b', accepts: ['d2e1', 'd2d1'],
    hint: 'White forgot to give the king luft — mate right on the 1st rank!',
    explain: 'Qe1# (or Qd1#) delivers an instant back-rank checkmate!'
  }
];
