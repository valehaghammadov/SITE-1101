(function () {
  const data = window.SITE_DATA;
  const list = document.getElementById("activity-list");
  if (!data || !data.activities || !list) return;

  list.innerHTML = data.activities
    .map(function (item) {
      return (
        '<article class="card">' +
        '<p class="meta">' +
        item.category +
        "</p>" +
        "<h3>" +
        item.title +
        "</h3>" +
        '<p class="muted">' +
        item.meta +
        "</p>" +
        "<p>" +
        item.text +
        "</p></article>"
      );
    })
    .join("");

  const timeline = document.getElementById("about-timeline");
  if (timeline && data.timeline) {
    timeline.innerHTML = data.timeline
      .map(function (entry) {
        return (
          '<li class="timeline-static">' +
          '<span class="timeline-year">' +
          entry.year +
          "</span>" +
          "<span><strong>" +
          entry.title +
          "</strong><p>" +
          entry.text +
          "</p></span></li>"
        );
      })
      .join("");
  }
})();
