// Grandmaster Path — Mega Offline Chess Phrase & Problem-Catch Dictionary + Live Board Context Engine
// Supports phonetic Android STT quirks, fuzzy typo matching (Levenshtein), full app voice commands,
// blindfold board readouts, mistake diagnosis, 30+ openings, tactics, endgames & live engine analysis.

import { PIECE_VALUES, coordToSq, opp, pieceName } from './engine.js';
import { levenshtein } from './voice_parser.js';

// Phonetic & common STT typo fixes applied BEFORE dictionary phrase matching
const DICT_TYPO_MAP = {
  cassel: 'castle', kassel: 'castle', castel: 'castle', castles: 'castle',
  forck: 'fork', forc: 'fork', forks: 'fork', pork: 'fork',
  pen: 'pin', pinned: 'pin', pins: 'pin',
  sewer: 'skewer', skewers: 'skewer',
  night: 'knight', nite: 'knight', knite: 'knight', nights: 'knight', knights: 'knight',
  book: 'rook', rock: 'rook', rooks: 'rook',
  bish: 'bishop', bishup: 'bishop', bishops: 'bishop',
  chase: 'chess', ches: 'chess',
  blundr: 'blunder', blundered: 'blunder', blunders: 'blunder',
  stalemat: 'stalemate', stale: 'stalemate',
  oposition: 'opposition', oposition: 'opposition',
  zugzwng: 'zugzwang', zugzang: 'zugzwang',
  fiancheto: 'fianchetto', fianketto: 'fianchetto',
  itallian: 'italian', sicialian: 'sicilian', cicilian: 'sicilian',
  scholers: 'scholars', scholar: 'scholars',
  loopez: 'lopez', roy: 'ruy', rui: 'ruy',
  gambett: 'gambit', gambits: 'gambit',
  expalin: 'explain', xplain: 'explain',
  haning: 'hanging', hangin: 'hanging',
  daner: 'danger', dangr: 'danger',
  wining: 'winning', loosing: 'losing',
  opning: 'opening', openin: 'opening',
  endgam: 'endgame', midgame: 'middlegame',
  trapped: 'trap', tarrasch: 'tarrasch', tarash: 'tarrasch',
  zwischenzug: 'zwischenzug', zwishenzug: 'zwischenzug', swishenzug: 'zwischenzug',
  xray: 'x ray', exray: 'x ray', xrays: 'x ray',
  pasent: 'passant', passent: 'passant',
  karo: 'caro', kan: 'kann',
  pawns: 'pawn', queens: 'queen', kings: 'king',
  checkmated: 'checkmate', mat: 'mate',
  practise: 'practice', stretagy: 'strategy', stratgy: 'strategy',
  approch: 'approach', aproach: 'approach', reson: 'reason', resoning: 'reasoning',
  undestand: 'understand', understnd: 'understand', confusd: 'confused',
  tacticks: 'tactics', tactic: 'tactics',
  develp: 'develop', development: 'develop', developed: 'develop',
  centr: 'center', centre: 'center', central: 'center',
  outposts: 'outpost', files: 'file', ranks: 'rank',
  captures: 'capture', capturing: 'capture', threats: 'threat'
};

// Broad stopword set so only high-signal words trigger single-word fuzzy matches
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'her', 'was', 'one', 'our',
  'out', 'has', 'his', 'how', 'man', 'new', 'now', 'old', 'see', 'two', 'way', 'who',
  'did', 'get', 'let', 'put', 'say', 'she', 'too', 'use', 'what', 'when', 'with', 'this',
  'that', 'from', 'they', 'have', 'here', 'been', 'will', 'your', 'just', 'like', 'some',
  'make', 'should', 'would', 'could', 'about', 'there', 'which', 'their', 'explain', 'tell',
  'mean', 'does', 'into', 'more', 'very', 'good', 'best', 'move', 'piece', 'game', 'play',
  'anything', 'something', 'right', 'please', 'coach', 'hey', 'hello', 'wait', 'stop',
  'want', 'need', 'give', 'show', 'what', 'why', 'am', 'is', 'in', 'to', 'of', 'on', 'at', 'my'
]);

