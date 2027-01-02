{
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const P = Object.fromEntries(PESSOAS.map((p) => [p.id, p]));
  const sobe = {}, desce = {};
  PESSOAS.forEach((p) => { sobe[p.id] = []; desce[p.id] = []; });
  LIGACOES.forEach(([a, b, tipo, obs]) => { sobe[a].push([b, tipo, obs]); desce[b].push([a, tipo, obs]); });

  // Menor número de passos do Willian até cada pessoa
  const dist = { willian: 0 };
  for (const fila = ["willian"]; fila.length;) { const x = fila.shift(); for (const [y] of sobe[x]) if (!(y in dist)) { dist[y] = dist[x] + 1; fila.push(y); } }
  // Quem fica entre o Willian e a pessoa: a própria pessoa e todos os seus descendentes acadêmicos no grafo
  const ate = (id) => { const s = new Set([id]); for (const f = [id]; f.length;) for (const [y] of desce[f.pop()]) if (!s.has(y)) { s.add(y); f.push(y); } return s; };

  const R = 32, svg = $("#grafo"), cena = $("#cena"), palco = $("#palco");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  let deitado, pos = {}, v = { x: 0, y: 0, k: 1 }, sel = null;

  const iniciais = (n) => n.split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).map((w) => w[0]).filter((_, i, a) => !i || i === a.length - 1).join("");
  const linhas = (t) => {
    if (t.length <= 15) return [t];
    const w = t.split(" "); let m = 1, melhor = 99;
    for (let i = 1; i < w.length; i++) { const d = Math.max(w.slice(0, i).join(" ").length, w.slice(i).join(" ").length); if (d < melhor) { melhor = d; m = i; } }
    return [w.slice(0, m).join(" "), w.slice(m).join(" ")];
  };

  const desenha = () => {
    deitado = palco.clientWidth > palco.clientHeight * 1.05;
    PESSOAS.forEach((p) => { pos[p.id] = deitado ? [p.g * 138, p.y * 138] : [p.y * 132, p.g * 165]; });
    $("#arestas").innerHTML = LIGACOES.map(([a, b, t], i) => {
      const [x1, y1] = pos[a], [x2, y2] = pos[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return `<path class="a ${t}" data-i="${i}" d="M${x1} ${y1}C${deitado ? `${mx} ${y1} ${mx} ${y2}` : `${x1} ${my} ${x2} ${my}`} ${x2} ${y2}"/>`;
    }).join("");
    $("#nos").innerHTML = PESSOAS.map((p) => {
      const L = linhas(p.rotulo), [x, y] = pos[p.id];
      const meio = p.foto
        ? `<clipPath id="c-${p.id}"><circle r="${R - 1}"/></clipPath><image href="fotos/${esc(p.foto.mini || p.foto.arq)}" x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" preserveAspectRatio="xMidYMin slice" clip-path="url(#c-${p.id})" style="filter:grayscale(1)"/><circle class="fundo" r="${R}" style="fill:none"/>`
        : `<text class="ini">${esc(iniciais(p.rotulo))}</text>`;
      return `<g class="n${p.principal ? " p" : ""}" data-id="${p.id}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${esc(p.nome + (p.vida ? ", " + p.vida : ""))}">
        <circle class="fundo" r="${R}"/>${meio}
        ${L.map((l, i) => `<text y="${R + 18 + i * 16}">${esc(l)}</text>`).join("")}${p.vida ? `<text class="vida" y="${R + 18 + L.length * 16}">${p.vida}</text>` : ""}</g>`;
    }).join("");
    marca();
  };

  const aplica = () => cena.setAttribute("transform", `translate(${v.x} ${v.y}) scale(${v.k})`);
  let anim;
  const vai = (x, y, k, ja) => {
    cancelAnimationFrame(anim);
    if (ja || calmo.matches) { v = { x, y, k }; aplica(); return; }
    const o = { ...v }, t0 = performance.now();
    const passo = (t) => {
      const u = Math.min(1, (t - t0) / 450), e = 1 - (1 - u) ** 3;
      v = { x: o.x + (x - o.x) * e, y: o.y + (y - o.y) * e, k: o.k + (k - o.k) * e }; aplica();
      if (u < 1) anim = requestAnimationFrame(passo);
    };
    anim = requestAnimationFrame(passo);
  };
  const centra = (id, k = Math.max(v.k, .8), ja) => vai(palco.clientWidth / 2 - pos[id][0] * k, palco.clientHeight / 2 - (pos[id][1] + 15) * k, k, ja);
  const tudo = (ja) => {
    const X = Object.values(pos).map((p) => p[0]), Y = Object.values(pos).map((p) => p[1]);
    const a = Math.min(...X) - 75, b = Math.max(...X) + 75, c = Math.min(...Y) - 45, d = Math.max(...Y) + 95;
    const k = Math.min(palco.clientWidth / (b - a), palco.clientHeight / (d - c));
    vai((palco.clientWidth - (a + b) * k) / 2, (palco.clientHeight - (c + d) * k) / 2, k, ja);
  };
  const inicio = (ja) => {
    const W = palco.clientWidth, H = palco.clientHeight;
    if (deitado) { const k = Math.min(1, Math.max(.7, H / 720)); vai(90 * k, H / 2 + 20 * k, k, ja); }
    else { const k = Math.min(1, Math.max(.7, W / 420)); vai(W / 2, 50 * k, k, ja); }
  };
  const zoom = (f, cx = palco.clientWidth / 2, cy = palco.clientHeight / 2, ja) => {
    const k = Math.min(3, Math.max(.12, v.k * f)), r = k / v.k;
    vai(cx - (cx - v.x) * r, cy - (cy - v.y) * r, k, ja);
  };

  const marca = (id = sel) => {
    const on = id ? ate(id) : new Set();
    cena.classList.toggle("foco", !!id && id !== "willian");
    document.querySelectorAll(".n").forEach((n) => { n.classList.toggle("on", on.has(n.dataset.id)); n.classList.toggle("sel", n.dataset.id === sel); });
    document.querySelectorAll("#arestas .a").forEach((a) => { const [x, y] = LIGACOES[a.dataset.i]; a.classList.toggle("on", on.has(x) && on.has(y)); });
  };

  const gente = (l, vazio) => l.length ? `<ul class="gente">${l.map(([id, t, obs]) => `<li><button type="button" data-ir="${id}">${esc(P[id].rotulo)}${obs ? `<small>${esc(obs)}</small>` : t === "m" ? "<small>professor</small>" : ""}</button></li>`).join("")}</ul>` : `<p class="meta">${vazio}</p>`;
  const intro = () => `<h2>De orientador em orientador</h2>
    <p>Na matemática, a árvore genealógica segue a orientação: os “pais” de alguém são as pessoas que orientaram sua tese. Esta é a do Willian. São ${PESSOAS.length} pessoas e mais de quatro séculos, da UTFPR até Leipzig, passando por Mac Lane, Hilbert, Gauss, Euler e Leibniz.</p>
    <p>Toque em uma pessoa para ler a biografia e ver, em destaque, os caminhos que a ligam a ele. Arraste para se mover e use a roda do mouse, ou dois dedos, para aproximar.</p>
    <h3>Ir direto para</h3>
    ${gente(["maclane", "hilbert", "gauss", "euler", "leibniz"].map((i) => [i, "f"]))}
    <h3>Legenda</h3>
    <ul class="leg"><li><svg width="46" height="6"><path class="a" d="M2 3H44"/></svg>orientação de tese</li><li><svg width="46" height="6"><path class="a m" d="M3 3H44"/></svg>professor, mentor ou correspondente</li></ul>
    <p class="nota">O doutorado com orientador, como o conhecemos, só se firmou no século XIX. Antes disso as ligações são mais frouxas: um professor, um mentor, uma troca de cartas. Por isso há teses de medicina, teologia e direito pelo caminho.</p>
    <details><summary>Todas as pessoas, em lista</summary><ol class="lista">${[...PESSOAS].sort((a, b) => a.g - b.g || a.y - b.y).map((p) => `<li><a href="#${p.id}">${esc(p.nome)}</a>${p.vida ? ` (${p.vida})` : ""}</li>`).join("")}</ol></details>
    <p class="meta">Dados: <a href="https://mathgenealogy.org/id.php?id=294969">Mathematics Genealogy Project</a>, Wikipedia e currículos. As fontes de cada pessoa estão na ficha dela. Os retratos foram recortados e aparecem em preto e branco; o crédito e a licença de cada um estão na ficha.</p>`;
  const ficha = (p) => `<div class="cab"><button type="button" data-ir="">← Sobre a árvore</button></div>
    ${p.foto ? `<figure><img src="fotos/${esc(p.foto.arq)}" alt="Retrato de ${esc(p.nome)}"><figcaption>${p.foto.url ? `<a href="${esc(p.foto.url)}">${esc(p.foto.credito)}</a>` : esc(p.foto.credito)}</figcaption></figure>` : ""}
    <h2>${esc(p.nome)}</h2>
    <p class="meta">${[p.vida, p.local].filter(Boolean).map(esc).join(" · ")}${dist[p.id] ? `<br>${dist[p.id] === 1 ? "1 geração" : dist[p.id] + " gerações"} acima do Willian` : ""}</p>
    ${p.grau ? `<p>${esc(p.grau)}${p.tese ? `<br><span class="tese">${esc(p.tese)}</span>` : ""}</p>` : ""}
    <p>${esc(p.bio)}</p>${p.nota ? `<p class="nota">${esc(p.nota)}</p>` : ""}
    <h3>Orientadores e mestres</h3>${gente(sobe[p.id], "A árvore para aqui.")}
    ${desce[p.id].length ? `<h3>Nesta árvore, orientou ou ensinou</h3>${gente(desce[p.id].map(([i, t, o]) => [i, "f", t === "m" || /^tese/.test(o || "") ? o : ""]))}` : ""}
    <h3>Fontes</h3><p class="meta">${p.fontes.map(([r, u]) => `<a href="${esc(u)}">${esc(r)}</a>`).join(" · ")}</p>`;

  const abre = (id, ja) => {
    sel = P[id] ? id : null;
    const el = $("#painel");
    el.innerHTML = sel ? ficha(P[sel]) : intro();
    el.scrollTop = 0;
    document.title = (sel ? P[sel].nome + " · " : "") + "Genealogia matemática · Willian Velasco";
    marca();
    if (sel) centra(sel, undefined, ja);
  };
  const ir = (id) => { if (id === (sel || "")) return; history.pushState(null, "", id ? "#" + id : location.pathname); abre(id); };
  addEventListener("popstate", () => abre(location.hash.slice(1)));

  // Arrastar, pinça e roda
  const dedos = new Map(); let mexeu = 0;
  const local = (e) => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  svg.addEventListener("pointerdown", (e) => { if (e.button) return; cancelAnimationFrame(anim); dedos.set(e.pointerId, local(e)); if (dedos.size === 1) mexeu = 0; });
  addEventListener("pointermove", (e) => {
    if (!dedos.has(e.pointerId)) return;
    const a = dedos.get(e.pointerId), b = local(e);
    mexeu += Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (dedos.size === 2) {
      const o = [...dedos].find(([i]) => i !== e.pointerId)[1];
      const f = Math.hypot(b[0] - o[0], b[1] - o[1]) / (Math.hypot(a[0] - o[0], a[1] - o[1]) || 1);
      zoom(f, (b[0] + o[0]) / 2, (b[1] + o[1]) / 2, true);
      v.x += (b[0] - a[0]) / 2; v.y += (b[1] - a[1]) / 2;
    } else { v.x += b[0] - a[0]; v.y += b[1] - a[1]; }
    if (mexeu > 6) svg.classList.add("arrasta");
    dedos.set(e.pointerId, b); aplica();
  });
  const solta = (e) => { dedos.delete(e.pointerId); if (!dedos.size) svg.classList.remove("arrasta"); };
  addEventListener("pointerup", solta); addEventListener("pointercancel", solta);
  svg.addEventListener("wheel", (e) => { e.preventDefault(); const [x, y] = local(e); zoom(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016)), x, y, true); }, { passive: false });
  svg.addEventListener("click", (e) => { if (mexeu > 6) return; const n = e.target.closest(".n"); if (n) ir(n.dataset.id); });
  svg.addEventListener("keydown", (e) => { const n = e.target.closest(".n"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ir(n.dataset.id); } });
  svg.addEventListener("focusin", (e) => { const n = e.target.closest(".n"); if (n && n.matches(":focus-visible")) centra(n.dataset.id); });
  svg.addEventListener("pointerover", (e) => { if (e.pointerType !== "mouse" || dedos.size) return; const n = e.target.closest(".n"); marca(n ? n.dataset.id : sel); });
  svg.addEventListener("pointerleave", () => marca());

  $("#painel").addEventListener("click", (e) => { const b = e.target.closest("[data-ir]"); if (b) { ir(b.dataset.ir); $("#painel").focus({ preventScroll: true }); } });
  $("#mais").onclick = () => zoom(1.35);
  $("#menos").onclick = () => zoom(1 / 1.35);
  $("#tudo").onclick = () => tudo();
  $("#inicio").onclick = () => { ir(""); inicio(); };
  $("#nomes").innerHTML = PESSOAS.map((p) => `<option value="${esc(p.nome)}">`).join("");
  const busca = (e) => {
    const t = norm(e.target.value.trim()); if (!t) return;
    const l = PESSOAS.filter((p) => norm(p.nome + " " + p.rotulo).includes(t));
    const exato = l.find((p) => norm(p.nome) === t);
    if (exato || (e.type === "change" && l.length)) { ir((exato || l[0]).id); }
  };
  $("#q").addEventListener("input", busca); $("#q").addEventListener("change", busca);

  const poeTema = (x) => { document.documentElement.dataset.tema = x; const b = $("#tema"); b.textContent = x === "claro" ? "☾" : "☀"; b.title = x === "claro" ? "Usar tema escuro" : "Usar tema claro"; b.setAttribute("aria-label", b.title); };
  poeTema(document.documentElement.dataset.tema || "escuro");
  $("#tema").onclick = () => { const x = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro"; poeTema(x); try { localStorage.setItem("wv-tema", x); } catch (e) {} };

  desenha(); inicio(true); abre(location.hash.slice(1), true);
  let larg = palco.clientWidth;
  new ResizeObserver(() => { if (Math.abs(palco.clientWidth - larg) < 2) return; larg = palco.clientWidth; desenha(); if (sel) centra(sel, undefined, true); else inicio(true); }).observe(palco);
}
