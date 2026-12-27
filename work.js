// The camera retains its playback position while the visitor browses the work.
const work = $("#work");
const viewer = $("#viewer");
const media = viewer.querySelector(".media");
const source = viewer.querySelector(".source");
const previous = viewer.querySelector(".previous");
const following = viewer.querySelector(".following");
const slideCount = viewer.querySelector('[role="status"]');

$(".work-link").addEventListener("click", () => video.pause());
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) video.pause();
}).observe($(".stage"));

$$(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    $$(".filters button").forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    $$(".collection").forEach((group) => {
      group.hidden = filter !== "all" && group.id !== filter;
    });
    work.scrollIntoView({ behavior: "instant" });
  });
});

const descriptions = [
  [
    "Arrival Day cover with welcome volunteers",
    "Coach pickup and welcome team",
    "New arrivals at KTH",
  ],
  [
    "Board game night cover",
    "Board games around the table",
    "Quiz night cover",
    "Quiz teams comparing notes",
  ],
  [
    "Arrival Days 2 and 3 cover",
    "Arrival Day 2 snapshots",
    "Day 3 barbecue and campus scenes",
  ],
  [
    "Osqvik cabin collage",
    "At the lake and in the cabin",
    "Karaoke night cover",
    "Karaoke Pub snapshots",
  ],
  [
    "Welcome Party cover",
    "Nightclub contact sheet",
    "Paintball collage",
    "Teams at the paintball field",
    "Capture the Flag collage",
    "Playing on campus",
  ],
  [
    "The Final Banquet cover",
    "Class photo and banquet details",
    "Friends and speeches",
    "Dinner guests",
    "Audience and stage",
    "Guests and dinner service",
    "Red curtain portraits",
    "Performers and guests",
    "Photo booth triptych",
    "Dancing under red lights",
    "Portraits with friends",
    "Group portraits",
    "Evening mingling",
    "Party games and dancing",
    "Dance floor snapshots",
    "Closing portraits",
  ],
];

function slideAt() {
  return Math.round(media.scrollLeft / media.clientWidth);
}
function showSlideNumber() {
  const index = slideAt();
  const total = media.childElementCount;
  previous.disabled = index <= 0;
  following.disabled = index >= total - 1;
  const label =
    String(index + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
  if (slideCount.textContent !== label) slideCount.textContent = label;
}
function stepSlide(step) {
  const left = (slideAt() + step) * media.clientWidth;
  media.scrollTo({ left, behavior: reduced.matches ? "instant" : "smooth" });
}
previous.addEventListener("click", () => stepSlide(-1));
following.addEventListener("click", () => stepSlide(1));
media.addEventListener("scroll", () => {
  if (viewer.open && viewer.dataset.mode === "album") showSlideNumber();
});
viewer.addEventListener("keydown", (event) => {
  if (viewer.dataset.mode !== "album") return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    stepSlide(event.key === "ArrowLeft" ? -1 : 1);
  }
});
function loadAlbum({ set, size }) {
  for (let i = 1; i <= Number(size); i++) {
    const img = new Image();
    img.alt = descriptions[set - 1][i - 1];
    img.loading = i === 1 ? "eager" : "lazy";
    img.src = "assets/work/set-" + set + "-" + i + ".webp";
    img.addEventListener(
      "error",
      () => {
        img.alt = "This slide could not load. View the original on Instagram.";
      },
      { once: true },
    );
    media.append(img);
  }
  media.scrollLeft = 0;
  showSlideNumber();
}
function loadPlayer(link, title) {
  const frame = document.createElement("iframe");
  frame.title = title;
  frame.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
  frame.allowFullscreen = true;
  const url = new URL(link.href);
  url.search = "";
  url.pathname =
    link.dataset.player === "film"
      ? url.pathname.replace(/\/view$/, "/preview")
      : url.pathname + "embed/";
  const loading = document.createElement("span");
  loading.className = "load-message";
  loading.role = "status";
  loading.textContent = "Loading player…";
  const timer = setTimeout(() => {
    loading.textContent =
      "Player unavailable? Open " + source.textContent.trim() + " above.";
  }, 9000);
  frame.addEventListener(
    "load",
    () => {
      clearTimeout(timer);
      loading.remove();
      frame.style.opacity = "1";
    },
    { once: true },
  );
  frame.src = url.href;
  media.append(loading, frame);
}
$$("[data-set], [data-player]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    video.pause();
    const mode = link.dataset.player || "album";
    viewer.dataset.mode = mode;
    const title = link.querySelector("strong").textContent;
    $("#project-title").textContent = title;
    source.href = link.href;
    source.querySelector("span").textContent =
      mode === "film" ? "Google Drive" : "Instagram";
    viewer.showModal();
    if (mode === "album") loadAlbum(link.dataset);
    else loadPlayer(link, title);
  });
});
viewer.addEventListener("close", () => media.replaceChildren());
