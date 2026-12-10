(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const seal = document.getElementById("seal");
  const egg = document.getElementById("egg-note");
  if (seal && egg) {
    seal.addEventListener("click", function () {
      const open = seal.getAttribute("aria-pressed") === "true";
      seal.setAttribute("aria-pressed", String(!open));
      egg.textContent = open
        ? ""
        : "The loud claim fades; the quiet deed remains.";
    });
  }

  const footerMark = document.getElementById("footer-mark");
  if (footerMark) {
    let taps = 0;
    footerMark.addEventListener("click", function () {
      taps += 1;
      if (taps >= 3) {
        footerMark.textContent = "知 · a small archive, not a loud claim";
      }
    });
  }
})();
