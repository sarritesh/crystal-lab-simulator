const NARRATION = {
  welcome: 'Welcome to Crystal Lab Simulator. Choose one of seven experiments, just like the real 4M kit. Tap any crystal to hear its ideal conditions and growth timeline.',

  experiments: [
    {
      setup: 'Experiment one: Pure White crystal. This forms a monoclinic structure — flat, plate-like facets. Heat distilled water to exactly 82 to 88 degrees Celsius. Use one large seed crystal, never granules. Keep a dust cover on at all times. In the real kit, white crystals are the most reliable grower.',
      idealTemp: '82–88°C',
      growth: [
        { day: 1, text: 'Day one. The powder dissolves in hot water, creating a super-saturated solution. Molecules begin clustering around your seed. You will not see much yet — patience is everything.' },
        { day: 2, text: 'Day two. Tiny invisible crystals nucleate on the seed surface. The solution cools slowly, releasing dissolved material. Do not move or peek inside the container.' },
        { day: 3, text: 'Day three. First visible facets appear — milky white edges catching the light. Each face grows atom by atom as molecules lock into the crystal lattice.' },
        { day: 4, text: 'Day four. The crystal doubles in size. Flat monoclinic faces become sharp and geometric. Temperature must stay stable — drafts cause cracks.' },
        { day: 5, text: 'Day five. Growth accelerates as the solution becomes more saturated. Your white crystal should be about one centimeter across now.' },
        { day: 6, text: 'Day six. Facets sharpen and the crystal turns translucent. Almost no solution remains — the crystal has absorbed most of the dissolved material.' },
        { day: 7, text: 'Day seven. Growth complete. Your pure white crystal is ready for the display case. Let it dry fully before handling — at least two more hours.' },
      ],
      complete: 'Beautiful white crystal. Monoclinic structures like this are found in real minerals such as gypsum. Well done, scientist.',
    },
    {
      setup: 'Experiment two: Ocean Blue crystal. Cubic structure — equal faces meeting at ninety degree angles, like table salt. Ideal temperature is 84 to 90 degrees Celsius. Blue dye needs hotter water to dissolve evenly. Distilled water only, one large blue seed, and a sealed dust cover.',
      idealTemp: '84–90°C',
      growth: [
        { day: 1, text: 'Day one. Blue crystal powder dissolves, turning the water a deep ocean colour. Copper salts in the mixture need high heat to fully dissolve.' },
        { day: 2, text: 'Day two. Microscopic cubic seeds form on your crystal. Each seed will grow into a perfect square-faced crystal if left undisturbed.' },
        { day: 3, text: 'Day three. Blue facets emerge — small square faces glinting underwater. Cubic crystals grow equally in all three dimensions.' },
        { day: 4, text: 'Day four. The crystal takes on a gem-like quality. Blue deepens as layers stack. Keep the room temperature steady around 20 degrees Celsius.' },
        { day: 5, text: 'Day five. Your ocean blue crystal is roughly one inch across. The cubic shape should be clearly visible from every angle.' },
        { day: 6, text: 'Day six. Final layers deposit on each face. The crystal may look darker at the base where growth started — this is completely normal.' },
        { day: 7, text: 'Day seven. Ocean blue crystal complete. Cubic crystals are among the most satisfying results in the kit. Handle gently after drying.' },
      ],
      complete: 'Stunning ocean blue crystal with perfect cubic geometry. This structure appears in minerals like halite and fluorite.',
    },
    {
      setup: 'Experiment three: Rose Quartz. Hexagonal crystal system — six-sided prisms with pointed tips. Grow at 80 to 86 degrees Celsius. Rose crystals are sensitive to temperature swings, so avoid drafts. Distilled water, one large pink seed, dust cover essential.',
      idealTemp: '80–86°C',
      growth: [
        { day: 1, text: 'Day one. Pink powder dissolves into a rose-coloured solution. Hexagonal crystals need a very clean seed — any dust ruins the six-fold symmetry.' },
        { day: 2, text: 'Day two. Hexagonal nucleation begins. Six growth axes establish simultaneously around the seed point.' },
        { day: 3, text: 'Day three. A faint six-sided outline appears. Rose quartz in nature forms the same way inside volcanic rock over millions of years — you are doing it in a week.' },
        { day: 4, text: 'Day four. Prism faces lengthen vertically. The characteristic pointed tip starts forming at the top of the crystal.' },
        { day: 5, text: 'Day five. Pink colour intensifies. Your rose quartz should show clear hexagonal symmetry when viewed from above.' },
        { day: 6, text: 'Day six. The tip sharpens. Side faces grow smooth and parallel — a sign of excellent growing conditions.' },
        { day: 7, text: 'Day seven. Rose quartz complete. A hexagonal prism with a pointed termination, ready for your display dome.' },
      ],
      complete: 'Gorgeous rose quartz. Real rose quartz gets its pink colour from trace titanium. Yours grew in just seven days.',
    },
    {
      setup: 'Experiment four: Emerald Green crystal. Tetragonal system — four-sided prisms with a square cross-section. Best temperature is 83 to 88 degrees Celsius. Green crystals need the hottest water in the kit after blue. Always use distilled water and one large seed.',
      idealTemp: '83–88°C',
      growth: [
        { day: 1, text: 'Day one. Green powder dissolves completely. The solution should be clear green with no floating particles — stir for three full minutes.' },
        { day: 2, text: 'Day two. Tetragonal seeds lock onto your crystal base. Four growth directions activate at once.' },
        { day: 3, text: 'Day three. Square-faced edges become visible. Tetragonal crystals look like emerald-cut gemstones.' },
        { day: 4, text: 'Day four. The prism lengthens. Green colour saturates as iron-based compounds crystallize layer by layer.' },
        { day: 5, text: 'Day five. Your emerald green crystal reaches about two centimeters. The square cross-section is the giveaway of tetragonal growth.' },
        { day: 6, text: 'Day six. Surface becomes glassy and reflective. Final atoms settle into the lattice, smoothing any rough edges.' },
        { day: 7, text: 'Day seven. Emerald green crystal finished. Tetragonal minerals include zircon and rutile — you made one in a jar.' },
      ],
      complete: 'Brilliant emerald green crystal. The tetragonal structure gives it that classic gem-cut appearance.',
    },
    {
      setup: 'Experiment five: Amethyst. Trigonal crystal system — three-fold symmetry with pointed terminations. Ideal range is 81 to 87 degrees Celsius. Purple crystals are picky about water purity — tap water will cloud them. One large seed, dust cover, and a vibration-free surface.',
      idealTemp: '81–87°C',
      growth: [
        { day: 1, text: 'Day one. Purple powder creates a violet solution. Amethyst gets its colour from iron impurities trapped in the quartz lattice — same science, scaled down.' },
        { day: 2, text: 'Day two. Trigonal nucleation on three axes. The seed begins sprouting microscopic purple points.' },
        { day: 3, text: 'Day three. Three-sided faces emerge. Real amethyst geodes in Brazil took thousands of years — yours is on day three.' },
        { day: 4, text: 'Day four. Purple deepens from lavender to rich violet. Crystal faces grow steeper and more defined.' },
        { day: 5, text: 'Day five. The trigonal tip forms. Amethyst is the showpiece crystal — reviewers say it rarely matches the box photo, but good conditions help.' },
        { day: 6, text: 'Day six. Colour bands may appear — lighter and darker purple zones. This mimics natural amethyst zoning.' },
        { day: 7, text: 'Day seven. Amethyst complete. A trigonal purple crystal worthy of any mineral collection display case.' },
      ],
      complete: 'Magnificent amethyst. Natural amethyst forms inside volcanic gas bubbles. You recreated that process in miniature.',
    },
    {
      setup: 'Experiment six: Glow Crystal. Phosphorescent — it absorbs light and re-emits it in the dark. Needs 85 to 92 degrees Celsius, the highest range in the kit. The glowing compound must dissolve fully. Distilled water, one large seed, dust cover. After growing, charge it under a bright lamp for five minutes.',
      idealTemp: '85–92°C',
      growth: [
        { day: 1, text: 'Day one. Special phosphorescent powder dissolves. The solution looks pale cyan — the glow only activates after the crystal fully forms.' },
        { day: 2, text: 'Day two. Luminescent molecules begin arranging into the crystal lattice. They trap energy from light and release it slowly.' },
        { day: 3, text: 'Day three. Faint glow visible if you dim the lights. The crystal is still tiny but the phosphor is already working.' },
        { day: 4, text: 'Day four. Crystal grows larger, storing more light energy. This is the fan-favourite experiment in the kit reviews.' },
        { day: 5, text: 'Day five. Glow intensifies noticeably in darkness. Facets act like tiny mirrors, bouncing light between faces.' },
        { day: 6, text: 'Day six. The crystal pulses softly in a dark room — a ghostly cyan glow, just like reviewers describe.' },
        { day: 7, text: 'Day seven. Glow crystal complete. Charge under a lamp, then turn off the lights. This one belongs on a bedside table.' },
      ],
      complete: 'Your glow crystal is alive with light. Phosphorescence can last for hours after charging. The most magical result in the kit.',
    },
    {
      setup: 'Experiment seven: Crystal Geode. A hollow rock shell lined with tiny crystals inside. Most fragile experiment in the kit — reviewers warn geodes shatter easily. Use 80 to 85 degrees Celsius. One large seed placed inside the geode mould. Extra care: never touch during growth, and handle only when fully dry.',
      idealTemp: '80–85°C',
      growth: [
        { day: 1, text: 'Day one. Solution pours into the geode shell mould. Crystals will grow inward from the walls, not outward like other experiments.' },
        { day: 2, text: 'Day two. Tiny crystals nucleate along the inner shell surface. Hundreds of micro-crystals begin forming simultaneously.' },
        { day: 3, text: 'Day three. The inner walls sparkle with crystal druzy — a carpet of tiny pointed facets. This is how real geodes form in limestone caves.' },
        { day: 4, text: 'Day four. Inner crystals lengthen inward. The geode shell stays fragile — the number one complaint is breakage on day four and five.' },
        { day: 5, text: 'Day five. Crystal lining thickens. Do not attempt to remove the geode yet — the shell is still soft and will crack.' },
        { day: 6, text: 'Day six. Inner crystals reach maximum size. The outer shell hardens as moisture evaporates slowly.' },
        { day: 7, text: 'Day seven. Geode complete. Open the mould very carefully. Real kit users say geodes are beautiful but brittle — treat yours like glass.' },
      ],
      complete: 'Crystal geode finished. Real geodes form when mineral-rich water fills rock cavities over millennia. Yours took one week — and survived.',
    },
  ],

  poorConditions: 'Warning: your current settings are below ideal. Check temperature, use distilled water, and keep the dust cover on for the best chance of growth.',
  goodConditions: 'Conditions look excellent. You are ready to start growing. Remember — do not touch the container for the entire growth period.',
  touchWarning: 'Stop! You disturbed the crystal. In the real kit, one touch can crack days of growth. Keep the container completely still.',
  geodeTouch: 'Critical damage! Geodes are the most fragile experiment. Real kit reviews say they shatter if handled during growth.',
  growthStart: 'Growth has begun. I will guide you through each day. Watch the crystal — it will grow after I describe each stage.',
  failed: 'Growth failed. This is the number one complaint in kit reviews. Adjust your temperature, switch to distilled water, and try again.',
  success: 'Congratulations! Your crystal is ready for the display case.',
};

