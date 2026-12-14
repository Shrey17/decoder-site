// Checks each circulant graph in Table 1: builds the generator set, then measures degree,
// connectivity and diameter by breadth-first search from node 0. Circulant graphs are
// vertex-transitive, so the distance from node 0 to the farthest node is the diameter.
(function () {
  function check(n, gens) {
    var offs = new Set();
    gens.forEach(function (g) { offs.add(((g % n) + n) % n); offs.add(((n - g) % n + n) % n); });
    offs.delete(0);
    var o = Array.from(offs);
    var dist = new Int32Array(n).fill(-1);
    var queue = new Int32Array(n);
    var head = 0, tail = 0, far = 0;
    dist[0] = 0; queue[tail++] = 0;
    while (head < tail) {
      var v = queue[head++];
      for (var k = 0; k < o.length; k++) {
        var w = v + o[k]; if (w >= n) w -= n;
        if (dist[w] < 0) { dist[w] = dist[v] + 1; if (dist[w] > far) far = dist[w]; queue[tail++] = w; }
      }
    }
    return { degree: o.length, reached: tail, diameter: far };
  }
  document.querySelectorAll("table.rec tbody tr").forEach(function (tr) {
    var btn = tr.querySelector(".vbtn");
    var out = tr.querySelector("output");
    btn.addEventListener("click", function () {
      var n = +tr.dataset.n, deg = +tr.dataset.deg, dia = +tr.dataset.dia;
      var gens = tr.dataset.gens.split(" ").map(Number);
      var t0 = performance.now();
      var r = check(n, gens);
      var ms = Math.max(1, Math.round(performance.now() - t0));
      var ok = r.degree === deg && r.reached === n && r.diameter === dia;
      out.className = ok ? "ok" : "bad";
      out.textContent = (ok ? "Holds. " : "Fails. ") + "Degree " + r.degree + ", diameter " + r.diameter +
        (r.reached === n ? "" : ", not connected") + ", " + ms + " ms";
    });
  });
})();
