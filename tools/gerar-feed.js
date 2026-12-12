// Gera feed.xml (RSS 2.0) a partir de assets/data.js e assets/textos.js.
// Uso: node tools/gerar-feed.js   (o GitHub roda sozinho a cada mudança no site)
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const raiz = path.join(__dirname, "..");
const ctx = {};
vm.createContext(ctx);
for (const f of ["assets/data.js", "assets/textos.js"]) {
  vm.runInContext(fs.readFileSync(path.join(raiz, f), "utf8").replace(/^const (\w+)/gm, "this.$1"), ctx);
}
const SITE = "https://willianvelasco.com.br/";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cdata = (s) => `<![CDATA[${String(s).replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const TIPO = { artigo: "Artigo", palestra: "Palestra", minicurso: "Minicurso", seminario: "Seminário", livro: "Livro", tese: "Tese", posdoc: "Pós-doutorado", banca: "Banca" };
const rfc = (ano) => new Date(Date.UTC(ano, 0, 1, 12)).toUTCString();
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const novidades = ctx.TRABALHOS.filter((t) => t.ano && t.tipo !== "banca")
  .sort((a, b) => b.ano - a.ano).slice(0, 40)
  .map((t) => {
    const link = (t.links || [])[0]?.[1] || SITE + "#trabalhos";
    const resumo = t.resumo || (ctx.RESUMOS || {})[t.titulo] || "";
    const desc = [t.com, t.onde].filter(Boolean).join(" · ") + (resumo ? "\n\n" + resumo : "");
    return `  <item>
    <title>${esc(`${TIPO[t.tipo] || t.tipo}: ${t.titulo}`)}</title>
    <link>${esc(/^https?:/.test(link) ? link : SITE + link)}</link>
    <guid isPermaLink="false">wv-${t.tipo}-${t.ano}-${slug(t.titulo).slice(0, 60)}</guid>
    <pubDate>${rfc(t.ano)}</pubDate>
    <category>${esc(TIPO[t.tipo] || t.tipo)}</category>
    <description>${esc(desc)}</description>
  </item>`;
  });

const textos = (ctx.TEXTOS || []).map((t) => `  <item>
    <title>${esc(`LEMMA (${t.serie}): ${t.titulo}`)}</title>
    <link>${SITE}#trabalhos</link>
    <guid isPermaLink="false">wv-lemma-${slug(t.titulo)}</guid>
    <category>Textos de divulgação (LEMMA)</category>
    <description>${cdata(t.html)}</description>
  </item>`);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Willian Velasco: novidades e textos</title>
  <link>${SITE}</link>
  <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
  <description>Artigos, palestras e minicursos de Willian Velasco (UTFPR), e os textos de divulgação escritos para o LEMMA.</description>
  <language>pt-BR</language>
${[...textos, ...novidades].join("\n")}
</channel>
</rss>
`;
fs.writeFileSync(path.join(raiz, "feed.xml"), xml);
console.log(`feed.xml: ${textos.length} textos, ${novidades.length} novidades`);
