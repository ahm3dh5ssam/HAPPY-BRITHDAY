const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");

function toggleMusic() {
  if (music.paused) {
    music.play();
    btn.textContent = "⏸ Pause";
    btn.classList.add("playing");
  } else {
    music.pause();
    btn.textContent = "🎶 Play";
    btn.classList.remove("playing");
  }
}
