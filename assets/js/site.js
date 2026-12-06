(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var themeListeners = [];

  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return darkQuery.matches ? "dark" : "light";
  }
  function notifyTheme() {
    themeListeners.forEach(function (fn) { fn(); });
  }

  /* Theme toggle */
  var toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      notifyTheme();
    });
  }
  if (darkQuery.addEventListener) darkQuery.addEventListener("change", notifyTheme);

  /* Reveal sections as they scroll into view */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
    });
    root.classList.add("reveal-ready");
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Copy buttons (BibTeX) */
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var source = document.getElementById(button.getAttribute("data-copy"));
      if (!source || !navigator.clipboard) return;
      navigator.clipboard.writeText(source.textContent.trim()).then(function () {
        var label = button.textContent;
        button.textContent = "Copied";
        setTimeout(function () { button.textContent = label; }, 1500);
      });
    });
  });

  /* Fig. 1: greedy search over a proximity graph */
  var canvas = document.querySelector("canvas[data-graph]");
  if (canvas && canvas.getContext) initGraph(canvas);

  function initGraph(canvas) {
    var ctx = canvas.getContext("2d");
    var readout = canvas.parentNode.querySelector("[data-readout]");
    var W = 0, H = 0;
    var points = [], neighbors = [], entry = 0;
    var query = { x: 0, y: 0 }, target = { x: 0, y: 0 };
    var hovering = false, visible = true, frame = null;
    var colors = {};

    // Small seeded generator so the graph is the same on every visit.
    function seeded(seed) {
      return function () {
        seed = (seed + 0x6d2b79f5) | 0;
        var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function readColors() {
      var style = getComputedStyle(canvas);
      ["ink", "muted", "faint", "rule", "rule-strong", "accent", "node", "surface"].forEach(function (name) {
        colors[name] = style.getPropertyValue("--" + name).trim();
      });
    }

    function dist2(a, b) {
      var dx = a.x - b.x, dy = a.y - b.y;
      return dx * dx + dy * dy;
    }

    function build() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      if (!W || !H) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Jittered grid of points, with a few cells left empty.
      var rand = seeded(11);
      var cell = Math.max(36, Math.min(46, W / 24));
      var cols = Math.floor((W - 24) / cell);
      var rows = Math.floor((H - 40) / cell);
      var offsetX = (W - cols * cell) / 2;
      var offsetY = (H - 16 - rows * cell) / 2;
      points = [];
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var jx = rand(), jy = rand(), keep = rand();
          if (keep < 0.1) continue;
          points.push({
            x: offsetX + (c + 0.5 + (jx - 0.5) * 0.72) * cell,
            y: offsetY + (r + 0.5 + (jy - 0.5) * 0.72) * cell
          });
        }
      }

      // Pick neighbors the way graph indexes do: walk candidates from nearest to
      // farthest and keep one only if no already-kept neighbor is closer to it.
      // This keeps the graph sparse while leaving a path toward every direction.
      neighbors = points.map(function () { return []; });
      points.forEach(function (p, i) {
        var kept = [];
        points
          .map(function (o, j) { return { j: j, d: dist2(p, o) }; })
          .filter(function (o) { return o.j !== i; })
          .sort(function (a, b) { return a.d - b.d; })
          .forEach(function (c) {
            for (var s = 0; s < kept.length; s++) {
              if (dist2(points[kept[s]], points[c.j]) < c.d) return;
            }
            kept.push(c.j);
          });
        kept.forEach(function (j) {
          if (neighbors[i].indexOf(j) < 0) neighbors[i].push(j);
          if (neighbors[j].indexOf(i) < 0) neighbors[j].push(i);
        });
      });

      // Entry point: the node closest to the middle of the left edge.
      var anchor = { x: offsetX + cell * 0.5, y: H / 2 };
      entry = 0;
      points.forEach(function (p, i) {
        if (dist2(p, anchor) < dist2(points[entry], anchor)) entry = i;
      });

      target = { x: W * 0.74, y: H * 0.36 };
      query = { x: target.x, y: target.y };
    }

    function greedy(q) {
      var current = entry, path = [entry], evals = 1;
      while (true) {
        var best = current, bestD = dist2(points[current], q);
        for (var k = 0; k < neighbors[current].length; k++) {
          var n = neighbors[current][k];
          var d = dist2(points[n], q);
          evals++;
          if (d < bestD) { best = n; bestD = d; }
        }
        if (best === current) break;
        current = best;
        path.push(current);
      }
      return { path: path, evals: evals };
    }

    function nearest(q) {
      var best = 0;
      for (var i = 1; i < points.length; i++) {
        if (dist2(points[i], q) < dist2(points[best], q)) best = i;
      }
      return best;
    }

    function draw() {
      if (!points.length) return;
      var result = greedy(query);
      var path = result.path;
      var found = path[path.length - 1];
      var exact = nearest(query);

      ctx.clearRect(0, 0, W, H);

      // Edges
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.rule;
      ctx.beginPath();
      for (var i = 0; i < points.length; i++) {
        for (var k = 0; k < neighbors[i].length; k++) {
          var j = neighbors[i][k];
          if (j > i) {
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
          }
        }
      }
      ctx.stroke();

      // Nodes
      ctx.fillStyle = colors.node;
      for (i = 0; i < points.length; i++) {
        ctx.beginPath();
        ctx.arc(points[i].x, points[i].y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Search path
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(points[path[0]].x, points[path[0]].y);
      for (i = 1; i < path.length; i++) ctx.lineTo(points[path[i]].x, points[path[i]].y);
      ctx.stroke();

      ctx.fillStyle = colors.accent;
      for (i = 0; i < path.length; i++) {
        ctx.beginPath();
        ctx.arc(points[path[i]].x, points[path[i]].y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Result node, and a dashed link to the query
      var f = points[found];
      ctx.beginPath();
      ctx.arc(f.x, f.y, 8, 0, Math.PI * 2);
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(query.x, query.y);
      ctx.stroke();

      // True nearest neighbor, if the greedy walk missed it
      if (exact !== found) {
        ctx.strokeStyle = colors.ink;
        ctx.beginPath();
        ctx.arc(points[exact].x, points[exact].y, 8, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Entry point
      var e = points[entry];
      ctx.fillStyle = colors.surface;
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(e.x, e.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Query point
      ctx.strokeStyle = colors.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(query.x - 5, query.y);
      ctx.lineTo(query.x + 5, query.y);
      ctx.moveTo(query.x, query.y - 5);
      ctx.lineTo(query.x, query.y + 5);
      ctx.stroke();

      // Labels
      ctx.font = '500 11px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = "middle";
      ctx.fillStyle = colors.faint;
      ctx.textAlign = "left";
      ctx.fillText("entry", e.x - 14, e.y - 16);
      ctx.fillStyle = colors.ink;
      var labelRight = query.x < W - 28;
      ctx.textAlign = labelRight ? "left" : "right";
      ctx.fillText("q", query.x + (labelRight ? 10 : -10), query.y - 9);

      if (readout) {
        var hops = path.length - 1;
        var parts = [hops + (hops === 1 ? " hop" : " hops")];
        if (W > 420) parts.push("compared " + result.evals + " of " + points.length + " points");
        parts.push(exact === found ? "nearest neighbor found" : "local minimum (true nearest ringed)");
        readout.textContent = parts.join(" · ");
      }
    }

    function tick(now) {
      frame = null;
      if (!hovering) {
        target.x = W * (0.52 + 0.4 * Math.sin(now * 0.00021));
        target.y = (H - 16) * (0.5 + 0.36 * Math.sin(now * 0.00034 + 1.3));
      }
      query.x += (target.x - query.x) * 0.12;
      query.y += (target.y - query.y) * 0.12;
      draw();
      schedule();
    }

    function schedule() {
      if (reduceMotion || frame !== null || !visible || document.hidden) return;
      frame = requestAnimationFrame(tick);
    }

    function pointer(event) {
      var rect = canvas.getBoundingClientRect();
      hovering = true;
      target.x = Math.max(6, Math.min(W - 6, event.clientX - rect.left));
      target.y = Math.max(6, Math.min(H - 6, event.clientY - rect.top));
      if (reduceMotion) {
        query.x = target.x;
        query.y = target.y;
        draw();
      }
    }

    canvas.addEventListener("pointermove", pointer);
    canvas.addEventListener("pointerdown", pointer);
    canvas.addEventListener("pointerleave", function () { hovering = false; });

    function rebuild() {
      readColors();
      build();
      draw();
      schedule();
    }

    themeListeners.push(function () { readColors(); draw(); });
    document.addEventListener("visibilitychange", schedule);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        schedule();
      }).observe(canvas);
    }
    if ("ResizeObserver" in window) {
      var lastWidth = 0;
      new ResizeObserver(function () {
        var w = canvas.getBoundingClientRect().width;
        if (Math.abs(w - lastWidth) > 1) { lastWidth = w; rebuild(); }
      }).observe(canvas);
    } else {
      window.addEventListener("resize", rebuild);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

    rebuild();
  }
})();
