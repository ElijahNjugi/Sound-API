// get audio element
const audio = document.getElementById("audio");

// get buttons
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const muteBtn = document.getElementById("muteBtn");

// get controls
const volumeSlider = document.getElementById("volumeSlider");
const speedControl = document.getElementById("speedControl");

// get time display
const timeDisplay = document.getElementById("timeDisplay");

// play audio
playBtn.addEventListener("click", function () {
    audio.play();
});

// pause audio
pauseBtn.addEventListener("click", function () {
    audio.pause();
});

// mute and unmute
muteBtn.addEventListener("click", function () {
    audio.muted = !audio.muted;

    if (audio.muted) {
        muteBtn.textContent = "Unmute";
    } else {
        muteBtn.textContent = "Mute";
    }
});

// change volume
volumeSlider.addEventListener("input", function () {
    audio.volume = volumeSlider.value;
});

// change speed
speedControl.addEventListener("change", function () {
    audio.playbackRate = speedControl.value;
});

// update current time
audio.addEventListener("timeupdate", function () {
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    timeDisplay.textContent = minutes + ":" + seconds;
});