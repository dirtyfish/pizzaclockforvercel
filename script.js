let timer = null;
let remaining = 0;
let flashing = false;

const display = document.getElementById("display");
const alarm = document.getElementById("alarm");

document.getElementById("start").onclick = () => {
  const min = parseInt(document.getElementById("minutes").value) || 0;
  const sec = parseInt(document.getElementById("seconds").value) || 0;

  remaining = min * 60 + sec;

  if (remaining <= 0) return;

  if (timer) clearInterval(timer);

  timer = setInterval(tick, 1000);
};

document.getElementById("stop").onclick = () => {
  clearInterval(timer);
  timer = null;
};

document.getElementById("reset").onclick = () => {
  clearInterval(timer);
  timer = null;
  remaining = 0;
  display.textContent = "00:00";
  stopFlashing();
};

function tick() {
  remaining--;

  const m = Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0");
  const s = (remaining % 60).toString().padStart(2, "0");

  display.textContent = `${m}:${s}`;

  if (remaining <= 0) {
    clearInterval(timer);
    timer = null;
    pizzaDone();
  }
}

function pizzaDone() {
  alarm.play();
  startFlashing();
  display.textContent = "00:00";
}

function startFlashing() {
  flashing = setInterval(() => {
    document.body.style.background =
      document.body.style.background === "black" ? "red" : "black";
  }, 300);
}

function stopFlashing() {
  clearInterval(flashing);
  document.body.style.background = "black";
}