const Narrator = {
  enabled: true,
  speaking: false,
  queue: [],
  currentUtterance: null,
  lastScript: null,
  lastContext: null,
  _resolveWait: null,
  _muteTimer: null,
  _inGrowthSync: false,

  init() {
    this.captionEl = document.getElementById('narrator-caption');
    this.statusEl = document.getElementById('narrator-status');
    this.avatarEl = document.getElementById('narrator-avatar');
    this.wavesEl = document.getElementById('sound-waves');
    this.toggleBtn = document.getElementById('voice-toggle');
    this.replayBtn = document.getElementById('voice-replay');
    this.skipBtn = document.getElementById('narrator-skip');

    this.toggleBtn.addEventListener('click', () => this.toggle());
    this.replayBtn.addEventListener('click', () => this.replay());
    this.skipBtn.addEventListener('click', () => this.skip());

    if ('speechSynthesis' in window) {
      speechSynthesis.addEventListener('voiceschanged', () => this.pickVoice());
      this.pickVoice();
      setTimeout(() => this.speak(NARRATION.welcome, 'welcome'), 800);
    } else {
      this.setCaption('Voice not supported in this browser. Captions will still appear.');
      this.toggleBtn.disabled = true;
    }
  },

  pickVoice() {
    const voices = speechSynthesis.getVoices();
    this.voice = voices.find((v) => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Microsoft')))
      || voices.find((v) => v.lang.startsWith('en'))
      || voices[0]
      || null;
  },

  estimateDuration(text) {
    const words = text.split(/\s+/).length;
    return Math.max(2500, (words / 2.3) * 1000);
  },

  toggle() {
    this.enabled = !this.enabled;
    this.toggleBtn.setAttribute('aria-pressed', String(this.enabled));
    document.getElementById('voice-icon').textContent = this.enabled ? '🔊' : '🔇';
    this.toggleBtn.classList.toggle('muted', !this.enabled);
    if (!this.enabled) this._finishWait();
  },

  replay() {
    if (this.lastScript) this.speak(this.lastScript, this.lastContext);
  },

  _finishWait() {
    if (this._muteTimer) {
      clearTimeout(this._muteTimer);
      this._muteTimer = null;
    }
    if (this._resolveWait) {
      const resolve = this._resolveWait;
      this._resolveWait = null;
      resolve();
    }
  },

  skip() {
    speechSynthesis.cancel();
    this.queue = [];
    this.speaking = false;
    this.setSpeakingUI(false);
    this._finishWait();
  },

  stop() {
    this.skip();
    this._inGrowthSync = false;
  },

  speak(text, context = 'general') {
    if (!text) return;
    this.lastScript = text;
    this.lastContext = context;
    this.setCaption(text);

    if (!this.enabled || !('speechSynthesis' in window)) return;

    if (!this._inGrowthSync) speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;
    if (this.voice) utterance.voice = this.voice;

    utterance.onstart = () => {
      this.speaking = true;
      this.setSpeakingUI(true);
    };
    utterance.onend = () => {
      this.speaking = false;
      this.setSpeakingUI(false);
      if (!this._inGrowthSync) this.processQueue();
    };
    utterance.onerror = () => {
      this.speaking = false;
      this.setSpeakingUI(false);
    };

    this.currentUtterance = utterance;
    speechSynthesis.speak(utterance);
  },

  speakAndWait(text, context = 'general') {
    this.lastScript = text;
    this.lastContext = context;
    this.setCaption(text);

    return new Promise((resolve) => {
      this._resolveWait = resolve;

      if (!this.enabled || !('speechSynthesis' in window)) {
        this._muteTimer = setTimeout(() => {
          this._muteTimer = null;
          this._resolveWait = null;
          resolve();
        }, this.estimateDuration(text));
        return;
      }

      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 1;
      if (this.voice) utterance.voice = this.voice;

      utterance.onstart = () => {
        this.speaking = true;
        this.setSpeakingUI(true);
      };

      const done = () => {
        this.speaking = false;
        this.setSpeakingUI(false);
        this._resolveWait = null;
        resolve();
      };

      utterance.onend = done;
      utterance.onerror = done;

      this.currentUtterance = utterance;
      speechSynthesis.speak(utterance);
    });
  },

  enqueue(text, context) {
    if (!this.enabled) {
      this.setCaption(text);
      return;
    }
    this.queue.push({ text, context });
    if (!this.speaking) this.processQueue();
  },

  processQueue() {
    if (this.queue.length === 0 || this._inGrowthSync) return;
    const next = this.queue.shift();
    this.speak(next.text, next.context);
  },

  setCaption(text) {
    if (this.captionEl) this.captionEl.textContent = text;
  },

  setSpeakingUI(active) {
    if (this.avatarEl) this.avatarEl.classList.toggle('active', active);
    if (this.wavesEl) this.wavesEl.classList.toggle('hidden', !active);
    if (this.statusEl) this.statusEl.textContent = active ? 'Speaking…' : 'Lab Guide';
  },

  narrateExperimentSetup(expId) {
    const script = NARRATION.experiments[expId];
    if (!script) return;
    const text = `${script.setup} Ideal temperature: ${script.idealTemp}.`;
    this.speak(text, `setup-${expId}`);
  },

  narrateConditions(chance) {
    const text = chance >= 70 ? NARRATION.goodConditions : NARRATION.poorConditions;
    this.enqueue(text, 'conditions');
  },

  getDayNarration(expId, day) {
    return NARRATION.experiments[expId]?.growth.find((g) => g.day === day)?.text || null;
  },

  async narrateGrowthStart() {
    this._inGrowthSync = true;
    await this.speakAndWait(NARRATION.growthStart, 'growth-start');
  },

  async narrateGrowthDay(expId, day) {
    const text = this.getDayNarration(expId, day);
    if (text) await this.speakAndWait(text, `day-${day}`);
  },

  endGrowthSync() {
    this._inGrowthSync = false;
  },

  narrateTouch(isGeode) {
    const text = isGeode ? NARRATION.geodeTouch : NARRATION.touchWarning;
    if (this._inGrowthSync) {
      this.setCaption(`⚠ ${text}`);
    } else {
      this.enqueue(text, 'touch');
    }
  },

  narrateComplete(expId, success) {
    this.endGrowthSync();
    const script = NARRATION.experiments[expId];
    const text = success ? script?.complete || NARRATION.success : NARRATION.failed;
    this.speak(text, 'complete');
  },
};

document.addEventListener('DOMContentLoaded', () => Narrator.init());