export const PLAYLIST_DATA = [
  {
    id: 1,
    title: 'चिट्ठी आई है (Chitthi Aai Hai)',
    artist: 'Pankaj Udhas',
    movie: 'Naam (1986)',
    duration: '7:15',
    ytId: '37aI6aLp8Z8',
    src: 'https://ia800301.us.archive.org/15/items/PankajUdhasChitthiAaiHai/ChitthiAaiHai.mp3'
  },
  {
    id: 2,
    title: 'पल पल दिल के पास (Pal Pal Dil Ke Paas)',
    artist: 'Kishore Kumar',
    movie: 'Blackmail (1973)',
    duration: '5:25',
    ytId: '5P1m_7-u2X8',
    src: 'https://ia801608.us.archive.org/30/items/KishoreKumarPalPalDilKePaas/PalPalDilKePaas.mp3'
  },
  {
    id: 3,
    title: 'आने वाला पल जाने वाला है (Aane Wala Pal)',
    artist: 'Kishore Kumar',
    movie: 'Gol Maal (1979)',
    duration: '4:40',
    ytId: 'H9n_C20vF3g',
    src: 'https://ia800208.us.archive.org/4/items/AaneWalaPalJaaneWalaHai/AaneWalaPal.mp3'
  },
  {
    id: 4,
    title: 'हवा के साथ साथ (Hawa Ke Saath Saath)',
    artist: 'Kishore Kumar & Asha Bhosle',
    movie: 'Seeta Aur Geeta (1972)',
    duration: '5:30',
    ytId: 'E9Vf1Q4u980',
    src: 'https://ia800504.us.archive.org/18/items/LagJaaGaleLataMangeshkar/LagJaaGale.mp3'
  },
  {
    id: 5,
    title: 'आपकी आँखों में कुछ (Aapki Ankhon Mein Kuch)',
    artist: 'Kishore Kumar & Lata Mangeshkar',
    movie: 'Ghar (1978)',
    duration: '4:10',
    ytId: 'L13Vj5x8e_E',
    src: 'https://ia801608.us.archive.org/30/items/KishoreKumarPalPalDilKePaas/PalPalDilKePaas.mp3'
  },
  {
    id: 6,
    title: 'लग जा गले (Lag Jaa Gale)',
    artist: 'Lata Mangeshkar',
    movie: 'Woh Kaun Thi (1964)',
    duration: '4:15',
    ytId: 'v-J_12eK_30',
    src: 'https://ia800504.us.archive.org/18/items/LagJaaGaleLataMangeshkar/LagJaaGale.mp3'
  },
  {
    id: 7,
    title: 'तेरे मेरे मिलन की यह रैना (Tere Mere Milan Ki)',
    artist: 'Kishore Kumar & Lata Mangeshkar',
    movie: 'Abhimaan (1973)',
    duration: '4:55',
    ytId: 'wN8m0_G5dEE',
    src: 'https://ia800208.us.archive.org/4/items/AaneWalaPalJaaneWalaHai/AaneWalaPal.mp3'
  }
];

export class AudioEngine {
  constructor() {
    this.songAudio = new Audio();
    this.currentIndex = 0;
    this.isPlaying = false;
    
    this.audioCtx = null;
    this.rainSource = null;
    this.rainGain = null;
    this.isRainSoundOn = false;

    this.onStateChangeCallback = null;

    this.init();
  }

  init() {
    this.loadTrack(0);
    this.songAudio.volume = 0.8;
    this.songAudio.addEventListener('ended', () => this.nextTrack());
  }

  loadTrack(index) {
    this.currentIndex = index;
    const track = PLAYLIST_DATA[index];
    this.songAudio.src = track.src;
    return track;
  }

  play() {
    return this.songAudio.play().then(() => {
      this.isPlaying = true;
      if (this.onStateChangeCallback) this.onStateChangeCallback(true);
      return true;
    }).catch(err => {
      console.warn("Audio playback issue:", err);
      this.isPlaying = false;
      if (this.onStateChangeCallback) this.onStateChangeCallback(false);
      return false;
    });
  }

  pause() {
    this.songAudio.pause();
    this.isPlaying = false;
    if (this.onStateChangeCallback) this.onStateChangeCallback(false);
    return false;
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  nextTrack() {
    this.currentIndex = (this.currentIndex + 1) % PLAYLIST_DATA.length;
    const track = this.loadTrack(this.currentIndex);
    this.play();
    return track;
  }

  prevTrack() {
    this.currentIndex = (this.currentIndex - 1 + PLAYLIST_DATA.length) % PLAYLIST_DATA.length;
    const track = this.loadTrack(this.currentIndex);
    this.play();
    return track;
  }

  seek(percent) {
    if (this.songAudio.duration) {
      this.songAudio.currentTime = percent * this.songAudio.duration;
    }
  }

  setVolume(val) {
    this.songAudio.volume = Math.max(0, Math.min(1, val));
  }

  getCurrentTrack() {
    return PLAYLIST_DATA[this.currentIndex];
  }

  getCurrentTime() {
    return this.songAudio.currentTime || 0;
  }

  getDuration() {
    return this.songAudio.duration || 0;
  }

  toggleRainSound() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    if (!this.isRainSoundOn) {
      this.startRainSynth();
      this.isRainSoundOn = true;
    } else {
      this.stopRainSynth();
      this.isRainSoundOn = false;
    }

    return this.isRainSoundOn;
  }

  startRainSynth() {
    const bufferSize = 2 * this.audioCtx.sampleRate;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }

    this.rainSource = this.audioCtx.createBufferSource();
    this.rainSource.buffer = noiseBuffer;
    this.rainSource.loop = true;

    this.rainFilter = this.audioCtx.createBiquadFilter();
    this.rainFilter.type = 'lowpass';
    this.rainFilter.frequency.value = 550;

    this.rainGain = this.audioCtx.createGain();
    this.rainGain.gain.value = 0.35;

    this.rainSource.connect(this.rainFilter);
    this.rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.audioCtx.destination);

    this.rainSource.start();
  }

  stopRainSynth() {
    if (this.rainSource) {
      try {
        this.rainSource.stop();
        this.rainSource.disconnect();
      } catch (e) {}
      this.rainSource = null;
    }
  }
}