const DICTIONARY = [
  // =========================================================================
  // 1. LIVE BOARD ANALYSIS & REAL-TIME PROBLEM CATCHERS
  // =========================================================================
  {
    id: 'if_ignore_threat',
    triggers: [
      'what happens if i ignore', 'if i skip it', 'if i ignore it', 'what if i skip',
      'what can they do next', 'what can opponent do', 'their next move', 'if i do nothing',
      'show me their threat', 'show threat', 'what if i miss it', 'what happens next',
      'what are they going to do', 'show their best move', 'what is their threat'
    ],
    handler: 'live_threat_preview'
  },
  {
    id: 'is_queen_dying',
    triggers: [
      'is my queen going to die', 'is my queen safe', 'save my queen', 'protect my queen',
      'is my queen attacked', 'queen in danger', 'attacking my queen', 'queen trapped',
      'am i losing my queen'
    ],
    handler: 'live_queen_check'
  },
  {
    id: 'which_save_first',
    triggers: [
      'what should i save first', 'which piece should i save', 'save which piece',
      'both attacked', 'two pieces attacked', 'which piece is more important',
      'what to save first', 'save first'
    ],
    handler: 'live_save_first'
  },
  {
    id: 'why_cant_move',
    triggers: [
      'why cant i move there', 'why cant i move', 'why is this illegal', 'piece wont move',
      'cant move my piece', 'why wont it move', 'illegal move why', 'cant go there',
      'why is it stuck', 'not letting me move'
    ],
    handler: 'live_why_illegal'
  },
  {
    id: 'first_step_checklist',
    triggers: [
      'what should i do first', 'where do i start', 'too many pieces', 'overwhelmed',
      'im scared', 'i am scared', 'im nervous', 'help me think', 'simple steps',
      'how to choose a move', 'easy checklist', 'step by step'
    ],
    handler: 'live_first_steps'
  },
  {
    id: 'pawn_disappeared',
    triggers: [
      'why did my pawn disappear', 'pawn disappeared', 'he cheated', 'she cheated',
      'is that cheating', 'computer cheated', 'weird move', 'king jumped two',
      'pawn jumped over', 'captured empty square', 'how did he take that'
    ],
    answer: 'Not cheating — it\'s one of chess\'s 3 special rules! 1) En passant: if your pawn jumps 2 squares beside an enemy pawn, they can capture it "in passing" on the very next turn! 2) Castling: king jumps 2 squares and rook hops over to stay safe. 3) Promotion: a pawn reaching the far row turns into a Queen!'
  },
  {
    id: 'why_knight_jump',
    triggers: [
      'why can the knight jump', 'can knights jump over', 'why horse jumps',
      'how does horse jump', 'only piece that jumps', 'jump over pieces'
    ],
    answer: 'The knight (horse!) is the ONLY piece in chess allowed to jump right over both friendly and enemy pieces in an L-shape (2 squares one way + 1 square sideways). That\'s why it loves crowded, blocked positions!'
  },
  {
    id: 'two_kings_touch',
    triggers: [
      'can kings touch', 'why cant king take', 'king capture king', 'can king move into check',
      'why cant i take the king'
    ],
    answer: 'Kings can NEVER stand next to each other (there must always be at least 1 square between them) and a king can NEVER step onto an attacked square. That\'s why kings help trap each other in endgames!'
  },
  {
    id: 'how_to_checkmate',
    triggers: [
      'how do i checkmate', 'how to trap king', 'check vs checkmate',
      'difference between check and checkmate', 'what is checkmate', 'how to win the game'
    ],
    answer: 'CHECK means the enemy king is under attack right now (they can move away, block, or capture the attacker). CHECKMATE means the king is in check AND has zero legal ways to escape — you win! Use 2 pieces together (like Queen + King or Rook + Rook) to box the king against the edge.'
  },
  {
    id: 'make_a_queen',
    triggers: [
      'how to get a queen', 'make a queen', 'promote pawn', 'turn pawn into queen',
      'can i have two queens', 'pawn reaches end', 'get my queen back'
    ],
    answer: 'YES — you can even have TWO (or more!) queens! March any pawn all the way to the last rank (rank 8 for White, rank 1 for Black), and it transforms into a Queen (or Rook, Bishop, or Knight). Tip: march your king in front of the pawn in endgames!'
  },
  {
    id: 'fair_trade',
    triggers: [
      'is it a fair trade', 'worth the trade', 'bishop or knight', 'should i take',
      'trade my bishop', 'trade my knight', 'can i trade'
    ],
    answer: 'Quick trade rule: Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9! Trading 3 for 3 is fair; trading 3 for 5 wins big! In wide-open boards, keep bishops; in crowded blocked boards, knights are extra sneaky.'
  },
  {
    id: 'why_this_context',
    triggers: [
      'why this approach', 'why this', 'why this move', 'why this plan', 'why this idea',
      'why this lesson', 'why this opening', 'why this square', 'why', 'why that', 'why here',
      'explain why', 'explain this', 'explain approach', 'explain strategy', 'explain that',
      'why do this', 'why play this', 'why should i do this', 'why should i', 'why is this good',
      'why is this important', 'why does this work', 'why not another move', 'why not something else',
      'what is the point', 'whats the point', 'what is the idea', 'whats the idea',
      'what is the reason', 'whats the reason', 'what is the purpose', 'purpose of this',
      'how does this help', 'reasoning', 'reason', 'tell me why', 'i dont understand',
      'dont understand', 'not clear', 'confused', 'elaborate', 'tell me more', 'say more',
      'go deeper', 'give more detail', 'why are we doing this', 'what does this achieve'
    ],
    handler: 'live_why_this'
  },
  {
    id: 'best_move',
    triggers: [
      'what should i do', 'best move', 'what to play', 'suggest a move', 'help me move',
      'next move', 'give me a hint', 'hint', 'what now', 'im stuck', 'i am stuck',
      'i dont know what to play', 'what is good here', 'recommended move', 'idea here',
      'show move', 'show best move', 'strongest move', 'what move', 'what would magnus play',
      'what would a grandmaster play', 'help me out', 'what do you suggest', 'guide me',
      'what next', 'any good move', 'recommend', 'top move', 'computer move', 'engine move'
    ],
    handler: 'live_best_move'
  },
  {
    id: 'evaluation',
    triggers: [
      'who is winning', 'am i winning', 'am i losing', 'who is better', 'what is the score',
      'evaluation', 'eval', 'how am i doing', 'position assessment', 'advantage',
      'how is my position', 'status', 'who has the advantage', 'whats the eval',
      'am i ahead', 'am i behind', 'is this equal', 'is this drawn', 'am i winning or losing',
      'score check', 'position score', 'how bad is it', 'how good is it'
    ],
    handler: 'live_eval'
  },
  {
    id: 'hanging_danger',
    triggers: [
      'what is hanging', 'anything hanging', 'whats hanging', 'hanging', 'hanging piece',
      'undefended', 'am i safe', 'any danger', 'in danger', 'what is attacked', 'attacked',
      'threat', 'what did they threaten', 'opponent threat', 'their threat', 'what are they planning',
      'am i losing a piece', 'blunder check', 'lpdo', 'loose piece', 'is anything attacked',
      'whats under attack', 'under attack', 'am i getting attacked', 'danger check',
      'is any piece free', 'free piece', 'can they take anything', 'did i leave something hanging',
      'did i blunder', 'is this safe', 'safe here', 'am i in trouble', 'watch out for'
    ],
    handler: 'live_danger'
  },
  {
    id: 'cct_scan',
    triggers: [
      'checks captures threats', 'cct', 'forcing moves', 'any checks', 'any captures',
      'scan tactics', 'tactics here', 'can i check', 'can i capture', 'candidate moves',
      'what checks', 'what captures', 'list checks', 'list captures', 'show forcing',
      'do i have a tactic', 'any tactic', 'run cct', 'check cct', 'tactical scan',
      'forcing lines', 'any free captures'
    ],
    handler: 'live_cct'
  },
  {
    id: 'plan',
    triggers: [
      'what is my plan', 'game plan', 'strategy here', 'what should be my plan',
      'how to play this position', 'what phase', 'opening middlegame endgame',
      'principles here', 'what to focus on', 'what should i focus on', 'my strategy',
      'strategic plan', 'weakest area', 'what is weak', 'how to improve my position',
      'long term plan', 'direction', 'goal here', 'whats my goal'
    ],
    handler: 'live_plan'
  },
  {
    id: 'king_status',
    triggers: [
      'is my king safe', 'king safety', 'should i castle', 'can i castle', 'why cant i castle',
      'when to castle', 'my king', 'pawn shield', 'castle check', 'is castle legal',
      'is my king in danger', 'king status', 'enemy king', 'their king safe', 'attack their king'
    ],
    handler: 'live_king'
  },
  {
    id: 'why_bad_last',
    triggers: [
      'why was my move bad', 'why was that a blunder', 'why was that a mistake',
      'compare my move', 'last move mistake', 'why not my move', 'what was better than my move',
      'explain my blunder', 'was my last move good', 'grade my move'
    ],
    handler: 'live_why_last'
  },
  {
    id: 'last_move',
    triggers: [
      'last move', 'explain last move', 'what just happened', 'why did they play that',
      'previous move', 'what did i just play', 'what did they play', 'what did black play',
      'what did white play', 'repeat last move', 'opponent last move'
    ],
    handler: 'live_last_move'
  },
  {
    id: 'development_status',
    triggers: [
      'how is my development', 'am i developed', 'worst piece', 'undeveloped',
      'sleeping piece', 'inactive piece', 'which piece to improve', 'what is my worst piece',
      'lazy piece', 'stuck piece', 'back rank pieces', 'which piece should i move'
    ],
    handler: 'live_development'
  },
  {
    id: 'center_status',
    triggers: [
      'center control', 'who controls the center', 'my center', 'the center', 'central squares',
      'am i controlling center', 'center score', 'do i own the center'
    ],
    handler: 'live_center'
  },
  {
    id: 'pawn_status',
    triggers: [
      'pawn structure', 'my pawns', 'weak pawns', 'doubled pawns', 'isolated pawns',
      'passed pawns', 'bad pawns', 'any passed pawn', 'how are my pawns', 'pawn weaknesses'
    ],
    handler: 'live_pawns'
  },
  {
    id: 'material_count',
    triggers: [
      'material', 'who has more pieces', 'piece count', 'how much am i up',
      'how much am i down', 'captured pieces', 'whats the material', 'material count',
      'am i up material', 'am i down material', 'count pieces'
    ],
    handler: 'live_material'
  },
  {
    id: 'read_board',
    triggers: [
      'read the board', 'read board', 'where are my pieces', 'list my pieces', 'describe board',
      'describe position', 'blindfold', 'tell me the board', 'all pieces', 'whats on the board',
      'where is everything', 'my army'
    ],
    handler: 'live_read_board'
  },
  {
    id: 'where_piece',
    triggers: [
      'where is my queen', 'where is my king', 'where is my knight', 'where are my knights',
      'where is my bishop', 'where are my bishops', 'where is my rook', 'where are my rooks',
      'legal moves for knight', 'legal moves for queen', 'legal moves for bishop',
      'legal moves for rook', 'where can my knight go', 'where can my queen go',
      'where can my bishop go', 'where can my rook go', 'show legal moves'
    ],
    handler: 'live_locate_piece'
  },
  {
    id: 'should_trade',
    triggers: [
      'should i trade queens', 'trade queens', 'should i trade', 'simplify', 'swap pieces',
      'exchange pieces', 'trade down', 'when to trade', 'queen trade'
    ],
    handler: 'live_should_trade'
  },
  {
    id: 'turn_check',
    triggers: [
      'whose turn', 'who moves', 'is it my turn', 'whos turn', 'move number', 'what move is it'
    ],
    handler: 'live_turn'
  },

  // =========================================================================
  // 2. FULL APP HANDS-FREE VOICE COMMANDS
  // =========================================================================
  { id: 'cmd_undo', triggers: ['undo', 'take back', 'go back', 'revert move', 'undo move', 'oops undo', 'take it back'], command: 'undo' },
  { id: 'cmd_flip', triggers: ['flip board', 'turn board', 'rotate board', 'switch side', 'flip the board'], command: 'flip' },
  { id: 'cmd_reset', triggers: ['reset board', 'restart', 'new game', 'start over', 'fresh game', 'restart lesson', 'restart match'], command: 'reset' },
  { id: 'cmd_xray', triggers: ['x ray', 'xray', 'control map', 'show control', 'heatmap', 'toggle xray', 'toggle control'], command: 'xray' },
  { id: 'cmd_radar', triggers: ['danger radar', 'show threats', 'highlight hanging', 'toggle radar', 'toggle danger'], command: 'radar' },
  { id: 'cmd_center_hl', triggers: ['highlight center', 'center focus', 'show center', 'toggle center'], command: 'center' },
  { id: 'cmd_repeat', triggers: ['repeat', 'say again', 'pardon', 'what did you say', 'repeat that', 'one more time'], command: 'repeat' },
  { id: 'cmd_mute', triggers: ['stop talking', 'be quiet', 'quiet', 'mute voice', 'shut up', 'silence', 'turn off voice', 'voice off'], command: 'mute' },
  { id: 'cmd_voice_on', triggers: ['turn on voice', 'voice on', 'speak to me', 'talk to me', 'unmute voice', 'enable voice'], command: 'voice_on' },
  { id: 'cmd_mode_campaign', triggers: ['open campaign', 'go to campaign', 'lessons', 'start lesson', 'campaign mode'], command: 'mode_campaign' },
  { id: 'cmd_mode_spar', triggers: ['coached match', 'play match', 'play game', 'play ai', 'start match', 'spar mode'], command: 'mode_spar' },
  { id: 'cmd_mode_dojo', triggers: ['tactical dojo', 'open dojo', 'puzzles', 'puzzle mode', 'start puzzle', 'dojo'], command: 'mode_dojo' },
  { id: 'cmd_mode_openings', triggers: ['opening lab', 'openings mode', 'study openings', 'open lab'], command: 'mode_openings' },
  { id: 'cmd_principles', triggers: ['open principles', 'show principles', '8 pillars', 'eight pillars', 'pillars of chess'], command: 'mode_principles' },
  { id: 'cmd_archive', triggers: ['saved games', 'open archive', 'backup', 'export pgn', 'match history', 'game history'], command: 'open_archive' },
  { id: 'cmd_next', triggers: ['next lesson', 'next puzzle', 'next step', 'step forward', 'advance lesson', 'forward'], command: 'step_next' },
  { id: 'cmd_prev', triggers: ['previous lesson', 'previous puzzle', 'previous move', 'step back', 'go previous'], command: 'step_prev' },
  { id: 'cmd_theme', triggers: ['switch theme', 'change theme', 'board theme', 'change color', 'green board', 'maple board', 'dark board'], command: 'theme' },
  { id: 'cmd_voice_mode', triggers: ['hands free', 'continuous listening', 'voice mode', 'voice only mode', 'listen continuously'], command: 'toggle_handsfree' },

  // =========================================================================
  // 3. OPENING PRINCIPLES, ENCYCLOPEDIA (30+ OPENINGS) & TRAPS
  // =========================================================================
  {
    id: 'open_principles',
    triggers: ['opening principles', 'opening rules', 'how to start', 'first moves', 'golden rules of opening', 'start of game', 'how to open', 'opening tips', 'opening checklist'],
    answer: 'Opening Golden Rules: 1) Claim the center with e4 or d4. 2) Develop knights before bishops toward the center. 3) Don\'t move the same piece twice or bring your queen out early. 4) Castle within the first 8 to 10 moves to shelter your king and connect your rooks.'
  },
  {
    id: 'why_castle',
    triggers: ['why castle', 'castling', 'how to castle', 'kingside castle', 'queenside castle', 'castling rules', 'benefits of castling'],
    answer: 'Castling does two powerful jobs in one turn: it tucks your king safely behind a pawn shield and launches your rook toward the center. You can\'t castle if your king or rook already moved, if in check, or if the king crosses an attacked square.'
  },
  {
    id: 'early_queen',
    triggers: ['early queen', 'queen out early', 'why not queen', 'stop queen attack', 'bring queen out', 'moving queen too early'],
    answer: 'Bringing your queen out early lets your opponent develop knights and bishops with free tempo by attacking her. When facing an early queen, defend calmly with minor pieces, kick her back safely, and seize a massive lead in development.'
  },
  {
    id: 'same_piece_twice',
    triggers: ['move same piece twice', 'moving same piece', 'why develop new piece', 'all pieces out'],
    answer: 'Moving the same piece twice in the opening wastes tempo while the rest of your army sleeps on the back rank. Break that rule only for concrete tactics — like winning material, dodging an attack, or preventing checkmate.'
  },
  {
    id: 'tempo',
    triggers: ['tempo', 'what is tempo', 'lose tempo', 'gain tempo', 'free move', 'initiative tempo'],
    answer: 'A tempo is a single turn of time. You gain tempo when a move improves your position AND forces your opponent to react immediately — like developing a bishop while attacking a queen.'
  },
  {
    id: 'fianchetto',
    triggers: ['fianchetto', 'bishop on g2', 'bishop on g7', 'bishop on b2', 'bishop on b7', 'long diagonal bishop'],
    answer: 'A fianchetto puts your bishop on the long diagonal (g2, g7, b2, or b7) behind a one-step pawn move. It turns the bishop into a sniper cutting right across the board — protect its pawn triangle around your king!'
  },
  {
    id: 'italian',
    triggers: ['italian game', 'giuoco piano', 'bishop c4', 'target f7', 'italian opening'],
    answer: 'Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4): develop fast, aim straight at Black\'s weakest square f7, castle early, then prepare c3 and d4 to open the center.'
  },
  {
    id: 'ruy_lopez',
    triggers: ['ruy lopez', 'spanish opening', 'spanish game', 'bishop b5', 'morphy defense'],
    answer: 'Ruy Lopez (1.e4 e5 2.Nf3 Nc6 3.Bb5): put long-term pressure on the c6 knight defending e5, castle quickly, build a center with c3 and d4, and slowly squeeze Black.'
  },
  {
    id: 'scotch',
    triggers: ['scotch game', 'scotch opening', 'e4 e5 nf3 nc6 d4'],
    answer: 'Scotch Game (1.e4 e5 2.Nf3 Nc6 3.d4): smash the center immediately on move 3 to open lines for both bishops and launch rapid active piece play.'
  },
  {
    id: 'petrov_philidor',
    triggers: ['petrov', 'petroff', 'russian defense', 'philidor', 'four knights', 'vienna game', 'kings gambit'],
    answer: 'Open-game cousins: Petrov (2...Nf6) mirrors symmetrically and aims to draw/counterattack solidly. Philidor (2...d6) builds a sturdy wedge. Four Knights is calm and symmetrical. Vienna (2.Nc3) and King\'s Gambit (2.f4) aim for sharp kingside attacks!'
  },
  {
    id: 'sicilian',
    triggers: ['sicilian', 'sicilian defense', 'c5 defense', 'against e4', 'najdorf', 'dragon sicilian', 'open sicilian'],
    answer: 'Sicilian Defense (1.e4 c5): Black\'s sharpest weapon vs 1.e4. Trade a flank c-pawn for White\'s central d-pawn to win the half-open c-file and fierce counterplay! Najdorf plays ...a6; Dragon fianchettoes ...g6/...Bg7.'
  },
  {
    id: 'french_caro',
    triggers: ['french defense', 'caro kann', 'solid defense', 'e6 defense', 'c6 defense', 'french opening'],
    answer: 'French (e6+d5) and Caro-Kann (c6+d5) challenge e4 solidly. In the French, counter-strike with ...c5 and watch the trapped light-squared bishop. In the Caro-Kann, develop the light-squared bishop outside BEFORE playing ...e6.'
  },
  {
    id: 'scandinavian_pirc_alekhine',
    triggers: ['scandinavian', 'center counter', 'alekhine defense', 'pirc', 'modern defense'],
    answer: 'Alternative e4 replies: Scandinavian (1...d5) grabs open lines immediately (watch early queen tempo!). Alekhine (1...Nf6) provokes White pawns forward to attack them later. Pirc/Modern (...d6/...g6) use hypermodern flank pressure.'
  },
  {
    id: 'queens_gambit',
    triggers: ['queens gambit', 'queen gambit', 'c4 opening', 'd4 d5 c4', 'qgd', 'qga', 'slav defense', 'semi slav'],
    answer: 'Queen\'s Gambit (1.d4 d5 2.c4): offer a wing pawn to deflect Black\'s central d5 pawn away. Declined (e6) and Slav (c6) hold d5 firmly; Accepted (dxc4) usually gives White effortless center dominance.'
  },
  {
    id: 'indian_defenses',
    triggers: ['nimzo indian', 'queens indian', 'grunfeld', 'benoni', 'dutch defense', 'bogo indian'],
    answer: 'Major d4 defenses: Nimzo-Indian (...Bb4) clamps c3 and fights for e4 with pieces. Grunfeld (...d5) hits White\'s big center immediately. Benoni (...c5) creates wild imbalances. Dutch (...f5) fights for e4 but loosens the king!'
  },
  {
    id: 'kings_indian',
    triggers: ['kings indian', 'kid opening', 'fianchetto black', 'king indian defense'],
    answer: 'King\'s Indian Defense: invite White to build a giant center, castle safely behind your fianchettoed g7 bishop, and then blow up White\'s center with ...e5 or ...c5 pawn breaks!'
  },
  {
    id: 'london',
    triggers: ['london system', 'london opening', 'bf4 opening', 'colle system', 'jobava'],
    answer: 'London System: build a rock-solid dark-square pyramid (d4, Bf4, e3, c3, Nf3). Always develop the dark-squared bishop OUTSIDE the pawn chain before pushing e3, then aim for the e5 knight outpost.'
  },
  {
    id: 'flank_openings',
    triggers: ['english opening', 'reti opening', 'catalan', 'bird opening', 'trompowsky', 'c4 first', 'nf3 first'],
    answer: 'Flank openings: English (1.c4) controls d5 from the side. Reti (1.Nf3) stays super flexible. Catalan blends Queen\'s Gambit with a deadly g2 bishop. Trompowsky (1.d4 Nf6 2.Bg5) trades off or damages Black\'s structure early!'
  },
  {
    id: 'scholars_mate',
    triggers: ['scholars mate', 'four move checkmate', '4 move checkmate', 'stop scholars mate', 'f7 mate', 'f2 mate', 'wayward queen'],
    answer: 'Beat Scholar\'s Mate easily: 1) Defend e5 with ...Nc6 first (never ...g6 before defending e5!). 2) When the queen hits f6 or f3, block the f-file cleanly with ...Nf6 or g3. Your opponent wastes tempo while you develop!'
  },
  {
    id: 'fools_mate',
    triggers: ['fools mate', 'two move mate', '2 move checkmate', 'f3 g4', 'why not move f pawn'],
    answer: 'Fool\'s Mate hits when f and g pawns open the king diagonal (1.f3 e5 2.g4 Qh4#). Golden rule: avoid moving your f-pawn in the opening unless you have a strong concrete plan.'
  },
  {
    id: 'famous_traps',
    triggers: ['fried liver', 'legals mate', 'noahs ark trap', 'stafford gambit', 'fishing pole', 'opening trap', 'cheap trap', 'lasker trap'],
    answer: 'Famous traps: Fried Liver attacks an overloaded f7 square after ...Nxd5? Legal\'s Mate sacrifices the queen for a crushing minor-piece checkmate. Stafford/Fishing Pole lure greedy captures on the kingside. Always run CCT before grabbing free-looking pawns!'
  },
  {
    id: 'en_passant',
    triggers: ['en passant', 'weird pawn capture', 'pawn pass capture', 'special pawn rule', 'can pawn capture sideways'],
    answer: 'En passant lets a pawn capture an enemy pawn that just jumped two squares straight beside it — ONLY on the very next turn. It prevents pawns from sneaking past without a fight.'
  },

  // =========================================================================
  // 4. TACTICAL PROBLEM-CATCH DICTIONARY
  // =========================================================================
  {
    id: 'fork',
    triggers: ['fork', 'knight fork', 'double attack', 'family fork', 'royal fork', 'pawn fork', 'queen fork'],
    answer: 'A fork attacks two or more valuable targets at once — most deadly with a knight because knight checks cannot be blocked. Scan enemy kings, queens, and rooks standing on the same square color or L-shaped distance!'
  },
  {
    id: 'pin',
    triggers: ['pin', 'pinned', 'absolute pin', 'relative pin', 'how to use a pin', 'unpin', 'break pin'],
    answer: 'A pin traps a piece in front of a more valuable one (King = absolute pin; Queen = relative pin). Attack rule: pile up on pinned pieces with pawns or minor pieces! Defense rule: unpin calmly by moving the back piece or blocking the line.'
  },
  {
    id: 'skewer',
    triggers: ['skewer', 'reverse pin', 'x ray attack', 'xray attack', 'line tactic'],
    answer: 'A skewer is a reverse pin: strike the MORE valuable piece (King or Queen) first so it MUST step aside, revealing the piece waiting behind it for a clean capture.'
  },
  {
    id: 'discovered',
    triggers: ['discovered attack', 'discovered check', 'double check', 'battery', 'alekhines gun'],
    answer: 'A discovered attack happens when one piece moves aside and unleashes a hidden attack from a bishop, rook, or queen behind it. A double check (both pieces checking simultaneously) forces the king to move — no block or capture saves it!'
  },
  {
    id: 'deflection',
    triggers: ['deflection', 'decoy', 'overloaded', 'overloading', 'remove the defender', 'removing the defender', 'undermining'],
    answer: 'Overloading and deflection smash stubborn defenses: if one enemy piece guards two vital squares (like a mate threat and a queen), force it away with a sacrifice or capture the defender first.'
  },
  {
    id: 'zwischenzug',
    triggers: ['zwischenzug', 'in between move', 'intermezzo', 'in between', 'desperado'],
    answer: 'A Zwischenzug inserts a forcing check or bigger threat BEFORE recapturing a piece. A Desperado sacrifices a doomed piece for maximum damage before it gets taken!'
  },
  {
    id: 'back_rank',
    triggers: ['back rank', 'back rank mate', 'weak back rank', 'luft', 'escape square', 'corridor mate'],
    answer: 'Back-rank mate traps a castled king behind its own pawns on the 1st or 8th rank. Attack it by doubling rooks on open files; stop it by creating "luft" (h3/h6 or g3/g6) before heavy trades.'
  },
  {
    id: 'smothered',
    triggers: ['smothered mate', 'arabian mate', 'checkmate pattern', 'mating net', 'mating pattern', 'ladder mate', 'anastasia mate', 'boden mate', 'epaulette mate'],
    answer: 'Classic mating patterns: Back-Rank (rook on trapped 8th rank), Smothered (knight checks boxed king), Arabian (knight + rook corner trap), Ladder (two rooks rolling king off), and Boden (criss-crossing bishops slicing the castled king).'
  },
  {
    id: 'greek_gift',
    triggers: ['greek gift', 'bxh7', 'sacrifice on h7', 'bishop sacrifice', 'attack castled king', 'kingside attack', 'storm pawns'],
    answer: 'The Greek Gift sacrifice (Bxh7+) usually wins when: 1) Black has NO knight defending h7, 2) Ng5+ follows with tempo, 3) your queen jumps cleanly to h5, and 4) defenders cannot reinforce g7/h7 in time.'
  },
  {
    id: 'interference_clearance',
    triggers: ['interference', 'clearance', 'windmill', 'x ray defense', 'attraction', 'perpetual check'],
    answer: 'Advanced motifs: Interference drops a piece between two enemy defenders to cut their link. Clearance moves your own piece out of the way to open a killer square. Windmill repeats alternating checks and discovered checks to gobble material!'
  },
  {
    id: 'zugzwang',
    triggers: ['zugzwang', 'forced to move', 'bad move only', 'pass turn', 'can i skip turn'],
    answer: 'Zugzwang means every legal move hurts you — you\'d love to pass your turn, which is illegal in chess! It\'s the ultimate weapon in King & Pawn endgames.'
  },
  {
    id: 'trapped_piece',
    triggers: ['trapped piece', 'no squares', 'saved piece', 'how to save', 'noahs ark'],
    answer: 'When a piece gets boxed in with few squares, immediately look for a pawn break, check, or counter-threat to open an escape hatch — or trade it for a minor piece plus pawns instead of losing it outright.'
  },
  {
    id: 'sacrifice',
    triggers: ['sacrifice', 'when to sacrifice', 'exchange sacrifice', 'sham sacrifice', 'real sacrifice', 'give up queen', 'give up rook'],
    answer: 'Sacrifice only for a concrete reward: a forced mate, regaining even more material (sham sacrifice), tearing open the enemy king, or creating an unstoppable passed pawn / crushing compensation.'
  },

  // =========================================================================
  // 5. POSITIONAL STRATEGY & IMBALANCES
  // =========================================================================
  {
    id: 'outpost',
    triggers: ['outpost', 'knight outpost', 'monster knight', 'strong square', 'octopus knight'],
    answer: 'An outpost is a central square (typically 4th, 5th, or 6th rank) that enemy pawns can NEVER attack. Anchor a knight there backed by your pawn — it often rivals a rook in strength!'
  },
  {
    id: 'open_file',
    triggers: ['open file', 'half open file', 'rook file', 'seventh rank', '7th rank', 'pigs on the seventh', 'connect rooks', 'double rooks'],
    answer: 'Rooks come alive on open files (no pawns) and half-open files (no friendly pawns). Connect rooks by castling and developing, claim open files FIRST, double them, and invade the 7th rank!'
  },
  {
    id: 'bishop_pair',
    triggers: ['bishop pair', 'two bishops', 'knight vs bishop', 'bad bishop', 'good bishop', 'better piece', 'opposite colored bishops'],
    answer: 'Knights excel in closed positions; bishops dominate open positions with pawns on both flanks. A bishop stuck behind your OWN pawns is a "bad bishop" — put pawns on the opposite color, push it outside the chain, or trade it.'
  },
  {
    id: 'pawn_structure_guide',
    triggers: ['pawn chain', 'pawn break', 'color complex', 'weak square', 'minority attack', 'prophylaxis', 'imbalance', 'isolated queen pawn', 'iqp', 'backward pawn', 'hanging pawns'],
    answer: 'Pawns define the soul of chess: attack the BASE of an enemy pawn chain, use pawn breaks to open lines where you are stronger, and practice prophylaxis — stopping your opponent\'s best idea before launching yours.'
  },
  {
    id: 'space_initiative',
    triggers: ['space', 'space advantage', 'initiative', 'cramped position', 'restriction', 'bind', 'maroczy bind'],
    answer: 'With a space advantage, avoid needless trades — cramped opponents run out of squares. When YOU are cramped, trade pieces to breathe and strike back with a pawn break.'
  },
  {
    id: 'improve_worst',
    triggers: ['improve worst piece', 'maneuver', 'positional play', 'quiet position', 'nothing to attack', 'what to do in middlegame'],
    answer: 'When no immediate tactic exists, ask the grandmaster question: "What is my WORST piece, and where does it dream of going?" Reroute knights toward outposts, put bishops on long diagonals, and put rooks on open files.'
  },

  // =========================================================================
  // 6. ENDGAME DICTIONARY
  // =========================================================================
  {
    id: 'endgame_guide',
    triggers: ['endgame', 'endgame rules', 'endgame principles', 'how to win endgame', 'ending', 'end game'],
    answer: 'Three golden endgame laws: 1) Your king becomes a fighting piece worth ~4 pawns — march it straight to the center! 2) Passed pawns must be pushed! 3) Rooks belong BEHIND passed pawns (Tarrasch\'s Rule).'
  },
  {
    id: 'opposition',
    triggers: ['opposition', 'key squares', 'king and pawn', 'pawn endgame', 'shoulder out', 'distant opposition', 'triangulation'],
    answer: 'Opposition means placing your king directly across from the enemy king with one square between you so the opponent MUST step aside. Always keep your king IN FRONT of your pawn — reach the 6th rank first to guarantee promotion!'
  },
  {
    id: 'tarrasch',
    triggers: ['tarrasch', 'rook behind pawn', 'rook endgame', 'lucena', 'philidor position', 'bridge building', 'cut off king'],
    answer: 'Tarrasch\'s Rule: keep rooks behind passed pawns — yours to push, theirs to stop. Lucena builds a "bridge" with your rook on the 4th rank to win. Philidor holds a draw by keeping the rook passively on the 6th rank, then checking from behind!'
  },
  {
    id: 'rule_of_square',
    triggers: ['rule of the square', 'catch pawn', 'can my king catch', 'promotion race', 'outside passed pawn', 'passed pawn race'],
    answer: 'Rule of the Square: imagine a square from the passed pawn to its promotion rank. If the defending king can step inside that square on its turn, it catches the pawn; otherwise the pawn queens!'
  },
  {
    id: 'stalemate_draws',
    triggers: ['stalemate', 'draw rules', 'fifty move', 'threefold', 'repetition', 'insufficient material', 'avoid stalemate', 'how to draw', 'fortress'],
    answer: 'Draws happen via stalemate (no legal moves, NOT in check), threefold repetition, 50 moves without capture/pawn push, or insufficient material (K+B vs K, K+N vs K). Always leave the enemy king a legal move or deliver check when finishing with a queen!'
  },
  {
    id: 'checkmate_endings',
    triggers: ['king and queen mate', 'king and rook mate', 'two bishops mate', 'how to checkmate with queen', 'box method', 'promote pawn'],
    answer: 'In K+Q vs K: use the queen to shrink the king\'s box one rank at a time (staying a knight-jump away to avoid stalemate!), bring your own king close, then deliver mate on the edge. Same idea with K+R vs K using opposition!'
  },

  // =========================================================================
  // 7. PIECE RULES, VALUES, IMPROVEMENT & PSYCHOLOGY
  // =========================================================================
  {
    id: 'how_pieces_move',
    triggers: ['how does knight move', 'how does bishop move', 'how does rook move', 'how does queen move', 'how does pawn move', 'how does king move', 'basic rules', 'chess rules'],
    answer: 'Piece movement: Pawn moves forward (1, or 2 from start) and captures diagonally. Knight jumps in an L-shape (2+1) over pieces. Bishop glides diagonally. Rook glides straight. Queen combines rook + bishop. King moves 1 square any direction (plus castling!).'
  },
  {
    id: 'how_to_improve',
    triggers: ['how to get better', 'become master', 'grandmaster', 'improve chess', 'practice routine', 'study plan', 'keep losing', 'stop blundering', 'i blundered', 'tilt', 'im bad at chess', 'stuck at elo', 'reach 1500', 'reach 2000'],
    answer: 'Fastest path to mastery: 1) Play 15–20 minutes daily: 1 Campaign lesson, 3 Dojo puzzles, 1 Coached Match. 2) Run CCT (Checks, Captures, Threats) on every move. 3) Replay your own finished games in Saved Games to stamp out repeat blunders.'
  },
  {
    id: 'calculate',
    triggers: ['how to calculate', 'look ahead', 'think ahead', 'how many moves ahead', 'visualize', 'blindfold practice', 'calculation'],
    answer: 'Grandmasters calculate FORCING moves first (Checks, Captures, Threats) 2 to 3 ply deep. Start by asking "what did my opponent threaten?", shortlist 2–3 candidate moves, and double-check that nothing drops loose.'
  },
  {
    id: 'piece_values',
    triggers: ['piece values', 'how much is a queen', 'worth of bishop', 'rook vs minor', 'points', 'how many points', 'worth of knight', 'worth of rook'],
    answer: 'Standard values: Pawn = 1, Knight = 3, Bishop = 3 (slightly stronger in open games), Rook = 5, Queen = 9. Activity shifts value — a knight on a permanent central outpost can rival a sleepy rook!'
  },
  {
    id: 'greeting',
    triggers: ['hello', 'hi coach', 'hey coach', 'good morning', 'good evening', 'help', 'what can you ask', 'what can i ask', 'commands', 'voice commands', 'what can i say'],
    answer: 'Hi! Try saying moves like "knight f3", "e2 to e4", "castle kingside", or "bishop takes c6"! Ask "best move", "any danger", "run CCT", "read the board", "where is my queen", or any concept like "fork", "pin", "outpost", "opposition", or "Italian Game".'
  }
];

