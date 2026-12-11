(function () {
  const data = window.SITE_DATA && window.SITE_DATA.projects;
  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    const stage = carousel.querySelector(".carousel-stage");
    const sources = Array.from(carousel.querySelectorAll(".carousel-sources [data-src]"));
    const count = carousel.querySelector(".carousel-count");
    const previous = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    let index = 0;

    function show(nextIndex) {
      index = (nextIndex + sources.length) % sources.length;
      const source = sources[index];
      const src = source.getAttribute("data-src");
      const alt = source.getAttribute("data-alt") || "Project media";
      stage.replaceChildren();

      if (source.getAttribute("data-type") === "video") {
        const frame = document.createElement("iframe");
        frame.className = "carousel-video";
        frame.src = src;
        frame.title = alt;
        frame.loading = "lazy";
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allowFullscreen = true;
        stage.appendChild(frame);
      } else {
        const image = document.createElement("img");
        image.className = "carousel-image";
        image.src = src;
        image.alt = alt;
        image.loading = "lazy";
        image.addEventListener("error", function () {
          const message = document.createElement("p");
          message.className = "carousel-error";
          message.textContent = "Image unavailable. Please check that the assets/images folder has been uploaded to GitHub.";
          stage.replaceChildren(message);
        }, { once: true });
        stage.appendChild(image);
      }
      count.textContent = (index + 1) + " / " + sources.length;
    }

    if (sources.length) show(0);
    previous.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () { show(index + 1); });
  });

  const independentRoot = document.getElementById("independent-projects");
  if (data && independentRoot) {
    independentRoot.innerHTML = data.independent
      .map(function (project) {
        return projectCard(project);
      })
      .join("");
  }

  document.querySelectorAll("[data-expand]").forEach(function (button) {
    button.addEventListener("click", function () {
      const id = button.getAttribute("data-expand");
      const panel = document.getElementById(id);
      if (!panel) return;
      const open = panel.classList.toggle("hidden") === false;
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Hide details" : "Details";
    });
  });

  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      const value = button.getAttribute("data-filter");
      filters.forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      document.querySelectorAll("[data-kind]").forEach(function (card) {
        const show = value === "all" || card.getAttribute("data-kind") === value;
        card.classList.toggle("hidden", !show);
      });
      document.querySelectorAll("[data-group]").forEach(function (group) {
        if (value === "all") {
          group.classList.remove("hidden");
          return;
        }
        group.classList.toggle(
          "hidden",
          group.getAttribute("data-group") !== value
        );
      });
    });
  });

  function projectCard(project) {
    const media = "";
    const video = project.video
      ? '<a class="btn btn-ghost" href="' +
        project.video +
        '" rel="noopener noreferrer">Video</a>'
      : "";
    const tools = project.tools.join(" · ");
    return (
      '<article class="project-card independent-project-card" data-kind="independent">' +
      media +
      '<div class="project-body">' +
      '<p class="meta"><span class="kind kind-independent">Independent</span> · ' +
      escapeHtml(project.date) +
      "</p>" +
      "<h3>" +
      escapeHtml(project.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(project.summary) +
      "</p>" +
      '<div class="project-actions">' +
      '<button class="btn" type="button" data-expand="' +
      project.id +
      '-details" aria-expanded="false">Details</button>' +
      video +
      "</div>" +
      '<div class="details hidden" id="' +
      project.id +
      '-details">' +
      "<dl>" +
      "<dt>Role</dt><dd>" +
      escapeHtml(project.role) +
      "</dd>" +
      "<dt>Objective</dt><dd>" +
      escapeHtml(project.objective) +
      "</dd>" +
      "<dt>Contribution</dt><dd>" +
      escapeHtml(project.contribution) +
      "</dd>" +
      "<dt>Tools</dt><dd>" +
      escapeHtml(tools) +
      "</dd>" +
      "<dt>Outcome</dt><dd>" +
      escapeHtml(project.learned) +
      "</dd>" +
      "</dl></div></div></article>"
    );
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
