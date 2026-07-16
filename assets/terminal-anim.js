(function () {
  var script = [
    { t: "┌─[youssef@atlas]─[~/recon]", c: "#6E6E92" },
    { t: "└─$ ./scan_profile.sh --target \"Youssef Ait Karroum\"", c: "#5BE3A9", pause: 260 },
    { t: "", c: "#6E6E92" },
    { t: "[+] Résolution du profil ......... OK", c: "#C7C7E0" },
    { t: "[+] Établissement .... ENSA Béni Mellal · IACS · 2026", c: "#C7C7E0" },
    { t: "[+] Base opérationnelle .......... Casablanca, MA (remote)", c: "#E8C48A", pause: 200 },
    { t: "[+] Scan des ports ouverts :", c: "#C7C7E0" },
    { t: "    22/tcp   ssh     Active Directory · Pentesting", c: "#8B84FF" },
    { t: "    443/tcp  https   RAG · NLP · Transformers", c: "#8B84FF" },
    { t: "    8080/tcp http    Computer Vision · Full-Stack", c: "#8B84FF", pause: 220 },
    { t: "[+] Scan de vulnérabilités ....... 0 critique (systèmes durcis)", c: "#C7C7E0" },
    { t: "", c: "#6E6E92" },
    { t: "[✓] Signature détectée :", c: "#5BE3A9" },
    { t: "    \"Je construis des systèmes IA de bout en bout —", c: "#E8C48A" },
    { t: "     et je les attaque pour les rendre plus solides.\"", c: "#E8C48A", pause: 300 },
    { t: "", c: "#6E6E92" },
    { t: "[+] Vulnerability found: refuses to stop learning.", c: "#5BE3A9" }
  ];

  var lines = document.getElementById('term-lines');
  var partial = document.getElementById('term-partial');
  var partialText = document.getElementById('term-partial-text');

  function commitLine(line) {
    var div = document.createElement('div');
    div.style.whiteSpace = 'pre-wrap';
    div.style.margin = '0';
    div.style.color = line.c;
    div.textContent = line.t || ' ';
    lines.appendChild(div);
  }

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    for (var i = 0; i < script.length - 1; i++) commitLine(script[i]);
    var last = script[script.length - 1];
    partial.style.color = last.c;
    partialText.textContent = last.t;
    return;
  }

  var li = 0, ci = 0;
  function step() {
    if (li >= script.length) return;
    var line = script[li];
    var full = line.t;
    if (ci < full.length) {
      var ch = full[ci];
      ci += 1;
      partial.style.color = line.c;
      partialText.textContent = full.slice(0, ci);
      setTimeout(step, ch === ' ' ? 9 : 13 + Math.random() * 24);
    } else {
      if (li === script.length - 1) return;
      commitLine(line);
      partialText.textContent = '';
      li += 1; ci = 0;
      setTimeout(step, full === '' ? 40 : (line.pause || 150));
    }
  }
  setTimeout(step, 520);
})();
