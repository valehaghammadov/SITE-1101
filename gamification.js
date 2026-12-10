(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const treeRoot = document.getElementById("skill-tree");
  const evidence = document.getElementById("skill-evidence");
  if (treeRoot && data.skillTree) {
    treeRoot.innerHTML = data.skillTree
      .map(function (branch) {
        const nodes = branch.nodes
          .map(function (node) {
            return (
              '<button type="button" data-skill="' +
              node.id +
              '">' +
              node.name +
              "</button>"
            );
          })
          .join("");
        return (
          '<article class="branch"><p class="meta">' +
          branch.label +
          "</p><h3>" +
          branch.brief +
          '</h3><div class="node-list">' +
          nodes +
          "</div></article>"
        );
      })
      .join("");

    const buttons = treeRoot.querySelectorAll("[data-skill]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (item) {
          item.setAttribute("aria-pressed", String(item === button));
        });
        const found = findSkill(button.getAttribute("data-skill"));
        if (!found || !evidence) return;
        evidence.innerHTML =
          "<h3>" +
          found.node.name +
          "</h3><p class=\"meta\">" +
          found.branch.label +
          "</p><p>" +
          found.node.evidence +
          "</p>";
      });
    });
  }

  const achieveRoot = document.getElementById("achievement-collection");
  if (achieveRoot && data.achievements) {
    achieveRoot.innerHTML = data.achievements
      .map(function (item) {
        return (
          '<button class="achieve" type="button" data-achieve="' +
          item.id +
          '" aria-expanded="false">' +
          '<p class="meta"><span class="kind kind-' +
          item.kind +
          '">' +
          item.kind +
          "</span> · " +
          item.year +
          "</p>" +
          "<h3>" +
          item.title +
          "</h3>" +
          "<p>" +
          item.result +
          " — " +
          item.summary +
          "</p></button>"
        );
      })
      .join("");

    achieveRoot.addEventListener("click", function (event) {
      const button = event.target.closest("[data-achieve]");
      if (!button) return;
      const item = data.achievements.find(function (entry) {
        return entry.id === button.getAttribute("data-achieve");
      });
      if (item) openDialog(item.title, item.detail);
    });
  }

  const timelineRoot = document.getElementById("interactive-timeline");
  if (timelineRoot && data.timeline) {
    timelineRoot.innerHTML = data.timeline
      .map(function (entry, index) {
        return (
          "<li>" +
          '<button type="button" aria-expanded="' +
          (index === 0) +
          '" aria-controls="tl-' +
          index +
          '">' +
          '<span class="timeline-year">' +
          entry.year +
          "</span>" +
          "<span><strong>" +
          entry.title +
          "</strong>" +
          (index === 0
            ? '<p class="timeline-panel" id="tl-' +
              index +
              '">' +
              entry.text +
              "</p>"
            : '<p class="timeline-panel hidden" id="tl-' +
              index +
              '">' +
              entry.text +
              "</p>") +
          "</span></button></li>"
        );
      })
      .join("");

    timelineRoot.addEventListener("click", function (event) {
      const button = event.target.closest("button");
      if (!button) return;
      const panel = button.querySelector(".timeline-panel");
      const open = panel.classList.contains("hidden");
      timelineRoot.querySelectorAll(".timeline-panel").forEach(function (item) {
        item.classList.add("hidden");
      });
      timelineRoot.querySelectorAll("button").forEach(function (item) {
        item.setAttribute("aria-expanded", "false");
      });
      if (open) {
        panel.classList.remove("hidden");
        button.setAttribute("aria-expanded", "true");
      }
    });
  }

  const missionRoot = document.getElementById("project-missions");
  if (missionRoot && data.projects) {
    const all = data.projects.course.concat(data.projects.independent);
    missionRoot.innerHTML = all
      .map(function (project) {
        const steps = project.missions
          .map(function (step, index) {
            return (
              '<button class="mission" type="button" aria-expanded="false" data-text="' +
              encodeURIComponent(step.text) +
              '">' +
              step.label +
              (index === 0 ? "" : "") +
              "</button>"
            );
          })
          .join("");
        return (
          '<article class="card"><p class="meta">' +
          project.code +
          "</p><h3>" +
          project.title +
          '</h3><div class="mission-list">' +
          steps +
          '</div><p class="mission-result muted" hidden></p></article>'
        );
      })
      .join("");

    missionRoot.addEventListener("click", function (event) {
      const button = event.target.closest(".mission");
      if (!button) return;
      const article = button.closest("article");
      const out = article.querySelector(".mission-result");
      article.querySelectorAll(".mission").forEach(function (item) {
        item.setAttribute("aria-expanded", String(item === button));
      });
      out.hidden = false;
      out.textContent = decodeURIComponent(button.getAttribute("data-text"));
    });
  }

  const catalog = document.getElementById("skill-catalog");
  if (catalog && data.skillCatalog) {
    catalog.innerHTML = data.skillCatalog
      .map(function (block) {
        const groups = block.groups
          .map(function (group) {
            const items = group.items
              .map(function (item) {
                return "<li>" + item + "</li>";
              })
              .join("");
            return (
              "<h3>" +
              group.name +
              '</h3><ul class="tag-list">' +
              items +
              "</ul>"
            );
          })
          .join("");
        return (
          '<section class="skill-block"><h2>' +
          block.title +
          '</h2><p class="note">' +
          block.note +
          "</p>" +
          groups +
          "</section>"
        );
      })
      .join("");
  }

  function findSkill(id) {
    let result = null;
    data.skillTree.forEach(function (branch) {
      branch.nodes.forEach(function (node) {
        if (node.id === id) result = { branch: branch, node: node };
      });
    });
    return result;
  }

  function openDialog(title, text) {
    closeDialog();
    const backdrop = document.createElement("div");
    backdrop.className = "dialog-backdrop";
    backdrop.innerHTML =
      '<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">' +
      '<button class="dialog-close" type="button" aria-label="Close">×</button>' +
      '<h2 id="dialog-title">' +
      title +
      "</h2><p>" +
      text +
      "</p></div>";
    document.body.appendChild(backdrop);
    const closeBtn = backdrop.querySelector(".dialog-close");
    closeBtn.focus();
    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop || event.target === closeBtn) closeDialog();
    });
    document.addEventListener("keydown", onEsc);
  }

  function onEsc(event) {
    if (event.key === "Escape") closeDialog();
  }

  function closeDialog() {
    const backdrop = document.querySelector(".dialog-backdrop");
    if (backdrop) backdrop.remove();
    document.removeEventListener("keydown", onEsc);
  }
})();
