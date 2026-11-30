(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) {
      return;
    }

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function formatStatusMessage(now) {
    var day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
    var hour = now.getHours();
    var isOpenDay = day !== 1;
    var isOpenHour = hour >= 7 && hour < 15;

    if (!isOpenDay) {
      return "Closed Mondays · Opens Tuesday 7am";
    }
    if (isOpenHour) {
      return "Open now · Today 7am – 3pm";
    }
    if (hour < 7) {
      return "Opens at 7am today · Tue–Sun 7am–3pm";
    }
    if (day === 0) {
      return "Closed for today · Opens Tuesday 7am";
    }
    return "Closed for today · Open tomorrow 7am";
  }

  function initHoursStatus() {
    var now = new Date();
    var dayString = String(now.getDay());
    var badge = document.getElementById("status-badge");

    if (badge) {
      badge.textContent = formatStatusMessage(now);
    }

    var rows = document.querySelectorAll(".hours-row[data-days]");
    rows.forEach(function (row) {
      var days = (row.getAttribute("data-days") || "").split(",");
      if (days.indexOf(dayString) !== -1) {
        row.classList.add("is-today");
      }
    });
  }

  initMobileNav();
  initHoursStatus();
})();
