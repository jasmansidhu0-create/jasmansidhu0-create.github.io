// Click-to-play YouTube (nothing loads from YouTube until the visitor presses play)
document.addEventListener("click", function (ev) {
  var box = ev.target.closest(".yt");
  if (!box || box.querySelector("iframe")) return;
  var f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.id + "?autoplay=1&rel=0&modestbranding=1";
  f.title = box.querySelector("img").alt;
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  box.appendChild(f);
  box.querySelector(".play").remove();
});

// Topic filter on the episodes page
var chips = document.querySelectorAll(".chip[data-filter]");
chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    var t = chip.dataset.filter;
    chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
    document.querySelectorAll("#episode-grid .card").forEach(function (card) {
      card.hidden = t !== "all" && card.dataset.topic !== t;
    });
  });
});
