{
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tipoLink = (r) => (/^slides|^quadro/i.test(r) ? "slides" : /^v[ií]deo/i.test(r) ? "video" : "");
  const lk = (r, u) => (u ? `<a href="${esc(u)}" data-k="${tipoLink(r)}">${esc(r)}</a>` : `<span>${esc(r)}</span>`);

  const TIPOS = {
    artigo: "Artigos", palestra: "Palestras", minicurso: "Minicursos",
    seminario: "Seminários", livro: "Livros", tese: "Teses e dissertações",
    posdoc: "Pós-doutorado", banca: "Bancas",
  };
  const ROTULO = { artigo: "Artigo", palestra: "Palestra", minicurso: "Minicurso", seminario: "Seminário", livro: "Livro", tese: "Tese", posdoc: "Pós-doc", banca: "Banca" };
  const ORDEM = ["artigo", "livro", "tese", "posdoc", "banca", "minicurso", "seminario", "palestra"];

  const STATUS = [["publicado", "Publicados e aceitos"], ["preprint", "Manuscritos disponíveis on-line"], ["elaboracao", "Em elaboração"]];
  const statusDe = (t) => t.status || (t.ano ? "preprint" : "elaboracao");
  const blocosArt = (l, abrir) => STATUS.map(([k, tit]) => {
    const g = l.filter((t) => statusDe(t) === k);
    return g.length ? `<li class="subt"><h3>${tit} <small>${g.length}</small></h3></li>` + g.map((t) => itemTrab(t, false, abrir)).join("") : "";
  }).join("");
  const NIVEIS = [["ic", "Iniciação científica"], ["tcc", "Trabalhos de conclusão de curso"], ["mestrado", "Mestrado"]];
  const nivelDe = (t) => (/inicia/i.test(t.titulo + t.onde) ? "ic" : /mestrado/i.test(t.onde) ? "mestrado" : "tcc");
  const blocosBanca = (l) => NIVEIS.map(([k, tit]) => {
    const g = l.filter((t) => nivelDe(t) === k);
    return g.length ? `<li class="subt"><h3>${tit} <small>${g.length}</small></h3></li>` + g.map((t) => itemTrab(t, false)).join("") : "";
  }).join("");
  const resumoDe = (t) => t.resumo || (typeof RESUMOS !== "undefined" && t.tipo !== "artigo" ? RESUMOS[t.titulo] : "");
  // BibTeX dos artigos (autores em ordem alfabética, como é usual em matemática)
  const AUTOR = { given: "Willian", family: "Velasco" };
  const autores = (com) => {
    const nomes = (com || "").replace(/^com\s+/i, "").split(/,\s*|\s+e\s+/).map((x) => x.trim()).filter(Boolean);
    const L = nomes.map((n) => { const p = n.split(/\s+/); return { family: p.pop(), given: p.join(" ") }; });
    return [AUTOR, ...L].sort((a, b) => a.family.localeCompare(b.family, "pt"));
  };
  const semAcento = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const bibtex = (t) => {
    const A = autores(t.com);
    const chave = semAcento(A[0].family + t.ano + (t.titulo.match(/[A-Za-z]{4,}/) || ["artigo"])[0]).toLowerCase();
    const url = (r) => (t.links.find(([x]) => x === r) || [])[1];
    const arxiv = (url("arXiv") || "").match(/abs\/([\d.]+)/)?.[1];
    const hexagon = (t.onde.match(/Hexagon\s+([\d.]+)/) || [])[1];
    const doi = (t.links.map(([, u]) => u).join(" ").match(/10\.\d{4,}\/[^\s?#]+/) || [])[0];
    const pub = t.status === "publicado";
    const campos = [
      ["author", A.map((a) => `${a.family}, ${a.given}`).join(" and ")],
      ["title", `{${t.titulo}}`],
      pub ? ["journal", t.onde.replace(/\s*\(.*\)\s*$/, "")] : null,
      ["year", String(t.ano)],
      pub && /aceito/i.test(t.onde) ? ["note", "Accepted"] : null,
      doi ? ["doi", doi] : null,
      arxiv ? ["eprint", arxiv] : null,
      arxiv ? ["archivePrefix", "arXiv"] : null,
      !pub && hexagon ? ["howpublished", `Hexagon preprint ${hexagon}`] : null,
      ["url", url(pub ? t.links.find(([, u]) => /doi|springer/.test(u))?.[0] : "") || url("arXiv") || url("Hexagon") || ""],
    ].filter((c) => c && c[1]);
    return `@${pub ? "article" : "misc"}{${chave},\n${campos.map(([k, v]) => `  ${k.padEnd(13)} = {${v}}`).join(",\n")}\n}`;
  };
  const citar = (t) => (t.tipo === "artigo" && t.ano ? `<button type="button" class="citar" data-bib="${esc(bibtex(t))}">Citar (BibTeX)</button>` : "");
  document.addEventListener("click", async (e) => {
    const b = e.target.closest(".citar");
    if (!b) return;
    const txt = b.dataset.bib;
    let pre = b.parentElement.nextElementSibling;
    if (!pre || !pre.classList.contains("bib")) { pre = document.createElement("pre"); pre.className = "bib"; pre.textContent = txt; b.parentElement.after(pre); }
    else pre.hidden = !pre.hidden;
    try { await navigator.clipboard.writeText(txt); b.textContent = "Copiado ✓"; } catch (e2) { b.textContent = "Selecione e copie abaixo"; }
    setTimeout(() => { b.textContent = "Citar (BibTeX)"; }, 2500);
  });

  const itemTrab = (t, comTag, abrir) => `<li class="item">
      <span class="ano">${t.ano ?? "—"}</span>
      <div>
        <p class="tit">${comTag ? `<span class="tag">${esc(ROTULO[t.tipo])}</span>` : ""}${esc(t.titulo)}</p>
        <p class="meta">${esc([t.com, t.onde].filter(Boolean).join(" · "))}</p>
        ${resumoDe(t) ? `<details class="abstract"${abrir ? " open" : ""}><summary>${t.tipo === "artigo" && !/^O artigo/.test(t.resumo) ? "Abstract" : "Resumo"}</summary><p>${esc(resumoDe(t))}</p></details>` : ""}
        ${t.lista?.length ? `<details class="abstract"><summary>Trabalhos avaliados (${t.lista.length})</summary><ul class="temas">${t.lista.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
        ${t.links.length || citar(t) ? `<div class="lks">${t.links.map(([r, u]) => lk(r, u)).join("")}${citar(t)}</div>` : ""}
      </div>
    </li>`;

  // Saudações
  $("#email2").textContent = PERFIL.email;
  $("#identidade").innerHTML = IDENTIDADE.map(([r, u]) => `<a href="${esc(u)}" rel="me">${esc(r)}</a>`).join(" · ");
  const tema = $("#tema");
  const poeTema = (x) => {
    document.documentElement.dataset.tema = x;
    tema.textContent = x === "claro" ? "☾" : "☀";
    tema.setAttribute("aria-label", x === "claro" ? "Usar tema escuro" : "Usar tema claro");
    tema.title = tema.getAttribute("aria-label");
  };
  const ZOOMS = [0.9, 1, 1.12, 1.25, 1.4];
  let zi = ZOOMS.indexOf(Number(getComputedStyle(document.documentElement).getPropertyValue("--zoom")) || 1);
  if (zi < 0) zi = 1;
  const poeZoom = () => {
    document.documentElement.style.setProperty("--zoom", ZOOMS[zi]);
    $("#fonte-menos").disabled = zi === 0;
    $("#fonte-mais").disabled = zi === ZOOMS.length - 1;
    try { localStorage.setItem("wv-fonte", ZOOMS[zi]); } catch (e2) {}
  };
  $("#fonte-menos").addEventListener("click", () => { if (zi > 0) { zi--; poeZoom(); } });
  $("#fonte-mais").addEventListener("click", () => { if (zi < ZOOMS.length - 1) { zi++; poeZoom(); } });
  poeZoom();
  poeTema(document.documentElement.dataset.tema || "escuro");
  tema.addEventListener("click", () => {
    const x = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro";
    poeTema(x);
    try { localStorage.setItem("wv-tema", x); } catch (e2) {}
  });
  $("#perfis").innerHTML = PERFIL.links.map(([r, u]) => `<li><a href="${esc(u)}">${esc(r)}</a></li>`).join("");

  // Projetos (Pesquisa): os de colaboração ficam em Trabalhos › Projetos
  const PROJ_TRAB = ["LEMMA", "Quadrivium", "ACERMAT", "Projeto Irerê"];
  $("#projetos").innerHTML = PROJETOS.filter((p) => !PROJ_TRAB.some((n) => p.nome.startsWith(n))).map((p) => `<article class="cartao"><h2>${lk(p.nome, p.url)}</h2><p>${esc(p.txt)}</p></article>`).join("");

  // Trajetória
  $("#linha").innerHTML = TRAJETORIA.map(([a, t]) => `<li><span class="ano">${esc(a)}</span><p>${esc(t)}</p></li>`).join("");
  const anosD = [...new Set([...Object.keys(DIARIO), ...TRABALHOS.filter((t) => t.ano).map((t) => String(t.ano))])].sort((a, b) => b - a);
  let anoSel = anosD[0];
  const desenhaDiario = () => {
    $("#anos").innerHTML = anosD.map((a) => `<button type="button" data-a="${a}" aria-pressed="${a === anoSel}">${a}</button>`).join("");
    const doAno = TRABALHOS.filter((t) => String(t.ano) === anoSel);
    const grupos = ORDEM.map((k) => [k, doAno.filter((t) => t.tipo === k)]).filter(([, l]) => l.length);
    const dest = DIARIO[anoSel] || [];
    $("#diario").innerHTML = `<div class="diario">
      ${dest.length ? `<div class="cartao"><h2>Destaques de ${anoSel}</h2><ul class="temas">${dest.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
      <p class="resumo">${grupos.map(([k, l]) => `<span><strong>${l.length}</strong> ${esc(l.length > 1 ? TIPOS[k].toLowerCase() : ROTULO[k].toLowerCase())}</span>`).join("")}</p>
      ${grupos.map(([k, l]) => `<section class="grupo"><h2>${TIPOS[k]} <small>${l.length}</small></h2><ul class="lista">${l.map((t) => itemTrab(t, false)).join("")}</ul></section>`).join("")}
    </div>`;
  };
  $("#anos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; anoSel = b.dataset.a; desenhaDiario(); });
  $("#futuros").innerHTML = FUTUROS.map((f) => `<article class="cartao"><h2>${esc(f.area)}</h2><p>${esc(f.txt)}</p></article>`).join("");

  // Orientação
  $("#copiar").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(PERFIL.email); e.target.textContent = "Copiado!"; }
    catch (err) { e.target.textContent = PERFIL.email; }
    setTimeout(() => (e.target.textContent = "Copiar e-mail"), 2000);
  });
  document.querySelectorAll(".email-o").forEach((a) => { a.textContent = PERFIL.email; a.href = "mailto:" + PERFIL.email; });
  // Miniaturas de slides: cada uma abre o PDF na página correspondente
  const slidesDe = (s) => `<div class="slides">${s.itens.map(([n, t]) => `<a href="${esc(s.pdf)}#page=${n}"><img src="${esc(s.pasta)}/slide-${String(n).padStart(2, "0")}.webp" width="900" height="506" alt="Slide ${n}: ${esc(t)}" loading="lazy"></a>`).join("")}</div><p class="leg">Alguns slides da apresentação. Clique em um deles para abrir o PDF.</p>`;
  if (ORIENTANDOS.length) {
    $("#orientandos-bloco").hidden = false;
    $("#orientandos").innerHTML = ORIENTANDOS.map((o) => `<li class="orientando">
      ${o.foto ? `<figure><img src="${esc(o.foto)}" alt="${esc(o.legenda || o.nome)}" loading="lazy"><figcaption>${esc(o.legenda || "")}</figcaption>${o.slides ? slidesDe(o.slides) : ""}</figure>` : ""}
      <div>
        <p class="rot">${esc(o.nivel)} · ${esc(o.inst)} · ${esc(o.ano)}</p>
        <h3>${esc(o.nome)}</h3>
        <p class="tema">${esc(o.tema)}</p>
        ${o.papel ? `<p class="nota">${esc(o.papel)}</p>` : ""}
        ${o.txt ? o.txt.split("\n\n").map((t) => `<p>${esc(t)}</p>`).join("") : ""}
        ${o.eventos?.length ? `<ul class="temas">${o.eventos.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
        ${o.links?.length ? `<div class="lks">${o.links.map(([r, u]) => lk(r, u)).join("")}</div>` : ""}
      </div>
    </li>`).join("");
  }

  // English
  const EN_LINKS = { "Currículo resumido (PDF)": "Short CV (PDF)", "YouTube (aulas)": "YouTube (lectures)", "Genealogia matemática": "Mathematical genealogy (in Portuguese)" };
  $("#perfis-en").innerHTML = PERFIL.links.map(([r, u]) => `<li><a href="${esc(u)}">${esc(EN_LINKS[r] || r)}</a></li>`).join("");
  const itemEn = (t) => `<li class="item"><span class="ano">${t.ano ?? "—"}</span><div><p class="tit">${esc(t.titulo)}</p><p class="meta">${esc([t.com.replace(/^com /, "with "), t.onde.replace("em breve", "forthcoming")].filter(Boolean).join(" · "))}</p>${t.links.length ? `<div class="lks">${t.links.map(([r, u]) => lk(r.replace("Vídeo", "Video").replace("Evento", "Event").replace("Notas de aula", "Notes").replace("Vídeos", "Videos"), u)).join("")}</div>` : ""}</div></li>`;
  $("#en-artigos").innerHTML = TRABALHOS.filter((t) => t.tipo === "artigo").map(itemEn).join("");
  $("#en-palestras").innerHTML = TRABALHOS.filter((t) => ["palestra", "minicurso"].includes(t.tipo) && t.ano >= 2025).sort((a, b) => b.ano - a.ano).map(itemEn).join("");

  // Pesquisa
  const arts = TRABALHOS.filter((t) => t.tipo === "artigo");
  $("#pesq-artigos").innerHTML = blocosArt(arts, true);
  const iniciais = (n) => n.split(/\s+/).filter((p) => /^[A-ZÀ-Ú]/.test(p)).map((p) => p[0]).filter((_, k, a) => k === 0 || k === a.length - 1).join("");
  const tom = (n) => [...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  $("#colab").innerHTML = [...COLABORADORES].sort((x, y) => x[0].localeCompare(y[0], "pt")).map(([n, i, u, f]) => {
    const av = f ? `<img src="${esc(f)}" alt="" loading="lazy">` : `<span class="ini" style="--h:${tom(n)}">${esc(iniciais(n))}</span>`;
    const nome = u ? `<a href="${esc(u)}">${esc(n)}</a>` : esc(n);
    return `<li class="pessoa"><div class="av">${av}</div><div><p class="nome">${nome}</p><p class="inst">${esc(i)}</p></div></li>`;
  }).join("");

  // Mapas interativos (hospedados no GitHub Pages)
  const MAPAS = [["Mapa I", "mapa/"], ["Mapa II", "https://willggv.github.io/willggv9.github.io/"]];
  const REPOS = [["Repositório do Mapa I", "https://github.com/willggv/willggv.github.io/tree/main/mapa"], ["Repositório do Mapa II", "https://github.com/willggv/willggv9.github.io"]];
  $("#mapas-botoes").innerHTML = MAPAS.map(([n, u]) => `<a class="btn forte" href="${esc(u)}" target="_blank" rel="noopener">Abrir ${esc(n)} ↗</a>`).join("") + REPOS.map(([n, u]) => `<a class="btn" href="${esc(u)}">${esc(n)}</a>`).join("");
  $("#mapas").innerHTML = MAPAS.map(([n, u]) => `<figure class="mapa"><iframe src="${esc(u)}" title="${esc(n)}: panorama de pesquisa" loading="lazy"></iframe><figcaption>${esc(n)} · <a href="${esc(u)}">abrir em tela cheia</a></figcaption></figure>`).join("");
  $("#ferr").innerHTML = FERRAMENTAS.map(([n, u, d]) => `<li>${lk(n, u)} <span>${esc(d)}</span></li>`).join("");

  // Trabalhos, com filtro por tipo
  let filtro = "todos";
  try { filtro = localStorage.getItem("wv-filtro") || "todos"; } catch (e) {}
  const contar = (k) => TRABALHOS.filter((t) => t.tipo === k).length;
  const temMaterial = (t) => t.links.some(([r]) => /^slides|^v[ií]deo|^notas|^quadro/i.test(r));
  const desenhaTrab = () => {
    $("#filtros").innerHTML = [["todos", `Tudo (${TRABALHOS.length})`], ["material", `Com slides, notas ou vídeos (${TRABALHOS.filter(temMaterial).length})`], ...ORDEM.map((k) => [k, `${TIPOS[k]} (${contar(k)})`])]
      .map(([k, r]) => `<button type="button" data-f="${k}" aria-pressed="${k === filtro}">${esc(r)}</button>`).join("")
      + (filtro !== "todos" ? `<button type="button" class="limpar" data-f="todos">✕ Limpar filtro</button>` : "");
    const tipos = filtro === "todos" || filtro === "material" ? ORDEM : [filtro];
    $("#trab").innerHTML = tipos.map((k) => {
      const lst = TRABALHOS.filter((t) => t.tipo === k && (filtro !== "material" || temMaterial(t))).sort((a, b) => (b.ano ?? 0) - (a.ano ?? 0));
      if (!lst.length) return "";
      const aberto = tipos.length === 1 || k === "artigo" || lst.length <= 6;
      return `<details class="grupo" id="g-${k}"${aberto ? " open" : ""}><summary><h2>${TIPOS[k]} <small>${lst.length}</small></h2></summary><ul class="lista">${k === "artigo" ? blocosArt(lst, true) : k === "banca" ? blocosBanca(lst) : lst.map((t) => itemTrab(t, false)).join("")}</ul></details>`;
    }).join("");
  };
  const filtra = (f) => {
    filtro = f;
    try { localStorage.setItem("wv-filtro", filtro); } catch (e2) {}
    desenhaTrab();
  };
  $("#filtros").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) filtra(b.dataset.f);
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-filtro]");
    if (a) filtra(a.dataset.filtro);
  });
  desenhaTrab();
  desenhaDiario();

  // Trabalhos › Projetos
  const yuri = TRABALHOS.filter((t) => t.tipo === "artigo" && /Yuri/.test(t.com));
  const quad = PROJETOS.find((p) => p.nome.startsWith("Quadrivium"));
  const lemma = PROJETOS.find((p) => p.nome === "LEMMA");
  const irere = PROJETOS.find((p) => p.nome === "Projeto Irerê");
  const acermat = PROJETOS.find((p) => p.nome.startsWith("ACERMAT"));

  // Mapa do Brasil: por onde passei
  {
    const X = (lon) => (lon + 74) * BRASIL.k * BRASIL.s, Y = (lat) => (5.5 - lat) * BRASIL.s;
    const fala = TRABALHOS.filter((t) => ["palestra", "minicurso", "seminario"].includes(t.tipo));
    const papeis = (l) => {
      const it = fala.filter((t) => l.chave.test(t.onde));
      return [l.trabalho && "trabalho", (l.palestra || it.some((t) => t.tipo !== "minicurso")) && "palestra", it.some((t) => t.tipo === "minicurso") && "minicurso"].filter(Boolean);
    };
    const L = LUGARES.map((l) => ({ ...l, papeis: papeis(l) }));
    const pts = L.map((l, k) => `<g class="pt" data-k="${k}" tabindex="0" role="button" aria-label="${esc(l.cidade)}"><circle cx="${X(l.lon).toFixed(1)}" cy="${Y(l.lat).toFixed(1)}" r="9"/><title>${esc(l.cidade)} (${l.uf})</title></g>`).join("");
    $("#mapa-br").innerHTML = `<svg viewBox="0 0 ${BRASIL.w} ${BRASIL.h}" role="img" aria-label="Mapa do Brasil com os lugares onde trabalhei, palestrei ou dei minicursos"><g class="uf">${BRASIL.estados.map(([u, d]) => `<path d="${d}"><title>${u}</title></path>`).join("")}</g>${pts}</svg>`;
    const tags = (p) => p.map((x) => `<span class="tag">${x}</span>`).join("");
    const item = (l, k) => `<li${k != null ? ` data-k="${k}"` : ""}><strong>${esc(l.cidade)}</strong> <span class="uf-s">${esc(l.uf || l.pais)}</span>${l.nota ? ` <span class="nota">· ${esc(l.nota)}</span>` : ""} ${tags(l.papeis)}</li>`;
    $("#lugares-lista").innerHTML = REGIOES.map((r) => {
      const g = L.map((l, k) => [l, k]).filter(([l]) => l.regiao === r);
      return g.length ? `<li class="reg"><h3>${r}</h3><ul>${g.map(([l, k]) => item(l, k)).join("")}</ul></li>` : "";
    }).join("") + `<li class="reg"><h3>Fora do Brasil</h3><ul>${LUGARES_FORA.map((l) => item({ ...l, papeis: papeis(l) })).join("")}</ul></li>`;
    $("#mapa-br").insertAdjacentHTML("afterend", `<button type="button" class="limpar" id="mapa-limpar" hidden>✕ Limpar seleção</button>`);
    const abre = (k) => {
      document.querySelectorAll("#lugares-lista [data-k]").forEach((li) => li.classList.toggle("on", li.dataset.k === String(k)));
      document.querySelectorAll("#mapa-br .pt").forEach((g) => g.classList.toggle("on", g.dataset.k === String(k)));
      $("#mapa-limpar").hidden = k == null;
    };
    $("#mapa-limpar").addEventListener("click", () => abre(null));
    $("#mapa-br").addEventListener("click", (e) => { const g = e.target.closest(".pt"); if (g) abre(g.dataset.k); });
    $("#mapa-br").addEventListener("mouseover", (e) => { const g = e.target.closest(".pt"); if (g) abre(g.dataset.k); });
    $("#mapa-br").addEventListener("keydown", (e) => { const g = e.target.closest(".pt"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abre(g.dataset.k); } });
    $("#lugares-lista").addEventListener("mouseover", (e) => { const li = e.target.closest("[data-k]"); if (li) abre(li.dataset.k); });
  }
  const guia = (g) => `<details class="txt"${g.id ? ` id="${g.id}"` : ""}><summary>${esc(g.titulo)}</summary><div class="corpo">${g.html}</div></details>`;
  const itemProj = (ano, tit, url, meta, corpo, links, id) => [tit, `<li class="item"${id ? ` id="${id}"` : ""}>
      <span class="ano">${ano}</span>
      <div>
        <p class="tit">${url ? `<a href="${esc(url)}">${esc(tit)}</a>` : esc(tit)}</p>
        <p class="meta">${esc(meta)}</p>
        ${corpo}
        ${links.length ? `<div class="lks">${links.map(([r, u]) => lk(r, u)).join("")}</div>` : ""}
      </div>
    </li>`];
  const sub = (tit, n, html) => `<details class="abstract sub-proj"><summary>${tit} (${n})</summary>${html}</details>`;
  const projs = [
    itemProj("2026", "Projeto Irerê", irere.url, "Estudos dirigidos · 2026/2", `<p class="txt-proj">${esc(irere.txt)}</p>`, [["irere.org", irere.url], ["IC da Deivianny", "#orientacao"], ["Relatório da Deivianny", "materiais/orientacao/deivianny/fundamentos-algebra-linear-grafica-relatorio.pdf"], ["Diagramas de receita", "materiais/orientacao/deivianny/diagrama-de-receita.html"]]),
    itemProj("2026", "Quadrivium: a Curry–Howard Atlas", quad.url, "Projeto de Valeria de Paiva (Topos Institute) · atlas aberto, CC BY 4.0", QUADRIVIUM.map((p) => `<p class="txt-proj">${esc(p)}</p>`).join(""), [["Site do atlas", quad.url], ["Valeria de Paiva", "https://vcvpaiva.github.io/"], ["Logic forAll", "https://logic-forall.blogspot.com/"]]),
    itemProj("2026", "LEMMA", lemma.url, "Com Yuri Ximenes Lecca · pesquisa e divulgação", LEMMA_TXT.map((p) => `<p class="txt-proj">${esc(p)}</p>`).join("")
      + sub("Artigos com o Yuri", yuri.length, `<ul class="lista">${yuri.map((t) => itemTrab(t, false, false)).join("")}</ul>`)
      + sub("Textos de divulgação", TEXTOS.length, `<div class="textos">${TEXTOS.map((t) => `<details class="txt"><summary><span class="serie">${esc(t.serie)}</span> ${esc(t.titulo)}</summary><div class="corpo">${t.html}</div></details>`).join("")}</div>`), [["lemmagrp.com", lemma.url]]),
    itemProj("2023", "Variáveis ocultas", "", "De subs para subs · notas (2023; versão 2.0 em 2026) e Cartilha do Professor Substituto (DAMAT/UTFPR, 2026)",
      `<figure class="foto-proj"><img src="assets/fotos/einstein-godel.jpg" alt="Einstein e Gödel caminhando de costas por um gramado em Princeton, com uma casa ao fundo" loading="lazy"><figcaption>${esc(VARIAVEIS_FOTO)} <span class="credito">Foto: Richard Arens.</span></figcaption></figure>` + VARIAVEIS_TXT.map((p) => `<p class="txt-proj">${esc(p)}</p>`).join("")
      + `<div class="textos guias">${VARIAVEIS_DICAS.map((g) => guia(g)).join("")}</div>`,
      [["Concursos e seleções em aberto", "#concursos"], ["Notas Variáveis ocultas, v2.0 (PDF)", "materiais/variaveis-ocultas/variaveis-ocultas-v2.pdf"], ["Fonte da v2.0 em LaTeX", "https://github.com/willggv/willggv.github.io/tree/main/materiais/variaveis-ocultas/fonte-v2"], ["Versão 1.0, 2023 (PDF)", "materiais/variaveis-ocultas/variaveis-ocultas-2023.pdf"], ["Cartilha do Professor Substituto (PDF)", "materiais/variaveis-ocultas/cartilha-substitutos-damat.pdf"], ["Fonte da cartilha em LaTeX, para adaptar (.tex)", "materiais/variaveis-ocultas/cartilha-substitutos-damat.tex"]], "p-variaveis"),
    itemProj("2024", "ACERMAT", "", "UTFPR · projeto de extensão · 2024 a 2025", `<p class="txt-proj">${esc(acermat.txt)}</p>`, []),
  ];
  $("#proj-trab").innerHTML = `<details class="grupo" id="t-projetos" open><summary><h2>Projetos <small>${projs.length}</small></h2></summary><ul class="lista">${projs.sort((x, y) => x[0].localeCompare(y[0], "pt")).map((x) => x[1]).join("")}</ul></details>`;
  const irProjetos = () => setTimeout(() => document.getElementById("t-projetos")?.scrollIntoView({ block: "start" }), 60);

  // Guias (Orientação e Aulas)
  document.querySelectorAll("[data-letra]").forEach((d) => { d.innerHTML = `<h3>Lembrete: escreva com letra legível</h3><p>${esc(d.dataset.letra)}</p><div class="lks">${CALIGRAFIA.map(([r, u]) => lk(r, u)).join("")}</div>`; });
  $("#guias-orient").innerHTML = GUIAS_ORIENT.map(guia).join("");
  $("#guias-aulas").innerHTML = GUIAS_AULAS.map(guia).join("");

  // Aulas
  $("#aulas-lista").innerHTML = [...AULAS].sort((x, y) => x.nome.localeCompare(y.nome, "pt")).map((a) => {
    const m = [["Site interativo", a.site], ["Notas de aula", a.notas], ["Vídeos", a.videos], a.extra || ["", ""]].filter(([, u]) => u);
    return `<tr><td data-l="Disciplina">${esc(a.nome)}</td><td data-l="Onde">${esc(a.vezes)}</td><td data-l="Material">${m.length ? `<div class="lks">${m.map(([r, u]) => lk(r, u)).join("")}</div>` : ""}${a.materiais ? `<details class="mat"><summary>Materiais (${a.materiais.length})</summary><ul>${a.materiais.map(([r, u]) => `<li>${lk(r, u)}</li>`).join("")}</ul></details>` : ""}</td></tr>`;
  }).join("");

  // Recomendações
  const slug = (s) => "r-" + s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const ab = (x, y) => x.localeCompare(y, "pt", { sensitivity: "base" });
  $("#recs").innerHTML = [...RECOMENDACOES].sort((x, y) => ab(x.sec, y.sec)).map((r) => `<details class="rec" id="${slug(r.sec)}"><summary><h2>${esc(r.sec)} <small>${r.itens.length}</small></h2>${r.txt ? `<p>${esc(r.txt)}</p>` : ""}</summary><ul>${[...r.itens].sort((x, y) => ab(x[0], y[0])).map(([n, u]) => `<li>${lk(n, u)}</li>`).join("")}</ul></details>`).join("");
  // Guias de estudo: as três primeiras trilhas fixas, as demais em ordem alfabética
  const GUIAS = [...GUIAS_ESTUDO.slice(0, 3), ...GUIAS_ESTUDO.slice(3).sort((x, y) => ab(x.t, y.t))];
  const gslug = (s) => "g-" + slug(s).slice(2);
  const livro = (o) => `<li><span class="aut">${esc(o.a)}${/\.$/.test(o.a) ? "" : "."}</span> ${o.u ? lk(o.t, o.u) : `<em>${esc(o.t)}</em>`}${o.ed ? `. <span class="ed">${esc(o.ed)}.</span>` : ""}${o.c || o.fonte ? `<p class="com">${o.c ? esc(o.c) : ""}${o.fonte ? ` Fonte: ${lk(o.fonte[0], o.fonte[1])}.` : ""}</p>` : ""}</li>`;
  $("#guias-atalhos").innerHTML = GUIAS.map((g) => `<a href="#guias" data-ir="${gslug(g.t)}" data-abre="1">${esc(g.t)}</a>`).join("");
  $("#guias-estudo").innerHTML = GUIAS.map((g) => `<details class="rec guia" id="${gslug(g.t)}"><summary><h2>${esc(g.t)} <small>${g.ets.reduce((n, e) => n + e[1].length, 0)}</small></h2><p><b>Antes:</b> ${esc(g.pre)}</p></summary><ol class="trilha">${g.ets.map(([n, l]) => `<li><h3>${esc(n)}</h3><ul>${l.map(livro).join("")}</ul></li>`).join("")}</ol></details>`).join("");

  document.addEventListener("click", (e) => {
    const ir = e.target.closest("[data-ir]");
    if (ir) {
      e.preventDefault();
      location.hash = ir.getAttribute("href");
      if (ir.dataset.abre) { const d = document.getElementById(ir.dataset.ir); if (d) d.open = true; }
      setTimeout(() => document.getElementById(ir.dataset.ir)?.scrollIntoView({ block: "start" }), 50);
      return;
    }
    if (!e.target.closest(".indice")) return;
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.dataset.alvo)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Busca em todo o site
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const INDICE = [
    { txt: "genealogia matemática árvore genealógica orientadores grafo Mac Lane Hilbert Gauss Euler Leibniz", html: `<li class="item"><span class="ano">Página</span><div><p class="tit"><a href="genealogia/">Genealogia matemática</a></p><p class="meta">Grafo interativo dos meus ascendentes acadêmicos</p></div></li>` },
    ...TRABALHOS.map((t) => ({ txt: [t.titulo, t.com, t.onde, t.ano].join(" "), html: itemTrab(t, true) })),
    ...AULAS.map((a) => ({ txt: "aula " + a.nome + " " + a.vezes, html: `<li class="item"><span class="ano">Aula</span><div><p class="tit">${esc(a.nome)}</p><p class="meta">${esc(a.vezes)}</p><div class="lks">${[["Site interativo", a.site], ["Notas de aula", a.notas], ["Vídeos", a.videos], a.extra || ["", ""]].filter(([, u]) => u).map(([r, u]) => lk(r, u)).join("")}</div></div></li>` })),
    ...RECOMENDACOES.flatMap((r) => r.itens.map(([n, u]) => ({ txt: n + " " + r.sec, html: `<li class="item"><span class="ano">Dica</span><div><p class="tit">${lk(n, u)}</p><p class="meta">Recomendações · ${esc(r.sec)}</p></div></li>` }))),
    ...GUIAS_ESTUDO.flatMap((g) => g.ets.flatMap(([, l]) => l.map((o) => ({ txt: [o.a, o.t, o.ed, g.t, "livro guia de estudo"].join(" "), html: `<li class="item"><span class="ano">Livro</span><div><p class="tit">${o.u ? lk(o.t, o.u) : esc(o.t)}</p><p class="meta">${esc(o.a)} · Guias de estudo · ${esc(g.t)}</p></div></li>` })))),
    ...COLABORADORES.map(([n, i, u]) => ({ txt: n + " " + i + " colaborador", html: `<li class="item"><span class="ano">Pessoa</span><div><p class="tit">${lk(n, u)}</p><p class="meta">Colaborador · ${esc(i)}</p></div></li>` })),
  ].map((x) => ({ ...x, n: norm(x.txt) }));

  // Concursos: dados/concursos.json é escrito pelo robô; dados/concursos-manuais.json, à mão
  {
    $("#conc-fontes").innerHTML = CONCURSOS_FONTES.map(([n, u, d]) => `<li>${lk(n, u)} <span>${esc(d)}</span></li>`).join("");
    const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
    const br = (s) => s.split("-").reverse().join("/");
    const entre = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
    const falta = (p) => { const n = entre(hoje, p); return n === 0 ? "encerra hoje" : n === 1 ? "encerra amanhã" : `encerra em ${n} dias`; };
    const url = (u) => (/^https?:\/\//.test(u || "") ? u : "");
    const FILTROS = [["todos", "Tudo", () => true], ["concurso", "Concursos (efetivo)", (i) => i.tipo === "concurso"], ["selecao", "Processos seletivos", (i) => i.tipo === "selecao"], ["superior", "Magistério superior", (i) => !i.ebtt], ["ebtt", "Institutos federais (EBTT)", (i) => i.ebtt], ["area", "Só área de Matemática", (i) => i.aderencia !== "formacao"]];
    let itens = [], filtro = "todos";
    const itemConc = (i) => `<li class="item">
        <span class="ano">${i.prazo ? esc(br(i.prazo).slice(0, 5)) : "—"}</span>
        <div>
          <p class="tit"><span class="tag">${i.tipo === "concurso" ? "Concurso" : "Processo seletivo"}</span>${i.ebtt ? `<span class="tag">EBTT</span>` : ""}${esc(i.inst)}${i.sigla ? ` (${esc(i.sigla)}${i.uf ? ", " + esc(i.uf) : ""})` : ""}</p>
          <p class="meta">${esc(i.titulo)}</p>
          <p class="meta">${i.prazo && i.inicio > hoje ? `Inscrições de ${br(i.inicio)} a ${br(i.prazo)}` : i.prazo ? `Inscrições até ${br(i.prazo)}, ${falta(i.prazo)}` : "Prazo não identificado: veja o edital"} · publicado em ${br(i.publicado)}${i.aderencia === "formacao" ? " · Matemática entre as formações" : ""}</p>
          ${i.trecho ? `<details class="abstract"><summary>Trecho do edital</summary><p>${esc(i.trecho)}</p></details>` : ""}
          <div class="lks">${url(i.url) ? lk("Edital", i.url) : ""}${url(i.prorrogado) ? lk("Prorrogação", i.prorrogado) : ""}</div>
        </div>
      </li>`;
    const desenha = () => {
      $("#conc-filtros").innerHTML = FILTROS.map(([k, r, f]) => `<button type="button" data-c="${k}" aria-pressed="${k === filtro}">${r} (${itens.filter(f).length})</button>`).join("");
      const l = itens.filter(FILTROS.find(([k]) => k === filtro)[2]);
      $("#conc-lista").innerHTML = l.length ? l.map(itemConc).join("") : `<li class="nota">Nenhum edital em aberto encontrado${filtro === "todos" ? "" : " com este filtro"}.</li>`;
    };
    $("#conc-filtros").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { filtro = b.dataset.c; desenha(); $(`#conc-filtros [data-c="${filtro}"]`).focus(); } });
    const ler = (f) => fetch(f, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
    Promise.all([ler("dados/concursos.json"), ler("dados/concursos-manuais.json").catch(() => [])]).then(([d, manuais]) => {
      // Os vencidos somem aqui mesmo, no navegador, ainda que o robô atrase.
      itens = [...d.itens, ...manuais]
        .filter((i) => (i.prazo ? i.prazo >= hoje : entre(i.publicado, hoje) <= 30))
        .sort((a, b) => (a.prazo || "9999").localeCompare(b.prazo || "9999") || b.publicado.localeCompare(a.publicado));
      const velho = d.atualizado && entre(d.atualizado, hoje) > 5;
      $("#conc-quando").textContent = !d.atualizado ? "A primeira coleta ainda não foi feita."
        : `Última atualização: ${br(d.atualizado)}.` + (velho ? " A atualização automática está atrasada: podem faltar editais recentes." : "");
      if (d.atualizado || itens.length) desenha();
      INDICE.push(...itens.map((i) => ({ n: norm(["concurso processo seletivo edital vaga", i.inst, i.sigla, i.uf, i.titulo].join(" ")), html: itemConc(i) })));
    }).catch(() => { $("#conc-quando").textContent = "Não foi possível carregar os editais agora. Tente recarregar a página."; });
  }

  const q = $("#q");
  let antes = "inicio";
  const buscar = () => {
    const termos = norm(q.value).split(/\s+/).filter(Boolean);
    if (!termos.length) { mostra(antes); return; }
    const res = INDICE.filter((x) => termos.every((t) => x.n.includes(t)));
    $("#qtxt").textContent = q.value.trim();
    $("#qcount").textContent = res.length ? `${res.length} resultado${res.length > 1 ? "s" : ""}` : "Nada encontrado. Tente outra palavra, como “Hopf”, “Cálculo” ou “2025”.";
    $("#qres").innerHTML = res.map((x) => x.html).join("");
    mostra("busca", true);
  };
  q.insertAdjacentHTML("afterend", `<button type="button" class="q-limpar" id="q-limpar" aria-label="Limpar busca" hidden>✕</button>`);
  const qLimpar = $("#q-limpar");
  q.addEventListener("input", () => { qLimpar.hidden = !q.value; });
  qLimpar.addEventListener("click", () => { q.value = ""; qLimpar.hidden = true; buscar(); q.focus(); });
  q.addEventListener("input", buscar);
  q.addEventListener("keydown", (e) => { if (e.key === "Escape") { q.value = ""; qLimpar.hidden = true; buscar(); } });

  // Buscador de referências por ponto de concurso (dados em pontos.js)
  {
    const PARAR = new Set("a o as os e de da do das dos em na no nas nos para por com um uma ou sobre teorema teoremas teoria".split(" "));
    const chave = (s) => norm(s).replace(/[^a-z0-9]+/g, " ").trim();
    const fichas = (s) => chave(s).split(" ").filter((w) => w && !PARAR.has(w));
    const raiz = (w) => (w.length > 4 ? w.replace(/(oes|ao)$/, "a").replace(/(ais|al)$/, "a").replace(/(is|es|s)$/, "") : w);
    const frase1 = (s) => chave(s).split(" ").map(raiz).join(" ");
    const P = PONTOS.map((p) => ({ p, frases: [p.t, ...p.k].map(frase1), pal: [...new Set([p.t, ...p.k, p.en].flatMap(fichas).map(raiz))] }));
    const livros = new Map(GUIAS_ESTUDO.flatMap((g) => g.ets.flatMap((e) => e[1])).reverse().map((x) => [x.t, x])); // título repetido: vale o primeiro da trilha
    const tem = (pal, w) => pal.some((v) => v === w || (w.length > 3 && v.startsWith(w)));
    // Um trecho do que foi escrito. na: todas as palavras são de temas da lista; ps: os temas, do mais próximo ao mais distante
    const trecho = (texto) => {
      const c = ` ${frase1(texto)} `, f = fichas(texto).map(raiz);
      if (!f.length) return { na: false, ps: [] };
      const r = P.map((x) => {
        const frase = Math.max(0, ...x.frases.filter((s) => c.includes(` ${s} `)).map((s) => s.length));
        const n = f.filter((w) => tem(x.pal, w)).length / f.length;
        const tit = f.filter((w) => fichas(x.p.t).map(raiz).some((v) => v.startsWith(w))).length / f.length;
        return { x, forte: frase > 0 || f.every((w) => x.pal.includes(w)), s: (frase ? 10 + frase : 0) + (n >= 0.6 ? 5 * n + 3 * tit : 0) };
      }).filter((y) => y.s > 0).sort((y, z) => z.s - y.s).slice(0, 5);
      const fortes = r.filter((y) => y.forte);
      const na = fortes.length > 0 && f.every((w) => fortes.some((y) => y.x.pal.includes(w)));
      return { na, ps: (na ? fortes : r.slice(0, 3)).map((y) => y.x.p) };
    };
    // O ponto do edital pode juntar vários temas, separados por vírgula: nesse caso, olha um por um. falta: os trechos fora da lista
    const acha = (texto) => {
      const t = trecho(texto), partes = texto.split(/[,;:.\n]+/).filter((x) => fichas(x).length);
      if (t.na || partes.length < 2) return { ...t, falta: t.na ? [] : [texto] };
      const r = partes.map((x) => [x.trim(), trecho(x)]), falta = r.filter(([, y]) => !y.na).map(([x]) => x);
      const ps = [...new Set([...r.filter(([, y]) => y.na).flatMap(([, y]) => y.ps.slice(0, 2)), ...(falta.length ? t.ps : [])])];
      return { na: !falta.length, ps, falta };
    };
    const u = encodeURIComponent;
    const prontas = (pt, en, mais) => `<div class="lks">${[
      mais && ["Wikipédia: visão geral e nome em inglês", `https://pt.wikipedia.org/w/index.php?search=${u(pt)}`],
      ["Notas de minicurso, em português", `https://www.google.com/search?q=${u(pt + " notas de minicurso filetype:pdf")}`],
      mais && ["Dissertações e teses (BDTD)", `https://bdtd.ibict.br/vufind/Search/Results?lookfor=${u(pt)}&type=AllFields`],
      mais && ["Aulas em vídeo", `https://www.youtube.com/results?search_query=${u(pt + " aula matemática")}`],
      ["Google Acadêmico", `https://scholar.google.com.br/scholar?q=${u(pt)}`],
      en && ["Surveys no arXiv", `https://arxiv.org/search/math?query=${u(en + " survey")}&searchtype=all`],
      en && ["Textos expositórios, em inglês", `https://www.google.com/search?q=${u(en + " expository notes filetype:pdf")}`],
      en && mais && ["Textos do Keith Conrad", `https://www.google.com/search?q=${u(en + " site:kconrad.math.uconn.edu")}`],
    ].filter(Boolean).map(([r, h]) => lk(r, h)).join("")}</div>`;
    const livro = (b) => `${b.a ? esc(b.a.replace(/\.$/, "")) + ". " : ""}${b.u ? `<a href="${esc(b.u)}"><em>${esc(b.t)}</em></a>` : `<em>${esc(b.t)}</em>`}${b.ed ? `. ${esc(b.ed)}` : ""}`;
    const aulaDe = (a) => `<h4>Sugestões para a aula didática</h4><p>${esc(AULA_AVISO)}</p>${AULA_TIPOS.map((x) => `<details class="aula"><summary>${esc(x.t)}</summary><p class="nota">${esc(x.q)}</p><ol class="esqueleto">${x.r.map(([m, n, s]) => `<li><strong>${esc(n)}</strong> <span class="min">(${esc(m)})</span>. ${esc(s.replace(/\{(\w)\}/g, (_, k) => a[k]))}</li>`).join("")}</ol></details>`).join("")}<details class="aula"><summary>Roteiro de apoio, para qualquer uma das três</summary><ul class="esqueleto">${AULA_APOIO.map(([n, s]) => `<li><strong>${esc(n)}.</strong> ${esc(s)}</li>`).join("")}</ul></details>`;
    const cartao = (p, aberto) => `<details class="txt ponto"${aberto ? " open" : ""}><summary>${esc(p.t)}</summary><div class="corpo">
      ${COMPLETOS[p.t] ? `<h4>O que não pode faltar</h4><ul>${COMPLETOS[p.t].s.map((x) => `<li>${esc(x)}.</li>`).join("")}</ul><p><strong>Erro comum.</strong> ${esc(COMPLETOS[p.t].c)}</p>` : ""}
      <h4>Um exemplo que foge do comum</h4><p>${esc(p.ex)}</p>
      ${ESQUELETOS[p.t] ? `<h4>Um esqueleto para começar a escrever</h4><p class="nota">Um parágrafo para cada item, com o que deveria aparecer nele. É só para quebrar o gelo: mude a ordem, corte e escreva com as suas palavras.</p><ol class="esqueleto">${[...ESQUELETOS[p.t], ESQUELETO_FIM].map((x, i) => `<li><strong>${ESQUELETO_PARTES[i]}.</strong> ${esc(x)}</li>`).join("")}</ol>` : ""}
      ${COMPLETOS[p.t] ? `<h4>Perguntas que a banca pode fazer</h4>${COMPLETOS[p.t].b.map(([q, r]) => `<p><strong>${esc(q)}</strong> ${esc(r)}</p>`).join("")}` : ""}
      ${AULAS_PONTOS[p.t] ? aulaDe(AULAS_PONTOS[p.t]) : ""}
      ${p.r.length ? `<h4>Resumos e notas</h4><ul>${p.r.map(([t, h, o, m]) => `<li><a href="${esc(h)}">${esc(t)}</a>${o ? `: ${esc(o)}` : ""}${m ? ` <span class="tag">usei</span>` : ""}</li>`).join("")}</ul>` : ""}
      ${p.l.length ? `<h4>Livros para o básico e para outras notações</h4><ul>${p.l.map((t) => livros.get(t)).map((b) => `<li>${livro(b)}</li>`).join("")}</ul>` : ""}
      ${p.w ? `<h4>O que usei quando estudei este ponto</h4><ul>${p.w.map((x) => (typeof x === "string" ? ["", x, ""] : x)).map(([a, t, ob]) => { const b = a ? null : livros.get(t); return `<li>${livro(b || { a, t })}${ob ? `: ${esc(ob)}` : ""}</li>`; }).join("")}</ul>` : ""}
      <h4>Procurar mais</h4>${prontas(p.t, p.en)}</div></details>`;
    // Tema fora da lista: buscas e modelos gerais, conforme o tipo (assets/tema-novo.js)
    const tipoDe = (v) => { const c = ` ${chave(v)} `; return / (teorema|teoremas|lema|desigualdade|criterio|formula|principio) /.test(c) ? "teorema" : / (metodo|metodos|tecnica|tecnicas|algoritmo|algoritmos|resolucao|calculo|aproximacao) /.test(c) ? "metodo" : "conceito"; };
    const GERAIS = /^(espac|algebr|geometr|teor|metod|calcul|analis|matemat|numer|func|equac|introd|ensin|sistem|estrut|aplic|conjunt|diferenc|linear|grupo|anel|anei|integra)/; // palavras comuns demais para sugerir livro
    const livrosPor = (v) => { const f = fichas(v).filter((w) => w.length > 3 && !GERAIS.test(w)).map((w) => raiz(w).slice(0, 7)); return [...livros.values()].filter((b) => fichas(b.t).some((w) => f.some((z) => z.length > 3 && w.startsWith(z)))).slice(0, 5); };
    const modelo = (tipo) => { const m = TEMA_NOVO[tipo]; return `<p class="nota">${esc(m.p)}</p>
      <h4>O que descobrir primeiro</h4><ul>${m.s.map((x) => `<li>${esc(x)}.</li>`).join("")}</ul>
      <h4>Um esqueleto para começar a escrever</h4><ol class="esqueleto">${m.e.map((x, i) => `<li><strong>${ESQUELETO_PARTES[i]}.</strong> ${esc(x)}</li>`).join("")}<li><strong>${ESQUELETO_PARTES[5]}.</strong> Retome em duas ou três frases o caminho feito e termine com um exemplo que seja seu.</li></ol>
      ${aulaDe(m)}`; };
    const novo = (v) => { const t = tipoDe(v), b = livrosPor(v); return `<div class="guias"><section class="ponto tema-novo"><div class="corpo"><h3>Para começar: ${esc(v)}</h3>
      <h4>1. Buscar materiais</h4><p>Procure primeiro um texto curto. Em inglês costuma aparecer mais: abra a Wikipédia, troque o idioma para English e copie o título para cá.</p>
      <div class="busca-ponto"><label for="tema-en">Nome do tema em inglês (opcional)</label><input type="text" id="tema-en" autocomplete="off"></div>
      <div id="tema-buscas">${prontas(v, "", 1)}</div>
      ${b.length ? `<p>Nos meus guias de estudo, estes livros têm palavras do seu tema no título:</p><ul>${b.map((x) => `<li>${livro(x)}</li>`).join("")}</ul>` : `<p>Os <a href="#guias">guias de estudo</a> trazem livros por assunto.</p>`}
      <h4>2. Escolher o tipo de tema</h4><p>O modelo muda conforme o ponto. Eu supus um tipo pelo que você escreveu; troque, se for o caso.</p>
      <div class="filtros" id="tema-tipo" role="group" aria-label="Tipo de tema">${Object.entries(TEMA_NOVO).map(([k, m]) => `<button type="button" data-tipo="${k}" aria-pressed="${k === t}">${esc(m.n)}</button>`).join("")}</div>
      <h4>3. Usar o modelo</h4><div id="tema-modelo">${modelo(t)}</div></div></section></div>`; };
    const q2 = $("#ponto-q"), res2 = $("#ponto-res"), st2 = $("#ponto-status");
    let alvo = ""; // o tema fora da lista, para as buscas
    const mostraPonto = () => {
      const v = q2.value.trim();
      if (v.length < 3) { res2.innerHTML = ""; st2.innerHTML = ""; return; }
      const { na, ps, falta } = acha(v), parte = falta.length && falta[0] !== v;
      const cartoes = (aberto) => `<div class="textos guias">${ps.map((p, i) => cartao(p, aberto && i === 0)).join("")}</div>`;
      if (na) {
        st2.innerHTML = `<strong>Está na lista.</strong> ${ps.length === 1 ? "O material pronto está abaixo." : `Encontrei ${ps.length} temas, do mais próximo ao mais distante. Clique em cada um para abrir.`}`;
        res2.innerHTML = cartoes(true);
      } else {
        alvo = falta.join(", ");
        st2.innerHTML = parte ? `<strong>Uma parte está na lista.</strong> O material pronto vem primeiro. Não reconheci “${esc(alvo)}”: para isso, há buscas e um modelo geral no fim.`
          : `<strong>“${esc(v)}” não está na lista.</strong> ${ps.length ? "Veja se um destes temas parecidos serve. Se não, logo depois há buscas e um modelo geral para começar o seu." : "Abaixo há buscas de materiais e um modelo geral para você começar. O modelo não é específico do seu tema."}`;
        res2.innerHTML = (ps.length ? `<h3>${parte ? "Temas da lista" : "Temas parecidos, com material pronto"}</h3>${cartoes(false)}` : "") + novo(alvo);
      }
    };
    res2.addEventListener("input", (e) => { if (e.target.id === "tema-en") $("#tema-buscas").innerHTML = prontas(alvo, e.target.value.trim(), 1); });
    res2.addEventListener("click", (e) => { const b = e.target.closest("[data-tipo]"); if (!b) return;
      b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); $("#tema-modelo").innerHTML = modelo(b.dataset.tipo); });
    $("#ponto-n").textContent = PONTOS.length;
    $("#ponto-todos").innerHTML = `<summary>Ver os ${PONTOS.length} temas da lista, por área</summary><div class="corpo">${PONTOS_AREAS.map((a) => `<h4>${esc(a)}</h4><div class="filtros">${PONTOS.filter((p) => COMPLETOS[p.t].a === a).map((p) => `<button type="button">${esc(p.t)}</button>`).join("")}</div>`).join("")}</div>`;
    const escolhe = (e) => { const b = e.target.closest("button"); if (!b) return; q2.value = b.textContent; mostraPonto(); $("#ponto-form").scrollIntoView({ block: "start" }); };
    $("#ponto-todos").addEventListener("click", escolhe);
    $("#ponto-lista").innerHTML = PONTOS.map((p) => `<option value="${esc(p.t)}"></option>`).join("");
    $("#ponto-sug").innerHTML = ["Multiplicadores de Lagrange", "Teoremas de Sylow", "Funcionais lineares e espaço dual", "Espaços de Sobolev"].map((t) => `<button type="button">${esc(t)}</button>`).join("");
    $("#ponto-sug").addEventListener("click", escolhe);
    q2.addEventListener("input", mostraPonto);
    $("#ponto-form").addEventListener("submit", (e) => { e.preventDefault(); mostraPonto(); });
  }

  // Navegação por #hash
  const VIEWS = ["inicio", "pesquisa", "trabalhos", "aulas", "orientacao", "trajetoria", "recomendacoes", "guias", "concursos", "sobre", "en"];
  function mostra(v, busca) {
    if (!busca) antes = v;
    document.querySelectorAll(".view").forEach((s) => (s.hidden = s.id !== "v-" + v));
    document.querySelectorAll(".abas a").forEach((a) => {
      if (a.getAttribute("href") === "#" + (v === "guias" ? "recomendacoes" : v === "concursos" ? "trabalhos" : v)) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  const rota = () => {
    const h = location.hash.slice(1);
    if (h === "projetos") { history.replaceState(null, "", "#trabalhos"); mostra("trabalhos"); irProjetos(); return; }
    // Endereço direto das dicas, para compartilhar: #vo-estudar, #vo-memorial, #vo-projeto, #vo-plano-aula e #vo-bancas
    if (VARIAVEIS_DICAS.some((g) => g.id === h)) { const d = document.getElementById(h); mostra("trabalhos"); d.open = true; setTimeout(() => d.scrollIntoView({ block: "start" }), 60); return; }
    if (h === "pontos") { mostra("concursos"); setTimeout(() => document.getElementById("pontos").scrollIntoView({ block: "start" }), 60); return; }
    const v = VIEWS.includes(h) ? h : "inicio";
    if (q.value) { q.value = ""; }
    mostra(v);
    window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", rota);
  document.querySelector(".abas").addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === location.hash) rota();
  });
  rota();
}
