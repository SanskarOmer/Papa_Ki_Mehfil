/**
 * UI Controller for Minimal Layout & Radio Hotspot
 */

import { PLAYLIST_DATA } from './audio.js';

export class PlayerUI {
  constructor(audioEngine) {
    this.audio = audioEngine;
    this.initDOM();
    this.bindEvents();
    this.startClock();
    this.renderPlaylist();
    this.updateTrackUI(this.audio.getCurrentTrack());
  }

  initDOM() {
    this.playBtn = document.getElementById('playBtn');
    this.playIcon = document.getElementById('playIcon');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    
    this.trackTitle = document.getElementById('trackTitle');
    this.trackArtist = document.getElementById('trackArtist');
    
    this.currentTimeEl = document.getElementById('currentTime');
    this.totalTimeEl = document.getElementById('totalTime');
    this.progressWrapper = document.getElementById('progressWrapper');
    this.progressFill = document.getElementById('progressFill');
    
    this.volumeSlider = document.getElementById('volumeSlider');
    this.volumeIcon = document.getElementById('volumeIcon');

    this.playlistDrawer = document.getElementById('playlistDrawer');
    this.playlistToggle = document.getElementById('playlistToggle');
    this.allSongsToggle = document.getElementById('allSongsToggle');
    this.closePlaylist = document.getElementById('closePlaylist');
    this.songList = document.getElementById('songList');

    this.rainAudioToggle = document.getElementById('rainAudioToggle');
    this.radioHotspot = document.getElementById('radioHotspot');
    this.liveClock = document.getElementById('liveClock');
    this.liveDate = document.getElementById('liveDate');
  }

  bindEvents() {
    // Play / Pause Button
    this.playBtn.addEventListener('click', () => {
      const isPlaying = this.audio.togglePlay();
      this.updatePlayState(isPlaying);
    });

    // Prev & Next Track
    this.prevBtn.addEventListener('click', () => {
      const track = this.audio.prevTrack();
      this.updateTrackUI(track);
      this.updatePlayState(true);
    });

    this.nextBtn.addEventListener('click', () => {
      const track = this.audio.nextTrack();
      this.updateTrackUI(track);
      this.updatePlayState(true);
    });

    // Time update listener on HTML5 Audio
    this.audio.songAudio.addEventListener('timeupdate', () => {
      this.updateProgress();
    });

    // Progress Bar Seeking
    this.progressWrapper.addEventListener('click', (e) => {
      const rect = this.progressWrapper.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percent = clickX / rect.width;
      this.audio.seek(percent);
    });

    // Volume Slider
    this.volumeSlider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.audio.setVolume(val);
      this.volumeIcon.textContent = val === 0 ? '🔇' : val < 0.5 ? '🔉' : '🔊';
    });

    // Playlist Drawer Toggle
    const togglePlaylistModal = () => {
      this.playlistDrawer.classList.toggle('open');
    };

    if (this.playlistToggle) this.playlistToggle.addEventListener('click', togglePlaylistModal);
    if (this.allSongsToggle) this.allSongsToggle.addEventListener('click', togglePlaylistModal);
    if (this.closePlaylist) this.closePlaylist.addEventListener('click', () => this.playlistDrawer.classList.remove('open'));

    // Ambient Rain Audio Toggle
    this.rainAudioToggle.addEventListener('click', () => {
      const isRainOn = this.audio.toggleRainSound();
      this.rainAudioToggle.classList.toggle('active', isRainOn);
      this.rainAudioToggle.textContent = isRainOn ? '🌧️ Rain Sound On' : '🌧️ Rain Sound';
    });

    // Interactive Radio Hotspot over Reference1 radio
    if (this.radioHotspot) {
      this.radioHotspot.addEventListener('click', () => {
        const track = this.audio.nextTrack();
        this.updateTrackUI(track);
        this.updatePlayState(true);
      });
    }
  }

  startClock() {
    const updateTime = () => {
      const now = new Date();
      if (this.liveClock) {
        this.liveClock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      if (this.liveDate) {
        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        this.liveDate.textContent = `${now.toLocaleDateString('en-US', options).toUpperCase()} • IST`;
      }
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  updatePlayState(isPlaying) {
    this.playIcon.textContent = isPlaying ? '⏸' : '▶';
  }

  updateTrackUI(track) {
    this.trackTitle.textContent = track.title;
    this.trackArtist.textContent = `${track.artist} • ${track.movie}`;
    this.totalTimeEl.textContent = track.duration;

    const songItems = document.querySelectorAll('.song-item');
    songItems.forEach((item, index) => {
      item.classList.toggle('active', index === this.audio.currentIndex);
    });
  }

  updateProgress() {
    const song = this.audio.songAudio;
    if (song.duration) {
      const percent = (song.currentTime / song.duration) * 100;
      this.progressFill.style.width = `${percent}%`;
      this.currentTimeEl.textContent = this.formatTime(song.currentTime);
    }
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  renderPlaylist() {
    this.songList.innerHTML = '';
    PLAYLIST_DATA.forEach((song, index) => {
      const li = document.createElement('li');
      li.className = `song-item ${index === this.audio.currentIndex ? 'active' : ''}`;
      li.innerHTML = `
        <div>
          <div class="song-title">${song.title}</div>
          <div class="song-artist">${song.artist} • ${song.movie}</div>
        </div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${song.duration}</div>
      `;
      li.addEventListener('click', () => {
        const track = this.audio.loadTrack(index);
        this.updateTrackUI(track);
        this.audio.play();
        this.updatePlayState(true);
      });
      this.songList.appendChild(li);
    });
  }
}
