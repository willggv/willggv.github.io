// Gera feed.xml (RSS 2.0) com o conteúdo da página. Commits e PRs não entram, nem com título nem com link:
// do histórico do git sai só a data em que cada conteúdo entrou no site.
// - os textos de divulgação do LEMMA (data em que entraram no site),
// - os concursos e seleções em aberto da página #concursos (dados/*.json),
// - as disciplinas, com os materiais, e os guias (estudo, orientação, concursos),
// - todos os trabalhos de assets/data.js (artigos, palestras, minicursos, bancas...).
// Uso: node tools/gerar-feed.js   (o GitHub roda sozinho a cada mudança no site e a cada coleta de concursos)
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const { createHash } = require("crypto");
const { execFileSync } = require("child_process");
const raiz = path.join(__dirname, "..");
const ctx = {};
vm.createContext(ctx);
for (const f of ["assets/data.js", "assets/textos.js", "assets/estudo.js", "assets/guias.js"]) {
  vm.runInContext(fs.readFileSync(path.join(raiz, f), "utf8").replace(/^const (\w+)/gm, "this.$1"), ctx);
}
const SITE = "https://willianvelasco.com.br/";
// Trabalhos que já estavam no site nesta data são datados pelo ano; os acrescentados depois, pelo dia em que entraram.
const INICIO_SITE = new Date("2026-12-12T00:00:00-03:00");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cdata = (s) => `<![CDATA[${String(s).replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const TIPO = { artigo: "Artigo", palestra: "Palestra", minicurso: "Minicurso", seminario: "Seminário", livro: "Livro", tese: "Tese", posdoc: "Pós-doutorado", banca: "Banca" };
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const git = (...args) => {
  try {
    return execFileSync("git", args, { cwd: raiz, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return "";
  }
};

// Data do primeiro commit em que o trecho aparece nos arquivos.
const entrou = (trecho, ...arqs) => {
  const d = git("log", "--reverse", "--format=%aI", "-S", trecho, "--", ...arqs).split("\n").find(Boolean);
  return d && new Date(d);
};
const agora = new Date();

const itens = [];
const item = ({ titulo, link, guid, data, categoria, desc }) => itens.push({
  data, categoria,
  xml: `  <item>
    <title>${esc(titulo)}</title>
    <link>${esc(/^https?:/.test(link) ? link : SITE + link)}</link>
    <guid isPermaLink="false">${esc(guid)}</guid>
    <pubDate>${data.toUTCString()}</pubDate>
    <category>${esc(categoria)}</category>
    <description>${desc}</description>
  </item>`,
});

// 1. Textos do LEMMA, com a data em que cada um entrou no site.
(ctx.TEXTOS || []).forEach((t) => {
  const d = entrou(t.titulo, "assets/textos.js");
  item({ titulo: `LEMMA (${t.serie}): ${t.titulo}`, link: "#trabalhos", guid: `wv-lemma-${slug(t.titulo)}`, data: d || agora,
    categoria: "Textos de divulgação (LEMMA)", desc: cdata(t.html) });
});

// 2. Concursos e seleções em aberto, com a data em que cada um entrou no site (mesma regra de validade da página).
// Uma prorrogação vira um item novo, para que os leitores de RSS avisem do novo prazo.
const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(agora);
const br = (s) => s.split("-").reverse().join("/");
for (const arq of ["dados/concursos.json", "dados/concursos-manuais.json"]) {
  const lido = JSON.parse(fs.readFileSync(path.join(raiz, arq), "utf8"));
  (Array.isArray(lido) ? lido : lido.itens)
    .filter((i) => (i.prazo ? i.prazo >= hoje : Date.parse(hoje) - Date.parse(i.publicado) <= 30 * 864e5))
    .forEach((i) => {
      const [campo, valor] = i.prorrogado ? ["prorrogado", i.prorrogado] : i.id ? ["id", i.id] : ["url", i.url];
      const d = entrou(`"${campo}": ${JSON.stringify(valor)}`, arq);
      const onde = i.sigla ? `${i.inst} (${[i.sigla, i.uf].filter(Boolean).join(", ")})` : i.inst;
      const prazo = !i.prazo ? "Prazo não identificado: veja o edital" : i.inicio ? `Inscrições de ${br(i.inicio)} a ${br(i.prazo)}` : `Inscrições até ${br(i.prazo)}`;
      const linhas = [
        esc(i.titulo),
        esc(`${prazo}. Publicado em ${br(i.publicado)}.`),
        [i.ebtt && "Magistério EBTT (institutos federais).", i.aderencia === "formacao" && "Matemática aparece entre as formações aceitas."].filter(Boolean).join(" "),
        i.trecho && `Trecho do edital: ${esc(i.trecho)}`,
        [i.prorrogado && `<a href="${esc(i.prorrogado)}">Prorrogação</a>`, `<a href="${SITE}#concursos">Todos os editais em aberto</a>`].filter(Boolean).join(" · "),
      ];
      item({
        titulo: `${i.prorrogado ? "Prazo prorrogado: " : ""}${i.tipo === "concurso" ? "Concurso" : "Processo seletivo"}: ${onde}${i.prazo ? `, inscrições até ${br(i.prazo)}` : ""}`,
        link: i.url || "#concursos",
        guid: `wv-concurso-${i.id || createHash("sha1").update(i.url || i.titulo).digest("hex").slice(0, 12)}${i.prorrogado ? `-${i.prazo}` : ""}`,
        data: d || new Date(`${i.publicado}T12:00:00-03:00`), categoria: "Concursos e seleções",
        desc: cdata(linhas.filter(Boolean).map((l) => `<p>${l}</p>`).join("")),
      });
    });
}

// 3. Disciplinas, com os materiais. Um material novo muda o guid, e a disciplina volta a aparecer como novidade.
const abs = (u) => (/^https?:/.test(u) ? u : SITE + u);
const sha = (s) => createHash("sha1").update(s).digest("hex").slice(0, 12);
ctx.AULAS.forEach((a) => {
  const mats = [["Site interativo", a.site], ["Notas de aula", a.notas], ["Vídeos", a.videos], a.extra || [], ...(a.materiais || [])].filter(([, u]) => u);
  const datas = [a.nome, ...mats.map(([, u]) => u)].map((x) => entrou(JSON.stringify(x), "assets/data.js")).filter(Boolean);
  item({ titulo: `Disciplina: ${a.nome}`, link: "#aulas", guid: `wv-aula-${slug(a.nome)}-${sha(mats.map(([, u]) => u).join("|"))}`,
    data: datas.length ? new Date(Math.max(...datas)) : agora, categoria: "Disciplinas",
    desc: cdata(`<p>${esc(a.vezes)}</p>` + (mats.length ? `<ul>${mats.map(([r, u]) => `<li><a href="${esc(abs(u))}">${esc(r)}</a></li>`).join("")}</ul>` : "")) });
});

// 4. Guias: livros por assunto, orientação, estudo e concursos.
const guia = (titulo, link, desc, arq, chave = titulo) => item({ titulo: `Guia: ${titulo}`, link, guid: `wv-guia-${slug(titulo)}`,
  data: entrou(JSON.stringify(chave), arq) || agora, categoria: "Guias", desc });
ctx.GUIAS_ESTUDO.forEach((g) => guia(`livros por assunto, ${g.t}`, "#guias",
  cdata(`<p>Antes: ${esc(g.pre)}</p><ul>${g.ets.map(([n, l]) => `<li>${esc(n)}: ${l.map((o) => esc(o.t)).join("; ")}</li>`).join("")}</ul>`), "assets/estudo.js", g.t));
const inicio = (html) => cdata((html.match(/<p>[\s\S]*?<\/p>/) || [""])[0]);
[[ctx.GUIAS_ORIENT, () => "#orientacao"], [ctx.GUIAS_AULAS, () => "#aulas"], [ctx.VARIAVEIS_DICAS, (g) => "#" + g.id]]
  .forEach(([lista, link]) => lista.forEach((g) => guia(g.titulo, link(g), inicio(g.html), "assets/guias.js")));

// 5. Todos os trabalhos (sem limite).
ctx.TRABALHOS.filter((t) => t.ano).forEach((t) => {
  const link = (t.links || [])[0]?.[1] || "#trabalhos";
  const resumo = t.resumo || (ctx.RESUMOS || {})[t.titulo] || "";
  const d = entrou(t.titulo, "assets/data.js");
  const desc = [t.com, t.onde].filter(Boolean).join(" · ") + (resumo ? "\n\n" + resumo : "");
  item({ titulo: `${TIPO[t.tipo] || t.tipo}: ${t.titulo}`, link, guid: `wv-${t.tipo}-${t.ano}-${slug(t.titulo).slice(0, 60)}`,
    data: d >= INICIO_SITE ? d : new Date(Date.UTC(t.ano, 0, 1, 12)), categoria: TIPO[t.tipo] || t.tipo, desc: esc(desc) });
});

itens.sort((a, b) => b.data - a.data);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Willian Velasco: novidades e textos</title>
  <link>${SITE}</link>
  <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
  <description>Novidades da página de Willian Velasco (UTFPR): textos de divulgação escritos para o LEMMA, concursos e seleções em matemática, artigos, palestras, minicursos, bancas, disciplinas e guias.</description>
  <language>pt-BR</language>
  <lastBuildDate>${(itens[0]?.data || agora).toUTCString()}</lastBuildDate>
${itens.map((i) => i.xml).join("\n")}
</channel>
</rss>
`;
fs.writeFileSync(path.join(raiz, "feed.xml"), xml);
const conta = {};
for (const i of itens) conta[i.categoria] = (conta[i.categoria] || 0) + 1;
console.log(`feed.xml: ${itens.length} itens`, conta);
