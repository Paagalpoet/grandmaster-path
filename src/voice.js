// Offline Real-Time Voice Coach powered by Web Speech API (0 KB overhead, works offline)

const PIECE_WORDS = {
  K: 'king',
  Q: 'queen',
  R: 'rook',
  B: 'bishop',
  N: 'knight'
};

// Convert chess algebraic notation & UI text into natural spoken English
export function chessToSpeech(raw) {
  if (!raw) return '';
  let text = String(raw);

  // Strip common UI icons/symbols so voices never read "black star" or "middle dot"
  text = text
    .replace(/[★✓✗✕⚡◈⚑⚔💡↩⇅↻🔊🔇🎙💾◐♛♚♜♝♞♟½🔥→←]/g, ' ')
    .replace(/[·•|]/g, ', ')
    .replace(/\?!|\?\?|\?|!/g, m => (m === '!' || m === '?' ? m : ''))
    .replace(/&amp;/g, 'and')
    .replace(/\s+/g, ' ')
    .trim();

  // Castling first (word boundary safe)
  text = text.replace(/\bO-O-O\b/g, 'castles queenside');
  text = text.replace(/\bO-O\b/g, 'castles kingside');
  text = text.replace(/\b0-0-0\b/g, 'castles queenside');
  text = text.replace(/\b0-0\b/g, 'castles kingside');

  // Promotions like e8=Q# or d8=Q
  text = text.replace(/\b([a-h][1-8])=([QRBN])([+#]?)/g, (_, sq, p, ch) => {
    const tail = ch === '#' ? ', checkmate!' : ch === '+' ? ', check' : '';
    return `${sq} promotes to ${PIECE_WORDS[p] || p}${tail}`;
  });

  // Pawn captures like exd5+ or cxd4
  text = text.replace(/\b([a-h])x([a-h][1-8])([+#]?)/g, (_, file, sq, ch) => {
    const tail = ch === '#' ? ', checkmate!' : ch === '+' ? ', check' : '';
    return `${file} takes ${sq}${tail}`;
  });

  // Piece moves like Nxe5+, Bg5, Raxd1#, Qf7#
  text = text.replace(/\b([KQRBN])([a-h1-8]?)(x?)([a-h][1-8])([+#]?)/g, (_, piece, disambig, cap, sq, ch) => {
    const name = PIECE_WORDS[piece] || piece;
    const dPart = disambig ? ` ${disambig}` : '';
    const verb = cap ? ' takes ' : ' ';
    const tail = ch === '#' ? ', checkmate!' : ch === '+' ? ', check' : '';
    return `${name}${dPart}${verb}${sq}${tail}`;
  });

  // Common chess abbreviations
  text = text
    .replace(/\bCCT\b/g, 'Checks, Captures, and Threats')
    .replace(/\bLPDO\b/g, 'Loose Pieces Drop Off')
    .replace(/\bECO\b/g, 'E C O')
    .replace(/\bPGN\b/g, 'P G N')
    .replace(/\bElo\b/g, 'Elo')
    .replace(/\s+,/g, ',')
    .replace(/,+/g, ',')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

class VoiceCoach {
  constructor() {
    this.enabled = false;
    this.rate = 1.0;
    this.voiceURI = '';
    this.voices = [];
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (this.supported) {
      this._refreshVoices(false);
      if (window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener('voiceschanged', () => this._refreshVoices(true));
      } else {
        window.speechSynthesis.onvoiceschanged = () => this._refreshVoices(true);
      }
    }
  }

  _filterEnglishVoices() {
    const eng = this.voices.filter(v => (v.lang || '').toLowerCase().startsWith('en'));
    return eng.length > 0 ? eng : this.voices;
  }

  _refreshVoices(notify = false) {
    if (!this.supported) return [];
    const all = window.speechSynthesis.getVoices() || [];
    // Prioritize English voices, sorting natural/enhanced/Google voices first
    const score = v => {
      let s = 0;
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      if (lang.startsWith('en')) s += 50;
      if (lang === 'en-gb' || lang === 'en-us') s += 10;
      if (v.localService) s += 8;
      if (/natural|enhanced|premium|neural|google|samantha|daniel|karen|moira|aria|libby/.test(name)) s += 20;
      return s;
    };
    this.voices = [...all].sort((a, b) => score(b) - score(a));
    if (notify && this.onVoicesChange) this.onVoicesChange(this._filterEnglishVoices());
    return this.voices;
  }

  getEnglishVoices() {
    if (this.voices.length === 0) this._refreshVoices(false);
    return this._filterEnglishVoices();
  }

  pickVoice() {
    const list = this.getEnglishVoices();
    if (this.voiceURI) {
      const exact = this.voices.find(v => v.voiceURI === this.voiceURI);
      if (exact) return exact;
    }
    return list[0] || null;
  }

  configure({ enabled, rate, voiceURI } = {}) {
    if (typeof enabled === 'boolean') this.enabled = enabled;
    if (typeof rate === 'number' && !Number.isNaN(rate)) {
      this.rate = Math.max(0.75, Math.min(1.4, rate));
    }
    if (typeof voiceURI === 'string') this.voiceURI = voiceURI;
    if (!this.enabled) this.stop();
  }

  stop() {
    if (this._currentAudio) {
      try {
        this._currentAudio.pause();
        this._currentAudio.currentTime = 0;
      } catch {}
      this._currentAudio = null;
    }
    if (!this.supported) return;
    try { window.speechSynthesis.cancel(); } catch {}
  }

  // Play optional studio MP3 clip (e.g. "./audio/lessons/open-1.mp3") if present;
  // seamlessly falls back to offline Web Speech API narration otherwise.
  playClipOrSpeak(clipPath, fallbackText, { force = false } = {}) {
    if (!this.enabled && !force) return false;
    this.stop();
    if (typeof Audio !== 'undefined' && clipPath) {
      try {
        const audio = new Audio(clipPath);
        this._currentAudio = audio;
        audio.play().catch(() => {
          if (this._currentAudio === audio) this._currentAudio = null;
          this.speak(fallbackText, { force });
        });
        return true;
      } catch {}
    }
    return this.speak(fallbackText, { force });
  }

  speak(text, { force = false } = {}) {
    if (!this.supported) return false;
    if (!this.enabled && !force) return false;
    const clean = chessToSpeech(text);
    if (!clean) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const voice = this.pickVoice();
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = 'en-US';
      }
      utter.rate = this.rate;
      utter.pitch = 0.98;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  speakCoach({ headline, text, bullets = [] }, { force = false } = {}) {
    // Keep live speech crisp and focused: headline + main explanation (+ first key warning if short)
    const parts = [];
    if (headline) parts.push(headline);
    if (text && text !== headline) parts.push(text);
    if (parts.join(' ').length < 95 && bullets && bullets[0]) {
      parts.push(bullets[0]);
    }
    const spoken = parts.join('. ').replace(/\.\./g, '.');
    return this.speak(spoken, { force });
  }
}

export const voiceCoach = new VoiceCoach();
