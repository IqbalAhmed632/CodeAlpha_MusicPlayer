const musicContainer = document.querySelector('.music-container');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const audio = document.getElementById('audio');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const currTime = document.getElementById('currTime');
const durTime = document.getElementById('durTime');
const volumeSlider = document.getElementById('volume');
const playlistList = document.getElementById('playlist-list');

// Song Titles (Must match your MP3 filenames in 'songs' folder)
const songs = [
    { title: 'Song One', artist: 'Artist A', file: 'song1' },
    { title: 'Song Two', artist: 'Artist B', file: 'song2' },
    { title: 'Song Three', artist: 'Artist C', file: 'song3' }
];

// Keep track of song
let songIndex = 0;

// Initially load song details into DOM
loadSong(songs[songIndex]);
renderPlaylist();

// Update song details
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    // Assuming images are in 'images' folder or use placeholder
    // cover.src = `images/${song.file}.jpg`; 
    audio.src = `songs/${song.file}.mp3`;
    
    updateActivePlaylistItem();
}

// Play Song
function playSong() {
    musicContainer.classList.add('play');
    playBtn.querySelector('i.fas').classList.remove('fa-play');
    playBtn.querySelector('i.fas').classList.add('fa-pause');
    audio.play();
}

// Pause Song
function pauseSong() {
    musicContainer.classList.remove('play');
    playBtn.querySelector('i.fas').classList.add('fa-play');
    playBtn.querySelector('i.fas').classList.remove('fa-pause');
    audio.pause();
}

// Previous Song
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// Next Song
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// Update Progress Bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    
    // Update Time Display
    const curMins = Math.floor(currentTime / 60);
    let curSecs = Math.floor(currentTime % 60);
    if(curSecs < 10) curSecs = `0${curSecs}`;
    currTime.innerText = `${curMins}:${curSecs}`;

    if(duration) {
        const durMins = Math.floor(duration / 60);
        let durSecs = Math.floor(duration % 60);
        if(durSecs < 10) durSecs = `0${durSecs}`;
        durTime.innerText = `${durMins}:${durSecs}`;
    }
}

// Set Progress on Click
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

// Set Volume
function setVolume() {
    audio.volume = volumeSlider.value;
}

// Render Playlist
function renderPlaylist() {
    playlistList.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.innerText = `${index + 1}. ${song.title} - ${song.artist}`;
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        playlistList.appendChild(li);
    });
    updateActivePlaylistItem();
}

function updateActivePlaylistItem() {
    const items = playlistList.querySelectorAll('li');
    items.forEach((item, index) => {
        if(index === songIndex) {
            item.classList.add('active-song');
        } else {
            item.classList.remove('active-song');
        }
    });
}

// Event Listeners
playBtn.addEventListener('click', () => {
    const isPlaying = musicContainer.classList.contains('play');
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Change Song Events
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// Time/Song Update
audio.addEventListener('timeupdate', updateProgress);

// Click on progress bar
progressContainer.addEventListener('click', setProgress);

// Volume Change
volumeSlider.addEventListener('input', setVolume);

// Song Ends
audio.addEventListener('ended', nextSong);