const songs = [
  { title: "Pal Pal", artist: "Afusic", src: "Music/Pal-Pal.mp3" },
  { title: "Zinda Banda", artist: "Anirudh Ravichander", src: 'Music/Zinda-Banda-Jawan.mp3' },
  { title: "For A Reason", artist: "Karan Aujla", src: 'Music/for-a-reason.mp3' }
];

let currentSongIndex = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volume");
const playlist = document.getElementById("playlist");

function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  highlightPlaylist();
}

function playSong() {
  audio.play();
  playBtn.textContent = "⏸";
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
}

function togglePlay() {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playSong();
}

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  playSong();
}

function updateProgress() {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = `${percent}%`;

    let currentMinutes = Math.floor(audio.currentTime / 60);
    let currentSeconds = Math.floor(audio.currentTime % 60);
    let durationMinutes = Math.floor(audio.duration / 60);
    let durationSeconds = Math.floor(audio.duration % 60);

    currentSeconds = currentSeconds < 10 ? "0" + currentSeconds : currentSeconds;
    durationSeconds = durationSeconds < 10 ? "0" + durationSeconds : durationSeconds;

    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
    durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
  }
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

function setVolume() {
  audio.volume = volumeControl.value;
}

function highlightPlaylist() {
  const items = playlist.querySelectorAll("div");
  items.forEach((item, i) => {
    item.classList.toggle("active", i === currentSongIndex);
  });
}

// Event Listeners
playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", nextSong); // autoplay next
progressContainer.addEventListener("click", setProgress);
volumeControl.addEventListener("input", setVolume);

// Build Playlist
songs.forEach((song, i) => {
  const div = document.createElement("div");
  div.textContent = `${song.title} - ${song.artist}`;
  div.addEventListener("click", () => {
    currentSongIndex = i;
    loadSong(i);
    playSong();
  });
  playlist.appendChild(div);
});

// Load first song
loadSong(currentSongIndex);
