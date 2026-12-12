(function () {
  "use strict";
  const data = window.SITE_DATA || {};
  const skillRoot = document.getElementById("game-skill-world");
  const skillDetail = document.getElementById("game-skill-detail");
  const achievementRoot = document.getElementById("game-achievements");
  const projectRoot = document.getElementById("game-projects");
  const dialog = document.getElementById("game-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");
  const dialogEyebrow = document.getElementById("dialog-eyebrow");

  function safe(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
    });
  }
  function showDialog(title, body, eyebrow) {
    dialogTitle.textContent = title;
    dialogBody.innerHTML = body;
    dialogEyebrow.textContent = eyebrow || "COLLECTED";
    if (typeof dialog.showModal === "function") dialog.showModal();
  }
  document.querySelector(".dialog-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });

  if (skillRoot && Array.isArray(data.skillTree)) {
    skillRoot.innerHTML = data.skillTree.map(function (branch, index) {
      const badges = (branch.nodes || []).map(function (node) {
        return '<button class="skill-badge" type="button" data-skill="' + safe(node.id) + '" aria-pressed="false">' + safe(node.name) + '</button>';
      }).join("");
      return '<article class="skill-branch"><h3>' + safe(branch.label) + '</h3><p>' + safe(branch.brief) + '</p><div class="skill-badges">' + badges + '</div></article>';
    }).join("");
    skillRoot.addEventListener("click", function (event) {
      const button = event.target.closest("[data-skill]");
      if (!button) return;
      skillRoot.querySelectorAll(".skill-badge").forEach(function (item) { item.setAttribute("aria-pressed", String(item === button)); });
      let selected = null;
      (data.skillTree || []).forEach(function (branch) { (branch.nodes || []).forEach(function (node) { if (node.id === button.dataset.skill) selected = { branch: branch, node: node }; }); });
      if (selected) skillDetail.innerHTML = '<strong>' + safe(selected.node.name) + '</strong> · ' + safe(selected.branch.label) + '<br>' + safe(selected.node.evidence);
    });
  }

  if (achievementRoot && Array.isArray(data.achievements)) {
    achievementRoot.innerHTML = data.achievements.map(function (item) {
      return '<button class="achievement-card" type="button" data-achievement="' + safe(item.id) + '"><small>' + safe(item.kind) + ' · ' + safe(item.year) + '</small><h3>' + safe(item.title) + '</h3><p>' + safe(item.result) + ' — ' + safe(item.summary) + '</p></button>';
    }).join("");
    achievementRoot.addEventListener("click", function (event) {
      const button = event.target.closest("[data-achievement]");
      if (!button) return;
      const item = data.achievements.find(function (entry) { return entry.id === button.dataset.achievement; });
      if (item) showDialog(item.title, '<p>' + safe(item.detail) + '</p>', safe(item.kind) + " · " + safe(item.year));
    });
  }

  if (projectRoot && data.projects) {
    const projects = (data.projects.course || []).concat(data.projects.independent || []);
    projectRoot.innerHTML = projects.map(function (item, index) {
      return '<button class="project-card" type="button" data-project="' + index + '"><small>' + safe(item.code) + '</small><h3>' + safe(item.title) + '</h3><p>' + safe(item.summary) + '</p><span class="project-open">Open mission details ↗</span></button>';
    }).join("");
    projectRoot.addEventListener("click", function (event) {
      const button = event.target.closest("[data-project]");
      if (!button) return;
      const item = projects[Number(button.dataset.project)];
      if (!item) return;
      const body = '<p><strong>Role:</strong> ' + safe(item.role) + '</p><p><strong>Objective:</strong> ' + safe(item.objective) + '</p><p><strong>My contribution:</strong> ' + safe(item.contribution) + '</p><p><strong>What I learned:</strong> ' + safe(item.learned) + '</p>';
      showDialog(item.title, body, safe(item.code));
    });
  }

  const levels = Array.from(document.querySelectorAll(".game-level"));
  const progressFill = document.getElementById("progress-fill");
  const progressLabel = document.getElementById("progress-label");
  const checkpoints = Array.from(document.querySelectorAll(".checkpoint-nav a"));
  if ("IntersectionObserver" in window) {
    const seen = new Set();
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) seen.add(Number(entry.target.dataset.level));
      });
      const count = seen.size;
      progressFill.style.width = (count / levels.length * 100) + "%";
      progressLabel.textContent = count + " / " + levels.length + " stages explored";
      checkpoints.forEach(function (link, index) {
        link.classList.toggle("done", seen.has(index + 1));
      });
    }, { threshold: 0.28 });
    levels.forEach(function (level) { observer.observe(level); });
  }
  if (document.getElementById("year")) document.getElementById("year").textContent = new Date().getFullYear();
})();
