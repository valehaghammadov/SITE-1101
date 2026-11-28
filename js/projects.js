(function () {
  const data = window.SITE_DATA && window.SITE_DATA.projects;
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
    const media = project.image
      ? '<img src="' +
        project.image +
        '" alt="' +
        escapeHtml(project.imageAlt) +
        '">'
      : '<div class="poster">Independent work · no photograph</div>';
    const video = project.video
      ? '<a class="btn btn-ghost" href="' +
        project.video +
        '" rel="noopener noreferrer">Video</a>'
      : "";
    const tools = project.tools.join(" · ");
    return (
      '<article class="project-card" data-kind="independent">' +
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
