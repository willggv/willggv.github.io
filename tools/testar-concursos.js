// Testes do coletor de concursos, sem rede: node tools/testar-concursos.js
const assert = require("assert");
const c = require("./coletar-concursos.js");

const P = "2026-12-28";
const prazos = [
  ["As inscrições estarão abertas de 05/01/2027 a 20/01/2027.", "2027-01-20"],
  ["Período de inscrição: 5 a 20 de janeiro de 2027", "2027-01-20"],
  ["Inscrições das 8h do dia 04/01/2027 às 23h59min do dia 15/01/2027, no site", "2027-01-15"],
  ["As inscrições serão recebidas até às 18:00 horas do dia 1º de fevereiro de 2027", "2027-02-01"],
  ["PERÍODO DE INSCRIÇÃO | 11/01/27 - 22/01/27 |", "2027-01-22"],
  ["Inscrições: de 04 de janeiro de 2027 até o dia 03 de fevereiro de 2027", "2027-02-03"],
  ["As inscrições serão a partir de 05/01/2027, por 30 dias.", null],
  ["Inscrições pelo site. O pedido de isenção vai de 04/01/2027 a 06/01/2027.", null],
  ["Isenção de 04/01/2027 a 06/01/2027. Inscrições de 04/01/2027 a 30/01/2027.", "2027-01-30"],
  ["Inscrições de 01/01/2020 a 10/01/2020", null],
  ["Inscrições de 30/01/2027 a 31/02/2027", null],
];
for (const [t, d] of prazos) assert.strictEqual(c.prazoDe(t, P), d, t);

const cl = (titulo, orgao, texto) => { const r = c.classificar({ titulo, orgao }, texto); return r.fora ? "fora" : `${r.tipo}/${r.aderencia}${r.ebtt ? "/ebtt" : ""}`; };
const UF = "Ministério da Educação/Universidade Federal do Paraná", IF = "Ministério da Educação/Instituto Federal do Paraná";
assert.strictEqual(cl("EDITAL Nº 5/2026 - PROCESSO SELETIVO SIMPLIFICADO", UF, "Contratação de professor substituto. Área de conhecimento: Matemática. Inscrições de 1 a 5"), "selecao/area");
assert.strictEqual(cl("EDITAL Nº 9/2026 - CONCURSO PÚBLICO", UF, "Professor do magistério superior. Área: Computação. Formação: graduação em Física. Mestrado em Matemática. Inscrições"), "concurso/formacao");
assert.strictEqual(cl("EDITAL DE HOMOLOGAÇÃO", UF, "Resultado, professor, área Matemática, inscrições"), "fora");
assert.strictEqual(cl("EDITAL Nº 1/2026", IF, "Professor EBTT, área Matemática, inscrições, processo seletivo"), "selecao/area/ebtt");
assert.strictEqual(cl("EDITAL Nº 2/2026", IF, "EDITAL Nº 2/2026 RETIFICAÇÃO DO EDITAL Nº 1/2026. Professor EBTT, área Matemática, inscrições"), "fora");
assert.strictEqual(cl("EDITAL Nº 3/2026", IF, "Concurso público para técnico-administrativo em educação. Inscrições. Matemática. Professor"), "fora");
assert.strictEqual(cl("EDITAL Nº 1/2026", "Estado do Ceará/Prefeitura de X", "Professor, área Matemática, inscrições, processo seletivo"), "fora");
assert.strictEqual(c.instituicaoDe("Ministério da Educação/Instituto Federal de Educação, Ciência e Tecnologia do Paraná").inst, "Instituto Federal do Paraná");
assert.strictEqual(cl("EDITAL Nº 1/2026 - CONCURSO PÚBLICO", UF, "Professor do magistério superior, área História. Inscrições"), "fora");

