(function () {
  var filters = document.getElementById("publication-filters");
  if (!filters) return;

  var buttons = filters.querySelectorAll("[data-publication-filter]");
  var papers = document.querySelectorAll(".paper-box[data-publication-topic]");
  var status = filters.querySelector('[role="status"]');
  if (!buttons.length || !papers.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var topic = button.dataset.publicationFilter;
      var count = 0;
      var lastVisible;

      papers.forEach(function (paper) {
        paper.hidden = topic !== "all" && paper.dataset.publicationTopic !== topic;
        paper.classList.remove("paper-box-last");
        if (!paper.hidden) {
          count++;
          lastVisible = paper;
        }
      });

      if (lastVisible) lastVisible.classList.add("paper-box-last");
      buttons.forEach(function (option) {
        option.setAttribute("aria-pressed", String(option === button));
      });
      status.textContent = count + (count === 1 ? " publication shown." : " publications shown.");
    });
  });

  filters.hidden = false;
})();
