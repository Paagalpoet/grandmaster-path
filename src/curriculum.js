// Chess Mastery Academy — Pedagogical Principles, 7-Tier Campaign, Dojo Puzzles & Opening Lab
// Every FEN and move sequence is validated by tests/verify.mjs

export const MASTERY_PRINCIPLES = [
  {
    id: 'center',
    tier: 'Foundation',
    icon: '◈',
    title: 'Control the Center',
    summary: 'Occupy or attack d4, e4, d5, and e5 early so your pieces radiate across both flanks.',
    rules: [
      'Start with a central pawn (1.e4 or 1.d4) to claim space and free your bishop & queen.',
      'Knights belong near the center — "a knight on the rim is dim."',
      'Even in hypermodern play (like King\'s Indian), fight the center with pieces & pawn breaks.'
    ]
  },
  {
    id: 'development',
    tier: 'Opening',
    icon: '♞',
    title: 'Rapid Development & Tempo',
    summary: 'Bring knights and bishops into active squares before launching attacks or moving the queen.',
    rules: [
      'Develop knights before bishops (their best squares are clearer).',
      'Avoid moving the same piece twice in the opening without a concrete reason.',
      'Don\'t bring the queen out too early — she becomes a tempo target for enemy minor pieces.'
    ]
  },
  {
    id: 'safety',
    tier: 'Opening',
    icon: '♜',
    title: 'King Safety & Castling',
    summary: 'Tuck your king behind a pawn shield early while connecting your rooks.',
    rules: [
      'Aim to castle within the first 8–10 moves.',
      'Keep your castled pawn shield intact unless there is a concrete attacking reward.',
      'If the enemy king is stuck in the center, open files toward it immediately.'
    ]
  },
  {
    id: 'cct',
    tier: 'Tactics',
    icon: '⚡',
    title: 'CCT Thinking Process',
    summary: 'Before every move, scan Checks, Captures, and Threats — for both yourself and your opponent.',
    rules: [
      'Checks are the most forcing moves: the opponent MUST answer them.',
      'Captures win material or remove key defenders.',
      'Threats (forks, pins, skewers, mates) create double problems the opponent cannot solve together.'
    ]
  },
  {
    id: 'blunder-check',
    tier: 'Discipline',
    icon: '🛡',
    title: 'LPDO (Loose Pieces Drop Off)',
    summary: 'Eliminate hanging pieces and check your opponent\'s last-move threat before playing.',
    rules: [
      'Never leave a piece undefended on an open line without calculating every tactic.',
      'Count attackers vs. defenders and check piece values before any trade.',
      'Ask: "If I play this move, what is my opponent\'s strongest reply?"'
    ]
  },
  {
    id: 'structure',
    tier: 'Middlegame',
    icon: '♟',
    title: 'Pawn Structure & Outposts',
    summary: 'Pawns define the soul of the position — they decide which files open and where pieces shine.',
    rules: [
      'Avoid unnecessary isolated, doubled, or backward pawns.',
      'Plant a knight on an outpost — a square enemy pawns can never attack.',
      'Put bishops on open diagonals; keep rooks on open or half-open files.'
    ]
  },
  {
    id: 'worst-piece',
    tier: 'Strategy',
    icon: '♛',
    title: 'Improve Your Worst Piece',
    summary: 'When no immediate tactic exists, find your least active piece and reposition it with purpose.',
    rules: [
      'Grandmasters ask: "What is my worst piece, and where does it dream of going?"',
      'Trade off your "bad bishop" (blocked by your own pawns) or open the center for it.',
      'Double rooks on an open file or invade the 7th rank to paralyze the enemy king.'
    ]
  },
  {
    id: 'endgame',
    tier: 'Endgame',
    icon: '♔',
    title: 'Endgame Mastery',
    summary: 'Activate the king, push passed pawns, and master opposition and mating nets.',
    rules: [
      'In the endgame, your king becomes a fighting piece worth ~4 pawns — march it to the center!',
      'Passed pawns must be pushed; rooks belong BEHIND passed pawns (yours or theirs).',
      'Master opposition: stand directly across from the enemy king to shoulder it out of the way.'
    ]
  }
];

