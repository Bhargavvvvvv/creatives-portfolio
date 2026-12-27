const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const clock = $("#clock");
const stockholm = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Stockholm",
  hour: "2-digit",
  minute: "2-digit",
});
function showTime() {
  clock.textContent = stockholm.format(new Date());
}
showTime();
setInterval(showTime, 15000);

const video = $("#intro");
const body = document.body;
const range = $(".timeline input");
const timeline = $(".timeline");
const preview = $(".preview");
const display = $(".display");
const chapters = $$(".scenes a");
const starts = chapters.map((link) => Number(link.dataset.time));
const duration = Number(range.max);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const compact = matchMedia("(max-width: 760px), (max-height: 570px)");
const osd = $(".osd");
const elapsed = $("#elapsed");
let messageTimer,
  frame,
  lastChapter = -1;
let seeking = false;
let resume = false;
let cover = true;
const looks = ["Original", "Mono", "Warm film", "Cyanotype"];
let look = 0;
function grade(next) {
  look = next % looks.length;
  body.dataset.look = look;
  $(".star").setAttribute(
    "aria-label",
    "Change color treatment. Current look, " + looks[look],
  );
  message(looks[look].toUpperCase(), 1250);
}

function time(seconds) {
  return "00:" + String(Math.floor(seconds)).padStart(2, "0");
}
function chapterAt(t) {
  return starts.findLastIndex((start) => start <= t);
}
function icon(control, id, label) {
  control.querySelector("use")?.setAttribute("href", "#" + id);
  control.setAttribute("aria-label", label);
}
function message(text, delay = 800) {
  clearTimeout(messageTimer);
  osd.textContent = text;
  if (delay) messageTimer = setTimeout(() => (osd.textContent = ""), delay);
}
function update(t = video.currentTime) {
  const value = Math.min(duration, Math.max(0, t));
  timeline.style.setProperty("--progress", (value / duration) * 100 + "%");
  range.value = value;
  const current = chapterAt(value);
  if (lastChapter !== current) {
    lastChapter = current;
    chapters.forEach((link, i) => {
      if (current === i) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    $("#current").textContent =
      current === 0
        ? "Intro.mp4"
        : chapters[current].querySelector("span").textContent;
  }
  const mark = time(value);
  if (elapsed.textContent !== mark) elapsed.textContent = mark;
  range.setAttribute(
    "aria-valuetext",
    mark + " of 00:26, " + chapters[current].querySelector("span").textContent,
  );
}
// Sync the playhead with the media clock. A drag temporarily owns its position.
function advance() {
  if (!seeking) update();
  if (!video.paused) frame = requestAnimationFrame(advance);
}
function reflectPlayback() {
  const playing = !video.paused;
  $$('[data-command="toggle"]').forEach((btn) =>
    icon(
      btn,
      playing ? "pause" : "play",
      playing ? "Pause introduction" : "Play introduction",
    ),
  );

  cancelAnimationFrame(frame);
  if (playing) advance();
}
function showFootage() {
  if (!cover && !video.error) return;
  if (cover && look) grade(0);
  if (video.error) video.load();
  $(".error").hidden = true;
  cover = false;
  body.classList.add("started");
}
function sizeViewer() {
  const rig = $(".rig").getBoundingClientRect();
  const stage = $(".stage").getBoundingClientRect();
  const scale = Math.min(
    stage.width / (rig.width * 0.4912),
    stage.height / (rig.height * 0.5978),
  );
  body.style.setProperty("--enlarge", scale);
}
new ResizeObserver(sizeViewer).observe($(".stage"));
function cinema(on) {
  body.classList.toggle("cinema", on);
  sizeViewer();
  icon(
    $('.options [data-command="zoom"]'),
    on ? "shrink" : "expand",
    on ? "Return to camera" : "Enlarge video",
  );
  display.focus({ preventScroll: true });
}
function fail() {
  if (cover) return;
  message("");
  $(".error").hidden = false;
}
function play(from) {
  const first = cover;
  showFootage();
  if (first && compact.matches) cinema(true);

  if (from !== undefined) video.currentTime = from;
  else if (video.ended) video.currentTime = 0;
  message("");
  video.play().catch((err) => {
    if (err.name !== "AbortError") fail();
  });
}
function reset() {
  video.pause();
  cover = true;
  video.currentTime = 0;
  body.classList.remove("started");
  if (look) grade(0);
  $(".error").hidden = true;
  if (body.classList.contains("cinema")) cinema(false);
  message("");
  update(0);
}
function jump(step) {
  const current = chapterAt(video.currentTime);
  let target = current + step;
  if (step === -1 && video.currentTime - starts[current] > 1.5)
    target = current;
  if (target >= starts.length) target = 0;
  play(starts[Math.max(0, target)]);
}
function command(key) {
  const button = $('.keys [data-command="' + key + '"]');
  if (button) {
    button.classList.add("down");
    setTimeout(() => button.classList.remove("down"), 160);
  }
  switch (key) {
    case "toggle":
      if (video.paused) play();
      else video.pause();
      break;
    case "play":
      play();
      break;
    case "pause":
      video.pause();
      break;
    case "restart":
      play(0);
      break;
    case "reset":
      reset();
      break;
    case "grade":
      grade(look + 1);
      break;
    case "next":
      jump(1);
      break;
    case "prev":
      jump(-1);
      break;
    case "zoom":
      cinema(!body.classList.contains("cinema"));
      break;
    case "mute":
      video.muted = !video.muted;
      break;
  }
}
$$("[data-command]").forEach((control) =>
  control.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    command(control.dataset.command);
  }),
);
video.addEventListener("play", reflectPlayback);
video.addEventListener("playing", () => message(""));
video.addEventListener("pause", () => {
  reflectPlayback();
  if (!seeking && !cover && !video.ended && video.paused) message("PAUSE", 650);
});
video.addEventListener("ended", () => {
  update(duration);
  message("REPLAY", 0);
});
video.addEventListener("waiting", () => {
  if (!seeking && !video.paused) message("LOADING", 0);
});
video.addEventListener("seeked", () => {
  if (!seeking) update();
});
video.addEventListener("error", fail);
video.addEventListener("volumechange", () => {
  icon(
    $('[data-command="mute"]'),
    video.muted ? "mute" : "sound",
    video.muted ? "Unmute" : "Mute",
  );
  message(video.muted ? "MUTED" : "SOUND ON");
});