function normalize(text) {
  const rawTokens = String(text || '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  // Apply phonetic / STT typo normalization token by token
  const fixed = rawTokens.map(t => DICT_TYPO_MAP[t] || t);
  return fixed.join(' ');
}

function tokenNearMatch(qt, tt) {
  if (qt === tt) return true;
  if (qt.length >= 4 && tt.startsWith(qt)) return true;
  if (tt.length >= 4 && qt.startsWith(tt)) return true;
  // Fuzzy Levenshtein distance for STT / spelling typos (e.g. "forck"->"fork", "cassel"->"castle")
  if (qt.length >= 4 && tt.length >= 4) {
    const maxDist = Math.max(qt.length, tt.length) >= 7 ? 2 : 1;
    if (levenshtein(qt, tt) <= maxDist) return true;
  }
  return false;
}

function scoreMatch(queryNorm, triggerNorm) {
  if (!queryNorm || !triggerNorm) return 0;
  if (queryNorm === triggerNorm) return 110;
  if (queryNorm.includes(triggerNorm)) return 65 + triggerNorm.length;
  if (triggerNorm.includes(queryNorm) && queryNorm.length >= 4) return 44 + queryNorm.length;

  const qTokens = queryNorm.split(' ').filter(t => t.length >= 3);
  const tTokens = triggerNorm.split(' ').filter(t => t.length >= 3);
  if (qTokens.length === 0 || tTokens.length === 0) return 0;

  let overlap = 0;
  let signalHits = 0;
  for (const qt of qTokens) {
    if (tTokens.some(tt => tokenNearMatch(qt, tt))) {
      overlap++;
      if (!STOP_WORDS.has(qt) && qt.length >= 4) signalHits++;
    }
  }
  if (overlap === 0) return 0;
  const ratio = overlap / Math.max(tTokens.length, 1);
  if (overlap >= 2) return 34 + overlap * 10 + Math.round(ratio * 15);
  if (ratio >= 0.99) return 32;
  if (signalHits >= 1) return 29 + Math.round(ratio * 12);
  return 0;
}

// ============================================================================
// LIVE POSITION ANALYZERS
// ============================================================================
function runLiveHandler(handlerKey, game, side, rawQuestion = '', extraContext = null) {
  const enemy = opp(side);
  const sideName = side === 'w' ? 'White' : 'Black';

  if (handlerKey === 'live_threat_preview') {
    const threat = game.getOpponentThreat(side);
    if (!threat) {
      return {
        headline: 'No scary immediate threat',
        text: 'Even if you passed your turn, your opponent doesn\'t have an immediate checkmate or free capture — focus on waking up your pieces and controlling the center!'
      };
    }
    return {
      headline: threat.isMate ? `DANGER: ${threat.san} checkmate!` : `Threat: ${threat.san}`,
      text: threat.desc,
      bullets: ['Red arrow shows the opponent\'s exact threat right on the board! Block it, move the target away, or capture the attacker.'],
      arrows: [{ from: threat.from, to: threat.to, color: 'red' }]
    };
  }

  if (handlerKey === 'live_queen_check') {
    let qPos = null;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = game.board[r][c];
        if (p && p.color === side && p.type === 'q') qPos = { r, c, sq: coordToSq(r, c) };
      }
    }
    if (!qPos) return { headline: 'Your queen is off the board', text: 'Focus on your rooks, minor pieces, and promoting a pawn to earn a NEW queen!' };
    const atks = game.getAttackersOf(qPos.r, qPos.c, enemy);
    if (atks.length === 0) {
      return { headline: `Your queen on ${qPos.sq} is safe!`, text: 'No enemy piece is attacking her right now. Keep her backed up and out of sneaky knight forks!' };
    }
    const a = atks[0];
    return {
      headline: `Careful! Queen on ${qPos.sq} is attacked!`,
      text: `Enemy ${pieceName(a.piece.type)} on ${coordToSq(a.r, a.c)} is pointing straight at your queen — move her to a safe square or capture/block the attacker!`,
      arrows: [{ from: coordToSq(a.r, a.c), to: qPos.sq, color: 'red' }]
    };
  }

  if (handlerKey === 'live_save_first') {
    const hanging = game.getHangingSquares().filter(h => h.color === side);
    if (hanging.length === 0) {
      return { headline: 'All your pieces look safe!', text: 'Nothing is hanging right now — scan Checks, Captures, and Threats before your move!' };
    }
    hanging.sort((a, b) => PIECE_VALUES[b.type] - PIECE_VALUES[a.type]);
    const top = hanging[0];
    return {
      headline: `Save your ${pieceName(top.type)} on ${top.sq} first!`,
      text: `Because it's worth the most (${top.type === 'q' ? '9' : top.type === 'r' ? '5' : top.type === 'p' ? '1' : '3'} points).`,
      bullets: hanging.length > 1 ? [`Other loose piece(s): ${hanging.slice(1).map(x => `${pieceName(x.type)} on ${x.sq}`).join(', ')}.`] : []
    };
  }

  if (handlerKey === 'live_why_illegal') {
    if (game.inCheck(side)) {
      return { headline: 'You are in CHECK right now!', text: 'Chess rule: when your king is in check, your ONLY legal moves are ones that stop the check (move the king, block the line, or capture the checking piece).' };
    }
    if (game.inCheck(enemy)) {
      return { headline: 'The OPPONENT is in check!', text: `Wait for ${enemy === 'w' ? 'White' : 'Black'} to get out of check first, then it's your turn again.` };
    }
    return { headline: 'Probably pinned or blocked!', text: 'If a piece refuses to move, either: 1) moving it would uncover your king to an attack (an absolute PIN!), 2) another piece blocks its path, or 3) it\'s the other side\'s turn.' };
  }

  if (handlerKey === 'live_first_steps') {
    const inChk = game.inCheck(side);
    const mine = game.getHangingSquares().filter(h => h.color === side);
    if (inChk) return { headline: 'Step 1: Stop the CHECK!', text: 'Before anything else, protect your king by moving it, blocking, or capturing the attacker.' };
    if (mine.length > 0) return { headline: `Step 1: Save your ${pieceName(mine[0].type)} on ${mine[0].sq}!`, text: 'Always check safety first — don\'t leave your pieces unguarded!' };
    return {
      headline: 'Simple 3-Step Turn Checklist',
      text: '1) Are any of my pieces in danger? 2) Do I have a free capture or check? 3) Wake up a sleeping knight/bishop or move my king to safety!',
      bullets: ['Tap "If I skip it?" below anytime to see what your opponent wants to do next!']
    };
  }

  if (handlerKey === 'live_why_this') {
    if (extraContext && extraContext.mode === 'campaign' && extraContext.lesson) {
      const l = extraContext.lesson;
      return {
        headline: `Why "${l.principle}" matters`,
        text: `${l.brief} ${l.takeaway}`,
        bullets: [extraContext.stepHint ? `Right here: ${extraContext.stepHint}` : `Practice principle: ${l.principle}.`]
      };
    }
    if (extraContext && extraContext.mode === 'openings' && extraContext.opening) {
      const o = extraContext.opening;
      const moveNote = extraContext.curMoveNote || o.plan;
      return {
        headline: `Why the ${o.name} works`,
        text: moveNote,
        bullets: [`Big picture plan: ${o.plan}`]
      };
    }
    if (extraContext && extraContext.mode === 'dojo' && extraContext.puzzle) {
      const p = extraContext.puzzle;
      return {
        headline: `Why this ${p.theme} wins`,
        text: p.hint || `Look for forcing ${p.theme} ideas first using Checks, Captures, and Threats!`,
        bullets: [`Pattern theme: ${p.theme} (${p.difficulty} Elo).`]
      };
    }
    if (extraContext && extraContext.mode === 'vision') {
      return {
        headline: 'Why train Board Vision?',
        text: 'Instant square-name and color recall removes mental friction so you calculate deeper, spot diagonals faster, and play effortlessly by voice.'
      };
    }
    if (extraContext && extraContext.mode === 'daily') {
      return {
        headline: 'Why a 15-min Daily Workout?',
        text: 'Short daily sessions combining 1 concept lesson + 5 tactics + 1 opening quiz + 1 real game build stronger long-term chess intuition than rare marathon sessions.'
      };
    }
    // Coached Match / Replay: explain the last move + weakest strategic principle + top candidate
    const last = game.history[game.history.length - 1];
    if (last) {
      const pre = game.clone();
      pre.undo();
      const tips = game.explainMove(pre, last.move);
      const plan = runLiveHandler('live_plan', game, side);
      return {
        headline: `Why ${last.san} / this approach`,
        text: tips[0] || plan.text,
        bullets: [plan.headline + ' — ' + plan.text, ...tips.slice(1)]
      };
    }
    const plan = runLiveHandler('live_plan', game, side);
    return {
      headline: plan.headline,
      text: plan.text,
      bullets: ['Opening principles: claim the center, develop knights & bishops, castle early, and keep pieces defended!']
    };
  }

  if (handlerKey === 'live_best_move') {
    if (game.getGameStatus().over) {
      return { headline: 'Game Over', text: 'This match is finished. Say "new game" to play again or "saved games" to replay it.' };
    }
    const ranked = game.searchMoves(2, 2);
    if (ranked.length === 0) return { headline: 'No legal moves', text: 'The position is finished.' };
    const best = ranked[0].move;
    const san = game.formatSAN(best);
    const preview = game.clone();
    const played = preview.makeMove(best.from, best.to, best.promotion || 'q');
    const tips = played ? preview.explainMove(game, played) : [];
    const turnName = game.turn === 'w' ? 'White' : 'Black';
    const isOppTurn = game.turn !== side;
    return {
      headline: isOppTurn ? `${turnName}'s turn: ${san}` : `Consider ${san}`,
      text: tips[0] || `Strongest continuation found for ${turnName}.`,
      bullets: tips.slice(1),
      arrows: [{ from: best.from, to: best.to, color: isOppTurn ? 'red' : 'green' }]
    };
  }

  if (handlerKey === 'live_eval') {
    const status = game.getGameStatus();
    if (status.over) {
      if (status.result === 'draw') return { headline: 'Game Drawn', text: `Drawn by ${status.reason}.` };
      return { headline: `${status.result === 'w' ? 'White' : 'Black'} Won`, text: `Checkmate! ${status.result === 'w' ? 'White' : 'Black'} delivered the final blow.` };
    }
    const cp = game.evaluate();
    const pawns = (Math.abs(cp) / 100).toFixed(1);
    const leader = cp > 25 ? 'White' : cp < -25 ? 'Black' : null;
    const mat = game.getCapturedAndMaterial();
    const matText = mat.diff === 0 ? 'Material is completely equal.' : `${mat.diff > 0 ? 'White' : 'Black'} leads by ${Math.abs(mat.diff)} point${Math.abs(mat.diff) === 1 ? '' : 's'} of material.`;
    const phase = game.isEndgame() ? 'Endgame' : game.fullmove <= 10 ? 'Opening' : 'Middlegame';
    return {
      headline: leader ? `${leader} is ahead by ${pawns}` : 'Dead even (0.0)',
      text: `We are in the ${phase}. ${matText}`,
      bullets: [Math.abs(cp) > 250 ? 'Decisive edge — simplify pieces if ahead, keep complexity if behind.' : 'Playable position — focus on your weakest piece and CCT!']
    };
  }

  if (handlerKey === 'live_danger') {
    const hanging = game.getHangingSquares();
    const mine = hanging.filter(h => h.color === side);
    const theirs = hanging.filter(h => h.color === enemy);
    if (game.inCheck(side)) {
      return { headline: 'Check Alert! (Your King)', text: `${sideName} is in check! Move your king, block the check, or capture the checking piece.` };
    }
    if (game.inCheck(enemy)) {
      return { headline: `You're checking ${enemy === 'w' ? 'White' : 'Black'}!`, text: `Your opponent is in CHECK right now and must respond first!` };
    }
    if (mine.length === 0 && theirs.length === 0) {
      return { headline: 'No hanging pieces right now', text: `All of ${sideName}'s pieces are defended from free captures. Still scan for forks, pins, and checks before moving!` };
    }
    const bullets = [];
    if (mine.length > 0) bullets.push(`Defend yours: ${mine.map(x => `${pieceName(x.type)} on ${x.sq} (${x.severity})`).join(', ')}.`);
    if (theirs.length > 0) bullets.push(`Targets to exploit: ${theirs.map(x => `enemy ${pieceName(x.type)} on ${x.sq}`).join(', ')}.`);
    return {
      headline: mine.length > 0 ? `Warning: ${mine.length} vulnerable piece${mine.length > 1 ? 's' : ''}` : `Opportunity: ${theirs.length} loose enemy piece${theirs.length > 1 ? 's' : ''}`,
      text: mine.length > 0 ? `Check your ${pieceName(mine[0].type)} on ${mine[0].sq} immediately before attacking!` : `Target enemy loose pieces — watch ${pieceName(theirs[0].type)} on ${theirs[0].sq}!`,
      bullets
    };
  }

  if (handlerKey === 'live_cct') {
    const turnName = game.turn === 'w' ? 'White' : 'Black';
    const legal = game.getLegalMoves(game.turn);
    const checks = [];
    const captures = [];
    for (const m of legal) {
      const san = game.formatSAN(m, legal);
      if (san.includes('+') || san.includes('#')) checks.push(san);
      else if (m.captured) captures.push(san);
    }
    const bullets = [];
    if (checks.length > 0) bullets.push(`Checks (${checks.length}): ${checks.slice(0, 5).join(', ')}`);
    if (captures.length > 0) bullets.push(`Captures (${captures.length}): ${captures.slice(0, 5).join(', ')}`);
    if (bullets.length === 0) bullets.push('No immediate checks or captures — look for positional threats, outposts, or improving your worst piece.');
    return {
      headline: `CCT Scan (${turnName}): ${checks.length} checks, ${captures.length} captures`,
      text: checks.length > 0 ? `Start by calculating ${checks[0]} — forcing moves come first!` : captures.length > 0 ? `Inspect ${captures[0]} first and verify recaptures.` : 'Quiet position — build threats or improve your least active piece.',
      bullets
    };
  }

  if (handlerKey === 'live_plan') {
    const scores = game.getPrinciplesScore(side);
    const entries = [
      ['Center control', scores.center, 'Fight for d4, e4, d5, and e5 with pawns and minor pieces.'],
      ['Piece activity', scores.activity, 'Develop sleeping knights/bishops and claim open files with rooks.'],
      ['King safety', scores.safety, 'Castle early or reinforce the pawn shield around your king.'],
      ['Pawn structure', scores.structure, 'Avoid doubled/isolated pawns and create or push passed pawns.']
    ].sort((a, b) => a[1] - b[1]);
    const weakest = entries[0];
    const phase = game.isEndgame() ? 'Endgame' : game.fullmove <= 10 ? 'Opening' : 'Middlegame';
    return {
      headline: `${phase} Plan: Boost ${weakest[0]}`,
      text: `Your lowest meter is ${weakest[0]} (${weakest[1]}/100). ${weakest[2]}`,
      bullets: [`Top strength: ${entries[3][0]} (${entries[3][1]}/100).`]
    };
  }

  if (handlerKey === 'live_king') {
    const k = game.findKing(side);
    const homeRow = side === 'w' ? 7 : 0;
    const isCastled = k && k.r === homeRow && (k.c >= 6 || k.c <= 2);
    const scores = game.getPrinciplesScore(side);
    if (game.isEndgame()) {
      return {
        headline: 'Activate your king!',
        text: `We are in the endgame — march your king toward the center from ${k ? coordToSq(k.r, k.c) : 'its square'}!`
      };
    }
    const legal = game.getLegalMoves(side);
    const canK = legal.some(m => m.castle === 'K');
    const canQ = legal.some(m => m.castle === 'Q');
    return {
      headline: isCastled ? `King is castled (${scores.safety}/100)` : (canK || canQ) ? 'Castling is legal right now!' : 'Cannot castle just yet',
      text: isCastled
        ? 'Your king is tucked off the center. Keep its pawn shield intact unless attacking with concrete force.'
        : (canK || canQ)
          ? `You can say "${canK ? 'castle kingside' : 'castle queenside'}" right now to shelter your king and activate your rook!`
          : 'Clear the pieces between your king and rook, make sure neither moved, and ensure you are not castling through check.'
    };
  }

  if (handlerKey === 'live_why_last') {
    if (game.history.length === 0) return { headline: 'No moves yet', text: 'Play a move first, then ask me to compare it!' };
    const idx = game.history.length - 1;
    const last = game.history[idx];
    const pre = game.clone();
    pre.undo();
    const ranked = pre.searchMoves(2, 2);
    const best = ranked[0]?.move;
    const bestSan = best ? pre.formatSAN(best) : null;
    const playedSan = last.san;
    if (best && best.from === last.move.from && best.to === last.move.to) {
      return { headline: `${playedSan} was actually the TOP move!`, text: 'Nice instinct — our engine agrees with your choice!' };
    }
    return {
      headline: bestSan ? `Stronger option: ${bestSan}` : `Reviewing ${playedSan}`,
      text: bestSan ? `Compared to ${playedSan}, ${bestSan} keeps better control and avoids tactical vulnerabilities.` : `Always compare candidate moves using Checks, Captures, and Threats.`,
      arrows: best ? [{ from: best.from, to: best.to, color: 'gold' }] : []
    };
  }

  if (handlerKey === 'live_last_move') {
    const last = game.history[game.history.length - 1];
    if (!last) return { headline: 'No moves played yet', text: 'Say "e4" or "d4" to start controlling the center!' };
    const pre = game.clone();
    pre.undo();
    const tips = game.explainMove(pre, last.move);
    return {
      headline: `Last move: ${last.san}`,
      text: tips[0] || `${last.move.color === 'w' ? 'White' : 'Black'} played ${last.san}.`,
      bullets: tips.slice(1)
    };
  }

  if (handlerKey === 'live_development') {
    const homeRow = side === 'w' ? 7 : 0;
    const sleepy = [];
    for (let c = 0; c < 8; c++) {
      const p = game.board[homeRow][c];
      if (p && p.color === side && (p.type === 'n' || p.type === 'b')) {
        sleepy.push(`${pieceName(p.type)} on ${coordToSq(homeRow, c)}`);
      }
    }
    if (sleepy.length === 0) {
      return { headline: 'All minor pieces developed!', text: 'Awesome! Castle if you haven\'t, then put your rooks on open central files.' };
    }
    return {
      headline: `${sleepy.length} piece${sleepy.length > 1 ? 's' : ''} still sleeping`,
      text: `Bring your ${sleepy[0]} into the battle soon!`,
      bullets: [`Undeveloped: ${sleepy.join(', ')}.`]
    };
  }

  if (handlerKey === 'live_center') {
    const scores = game.getPrinciplesScore(side);
    const enemyScores = game.getPrinciplesScore(enemy);
    return {
      headline: `Center: You ${scores.center} vs ${enemyScores.center}`,
      text: scores.center >= enemyScores.center
        ? 'You hold good central influence! Use it to restrict enemy pieces.'
        : 'Opponent has more center control — strike back with a pawn break or develop toward d4, e4, d5, or e5.'
    };
  }

  if (handlerKey === 'live_pawns') {
    const scores = game.getPrinciplesScore(side);
    const files = Array(8).fill(0);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = game.board[r][c];
        if (p && p.color === side && p.type === 'p') files[c]++;
      }
    }
    const doubled = files.filter(n => n > 1).length;
    const isolated = files.filter((n, c) => n > 0 && (c === 0 || files[c - 1] === 0) && (c === 7 || files[c + 1] === 0)).length;
    return {
      headline: `Pawn Structure: ${scores.structure}/100`,
      text: doubled === 0 && isolated === 0
        ? 'Very healthy pawn structure — zero doubled or isolated pawns!'
        : `Spotted ${doubled} doubled file${doubled === 1 ? '' : 's'} and ${isolated} isolated pawn${isolated === 1 ? '' : 's'}.`
    };
  }

  if (handlerKey === 'live_material') {
    const mat = game.getCapturedAndMaterial();
    if (mat.diff === 0) return { headline: 'Material is equal', text: 'Neither side is up material — decide the game through activity and tactics!' };
    const lead = mat.diff > 0 ? 'White' : 'Black';
    return {
      headline: `${lead} is up +${Math.abs(mat.diff)}`,
      text: `${lead} leads by ${Math.abs(mat.diff)} pawn${Math.abs(mat.diff) === 1 ? '' : 's'} of material. Trade pieces when ahead; stay sharp when behind.`
    };
  }

  if (handlerKey === 'live_read_board') {
    const describeSide = col => {
      const buckets = { k: [], q: [], r: [], b: [], n: [], p: [] };
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = game.board[r][c];
          if (p && p.color === col) buckets[p.type].push(coordToSq(r, c));
        }
      }
      return ['k', 'q', 'r', 'b', 'n'].filter(t => buckets[t].length).map(t => `${pieceName(t)} ${buckets[t].join(' ')}`).join(', ');
    };
    return {
      headline: `Board Readout (${game.turn === 'w' ? 'White' : 'Black'} to move)`,
      text: `White: ${describeSide('w')}.`,
      bullets: [`Black: ${describeSide('b')}.`]
    };
  }

  if (handlerKey === 'live_locate_piece') {
    const q = rawQuestion.toLowerCase();
    const map = [
      ['queen', 'q'], ['king', 'k'], ['knight', 'n'], ['night', 'n'],
      ['bishop', 'b'], ['rook', 'r'], ['pawn', 'p']
    ];
    const hit = map.find(([word]) => q.includes(word));
    const type = hit ? hit[1] : 'q';
    const sqs = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = game.board[r][c];
        if (p && p.color === side && p.type === type) sqs.push(coordToSq(r, c));
      }
    }
    if (sqs.length === 0) return { headline: `No ${pieceName(type)} left`, text: `Your ${pieceName(type)} is no longer on the board.` };
    const sideGame = game.clone();
    sideGame.turn = side;
    const legal = sideGame.getLegalMoves(side).filter(m => m.piece === type);
    const dests = [...new Set(legal.map(m => sideGame.formatSAN(m, legal)))].slice(0, 7);
    return {
      headline: `Your ${pieceName(type)}: ${sqs.join(', ')}`,
      text: dests.length > 0 ? `Legal moves: ${dests.join(', ')}.` : `Your ${pieceName(type)} currently has no legal moves.`
    };
  }

  if (handlerKey === 'live_should_trade') {
    const cp = game.evaluate();
    const sideAdvantage = side === 'w' ? cp : -cp;
    if (sideAdvantage >= 150) {
      return { headline: 'Yes — trading helps you!', text: 'You are ahead! Trading pieces (especially queens) removes enemy counterplay and speeds up your win.' };
    }
    if (sideAdvantage <= -150) {
      return { headline: 'Avoid trading if you can', text: 'You are behind — keep queens and minor pieces on the board to create complications and attacking chances!' };
    }
    return { headline: 'Trade only with a reason', text: 'Position is balanced: trade off your "bad" inactive pieces for opponent\'s strong active pieces!' };
  }

  if (handlerKey === 'live_turn') {
    return {
      headline: `${game.turn === 'w' ? 'White' : 'Black'} to move (Move ${game.fullmove})`,
      text: game.inCheck(game.turn) ? 'And they are currently in CHECK!' : 'Ready for your next move.'
    };
  }

  return null;
}