assert.strictEqual(cl("EDITAL Nº 1/2026", UF, "Processo seletivo, professor substituto. Área | Titulação | Linguagens de Programação | Especialização em Computação, Matemática ou afins | inscrições"), "selecao/formacao");
assert.strictEqual(cl("EDITAL Nº 1/2026", UF, "Concurso público, professor do magistério superior, Engenharia Elétrica. Inscrições. Modelagem matemática de sistemas"), "fora");
assert.strictEqual(cl("EDITAL Nº 1/2026", UF, "Processo seletivo. Docentes. Inscrições. Língua Portuguesa | 05 | 01 | 05 | Matemática | 05"), "fora");
assert.strictEqual(cl("EDITAL Nº 1/2026", UF, "Professor substituto, inscrições. | 23 - Matemática/Ensino de Matemática (Proc. 1) | 1 | 40h"), "selecao/area");
assert.strictEqual(cl("EDITAL Nº 1/2026", UF, "Torna público o resultado final do processo seletivo para professor, inscrições, Matemática"), "fora");
assert.strictEqual(cl("EDITAL Nº 104", UF, "Inscrições para Professor do Magistério Federal Substituto, nas áreas/subáreas de Engenharias II e III, e Matemática, nos termos do Edital"), "selecao/area");
assert.strictEqual(cl("EDITAL Nº 207", UF, "Concurso público, professor do magistério superior, inscrições. Doutor em Computação e | Matemática Computacional E Graduação em Estatística."), "concurso/formacao");
assert.deepStrictEqual(c.instituicaoDe("Ministério da Educação/Universidade Federal do Rio Grande do Sul/Pró-Reitoria"), { inst: "Universidade Federal do Rio Grande do Sul", sigla: "UFRGS", uf: "RS" });
assert.strictEqual(c.instituicaoDe("Ministério da Educação/Universidade Tecnológica Federal do Paraná").sigla, "UTFPR");
assert.strictEqual(c.numeroDoEdital("EDITAL Nº 045/2026 - PROGEPE", P), "45/2026");
assert.strictEqual(c.numeroDoEdital("EDITAL Nº 45, DE 20 DE DEZEMBRO DE 2026", P), "45/2026");
assert.deepStrictEqual(c.numerosDe("prorroga as inscrições do Edital nº 45/2026"), ["45/2026"]);

const xml = (id, titulo, data, corpo) => `<xml><article id="9" name="x" idOficio="1" pubName="DO3" artType="Edital" pubDate="${data}" artCategory="Ministério da Educação/Universidade Federal do Paraná" pdfPage="http://pesquisa.in.gov.br/x?a=1&amp;pagina=2" idMateria="${id}"><body><Identifica><![CDATA[ ${titulo} ]]></Identifica><Texto><![CDATA[${corpo}]]></Texto></body></article></xml>`;
const lidas = c.lerMaterias(
  xml(1, "EDITAL Nº 45/2026", "21/12/2026", "<p>Processo seletivo para professor substituto. Inscrições de 22/12/2026 a 05/01/2027.</p>")
  + xml(1, "EDITAL Nº 45/2026", "21/12/2026", "<table><tr><td>Matem&#225;tica</td><td>1</td></tr></table>")
  + xml(2, "EDITAL DE PRORROGAÇÃO", "28/12/2026", "<p>Prorroga as inscrições do Edital nº 45/2026 até 15/01/2027.</p>"));
assert.strictEqual(lidas.length, 2);
assert.strictEqual(lidas[0].url, "https://pesquisa.in.gov.br/x?a=1&pagina=2");
assert.match(lidas[0].texto, /Matemática \| 1/);
const { lista } = c.processar(lidas, [], P);
assert.strictEqual(lista.length, 1);
assert.strictEqual(lista[0].prazo, "2027-01-15");
assert.strictEqual(lista[0].tipo, "selecao");
assert.strictEqual(c.processar([], lista, "2027-03-01").lista.length, 0, "vencidos saem da lista");
assert.match(c.trechoDe("Vaga na área de Matemática, em Curitiba"), /área de Matemática/);
assert.deepStrictEqual(c.arquivosDoDia('<a href="?p=2026-12-28&dl=2026-12-28-DO3.zip">2026-12-28-DO3.zip</a> 2026-12-28-DO1.zip 2026-12-24-DO3.zip', "2026-12-28"), ["2026-12-28-DO3.zip"]);
console.log("ok");