export const CAMPAIGN_LESSONS = [
  // TIER 1: OPENING ARCHITECT
  {
    id: 'open-1',
    tier: 1,
    tierName: 'Opening Architect',
    title: '1. Claim the Golden Center',
    principle: 'Control the Center',
    xp: 50,
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    playerColor: 'w',
    brief: 'Every master game begins with a battle for the four central squares: d4, e4, d5, and e5. Push a central pawn to claim space and open diagonals for your bishop and queen.',
    highlightSquares: ['d4', 'e4', 'd5', 'e5'],
    takeaway: 'Central pawns act as scouts and shield-bearers while opening highways for your minor pieces.',
    steps: [
      {
        accepts: ['e2e4', 'd2d4'],
        hint: 'Move the e-pawn to e4 or the d-pawn to d4 to seize the center immediately.',
        arrows: [{ from: 'e2', to: 'e4', color: 'green' }, { from: 'd2', to: 'd4', color: 'gold' }],
        explain: 'Excellent! You immediately occupied a central square, claimed space, and opened lines for both your bishop and queen.',
        reply: 'e7e5',
        replyExplain: 'Black fights back for the center with 1...e5.'
      },
      {
        accepts: ['g1f3', 'b1c3'],
        hint: 'Now develop a knight toward the center (Nf3 is the most classic attacking move).',
        arrows: [{ from: 'g1', to: 'f3', color: 'green' }],
        explain: 'Brilliant tempo! Developing Nf3 controls both d4 and e5 while preparing kingside castling.'
      }
    ]
  },
  {
    id: 'open-2',
    tier: 1,
    tierName: 'Opening Architect',
    title: '2. Develop with Threat (Italian)',
    principle: 'Rapid Development & Tempo',
    xp: 60,
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
    playerColor: 'w',
    skipFirstReply: true,
    firstReply: { move: 'b8c6', explain: 'Black defends e5 by developing the knight to c6 — following opening principles.' },
    brief: 'In the Opening, every move should either control the center, develop a new piece, or protect the king. Target Black\'s weakest starting square: f7 (defended only by the king).',
    highlightSquares: ['f7', 'c4'],
    takeaway: 'Aim developing pieces at weak targets like f7/f2 so development creates instant pressure.',
    steps: [
      {
        accepts: ['f1c4', 'f1b5'],
        hint: 'Bring your light-squared bishop out actively to c4 (Italian Game) or b5 (Ruy Lopez).',
        arrows: [{ from: 'f1', to: 'c4', color: 'green' }, { from: 'c4', to: 'f7', color: 'gold' }],
        explain: 'Classic mastery! Bc4 targets f7 directly while clearing the kingside so your king can castle next move.',
        reply: 'f8c5',
        replyExplain: 'Black mirrors your plan with ...Bc5, creating the Italian Game.'
      },
      {
        accepts: ['e1g1', 'c2c3', 'd2d3'],
        hint: 'Prioritize king safety by castling kingside (O-O), or prepare a pawn center with c3.',
        arrows: [{ from: 'e1', to: 'g1', color: 'green' }],
        explain: 'Textbook opening play! Your king is sheltered, your rook is entering the game, and your position is rock-solid.'
      }
    ]
  },
  {
    id: 'open-3',
    tier: 1,
    tierName: 'Opening Architect',
    title: '3. Punish an Early Queen',
    principle: 'Rapid Development & Tempo',
    xp: 70,
    fen: 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/8/PPPP1PPP/RNBQKBNR w KQkq - 1 3',
    playerColor: 'w',
    brief: 'Many beginners bring the queen out early hoping for cheap tricks. Don\'t panic! Defend your pawn on e4 while developing a new piece, then kick her around to gain free tempo.',
    highlightSquares: ['e4', 'h4'],
    takeaway: 'Every time you develop a piece while attacking the enemy queen, you win a free move (tempo).',
    steps: [
      {
        accepts: ['b1c3'],
        hint: 'Defend the e4 pawn by developing your queenside knight to c3.',
        arrows: [{ from: 'b1', to: 'c3', color: 'green' }, { from: 'c3', to: 'e4', color: 'gold' }],
        explain: 'Smart! Nc3 protects e4 and puts another piece on an ideal central square without wasting time.',
        reply: 'f8c5',
        replyExplain: 'Aha! Black threatens Scholar\'s Mate on f2 (Qxf2#).'
      },
      {
        accepts: ['g2g3'],
        hint: 'Block the mate threat on f2 by kicking Black\'s queen with a pawn (g3)!',
        arrows: [{ from: 'g2', to: 'g3', color: 'green' }, { from: 'g3', to: 'h4', color: 'red' }],
        explain: 'Great defense! g3 simultaneously stops Qxf2# and forces the queen to retreat.',
        reply: 'h4f6',
        replyExplain: 'Black keeps threatening Qxf2# from f6!'
      },
      {
        accepts: ['g1f3'],
        hint: 'Develop your other knight to f3 — blocking the f-file mate threat with tempo!',
        arrows: [{ from: 'g1', to: 'f3', color: 'green' }],
        explain: 'Perfect! You neutralised Scholar\'s Mate completely and now lead in development with a huge initiative.'
      }
    ]
  },

  // TIER 2: TACTICAL HUNTER
  {
    id: 'tac-1',
    tier: 2,
    tierName: 'Tactical Hunter',
    title: '4. The Royal Knight Fork',
    principle: 'CCT Thinking Process',
    xp: 75,
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
    playerColor: 'w',
    skipFirstReply: true,
    firstReply: { move: 'g8f6', explain: 'Black plays ...Nf6 attacking e4, opening the Two Knights Defense.' },
    brief: 'Use CCT (Checks, Captures, Threats). Your knight can leap toward f7 — creating a devastating fork on the Queen and Rook!',
    highlightSquares: ['f7', 'd8', 'h8'],
    takeaway: 'Knights are deadly fork weapons because no piece can block a knight check.',
    steps: [
      {
        accepts: ['f3g5'],
        hint: 'Attack f7 with a second piece! Jump your knight to g5 to threaten Nxf7 forking Queen and Rook.',
        arrows: [{ from: 'f3', to: 'g5', color: 'green' }, { from: 'g5', to: 'f7', color: 'red' }, { from: 'c4', to: 'f7', color: 'gold' }],
        explain: 'Sharp! Ng5 + Bc4 overload f7. If Black misses the threat, Nxf7 forks Queen & Rook.',
        reply: 'f8c5',
        replyExplain: 'Black blundered by ignoring f7! Now punish it immediately.'
      },
      {
        accepts: ['g5f7'],
        hint: 'Capture on f7 with the knight (Nxf7) to fork the Queen and Rook!',
        arrows: [{ from: 'g5', to: 'f7', color: 'green' }, { from: 'f7', to: 'd8', color: 'red' }, { from: 'f7', to: 'h8', color: 'red' }],
        explain: 'Boom! Royal fork on d8 and h8 — Black must save the queen and lose a full rook.'
      }
    ]
  },
  {
    id: 'tac-2',
    tier: 2,
    tierName: 'Tactical Hunter',
    title: '5. Pin & Win',
    principle: 'CCT Thinking Process',
    xp: 80,
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/2NP1N2/PPP2PPP/R1BQKB1R w KQkq - 0 5',
    playerColor: 'w',
    brief: 'A pin traps an enemy piece in front of a more valuable one (especially the King or Queen). Pin Black\'s knight on f6 and then pressure it.',
    highlightSquares: ['f6', 'd8', 'e8'],
    takeaway: 'Once a piece is pinned, attack it with pawns or minor pieces ("pile up on the pinned piece").',
    steps: [
      {
        accepts: ['c1g5'],
        hint: 'Pin the f6 knight to the Black queen with your dark-squared bishop (Bg5).',
        arrows: [{ from: 'c1', to: 'g5', color: 'green' }, { from: 'g5', to: 'd8', color: 'red' }],
        explain: 'Textbook pin! Black\'s knight on f6 cannot move without exposing the queen on d8.',
        reply: 'h7h6',
        replyExplain: 'Black tries to ask your bishop a question with ...h6 — keep the pin alive!'
      },
      {
        accepts: ['g5h4'],
        hint: 'Retreat to h4 while maintaining the annoying pin along the h4–d8 diagonal!',
        arrows: [{ from: 'g5', to: 'h4', color: 'green' }, { from: 'h4', to: 'd8', color: 'gold' }],
        explain: 'Yes! You keep the pin intact and invite Black to weaken the kingside further with ...g5.'
      }
    ]
  },
  {
    id: 'tac-3',
    tier: 2,
    tierName: 'Tactical Hunter',
    title: '6. The Absolute Skewer',
    principle: 'CCT Thinking Process',
    xp: 85,
    fen: '4k3/8/8/8/4q3/8/8/4R1K1 w - - 0 1',
    playerColor: 'w',
    brief: 'A skewer is a reverse pin: attack the most valuable piece (the King) so it MUST step aside, revealing the piece behind it.',
    highlightSquares: ['e8', 'e4'],
    takeaway: 'Always look down open files, ranks, and diagonals for King + Queen alignments.',
    steps: [
      {
        accepts: ['e1e4'],
        hint: 'Wait — Black\'s queen is RIGHT on the e-file too! Capture it directly with Rxe4+ for a decisive win, or notice how the king sits behind it!',
        arrows: [{ from: 'e1', to: 'e4', color: 'green' }, { from: 'e4', to: 'e8', color: 'red' }],
        explain: 'Look at that alignment — Rxe4+ wins the queen immediately with check!'
      }
    ]
  },
  {
    id: 'tac-4',
    tier: 2,
    tierName: 'Tactical Hunter',
    title: '7. Back-Rank Checkmate',
    principle: 'CCT Thinking Process',
    xp: 90,
    fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
    playerColor: 'w',
    brief: 'Black\'s own pawns on f7, g7, h7 form a deadly prison wall around the king. Exploit the weak back rank for instant checkmate!',
    highlightSquares: ['f7', 'g7', 'h7', 'a8'],
    takeaway: 'Create "luft" (a pawn escape square like h3/g3) early so you never fall victim to back-rank mate.',
    steps: [
      {
        accepts: ['a1a8'],
        hint: 'Slide your rook to the 8th rank (Ra8#) — the pawns block every escape square!',
        arrows: [{ from: 'a1', to: 'a8', color: 'green' }, { from: 'a8', to: 'g8', color: 'red' }],
        explain: 'Checkmate! Always scan the 8th rank for weak kings — and give your own king breathing room!'
      }
    ]
  },

  // TIER 3: POSITIONAL STRATEGIST
  {
    id: 'strat-1',
    tier: 3,
    tierName: 'Positional Strategist',
    title: '8. Occupy the Monster Outpost',
    principle: 'Pawn Structure & Outposts',
    xp: 95,
    fen: 'r2q1rk1/pp2bppp/2n1pn2/2pp4/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 10',
    playerColor: 'w',
    brief: 'An outpost is a square — typically on the 4th, 5th, or 6th rank — that enemy pawns can no longer attack. Plant a knight on e5 where it dominates the board!',
    highlightSquares: ['e5', 'c6', 'd7', 'f7'],
    takeaway: 'A knight firmly anchored on a central outpost often rivals the strength of a rook.',
    steps: [
      {
        accepts: ['f3e5'],
        hint: 'Leap your knight onto the juicy central outpost on e5 (supported by your d4 pawn)!',
        arrows: [{ from: 'f3', to: 'e5', color: 'green' }, { from: 'd4', to: 'e5', color: 'gold' }],
        explain: 'Glorious outpost! From e5 your knight controls c6, d7, f7, g6, and g4 — powering a classic Stonewall/Colle attack.'
      }
    ]
  },
  {
    id: 'strat-2',
    tier: 3,
    tierName: 'Positional Strategist',
    title: '9. Seize the Open File',
    principle: 'Improve Your Worst Piece',
    xp: 95,
    fen: 'r2q1rk1/pp3ppp/2nbpn2/8/3P4/2N1PN2/PPQ2PPP/R4RK1 w - - 0 12',
    playerColor: 'w',
    brief: 'Your rooks are sleepy on a1 and f1. When a file has zero pawns (like the c-file or d-file), park your rook on it first to dominate the middle game.',
    highlightSquares: ['c1', 'c2', 'c8', 'd1'],
    takeaway: 'Rooks come alive on open and half-open files — double them and aim for the 7th rank.',
    steps: [
      {
        accepts: ['a1c1', 'a1d1', 'f1d1', 'f1e1'],
        hint: 'Bring your sleeping a1 rook toward the central files (Rac1 or Rad1) to activate your worst piece.',
        arrows: [{ from: 'a1', to: 'c1', color: 'green' }, { from: 'a1', to: 'd1', color: 'gold' }],
        explain: 'Strategic mastery! Your rooks now press down the center with maximum coordination and future invasion potential.'
      }
    ]
  },
  {
    id: 'strat-3',
    tier: 3,
    tierName: 'Positional Strategist',
    title: '10. Keep Your Pawn Shield Safe',
    principle: 'King Safety & Castling',
    xp: 90,
    fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - - 0 7',
    playerColor: 'w',
    brief: 'A grandmaster always improves their weakest piece without weakening the king. Complete development with your queenside knight or pin the f6 knight instead of randomly pushing king-side pawns.',
    highlightSquares: ['c3', 'e3', 'g5', 'b1'],
    takeaway: 'Every pawn move creates permanent weaknesses behind it — move pawns only with a clear plan.',
    steps: [
      {
        accepts: ['b1c3', 'c1e3', 'c1g5', 'b1d2'],
        hint: 'Finish developing your queenside pieces (Nc3, Be3, or Bg5) while keeping f2/g2/h2 untouched.',
        arrows: [{ from: 'b1', to: 'c3', color: 'green' }, { from: 'c1', to: 'e3', color: 'gold' }],
        explain: 'Super clean positional play! Every piece is now coordinated, your rooks are connected, and your king fortress stays intact.'
      }
    ]
  },

  // TIER 4: KING ATTACKER
  {
    id: 'atk-1',
    tier: 4,
    tierName: 'Master Attacker',
    title: '11. The Classic Greek Gift',
    principle: 'CCT Thinking Process',
    xp: 120,
    fen: 'r1bq1rk1/pppn1ppp/4p3/3p4/3P4/2NBPN2/PPP2PPP/R2QK2R w KQ - 0 9',
    playerColor: 'w',
    brief: 'When Black\'s knight isn\'t guarding h7, your bishop + knight + queen battery can shatter the king\'s fortress!',
    highlightSquares: ['h7', 'g5', 'd3', 'f3'],
    takeaway: 'Greek Gift conditions: Black has no knight on f6, you can follow up with Ng5+, and your Queen enters on h5.',
    steps: [
      {
        accepts: ['d3h7'],
        hint: 'Shatter the castled king with the iconic bishop sacrifice: Bxh7+!',
        arrows: [{ from: 'd3', to: 'h7', color: 'green' }, { from: 'f3', to: 'g5', color: 'gold' }],
        explain: 'Greek Gift unleashed! Wait for Black to accept the sacrifice...',
        reply: 'g8h7',
        replyExplain: 'Black takes the bishop: ...Kxh7. Now bring the knight with check!'
      },
      {
        accepts: ['f3g5'],
        hint: 'Jump in with Ng5+ to rip open the path for your queen to h5!',
        arrows: [{ from: 'f3', to: 'g5', color: 'green' }, { from: 'd1', to: 'h5', color: 'gold' }],
        explain: 'Unstoppable attack! Black must step back to g8 or g6, and Qh5 follows with crushing mating threats.',
        reply: 'h7g8',
        replyExplain: 'Black retreats ...Kg8.'
      },
      {
        accepts: ['d1h5'],
        hint: 'Bring in the queen with Qh5 threatening Qh7# checkmate!',
        arrows: [{ from: 'd1', to: 'h5', color: 'green' }, { from: 'h5', to: 'h7', color: 'red' }],
        explain: 'Masterclass attack! You threatened Qh7# and Qh8#, completely tearing open the enemy king.'
      }
    ]
  },

  // TIER 5: ENDGAME TECHNICIAN
  {
    id: 'end-1',
    tier: 5,
    tierName: 'Endgame Technician',
    title: '12. Activate Your Endgame King',
    principle: 'Endgame Mastery',
    xp: 90,
    fen: '6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
    playerColor: 'w',
    brief: 'In the endgame, queens are gone so your king transforms from a shy monarch into a powerful fighting piece. Rush it to the center immediately!',
    highlightSquares: ['e4', 'd4', 'f2', 'f1'],
    takeaway: 'In pawn endgames, centralizing the king first often decides the entire game.',
    steps: [
      {
        accepts: ['g1f1'],
        hint: 'Start marching your king toward the center via Kf1!',
        arrows: [{ from: 'g1', to: 'f1', color: 'green' }, { from: 'f1', to: 'e2', color: 'gold' }],
        explain: 'Good habit! Never push pawns aimlessly when your king can seize the center first.',
        reply: 'g8f8',
        replyExplain: 'Black starts activating too.'
      },
      {
        accepts: ['f1e2'],
        hint: 'Keep marching — Ke2 grabs even more central reach!',
        arrows: [{ from: 'f1', to: 'e2', color: 'green' }],
        explain: 'Perfect endgame instinct! You now have an active king ready to out-flank Black.'
      }
    ]
  },
  {
    id: 'end-2',
    tier: 5,
    tierName: 'Endgame Technician',
    title: '13. Win the Key Opposition',
    principle: 'Endgame Mastery',
    xp: 110,
    fen: '4k3/8/8/4P3/4K3/8/8/8 w - - 0 1',
    playerColor: 'w',
    brief: 'In King + Pawn vs King, the king must walk IN FRONT of the pawn and take "Opposition" — standing directly facing the enemy king with one square between you.',
    highlightSquares: ['e6', 'e5', 'd5', 'f5'],
    takeaway: 'Always keep your king ahead of your pawn. Taking the opposition forces the enemy king sideways.',
    steps: [
      {
        accepts: ['e4d5', 'e4f5'],
        hint: 'March your king IN FRONT of the pawn (Kd5 or Kf5) — DO NOT push e6 yet!',
        arrows: [{ from: 'e4', to: 'd5', color: 'green' }, { from: 'e4', to: 'f5', color: 'gold' }],
        explain: 'Yes! Your king leads the way like a bodyguard so Black cannot blockade.',
        reply: 'e8e7',
        replyExplain: 'Black tries to hold directly in front of your pawn.'
      },
      {
        accepts: ['e5e6', 'd5c6'],
        hint: 'Drive your pawn to e6 (protected by your king) or step up to c6 to keep out-flanking the enemy king!',
        arrows: [{ from: 'e5', to: 'e6', color: 'green' }],
        explain: 'Great progress! In King+Pawn endgames, reaching the 6th rank with your king ahead of the pawn guarantees promotion.'
      }
    ]
  },
  {
    id: 'end-3',
    tier: 5,
    tierName: 'Endgame Technician',
    title: '14. Rook Behind the Passed Pawn',
    principle: 'Endgame Mastery',
    xp: 105,
    fen: '3k4/8/8/8/3P4/8/3R4/4K3 w - - 0 1',
    playerColor: 'w',
    brief: 'A passed pawn has no enemy pawns blocking or able to capture it. Tarrasch\'s Rule: push the pawn while your rook supports it cleanly from behind!',
    highlightSquares: ['d5', 'd6', 'd7', 'd8'],
    takeaway: 'Tarrasch\'s Rule: rooks belong behind passed pawns — both yours (to push) and your opponent\'s (to stop).',
    steps: [
      {
        accepts: ['d4d5'],
        hint: 'Push the passed pawn forward (d5) — your rook stays safely behind, increasing its own scope every step!',
        arrows: [{ from: 'd4', to: 'd5', color: 'green' }, { from: 'd2', to: 'd8', color: 'gold' }],
        explain: 'Passed pawns must be pushed! Notice how each advance gives your rook more room to breathe behind it.',
        reply: 'd8d7',
        replyExplain: 'Black steps up to try to blockade.'
      },
      {
        accepts: ['d5d6', 'e1e2'],
        hint: 'Either bring your king closer (Ke2) or keep marching d6 with rook support.',
        arrows: [{ from: 'e1', to: 'e2', color: 'green' }],
        explain: 'Clean conversion! Combined force of King + Rook + Passed Pawn wins effortlessly.'
      }
    ]
  },
  {
    id: 'end-4',
    tier: 5,
    tierName: 'Endgame Technician',
    title: '15. Deliver the Queen Checkmate',
    principle: 'Endgame Mastery',
    xp: 120,
    fen: '4k3/8/4K3/8/8/8/8/Q7 w - - 0 1',
    playerColor: 'w',
    brief: 'Your king and queen have boxed Black\'s king against the back rank. Deliver the final decisive checkmate!',
    highlightSquares: ['a8', 'd7', 'e7', 'f7'],
    takeaway: 'In K+Q vs K, always double-check you don\'t accidentally stalemate — deliver check with king support!',
    steps: [
      {
        accepts: ['a1a8', 'a1h8'],
        hint: 'Slide your queen to the 8th rank (Qa8# or Qh8#) — your king on e6 takes away all 7th-rank escapes!',
        arrows: [{ from: 'a1', to: 'a8', color: 'green' }, { from: 'e6', to: 'e7', color: 'gold' }],
        explain: 'CHECKMATE! Now master Tier 6 Breakthrough Tactics below to push toward 1800+ Elo!'
      }
    ]
  },

  // TIER 6: BREAKTHROUGH TACTICS (1200 -> 1800+ ELO)
  {
    id: 'brk-1',
    tier: 6,
    tierName: 'Breakthrough Tactics',
    title: '16. Discovered Check Unmasked',
    principle: 'CCT Thinking Process',
    xp: 125,
    fen: '3k4/8/8/3q4/3N4/8/8/3R2K1 w - - 0 1',
    playerColor: 'w',
    brief: 'A discovered attack happens when moving one piece unmasks a hidden attack behind it. Jump your knight off the d-file to discover CHECK from your rook while attacking Black\'s queen!',
    highlightSquares: ['d4', 'd8', 'd5', 'c6'],
    takeaway: 'Because the opponent MUST answer the discovered check, your moving piece gets a free strike on the queen or rook!',
    steps: [
      {
        accepts: ['d4c6', 'd4e6'],
        hint: 'Leap your knight to c6 or e6 — your rook on d1 immediately yells CHECK while your knight hits the queen!',
        arrows: [{ from: 'd4', to: 'c6', color: 'green' }, { from: 'd1', to: 'd8', color: 'red' }, { from: 'c6', to: 'd5', color: 'gold' }],
        explain: 'Deadly discovered check! Black must move the king out of check while losing the queen next move.'
      }
    ]
  },
  {
    id: 'brk-2',
    tier: 6,
    tierName: 'Breakthrough Tactics',
    title: '17. The Double Check Fork',
    principle: 'CCT Thinking Process',
    xp: 130,
    fen: '4k3/8/8/1q6/4N3/8/8/4R1K1 w - - 0 1',
    playerColor: 'w',
    brief: 'A Double Check / Discovered Check + Fork gives your opponent zero good replies — moving the knight unveils the rook check AND attacks Black\'s queen on b5!',
    highlightSquares: ['e4', 'd6', 'e8', 'b5'],
    takeaway: 'Always look for Knight + Rook/Bishop alignments pointing straight at the enemy king!',
    steps: [
      {
        accepts: ['e4d6'],
        hint: 'Jump your knight to d6 — it checks the king, discovers a rook check, AND forks the queen on b5!',
        arrows: [{ from: 'e4', to: 'd6', color: 'green' }, { from: 'e1', to: 'e8', color: 'red' }, { from: 'd6', to: 'b5', color: 'gold' }],
        explain: 'Brutal! Double check forces the king to move — no block or capture saves Black from losing the queen!'
      }
    ]
  },
  {
    id: 'brk-3',
    tier: 6,
    tierName: 'Breakthrough Tactics',
    title: '18. Deflect the Back-Rank Guard',
    principle: 'CCT Thinking Process',
    xp: 135,
    fen: '5rk1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
    playerColor: 'w',
    brief: 'Black\'s rook on f8 is the ONLY guard protecting the weak back rank. Overload & deflect it with a dramatic queen sacrifice so your rook finishes with checkmate!',
    highlightSquares: ['e8', 'f8', 'g8'],
    takeaway: 'When one tired defender stops checkmate, sacrifice or trade it away first!',
    steps: [
      {
        accepts: ['e2e8'],
        hint: 'Strike e8 with your queen (Qe8!) — your rook on e1 backs her up!',
        arrows: [{ from: 'e2', to: 'e8', color: 'green' }, { from: 'e1', to: 'e8', color: 'gold' }],
        explain: 'Brilliant deflection! Black must trade the only guard...',
        reply: 'f8e8',
        replyExplain: 'Black takes your queen with ...Rxe8. Now finish the back-rank mate!'
      },
      {
        accepts: ['e1e8'],
        hint: 'Recapture with Rxe8# for forced checkmate!',
        arrows: [{ from: 'e1', to: 'e8', color: 'green' }],
        explain: 'CHECKMATE! Deflecting the overloaded defender won the entire game in 2 crisp moves!'
      }
    ]
  },
  {
    id: 'brk-4',
    tier: 6,
    tierName: 'Breakthrough Tactics',
    title: '19. Zwischenzug (In-Between Check)',
    principle: 'CCT Thinking Process',
    xp: 135,
    fen: '3k4/8/8/8/1r1B4/8/8/3Q2K1 w - - 0 1',
    playerColor: 'w',
    brief: 'Don\'t play on autopilot! Instead of moving pieces passively, slip in a forcing bishop check that simultaneously attacks the enemy rook on b4!',
    highlightSquares: ['d4', 'c5', 'b6', 'b4', 'd8'],
    takeaway: 'Before every automatic move or recapture, ask: "Do I have a stronger check or bigger threat FIRST?"',
    steps: [
      {
        accepts: ['d4c5', 'd4b6'],
        hint: 'Step your bishop to c5 or b6 — unleashing discovered check from the queen while hitting the b4 rook!',
        arrows: [{ from: 'd4', to: 'c5', color: 'green' }, { from: 'd1', to: 'd8', color: 'red' }, { from: 'c5', to: 'b4', color: 'gold' }],
        explain: 'Master-level Zwischenzug + discovered check! You win the rook completely for free!'
      }
    ]
  }
];

// Re-export expanded verified databases (50 Tactical Dojo puzzles + 16 Opening Lab repertoires)
export { DOJO_PUZZLES } from './puzzles_db.js';
export { OPENING_LAB } from './openings_db.js';