export function answerCoachQuestion(question, game, playerColor = 'w', extraContext = null) {
  const qNorm = normalize(question);
  if (!qNorm) return null;

  let bestEntry = null;
  let bestScore = 0;
  for (const entry of DICTIONARY) {
    for (const trig of entry.triggers) {
      const s = scoreMatch(qNorm, normalize(trig));
      if (s > bestScore) {
        bestScore = s;
        bestEntry = entry;
      }
    }
  }

  if (!bestEntry || bestScore < 29) {
    const live = runLiveHandler('live_plan', game, playerColor, qNorm, extraContext);
    return {
      matched: false,
      kicker: 'Coach Answer · Live Board Advice',
      headline: live.headline,
      text: `I didn't catch that exact phrase, so here's your live position advice: ${live.text}`,
      bullets: ['Try saying a move ("knight f3", "castle short") or asking "why this approach", "best move", "any danger", "run CCT", "read the board", or "fork".']
    };
  }

  if (bestEntry.command) {
    return { matched: true, command: bestEntry.command, intentId: bestEntry.id };
  }

  if (bestEntry.handler) {
    const res = runLiveHandler(bestEntry.handler, game, playerColor, qNorm, extraContext);
    return { matched: true, intentId: bestEntry.id, kicker: 'Coach Live Analysis', ...res };
  }

  return {
    matched: true,
    intentId: bestEntry.id,
    kicker: 'Chess Mastery Dictionary',
    headline: question.trim().length <= 42 ? `"${question.trim()}"` : bestEntry.id.replace(/_/g, ' ').toUpperCase(),
    text: bestEntry.answer
  };
}

export function getDictionaryStats() {
  const intents = DICTIONARY.length;
  const phrases = DICTIONARY.reduce((sum, e) => sum + e.triggers.length, 0);
  return { intents, phrases };
}
