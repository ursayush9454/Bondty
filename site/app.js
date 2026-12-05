
(function () {
  var d = document.documentElement;

  var $ = function (s, c) {
    return Array.prototype.slice.call(
      (c || document).querySelectorAll(s)
    );
  };

  function G(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }

  function P(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }

  function cur() {
    return (
      d.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark")
    );
  }

  function setTheme(t) {
    d.setAttribute("data-theme", t);
    P("bt", t);

    var b = document.getElementById("th");
    if (b) b.textContent = t == "dark" ? "☀️" : "🌙";
  }

  // Theme toggle
  var themeBtn = document.getElementById("th");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(cur() == "dark" ? "light" : "dark");
    });
  }

  // Mobile menu
  var bgBtn = document.getElementById("bg");

  if (bgBtn) {
    bgBtn.addEventListener("click", function () {
      var menu = document.getElementById("mn");
      if (menu) menu.classList.toggle("o");
    });
  }

  setTheme(G("bt") || cur());

  // Scroll progress and navbar
  var nv = document.querySelector("header.nav");
  var br = document.getElementById("bar");

  function sc() {
    var y = scrollY;
    var h = d.scrollHeight - innerHeight;

    if (nv) nv.classList.toggle("s", y > 10);

    if (br) {
      br.style.width = (h > 0 ? y / h * 100 : 0) + "%";
    }
  }

  addEventListener("scroll", sc, { passive: true });
  sc();

  // Counter animation
  function cnt(e) {
    var n = +e.dataset.c;
    var s = e.dataset.p || "";
    var t0 = performance.now();
    var duration = 3000;

    (function f(t) {
      var p = Math.min(1, (t - t0) / duration);
      var v = Math.round(n * (1 - Math.pow(1 - p, 3)));

      e.textContent =
        s + v.toLocaleString("en-IN") + (e.dataset.s || "");

      if (p < 1) {
        requestAnimationFrame(f);
      } else if (e.hasAttribute("data-infinity")) {
        e.textContent = "∞";
      }
    })(t0);
  }

  // Reveal animation and counters
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");

          if (e.target.dataset.c) {
            cnt(e.target);
          }

          var t = e.target;

          setTimeout(function () {
            t.style.setProperty("--d", "0s");
          }, 1200);

          io.unobserve(t);
        }
      });
    },
    { threshold: 0.15 }
  );

  $(".rv,[data-c],.bar").forEach(function (e) {
    io.observe(e);
  });

  // Card hover animation
  $(".card").forEach(function (c) {
    c.addEventListener("mousemove", function (e) {
      var r = c.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;

      c.style.transform =
        "perspective(700px) rotateY(" +
        x * 8 +
        "deg) rotateX(" +
        -y * 8 +
        "deg) translateY(-4px)";
    });

    c.addEventListener("mouseleave", function () {
      c.style.transform = "";
    });
  });

  // Timer
  var s0 = 402;

  setInterval(function () {
    s0++;

    $("[data-timer]").forEach(function (e) {
      e.textContent =
        ("0" + (s0 / 60 | 0)).slice(-2) +
        ":" +
        ("0" + (s0 % 60)).slice(-2);
    });
  }, 1000);

  // Steps and dots interaction
  var stp = $(".stp");
  var ps = $(".ps");
  var dt = $(".dots button");

  function act(n) {
    ps.forEach(function (p, i) {
      p.classList.toggle("on", i == n);
    });

    stp.forEach(function (s, i) {
      s.classList.toggle("act", i == n);
    });

    dt.forEach(function (b, i) {
      b.classList.toggle("on", i == n);
    });
  }

  if (stp.length) {
    var so = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            act(stp.indexOf(e.target));
          }
        });
      },
      { rootMargin: "-42% 0px -50% 0px" }
    );

    stp.forEach(function (s) {
      so.observe(s);
    });

    dt.forEach(function (b, i) {
      b.addEventListener("click", function () {
        if (stp[i]) {
          stp[i].scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }
      });
    });

    act(0);
  }
})();
