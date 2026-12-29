// Coleta editais de concurso (efetivo) e de processo seletivo (substituto, temporário, visitante)
// para professor de matemática nas universidades (magistério superior) e nos institutos federais (EBTT), publicados na Seção 3 do Diário Oficial da União.
// Grava dados/concursos.json, que a página #concursos lê.
//
// Fonte: INLABS (inlabs.in.gov.br), o serviço da Imprensa Nacional feito para download automático do
// Diário Oficial em XML. A conta é gratuita; o acesso vem das variáveis INLABS_EMAIL e INLABS_SENHA.
// A busca de www.in.gov.br não serve: o robots.txt de lá não aceita robôs.
//
// Uso: node tools/coletar-concursos.js [--dias N] [--simular]
//   --dias N    relê os últimos N dias (o INLABS guarda 4 meses)
//   --simular   mostra o que acharia, sem gravar nada
//
// Se um arquivo não vier, o dia fica em "pendentes" e é tentado de novo na próxima coleta.
// Se o INLABS cair ou mudar de formato, o script termina com erro e não toca nos dados já gravados.
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");
const { INSTITUICOES } = require("./instituicoes.js");

const INLABS = "https://inlabs.in.gov.br/";
const DIAS_INICIAIS = 60;       // primeira coleta
const DIAS_TENTANDO = 10;       // por quanto tempo insiste num arquivo que o INLABS não entregou
const DIAS_SEM_PRAZO = 30;      // por quanto tempo fica na lista um edital cujo prazo não foi lido

// ---------- texto ----------
const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const ENT = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", ordm: "º", ordf: "ª", ndash: "–", mdash: "—" };
const semTags = (h) => String(h || "")
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
  .replace(/<\/t[dh]>/gi, " | ")
  .replace(/<\/(p|div|tr|h\d|li)>|<br\s*\/?>/gi, "\n")
  .replace(/<[^>]+>/g, "")
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
  .normalize("NFC")
  .replace(/[ \t\u00a0]+/g, " ").replace(/ *\n\s*/g, "\n").trim();

