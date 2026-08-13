/**
 * Audio Engine & Curated Playlist
 * Handles song playback, volume controls, rain ambient loop, and Web Audio synthesis.
 */

export const PLAYLIST_DATA = [
  {
    id: 1,
    title: 'चिट्ठी आई है (Chitthi Aai Hai)',
    artist: 'Pankaj Udhas',
    movie: 'Naam (1986)',
    duration: '7:15',
    src: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3', // Royalty-free cozy track
    freq: '92.7 MHz'
  },
  {
    id: 2,
    title: 'हवा के साथ साथ (Hawa Ke Saath Saath)',
    artist: 'Kishore Kumar & Asha Bhosle',
    movie: 'Seeta Aur Geeta (1972)',
    duration: '5:30',
    src: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cozy-night-11475.mp3',
    freq: '93.5 MHz'
  },
  {
    id: 3,
    title: 'पल पल दिल के पास (Pal Pal Dil Ke Paas)',
    artist: 'Kishore Kumar',
    movie: 'Blackmail (1973)',
    duration: '5:25',
    src: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73185.mp3?filename=soft-rain-ambient-111154.mp3',
    freq: '98.3 MHz'
  },
  {
    id: 4,
    title: 'आने वाला पल जाने वाला है (Aane Wala Pal)',
    artist: 'Kishore Kumar',
    movie: 'Gol Maal (1979)',
    duration: '4:40',
    src: 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f73325.mp3?filename=nostalgia-chill-124892.mp3',
    freq: '104.0 MHz'
  },
  {
    id: 5,
    title: 'आपकी आँखों में कुछ (Aapki Ankhon Mein Kuch)',
    artist: 'Kishore Kumar & Lata Mangeshkar',
    movie: 'Ghar (1978)',
    duration: '4:10',
    src: 'https://cdn.pixabay.com/download/audio/2022/11/06/audio_c9a1d29388.mp3?filename=vintage-acoustic-126839.mp3',
    freq: '107.1 MHz'
  }
];

export class AudioEngine {
  constructor() {
    this.songAudio = new Audio();
    this.currentIndex = 0;
    this.isPlaying = false;

    // Web Audio API Rain Sound Generator (Noise Synthesis)
    this.audioCtx = null;
    this.rainGain = null;
    this.isRainSoundOn = false;

    this.init();
  }

  init() {
    this.loadTrack(0);

    // Default volume settings
    this.songAudio.volume = 0.8;

    // Setup event listeners
    this.songAudio.addEventListener('ended', () => this.nextTrack());
  }

  loadTrack(index) {
    this.currentIndex = index;
    const track = PLAYLIST_DATA[index];
    this.songAudio.src = track.src;
    return track;
  }

  play() {
    this.songAudio.play().then(() => {
      this.isPlaying = true;
    }).catch(err => {
      console.warn("Audio autoplay policy restricted playback:", err);
      this.isPlaying = false;
    });
  }

  pause() {
    this.songAudio.pause();
    this.isPlaying = false;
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
    this.loadTrack(this.currentIndex);
    this.play();
    return PLAYLIST_DATA[this.currentIndex];
  }

  prevTrack() {
    this.currentIndex = (this.currentIndex - 1 + PLAYLIST_DATA.length) % PLAYLIST_DATA.length;
    this.loadTrack(this.currentIndex);
    this.play();
    return PLAYLIST_DATA[this.currentIndex];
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

  /**
   * Synthesize soothing rain noise using Web Audio API
   */
  toggleRainSound() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    if (!this.isRainSoundOn) {
      // Create pink noise buffer for rain sound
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
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11; // Volume scaling
        b6 = white * 0.115926;
      }

      this.rainSource = this.audioCtx.createBufferSource();
      this.rainSource.buffer = noiseBuffer;
      this.rainSource.loop = true;

      this.rainGain = this.audioCtx.createGain();
      this.rainGain.gain.value = 0.15; // Soft rain ambient sound

      this.rainSource.connect(this.rainGain);
      this.rainGain.connect(this.audioCtx.destination);
      this.rainSource.start();

      this.isRainSoundOn = true;
    } else {
      if (this.rainSource) {
        this.rainSource.stop();
        this.rainSource.disconnect();
      }
      this.isRainSoundOn = false;
    }

    return this.isRainSoundOn;
  }
}
