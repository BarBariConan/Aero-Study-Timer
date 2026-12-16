const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");
const modePills = document.querySelectorAll(".mode-pill");

let currentDuration = 1500;
let timeLeft = currentDuration;
let interval = null;

const updateTimer = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

const startTimer = () => {
    if (interval !== null) return;

    interval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft === 0) {
            clearInterval(interval);
            interval = null;
            alert("Time's up!");
            timeLeft = currentDuration;
            updateTimer();
        }
    }, 1000);
};

const stopTimer = () => {
    clearInterval(interval);
    interval = null;
};

const resetTimer = () => {
    clearInterval(interval);
    interval = null;
    timeLeft = currentDuration;
    updateTimer();
};

const setMode = (pill) => {
    modePills.forEach((btn) => btn.classList.remove("is-active"));
    pill.classList.add("is-active");

    const minutes = Number(pill.dataset.minutes);
    currentDuration = minutes * 60;

    document.body.classList.toggle("break-mode", pill.id === "break-mode");
    resetTimer();
};

modePills.forEach((pill) => {
    pill.addEventListener("click", () => setMode(pill));
});

start.addEventListener("click", startTimer);
stop.addEventListener("click", stopTimer);
reset.addEventListener("click", resetTimer);

const container = document.getElementById("aero-bubbles");
const BUBBLE_COUNT = 18;

function randomizeBubble(bubble, initial = false) {
  const size = 28 + Math.random() * 82;
  const duration = 7 + Math.random() * 9;

  bubble.classList.remove("is-popping");
  bubble.style.setProperty("--size", `${size.toFixed(1)}px`);
  bubble.style.setProperty("--x", `${(Math.random() * 96).toFixed(2)}%`);
  bubble.style.setProperty("--duration", `${duration.toFixed(2)}s`);
  bubble.style.setProperty("--sway-duration", `${(2.4 + Math.random() * 2.8).toFixed(2)}s`);
  bubble.style.setProperty("--drift", `${(12 + Math.random() * 28).toFixed(1)}px`);
  bubble.style.setProperty(
    "--delay",
    initial ? `${(-Math.random() * duration).toFixed(2)}s` : "0s"
  );
}

for (let i = 0; i < BUBBLE_COUNT; i++) {
  const bubble = document.createElement("span");
  bubble.className = "aero-bubble";
  randomizeBubble(bubble, true);

  bubble.addEventListener("click", () => {
    if (bubble.classList.contains("is-popping")) return;
    bubble.classList.add("is-popping");
    setTimeout(() => randomizeBubble(bubble, false), 190);
  });

  container.appendChild(bubble);
}

const PLAYLIST_ID = "PLNoJ-jBBofgR_EJkFMaXmKCLm9TtdAYTw";

const ytScript = document.createElement("script");
ytScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(ytScript);

let player;
let isReady = false;
const playPauseBtn = document.getElementById("play-pause");
const trackTitle = document.getElementById("track-title");
const vinyl = document.getElementById("vinyl");

window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player("yt-player", {
        height: "1",
        width: "1",
        playerVars: {
            listType: "playlist",
            list: PLAYLIST_ID,
            rel: 0
        },
        events: {
            onReady: (event) => {
                isReady = true;
                event.target.cuePlaylist({ list: PLAYLIST_ID });
                trackTitle.textContent = "Playlist ready";
            },
            onStateChange: (event) => {
                const isPlaying = event.data === YT.PlayerState.PLAYING;
                playPauseBtn.textContent = isPlaying ? "⏸" : "▶";
                vinyl.classList.toggle("is-spinning", isPlaying);

                const data = player.getVideoData();
                if (data && data.title) {
                    trackTitle.textContent = data.title;
                }
            },
            onError: () => {
                trackTitle.textContent = "Playlist unavailable (check ID or run via Live Server)";
            }
        }
    });
};

playPauseBtn.addEventListener("click", () => {
    if (!isReady || !player) return;
    const state = player.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
        player.pauseVideo();
    } else {
        player.playVideo();
    }
});

document.getElementById("next-track").addEventListener("click", () => {
    if (isReady && player) player.nextVideo();
});

document.getElementById("prev-track").addEventListener("click", () => {
    if (isReady && player) player.previousVideo();
});