// Gera feed.xml (RSS 2.0) com todas as atualizações da página:
// - cada mudança publicada no site (histórico do git na branch main),
// - os textos de divulgação do LEMMA (data em que entraram no site),
// - os concursos e seleções em aberto da página #concursos (dados/*.json),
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
for (const f of ["assets/data.js", "assets/textos.js"]) {
  vm.runInContext(fs.readFileSync(path.join(raiz, f), "utf8").replace(/^const (\w+)/gm, "this.$1"), ctx);
}
const SITE = "https://willianvelasco.com.br/";
const REPO = "https://github.com/willggv/willggv.github.io";
// Mudanças anteriores ao site novo (o mapa antigo) não entram no feed.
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

const itens = [];
const item = ({ titulo, link, guid, data, categoria, desc }) => itens.push({
  data,
  xml: `  <item>
    <title>${esc(titulo)}</title>
    <link>${esc(/^https?:/.test(link) ? link : SITE + link)}</link>
    <guid isPermaLink="false">${esc(guid)}</guid>
    <pubDate>${data.toUTCString()}</pubDate>
    <category>${esc(categoria)}</category>
    <description>${desc}</description>
  </item>`,
});

// 1. Atualizações do site: um item por mudança publicada na main (PRs mergeados e commits diretos).
// Num commit de merge, o título do PR é a primeira linha do corpo da mensagem.
const SEP = "\x1f", FIM = "\x1e";
git("log", "--first-parent", `--format=%H${SEP}%aI${SEP}%s${SEP}%b${FIM}`, "HEAD")
  .split(FIM).map((l) => l.trim()).filter(Boolean)
  .map((l) => l.split(SEP))
  .filter(([, d, s]) => new Date(d) >= INICIO_SITE && !/^Atualiza (feed\.xml|concursos)$/.test(s))
  .forEach(([h, d, s, corpo]) => {
    const merge = s.match(/^Merge pull request #(\d+) from /);
    const pr = merge || s.match(/\(#(\d+)\)\s*$/) || s.match(/\(PR #(\d+)\)\s*$/);
    // PR que só acrescenta editais: eles já têm itens próprios.
    if (merge) {
      const arqs = git("diff", "--name-only", `${h}^1`, h).split("\n").filter(Boolean);
      if (arqs.length && arqs.every((a) => a.startsWith("dados/"))) return;
    }
    const titulo = ((merge && corpo.trim().split("\n")[0]) || s).replace(/\s*\((PR )?#\d+\)\s*$/, "");
    const link = pr ? `${REPO}/pull/${pr[1]}` : `${REPO}/commit/${h}`;
    item({ titulo: `Site: ${titulo}`, link: SITE, guid: `wv-site-${h.slice(0, 12)}`, data: new Date(d), categoria: "Atualizações do site",
      desc: esc(`${titulo}. Detalhes da mudança: ${link}`) });
  });

// 2. Textos do LEMMA, com a data em que cada um entrou no site.
const agora = new Date();
(ctx.TEXTOS || []).forEach((t) => {
  const d = git("log", "--reverse", "--format=%aI", "-S", t.titulo, "--", "assets/textos.js").split("\n").find(Boolean);
  item({ titulo: `LEMMA (${t.serie}): ${t.titulo}`, link: "#trabalhos", guid: `wv-lemma-${slug(t.titulo)}`, data: d ? new Date(d) : agora,
    categoria: "Textos de divulgação (LEMMA)", desc: cdata(t.html) });
});

// 3. Concursos e seleções em aberto, com a data em que cada um entrou no site (mesma regra de validade da página).
// Uma prorrogação vira um item novo, para que os leitores de RSS avisem do novo prazo.
const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(agora);
const br = (s) => s.split("-").reverse().join("/");
const entrou = (campo, valor, arq) => git("log", "--reverse", "--format=%aI", "-S", `"${campo}": ${JSON.stringify(valor)}`, "--", arq).split("\n").find(Boolean);
for (const arq of ["dados/concursos.json", "dados/concursos-manuais.json"]) {
  const lido = JSON.parse(fs.readFileSync(path.join(raiz, arq), "utf8"));
  (Array.isArray(lido) ? lido : lido.itens)
    .filter((i) => (i.prazo ? i.prazo >= hoje : Date.parse(hoje) - Date.parse(i.publicado) <= 30 * 864e5))
    .forEach((i) => {
      const d = i.prorrogado ? entrou("prorrogado", i.prorrogado, arq) : i.id ? entrou("id", i.id, arq) : entrou("url", i.url, arq);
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
        data: new Date(d || `${i.publicado}T12:00:00-03:00`), categoria: "Concursos e seleções",
        desc: cdata(linhas.filter(Boolean).map((l) => `<p>${l}</p>`).join("")),
      });
    });
}

// 4. Todos os trabalhos (sem limite), datados pelo ano.
ctx.TRABALHOS.filter((t) => t.ano).forEach((t) => {
  const link = (t.links || [])[0]?.[1] || "#trabalhos";
  const resumo = t.resumo || (ctx.RESUMOS || {})[t.titulo] || "";
  const desc = [t.com, t.onde].filter(Boolean).join(" · ") + (resumo ? "\n\n" + resumo : "");
  item({ titulo: `${TIPO[t.tipo] || t.tipo}: ${t.titulo}`, link, guid: `wv-${t.tipo}-${t.ano}-${slug(t.titulo).slice(0, 60)}`,
    data: new Date(Date.UTC(t.ano, 0, 1, 12)), categoria: TIPO[t.tipo] || t.tipo, desc: esc(desc) });
});

itens.sort((a, b) => b.data - a.data);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Willian Velasco: novidades e textos</title>
  <link>${SITE}</link>
  <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
  <description>Todas as atualizações da página de Willian Velasco (UTFPR): mudanças no site, textos de divulgação escritos para o LEMMA, concursos e seleções em matemática, artigos, palestras, minicursos e bancas.</description>
  <language>pt-BR</language>
  <lastBuildDate>${(itens[0]?.data || agora).toUTCString()}</lastBuildDate>
${itens.map((i) => i.xml).join("\n")}
</channel>
</rss>
`;
fs.writeFileSync(path.join(raiz, "feed.xml"), xml);
const n = (c) => itens.filter((i) => i.xml.includes(`<category>${c}`)).length;
const [site, textos, conc] = ["Atualizações do site", "Textos de divulgação", "Concursos e seleções"].map(n);
console.log(`feed.xml: ${itens.length} itens (${site} atualizações do site, ${textos} textos, ${conc} concursos, ${itens.length - site - textos - conc} trabalhos)`);