// Matérias de um ou mais XML do INLABS. Uma matéria longa vem em pedaços, com o mesmo idMateria.
function lerMaterias(xml) {
  const cdata = (x) => String(x || "").replace(/<!\[CDATA\[|\]\]>/g, "");
  const campo = (corpo, t) => semTags(cdata((new RegExp(`<${t}>([\\s\\S]*?)</${t}>`, "i").exec(corpo) || [])[1])).replace(/\s+/g, " ");
  const materias = new Map();
  for (const [, cabeca, corpo] of String(xml).matchAll(/<article\b((?:[^>"]|"[^"]*")*)>([\s\S]*?)<\/article>/g)) {
    const a = Object.fromEntries([...cabeca.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, semTags(v)]));
    const id = a.idMateria || a.id;
    const texto = semTags(cdata((/<Texto>([\s\S]*?)<\/Texto>/i.exec(corpo) || [])[1]));
    const antes = materias.get(id);
    if (antes) { antes.texto += "\n" + texto; continue; }
    materias.set(id, { id, titulo: campo(corpo, "Identifica") || campo(corpo, "Titulo") || a.artType || "Edital", orgao: a.artCategory || "", publicado: daPublicacao(a.pubDate), url: String(a.pdfPage || "").replace(/^http:/, "https:"), texto });
  }
  return [...materias.values()];
}

// ---------- datas ----------
const MESES = ["janeiro", "fevereiro", "marco", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const iso = (a, m, d) => {
  const x = new Date(Date.UTC(a, m - 1, d));
  return x.getUTCMonth() === m - 1 && x.getUTCDate() === +d ? x.toISOString().slice(0, 10) : null;
};
const somaDias = (s, n) => new Date(Date.parse(s + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const hojeBR = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
const daPublicacao = (s) => { const m = /(\d{2})\/(\d{2})\/(\d{4})/.exec(s || ""); return m ? iso(+m[3], +m[2], +m[1]) : null; };

const DATA = String.raw`(?:(\d{1,2})[/.](\d{1,2})[/.](\d{4}|\d{2})(?!\d)|(\d{1,2})[ºo°]?\s+de\s+(${MESES.join("|")})(?:\s+de)?\s+(\d{4}))`;
// Fim do período: uma data que vem depois de "a", "até", "ao dia", "às 23h59 de" ou de um travessão.
const FIM = new RegExp(String.raw`(?:\b(?:ate|a|ao|as|e)\b|[-–—])\s*(?:o\s+|as\s+)?(?:\d{1,2}\s*(?:h|:)\s*(?:\d{2})?\s*(?:min(?:utos)?|horas?|h)?\s*(?:\([^)]*\)\s*)?)?,?\s*(?:d[eo]\s+)?(?:dia\s+)?${DATA}`, "g");

// Último dia de inscrição, ou null se o texto não disser de forma clara.
function prazoDe(texto, publicado) {
  const t = norm(texto).replace(/\s+/g, " ");
  const max = somaDias(publicado, 240);
  for (const ins of t.matchAll(/inscric(?:ao|oes)/g)) {
    const janela = t.slice(ins.index, ins.index + 420);
    for (const m of janela.matchAll(FIM)) {
      if (/isenc|homologa|resultado|recurso|provas? (?:sera|serao|escrita)/.test(janela.slice(0, m.index))) break;
      const d = m[1] ? iso(+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[2], +m[1]) : iso(+m[6], MESES.indexOf(m[5]) + 1, +m[4]);
      if (d && d >= publicado && d <= max) return d;
    }
  }
  return null;
}

// ---------- classificação ----------
const NAO_ABRE = /resultado|homologa|convoca|extrato|contrato|aditivo|nomea|rescis|retifica|revoga|cancela|suspens|anula|licitac|pregao/;
// "Modelagem matemática" e afins são tópicos de prova, não área nem formação.
const MAT = /(?<!\b(?:modelagem|modelagens|linguagem|formulacao|notacao|logica|fisica|ferramenta|expressao) )\bmatematica\b/;
const FORMACAO = "(?:graduac|graduad|licenciat|bacharel|mestr|doutor|especializa|formac|titulac|diploma)";
// Matemática como área da vaga: "área: Matemática", "Departamento de Matemática", ou no início de uma célula de tabela.
const AREA = new RegExp(String.raw`(?:\b(?:area|disciplina|materia|setor|departamento|instituto|faculdade|curso|unidade)s?\b(?:(?!${FORMACAO})[^.;|]){0,90}|\|\s*(?:(?:educacao|ensino de|\d+[.) -]*)\s*)?)${MAT.source}(?!\s+ou\b|\s*(?:computacional\s+|aplicada\s+)?e\s+${FORMACAO})`);

function classificar(item, texto) {
  const titulo = norm(item.titulo);
  const t = norm(texto).replace(/\s+/g, " ");
  const abertura = t.slice(0, 700);
  if (!MAT.test(t)) return { fora: "sem matemática" };
  if (NAO_ABRE.test(titulo) || /torna(?:r)? publico (?:o|a) (?:resultado|homologacao|retificacao)|homologa(?:r)? o resultado|resultado (?:final|definitivo|preliminar|provisorio) d/.test(abertura)) return { fora: "não é abertura" };
  if (!/inscric(?:ao|oes)/.test(t)) return { fora: "sem inscrições" };
  if (!/\bprofessor|\bdocente|magisterio/.test(t)) return { fora: "não é para docente" };
  // Cabeçalho em maiúsculas depois do número do edital: "RETIFICAÇÃO DO EDITAL...", "HOMOLOGAÇÃO DO RESULTADO..."
  if (/RETIFICAÇÃO|HOMOLOGAÇÃO|RESULTADO FINAL|CONVOCAÇÃO|PRORROGAÇÃO DE VALIDADE/.test(texto.slice(0, 250))) return { fora: "não é abertura" };
  const superior = /magisterio superior/.test(t);
  const universidade = /universidade|ensino superior/.test(norm(item.orgao));
  const ebtt = !universidade && !superior && /instituto federal|centro federal|colegio pedro/.test(norm(item.orgao));
  if (!universidade && !superior && !ebtt) return { fora: "não é instituição federal de ensino" };
  if (/tecnico[- ]administrativ/.test(abertura) && !superior) return { fora: "técnico-administrativo" };

  if (/vestibular|\bsisu\b|processo seletivo (?:para|de) (?:ingresso|estudantes|discentes)|lingua portuguesa \|.{0,60}\| matematica \|/.test(t) && !superior) return { fora: "seleção de estudantes" };
  if (/colegio de aplicacao/.test(norm(trechoDe(texto)))) return { fora: "colégio de aplicação" };

  const temporario = /processo seletivo|selecao simplificada|substitut|temporari|visitante/;
  const tipo = temporario.test(titulo) ? "selecao"
    : /concurso publico/.test(titulo) ? "concurso"
    : temporario.test(abertura) || /8\.?745/.test(abertura) ? "selecao"
    : /concurso publico/.test(t) ? "concurso" : "selecao";

  // "area": Matemática é a área da vaga. "formacao": aparece só entre as formações aceitas.
  const area = AREA.test(t);
  return { tipo, aderencia: area ? "area" : "formacao", ...(ebtt ? { ebtt } : {}) };
}

// Um pedaço do edital em torno da palavra "Matemática", para quem lê julgar a vaga.
function trechoDe(texto) {
  const plano = texto.replace(/\s*\n\s*/g, " ").replace(/(\s*\|\s*)+/g, " | ");
  // Sem acentos, letra a letra, para que as posições continuem valendo no texto original.
  const chave = [...plano].map((c) => { const n = norm(c); return n.length === c.length ? n : c; }).join("");
  const naArea = AREA.exec(chave);
  const i = naArea ? naArea.index + naArea[0].lastIndexOf("matematica") : chave.search(MAT);
  if (i < 0) return "";
  let a = Math.max(0, i - 150), b = Math.min(plano.length, i + 210);
  if (a) a = plano.indexOf(" ", a) + 1;
  if (b < plano.length) b = plano.lastIndexOf(" ", b);
  return (a ? "… " : "") + plano.slice(a, b).trim() + (b < plano.length ? " …" : "");
}

const instituicaoDe = (orgao) => {
  const partes = String(orgao || "").split("/").map((s) => s.trim()).filter(Boolean);
  const nome = partes.find((p) => /universidade|instituto federal|centro federal|colegio/i.test(p)) || partes[1] || partes[0] || "";
  const n = norm(nome);
  const achada = INSTITUICOES.filter(([x]) => n.includes(norm(x))).sort((x, y) => y[0].length - x[0].length)[0];
  return achada ? { inst: achada[0], sigla: achada[1], uf: achada[2] } : { inst: nome.replace(/^(Instituto Federal) de Educação, Ciência e Tecnologia/i, "$1"), sigla: "", uf: "" };
};

const numerosDe = (s) => [...norm(s).matchAll(/edital[^.;]{0,60}?n?[.º°o]*\s*(\d{1,4})\s*[/-]\s*(20\d{2})/g)].map((m) => `${+m[1]}/${m[2]}`);
function numeroDoEdital(titulo, publicado) {
  const direto = numerosDe(titulo)[0];
  if (direto) return direto;
  const m = /edital[^\d]{0,40}(\d{1,4})\b/.exec(norm(titulo));
  return m ? `${+m[1]}/${(/\b(20\d{2})\b/.exec(titulo) || [, publicado.slice(0, 4)])[1]}` : null;
}

// ---------- INLABS ----------
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
async function pedir(url, opcoes) {
  let erro;
  for (let k = 0; k < 4; k++) {
    await dormir(k ? 5000 * 3 ** (k - 1) : 1000);
    try {
      const r = await fetch(url, { ...opcoes, signal: AbortSignal.timeout(180000) });
      if (r.status < 500) return r;
      erro = new Error(`HTTP ${r.status}`);
    } catch (e) { erro = new Error(e.cause?.code || e.message); }
  }
  throw new Error(`o INLABS não respondeu (${erro.message})`);
}

async function entrar() {
  const { INLABS_EMAIL: email, INLABS_SENHA: password } = process.env;
  if (!email || !password) throw new Error("faltam INLABS_EMAIL e INLABS_SENHA");
  const r = await pedir(INLABS + "logar.php", { method: "POST", redirect: "manual", body: new URLSearchParams({ email, password }) });
  const c = r.headers.getSetCookie().map((x) => x.split(";")[0]).find((x) => x.startsWith("inlabs_session_cookie="));
  if (!c) throw new Error("o INLABS recusou o login: confira INLABS_EMAIL e INLABS_SENHA");
  return c;
}

const comSessao = (cookie) => ({ headers: { Cookie: cookie, origem: "736372697074" } });

// Arquivos da Seção 3 num dia: DO3 e, se houver, a edição extra DO3E.
async function listarEdicoes(cookie, dia) {
  const r = await pedir(`${INLABS}index.php?p=${dia}`, comSessao(cookie));
  if (r.status === 404) return [];
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return arquivosDoDia(await r.text(), dia);
}
const arquivosDoDia = (html, dia) => [...new Set([...html.matchAll(/(\d{4}-\d\d-\d\d)-DO3E?\.zip/g)].filter((m) => m[1] === dia).map((m) => m[0]))];

async function baixarEdicao(cookie, dia, nome) {
  const r = await pedir(`${INLABS}index.php?p=${dia}&dl=${nome}`, comSessao(cookie));
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const zip = Buffer.from(await r.arrayBuffer());
  if (zip.subarray(0, 2).toString() !== "PK") throw new Error("a resposta não é um zip")
  const arq = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "dou-")), "edicao.zip");
  fs.writeFileSync(arq, zip);
  try { return execFileSync("unzip", ["-p", arq, "*.xml"], { encoding: "utf8", maxBuffer: 2 ** 30 }); }
  finally { fs.rmSync(path.dirname(arq), { recursive: true, force: true }); }
}

// ---------- principal ----------
// Junta as matérias novas aos itens que já estavam na lista.
function processar(materias, anteriores, hoje) {
  const itens = new Map(anteriores.map((i) => [i.id, i]));
  const conta = {}, fora = [], prorrogacoes = [];
  for (const m of materias) {
    const inst = instituicaoDe(m.orgao);
    const abertura = m.titulo + ". " + m.texto.slice(0, 1500);
    if (/prorroga/.test(norm(abertura))) prorrogacoes.push({ id: m.id, inst: inst.inst, url: m.url, publicado: m.publicado, nums: numerosDe(abertura), prazo: prazoDe(m.texto, m.publicado) });
    const c = classificar(m, m.texto);
    if (c.fora) { conta[c.fora] = (conta[c.fora] || 0) + 1; if (c.fora !== "sem matemática") fora.push(`[${c.fora}] ${inst.sigla || inst.inst} · ${m.titulo.slice(0, 90)}: ${m.texto.replace(/\s+/g, " ").slice(0, 260)}`); continue; }
    itens.set(m.id, { id: m.id, ...c, ...inst, titulo: m.titulo, numero: numeroDoEdital(m.titulo, m.publicado), publicado: m.publicado, prazo: prazoDe(m.texto, m.publicado), trecho: trechoDe(m.texto), url: m.url });
  }
  // Prorrogação: vale para o edital de mesmo número na mesma instituição.
  for (const p of prorrogacoes) for (const i of itens.values()) {
    if (p.prazo && i.numero && i.inst === p.inst && p.nums.includes(i.numero) && p.publicado >= i.publicado && (!i.prazo || p.prazo > i.prazo) && i.id !== p.id) Object.assign(i, { prazo: p.prazo, prorrogado: p.url });
  }
  const lista = [...itens.values()]
    .filter((i) => (i.prazo ? i.prazo >= somaDias(hoje, -15) : i.publicado >= somaDias(hoje, -DIAS_SEM_PRAZO))) // 15 dias de folga: pode sair prorrogação
    .sort((a, b) => (a.prazo || "9999").localeCompare(b.prazo || "9999") || b.publicado.localeCompare(a.publicado) || a.id.localeCompare(b.id));
  return { lista, conta, fora };
}

async function main() {
  const arg = process.argv.slice(2);
  const simular = arg.includes("--simular");
  const dias = arg.includes("--dias") ? Number(arg[arg.indexOf("--dias") + 1]) : 0;
  if (arg.includes("--dias") && !(dias > 0 && dias <= 120)) throw new Error("--dias pede um número de 1 a 120");

  const arquivo = path.join(__dirname, "..", "dados", "concursos.json");
  const antes = JSON.parse(fs.readFileSync(arquivo, "utf8"));
  const hoje = hojeBR();
  // Volta alguns dias além da última coleta, para não perder edição extra nem dia de falha.
  const de = dias ? somaDias(hoje, -dias) : antes.atualizado ? somaDias(antes.atualizado, -4) : somaDias(hoje, -DIAS_INICIAIS);

  console.log(`Diário Oficial da União, Seção 3, de ${de} a ${hoje}`);
  const cookie = await entrar();
  const materias = [], falhas = [];
  let edicoes = 0;
  const porLer = new Set((antes.pendentes || []).filter((d) => d < de && d >= somaDias(hoje, -DIAS_TENTANDO)));
  for (let dia = de; dia <= hoje; dia = somaDias(dia, 1)) porLer.add(dia);
  for (const dia of porLer) {
    let nomes = [];
    try { nomes = await listarEdicoes(cookie, dia); } catch (e) { falhas.push(dia); console.warn(`  ${dia}: ${e.message}`); continue; }
    for (const nome of nomes) {
      let xml;
      try { xml = await baixarEdicao(cookie, dia, nome); } catch (e) { falhas.push(dia); console.warn(`  ${nome}: ${e.message}`); continue; }
      const l = lerMaterias(xml).filter((m) => m.publicado && m.url);
      if (!l.length) throw new Error(`o XML de ${nome} mudou de formato: nenhuma matéria lida`);
      console.log(`  ${nome}: ${l.length} matérias`);
      edicoes++;
      materias.push(...l);
    }
  }
  if (!edicoes) throw new Error(`nenhuma edição lida entre ${de} e ${hoje}`);
  if (falhas.length > edicoes) throw new Error(`${falhas.length} arquivos falharam e só ${edicoes} foram lidos; nada foi gravado`);

  const { lista, conta, fora } = processar(materias, antes.itens, hoje);
  const abertos = lista.filter((i) => !i.prazo || i.prazo >= hoje);
  console.log(`${materias.length} matérias lidas. Descartadas:`, conta);
  console.log(`${abertos.length} editais em aberto`);
  if (simular) { for (const i of abertos) console.log(`- [${i.tipo}/${i.aderencia}${i.ebtt ? "/ebtt" : ""}] ${i.sigla || i.inst} · ${i.titulo.slice(0, 90)} · prazo ${i.prazo || "?"}\n    ${i.trecho}\n    ${i.url}`); console.log("\nDescartadas que citam matemática:"); for (const f of fora) console.log("- " + f); return; }
  fs.writeFileSync(arquivo, JSON.stringify({ atualizado: hoje, pendentes: [...new Set(falhas)], itens: lista }, null, 1) + "\n");
}

module.exports = { arquivosDoDia, prazoDe, classificar, trechoDe, lerMaterias, processar, instituicaoDe, numeroDoEdital, numerosDe };
if (require.main === module) main().catch((e) => { console.error("ERRO: " + e.message); process.exit(1); });