// Keep the timeline useful before playback without loading the entire film.
const ruler = $(".ruler");
for (let i = 0; i < duration * 5; i++) {
  const tick = document.createElement("i");
  const pos = (i / 5 / duration) * 100 + "%";
  if (i % 25 === 0) {
    const label = document.createElement("span");
    label.textContent = time(i / 5);
    label.style.left = pos;
    ruler.append(label);
  }
  tick.style.left = pos;
  if (i % 5 === 0) tick.className = "major";
  ruler.append(tick);
}
function previewFrame(t) {
  const ratio = t / duration;
  const fullWidth = timeline.clientWidth;
  const frameIndex = Math.min(52, Math.floor(t * 2));
  preview.hidden = false;
  preview.style.left =
    Math.max(68, Math.min(fullWidth - 68, ratio * fullWidth)) + "px";
  preview.querySelector("div").style.backgroundPosition =
    (frameIndex / 52) * 100 + "% 0";
  preview.querySelector("span").textContent = time(t);
}
range.addEventListener("pointermove", (event) => {
  if (!seeking && event.pointerType === "mouse")
    previewFrame(
      Math.min(1, Math.max(0, event.offsetX / range.clientWidth)) * duration,
    );
});
range.addEventListener("pointerdown", () => {
  resume = !video.paused;
  seeking = true;
  video.pause();
  message("");
});
range.addEventListener("input", () => {
  const t = range.valueAsNumber;
  showFootage();
  if (video.preload === "none" && video.readyState === 0)
    video.preload = "auto";
  video.currentTime = t;
  update(t);
  if (seeking) previewFrame(t);
  message("");
});
function finishSeek() {
  preview.hidden = true;
  if (!seeking) return;
  seeking = false;
  if (resume) play();
  resume = false;
}
window.addEventListener("pointerup", finishSeek);
window.addEventListener("pointercancel", finishSeek);
range.addEventListener("pointerleave", () => {
  if (!seeking) preview.hidden = true;
});
range.addEventListener("blur", finishSeek);

$$("[data-panel]").forEach((button) =>
  button.addEventListener("click", () => {
    video.pause();
    const dialog = document.getElementById(button.dataset.panel);
    dialog.showModal();
  }),
);
$$("dialog").forEach((dialog) => {
  dialog
    .querySelector(".close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      dialog.close();
  });
});
chapters.forEach((link, i) =>
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    $("#chapters").close();
    play(starts[i]);
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || $("dialog[open]")) return;
  if ($(".stage").getBoundingClientRect().bottom < 1) return;
  const key = e.key.toLowerCase();
  if (key === "escape") {
    if (body.classList.contains("cinema")) cinema(false);
    else if (!cover || look) reset();
  }
  if (key === "f") command("zoom");
  if (key === "g") command("grade");
  if (key === "m") command("mute");
  if (key === " " && (!e.target.closest("button,a") || e.target === display)) {
    e.preventDefault();
    command("toggle");
  }
  if (key === "arrowleft" || key === "arrowright") {
    e.preventDefault();
    range.value = video.currentTime + (key === "arrowleft" ? -1 : 1);
    range.dispatchEvent(new Event("input"));
  }
});
const rig = $(".rig");
function tilt(x = 0, y = 0) {
  rig.style.setProperty("--rx", y + "deg");
  rig.style.setProperty("--ry", x + "deg");
}
rig.addEventListener("pointermove", (event) => {
  if (reduced.matches || event.pointerType !== "mouse" || !cover) return;
  const rect = rig.getBoundingClientRect();
  tilt(
    4 * ((event.clientX - rect.x) / rect.width - 0.5),
    -5 * ((event.clientY - rect.y) / rect.height - 0.5),
  );
});
rig.addEventListener("pointerleave", () => tilt());
video.addEventListener("play", () => tilt());
update(0);
