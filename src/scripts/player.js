import { PLAYLIST_DATA } from './audio.js';

export class PlayerUI {
  constructor(audioEngine) {
    this.audio = audioEngine;
    this.initDOM();
    this.bindEvents();
    this.startClock();
    this.renderPlaylist();
    this.renderCatalogTable();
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

    this.homeView = document.getElementById('homeView');
    this.allSongsPage = document.getElementById('allSongsPage');
    this.allSongsCatalog = document.getElementById('allSongsCatalog');
    this.backToRadioBtn = document.getElementById('backToRadioBtn');
    this.songsPagePlaylistsBtn = document.getElementById('songsPagePlaylistsBtn');

    this.rotClassics = document.getElementById('rotClassics');
    this.rot90sDard = document.getElementById('rot90sDard');
    this.rotGhazals = document.getElementById('rotGhazals');
    this.rotShaadi = document.getElementById('rotShaadi');
    this.rotAllSongs = document.getElementById('rotAllSongs');
  }

  bindEvents() {
    this.audio.onStateChangeCallback = (isPlaying) => {
      this.updatePlayState(isPlaying);
    };

    this.playBtn.addEventListener('click', () => {
      const isPlaying = this.audio.togglePlay();
      this.updatePlayState(isPlaying);
    });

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

    setInterval(() => {
      this.updateProgress();
    }, 250);

    let isSeeking = false;
    const executeSeek = (e) => {
      const rect = this.progressWrapper.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percent = Math.max(0, Math.min(1, clickX / rect.width));
      this.progressFill.style.width = `${percent * 100}%`;
      this.audio.seek(percent);
    };

    this.progressWrapper.addEventListener('mousedown', (e) => {
      isSeeking = true;
      executeSeek(e);
    });

    window.addEventListener('mousemove', (e) => {
      if (isSeeking) {
        executeSeek(e);
      }
    });

    window.addEventListener('mouseup', () => {
      if (isSeeking) {
        isSeeking = false;
      }
    });

    this.progressWrapper.addEventListener('click', (e) => {
      executeSeek(e);
    });

    this.volumeSlider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.audio.setVolume(val);
      this.volumeIcon.textContent = val === 0 ? '🔇' : val < 0.5 ? '🔉' : '🔊';
    });

    const openSongsPage = () => {
      this.homeView.classList.remove('active');
      this.allSongsPage.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openHomeView = () => {
      this.allSongsPage.classList.remove('active');
      this.homeView.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (this.allSongsToggle) this.allSongsToggle.addEventListener('click', openSongsPage);
    if (this.rotAllSongs) this.rotAllSongs.addEventListener('click', openSongsPage);
    if (this.backToRadioBtn) this.backToRadioBtn.addEventListener('click', openHomeView);

    const togglePlaylistModal = () => {
      this.playlistDrawer.classList.toggle('open');
    };

    if (this.playlistToggle) this.playlistToggle.addEventListener('click', togglePlaylistModal);
    if (this.songsPagePlaylistsBtn) this.songsPagePlaylistsBtn.addEventListener('click', togglePlaylistModal);
    if (this.closePlaylist) this.closePlaylist.addEventListener('click', () => this.playlistDrawer.classList.remove('open'));

    const bindRotationClick = (el, trackIndex) => {
      if (el) {
        el.addEventListener('click', () => {
          this.playlistDrawer.classList.add('open');
          const track = this.audio.loadTrack(trackIndex);
          this.updateTrackUI(track);
          this.audio.play();
          this.updatePlayState(true);
        });
      }
    };

    bindRotationClick(this.rotClassics, 0);
    bindRotationClick(this.rot90sDard, 1);
    bindRotationClick(this.rotGhazals, 2);
    bindRotationClick(this.rotShaadi, 3);

    this.rainAudioToggle.addEventListener('click', () => {
      const isRainOn = this.audio.toggleRainSound();
      this.rainAudioToggle.classList.toggle('active', isRainOn);
      this.rainAudioToggle.textContent = isRainOn ? '🌧️ Rain Sound On' : '🌧️ Rain Sound';
    });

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

    const catalogRows = document.querySelectorAll('.song-catalog-row');
    catalogRows.forEach((row, index) => {
      row.classList.toggle('active', index === this.audio.currentIndex);
    });
  }

  updateProgress() {
    const cur = this.audio.getCurrentTime();
    const dur = this.audio.getDuration();
    if (dur > 0) {
      const percent = (cur / dur) * 100;
      this.progressFill.style.width = `${percent}%`;
      this.currentTimeEl.textContent = this.formatTime(cur);
      this.totalTimeEl.textContent = this.formatTime(dur);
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

  renderCatalogTable() {
    if (!this.allSongsCatalog) return;
    this.allSongsCatalog.innerHTML = '';

    PLAYLIST_DATA.forEach((song, index) => {
      const row = document.createElement('div');
      const idxStr = String(index + 1).padStart(3, '0');
      const yearMatch = song.movie.match(/\((\d{4})\)/);
      const year = yearMatch ? yearMatch[1] : '1988';

      row.className = `song-catalog-row ${index === this.audio.currentIndex ? 'active' : ''}`;
      row.innerHTML = `
        <div class="row-left-group">
          <div class="row-index">${idxStr}</div>
          <div class="row-title-meta">
            <div class="row-hindi-title">${song.title}</div>
            <div class="row-english-sub">${song.artist} • ${song.movie}</div>
          </div>
        </div>
        <div class="row-right-artist">
          <div class="row-artist-name">${song.artist}</div>
          <div class="row-year">${year}</div>
        </div>
      `;

      row.addEventListener('click', () => {
        const track = this.audio.loadTrack(index);
        this.updateTrackUI(track);
        this.audio.play();
        this.updatePlayState(true);
      });

      this.allSongsCatalog.appendChild(row);
    });
  }
}
