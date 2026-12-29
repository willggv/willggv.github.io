// Guias para estudantes e orientandos (textos do Will, rascunhos aprovados no documento de 13/12/2026).
const GUIAS_ORIENT = [
  { titulo: "Como escrever um texto matemático", html: `
<p>Escrever matemática não é uma tarefa simples: há muita técnica e muito treino envolvidos. Livros e artigos costumam ser "duros", muito por influência do estilo Bourbaki, mas não precisa ser assim.</p>
<p>Minha referência de estilo é Michael Spivak, que resumo em seis princípios: prefira a prosa e explique sem economizar palavras; faça os cálculos que o leitor precisaria fazer; mantenha o rigor sem tédio; cuide da tipografia e da beleza do texto; lembre que a matemática tem história e pessoas por trás; e divirta-se a sério.</p>
<p>Na prática: comece pelo que você quer que o leitor leve para casa, motive cada definição com um exemplo, e releia como se fosse outra pessoa. O texto que não saiu do rascunho é o único que definitivamente não vai melhorar.</p>
<p>Para demonstrações, as observações que preparei para a disciplina de Resolução de Problemas (UFPR) resumem o essencial: identifique o seu público e escreva para um leitor cético, não só para o professor; escreva em parágrafos, com frases completas, e não como uma parede de símbolos; reescreva o problema com suas palavras e diga logo no início que tipo de demonstração vai usar; inclua motivação e declare as suposições. Equações também seguem regras gramaticais: são partes das frases. Escrever matemática não é "mostrar o seu trabalho": uma lista de cálculos sem contexto omite as ideias, e as ideias são a verdadeira matemática.</p>
<p class="lks"><a href="materiais/aulas/resolucao-problemas/escrita.pdf">Escrita de demonstrações (PDF)</a><a href="materiais/aulas/resolucao-problemas/demonstracoes.pdf">Métodos de demonstração (PDF)</a><a href="http://jmlr.csail.mit.edu/reviewing-papers/knuth_mathematical_writing.pdf">Mathematical writing, Knuth et al.</a><a href="https://web.cs.ucdavis.edu/~amenta/w10/writingman.pdf">A Guide to Writing Mathematics, Kevin Lee</a><a href="http://www.sbembrasil.org.br/files/viii/pdf/07/MC39502783468.pdf">Como escrever um texto matemático, Daniel Filho</a><a href="https://www.logicmatters.net/students/writing-style/">Developing a writing style, Peter Smith</a></p>` },
  { titulo: "Como pesquisar em bases de dados matemáticas", html: `
<p>Fazer ciência implica, antes de qualquer outra coisa, ler ciência. E, para ler, é preciso saber onde procurar.</p>
<ul>
<li><a href="https://zbmath.org/">zbMATH Open</a> e <a href="https://mathscinet.ams.org/">MathSciNet</a>: as bases de resenhas de matemática. Busque por autor, por palavra-chave e pela classificação <a href="https://zbmath.org/classification/">MSC</a> da sua área.</li>
<li><a href="https://arxiv.org/">arXiv</a>: onde os artigos aparecem primeiro. Vale assinar a lista diária da sua área (por exemplo, math.RA ou math.CT).</li>
<li><a href="https://scholar.google.com/">Google Scholar</a> e Scopus: para seguir quem cita quem e montar um mapa da área, como o que está na página <a href="#pesquisa">Pesquisa</a>.</li>
<li><a href="https://www.connectedpapers.com/">Connected Papers</a> e <a href="https://www.researchrabbit.ai/">Research Rabbit</a>: mostram em grafo os artigos vizinhos de um artigo que você já conhece.</li>
<li><a href="https://mathoverflow.net/">MathOverflow</a>, <a href="https://math.stackexchange.com/">Math StackExchange</a> e <a href="https://ncatlab.org/">nLab</a>: para dúvidas pontuais e para descobrir a terminologia certa da busca.</li>
</ul>
<p>Um método simples: encontre um artigo recente e central, leia as referências que aparecem em vários artigos, e siga os nomes que se repetem. Para ler o que encontrou, use o método das três passagens de Keshav, que descrevo no texto "Como ler um artigo científico", no LEMMA (em <a href="#projetos">Trabalhos › Projetos</a>).</p>` },
  { titulo: "Como pensar a pesquisa matemática", html: `
<p>A resposta mais natural para "o que fazem os matemáticos?" seria: provam teoremas. Thurston, em <a href="https://arxiv.org/abs/math/9404236"><em>On Proof and Progress in Mathematics</em></a>, discorda: o objetivo é avançar a compreensão humana, e uma prova é também um padrão social de validade, comunicado entre pessoas.</p>
<p>Isso muda a forma de pesquisar. Um mesmo conceito tem vários modos de ser pensado (Thurston lista sete para a derivada), e cada um abre perguntas diferentes. Faça exemplos à mão antes de generalizar, escreva enquanto pensa, e converse: a pesquisa é uma prática coletiva.</p>
<p>Diante de um problema novo, uso o roteiro de George Pólya em <em>A arte de resolver problemas</em>, em quatro etapas: <strong>compreender o problema</strong> (qual é a incógnita, quais são os dados, qual é a condição?), <strong>conceber um plano</strong> (já viu um problema parecido? consegue resolver uma parte, um caso particular, um problema mais geral?), <strong>executar o plano</strong>, verificando cada passo, e <strong>fazer o retrospecto</strong> (o resultado pode ser verificado? o método serve para outros problemas?). Terence Tao, em <em>Solving Mathematical Problems</em>, mostra o lado tático desse roteiro: escolher boas notações, manipular os dados e até modificar o problema sem medo.</p>
<p>Para a carreira, volto sempre às <em>Dez lições</em> de Gian-Carlo Rota, que comento no LEMMA, e aos conselhos de Terence Tao.</p>
<p class="lks"><a href="materiais/aulas/resolucao-problemas/resolvendo-problemas.pdf">Pólya e Tao (PDF)</a><a href="materiais/aulas/resolucao-problemas/problemas_propostos.pdf">Problemas propostos em sala (PDF)</a><a href="https://www.ams.org/notices/199701/comm-rota.pdf">Ten Lessons, Rota</a><a href="https://arxiv.org/abs/math/0702396">What is good mathematics?, Tao</a><a href="https://terrytao.wordpress.com/career-advice/">Career advice, Tao</a></p>` },
  { titulo: "Como organizar um arquivo matemático no LaTeX", html: `
<p>Um projeto em LaTeX bem organizado poupa horas quando o texto cresce ou quando outra pessoa entra no trabalho. Uma estrutura que funciona:</p>
<pre class="bib">projeto/
  main.tex        documento principal, só com \\input dos capítulos
  preambulo.tex   pacotes e ambientes (teorema, definição, exemplo)
  macros.tex      notação: \\newcommand{\\G}{\\mathcal{G}} etc.
  capitulos/      um arquivo por seção ou capítulo
  figuras/        imagens e diagramas (TikZ, tikz-cd)
  referencias.bib</pre>
<p>Algumas regras: defina a notação uma vez em <code>macros.tex</code> e use sempre o comando, nunca o símbolo solto; use rótulos com prefixo (<code>def:</code>, <code>teo:</code>, <code>eq:</code>) e <code>\\cref</code>; compile com frequência; e guarde versões (git ou o histórico do Overleaf).</p>
<p class="lks"><a href="https://github.com/matze/mtheme">mtheme (apresentações)</a><a href="https://web.archive.org/web/20140531072503/http://www.ctan.org/tex-archive/macros/latex/contrib/classicthesis/">Classic Thesis (textos longos)</a><a href="http://www.math.washington.edu/~lee/Writing/typesetting.html">Mathematical Typesetting Resources, John M. Lee</a></p>` },
  { titulo: "Como montar um roteiro de estudo", html: `
<p>Um roteiro de estudo transforma o material espalhado de uma disciplina em um caminho curto até a prova. Ele diz, tópico por tópico, o que assistir, o que ler, o que é essencial guardar, quais exercícios fazer e quais deixar de lado.</p>
<p>O método cruza quatro fontes (ementa, notas de aula, livro-texto e videoaulas) e tem sempre a mesma estrutura: de 3 a 5 tópicos, cada um com <strong>aulas recomendadas</strong>, <strong>leitura no livro</strong>, <strong>foco prático</strong> (no máximo quatro linhas: o que você revisaria nos cinco minutos antes da prova) e <strong>exercícios sugeridos</strong>, agrupados por tipo de tarefa. No fim, a lista do que pular, cada item com o motivo.</p>
<p>Sete passos levam da ementa ao roteiro revisado: recortar a avaliação, dividir em tópicos, encontrar cada tópico nas fontes, escrever o foco prático, classificar os exercícios (dentro, fora, opcional), agrupar e ordenar, e revisar contra as fontes. A estrutura serve para qualquer área, de Cálculo a Direito; muda só o que conta como foco prático e como exercício.</p>
<p class="lks"><a href="materiais/roteiro-de-estudo/">Método completo, modelo e exemplo</a><a href="materiais/roteiro-de-estudo/roteiro-de-estudo.md" download>Baixar o modelo (.md)</a></p>` },
];

const GUIAS_AULAS = [
  { titulo: "Como estudar", html: `
<p>Ao longo do curso, muitas vezes o desempenho não é o esperado, apesar de muito empenho. Diversos fatores pesam, mas o que mais percebo é a falta de técnicas de estudo: no ensino superior são necessários métodos diferentes dos que foram suficientes, e eficientes, no ensino médio. Tão importante quanto ir às aulas é saber tirar o maior proveito delas, sem descuidar da saúde mental.</p>
<h4>Estudar para aprender</h4>
<p>Estudar para aprender = <strong>hábito de estudo + foco na aprendizagem</strong>. Quem estuda só para a prova esquece quase tudo depois dela e, mais à frente, precisa voltar atrás e estudar de novo. A nota é consequência, não o objetivo.</p>
<ul>
<li><strong>Aula dada, aula estudada, hoje.</strong> A curva de esquecimento de Ebbinghaus mostra que esquecemos rápido logo depois da aula; cada revisão faz o esquecimento seguinte ser mais lento. A primeira revisão é no mesmo dia.</li>
<li><strong>Estude de forma ativa.</strong> Antes de abrir o caderno, tente lembrar o que foi dito em aula e escreva um resumo de memória. Depois preencha as lacunas no livro ou no vídeo e vá para os exercícios.</li>
<li><strong>Errar faz parte.</strong> Entender um exemplo ainda não é aprender; aprender é conseguir fazer sozinho.</li>
</ul>
<h4>Rotina de estudos</h4>
<p>Planeje a semana numa grade de horários, nesta ordem de prioridade: (1) sono, de 7 a 8 horas; (2) deslocamentos e refeições; (3) aulas e trabalho; (4) estudo; (5) atividades extras e lazer, que também são necessários.</p>
<ul>
<li>Reserve cerca de 50 minutos por disciplina no dia de cada aula e uns 30 minutos para preparar a aula seguinte.</li>
<li>Deixe folgas e arredonde os tempos para cima: imprevistos vão acontecer.</li>
<li>Estudo distribuído rende mais que maratona: 1h30 por dia durante 20 dias vale mais que 3 dias de 10 horas na véspera.</li>
<li>Está atrasado? Distribua o atraso nos fins de semana ao longo de um mês, sem abrir mão do descanso.</li>
<li>Não tente abraçar o mundo. Um plano cheio demais fura, e aí nada é estudado direito.</li>
</ul>
<h4>Métodos</h4>
<p>Nada substitui os exercícios. Resumos, mapas mentais e flashcards (bons para definições e fórmulas) ajudam, desde que feitos por você: boa parte do aprendizado acontece ao produzir o material. Para organizar o estudo de uma prova, veja o guia <a href="materiais/roteiro-de-estudo/">Como montar um roteiro de estudo</a>.</p>
<h4>Saúde mental nos estudos</h4>
<ul>
<li>Sono, alimentação e lazer fazem parte do estudo, não competem com ele.</li>
<li>Ansiedade antes de prova é comum; se ela começar a atrapalhar o dia a dia, procure ajuda.</li>
<li>Converse: comigo, com os colegas, com a monitoria. Ninguém precisa passar pelo semestre sozinho.</li>
<li>Na UTFPR, o NUAPE do seu câmpus oferece apoio psicopedagógico aos estudantes. Em momentos de crise, o CVV atende 24 horas pelo telefone 188 ou em <a href="https://cvv.org.br/">cvv.org.br</a>.</li>
</ul>
<h4>Para ir além</h4>
<ul>
<li>Vídeos da USP: <a href="https://eaulas.usp.br/portal/video.action?idItem=8646">Como estudar para aprender</a> (com o workbook <em>Estudar para aprender</em>), <a href="https://eaulas.usp.br/portal/video?idItem=7532">Como estudar</a> e <a href="https://eaulas.usp.br/portal/video?idItem=7533">Rotina de estudos</a>.</li>
<li>Livros: <em>Você sabe estudar?</em>, de Cláudio de Moura Castro, e <em>Aprendendo inteligência</em>, de Pierluigi Piazzi.</li>
<li>Para rever conteúdos do ensino médio quando precisar, mas mantendo o foco nos assuntos da disciplina: a apostila <em>Matemática básica</em> da profa. Paula (UTFPR), que ela distribui às turmas, e o livro aberto <a href="https://www.ufrgs.br/reamat/PreCalculo/"><em>Pré-cálculo</em></a> do projeto REAMAT da UFRGS.</li>
</ul>` },
];

const VARIAVEIS_TXT = [
  "Em meio a grupos de e-mail, corredores de departamentos e esquinas (nem tão) obscuras, sempre se fala a respeito do índice alarmante de reprovações nas disciplinas iniciais de matemática, como Cálculo e Álgebra Linear. Porém, um aspecto sempre fica oculto: grande parte destes cursos são ministrados por uma moçada jovem, sobrecarregada e com contrato de curta duração. São os professores e professoras substitutos, ou apenas subs.",
  "Variáveis ocultas é uma tentativa de ajuda aos subs: um compartilhamento de experiências, nada muito elaborado nem inovador, apenas o básico, de maneira clara e sem rodeios. As notas estão organizadas em três momentos: antes da aula (programa, calendário, ensalamento e regimento; planejamento do semestre a partir das provas de recuperação), durante a aula (dinâmica das aulas, notas de aula, modelos de prova e de listas, aplicação das provas) e após a aula (notas, pedidos de revisão e fechamento da disciplina). Um capítulo extra trata da vida de subs fora da sala de aula.",
  "Em 2026 o projeto ganhou uma segunda peça: a Cartilha do Professor Substituto do DAMAT/UTFPR Curitiba. Ela reúne o que todo sub deveria saber ao chegar: a Lei 8.745/1993 e o intervalo entre contratos, direitos (remuneração, auxílios, férias, 13.º, licenças), deveres, o papel do SINDUTF-PR, dicas de atuação e os contatos do campus. A ideia central das notas de 2023 continua lá: um semestre bem planejado começa pelo último dia, e o cronograma se monta de trás para frente.",
];
const VARIAVEIS_FOTO = "Em Princeton, Einstein e Gödel faziam juntos, quase todos os dias, o caminho a pé entre o Instituto de Estudos Avançados e suas casas. Já no fim da vida, Einstein teria dito que ia ao Instituto só para ter o privilégio de voltar caminhando com Gödel. Muito do que importa no ofício não está nos regimentos nem nos artigos: passa nessas conversas de corredor, de colega para colega. As Variáveis ocultas querem ser essa caminhada, de subs para subs. O nome também vem deles: Einstein defendeu que a mecânica quântica escondia “variáveis ocultas”, fatores que não aparecem na teoria mas determinam o resultado; Gödel mostrou que todo sistema formal suficientemente rico tem verdades que ele próprio não consegue provar. Nas reprovações de Cálculo e Álgebra Linear, a variável oculta é quem está na frente da turma; e há coisas sobre ser sub que nenhum edital diz.";

// Página Concursos: onde procurar o que não sai no Diário Oficial da União.
const CONCURSOS_FONTES = [
  ["IME-USP", "https://www.ime.usp.br/category/concursos/", "concursos do Instituto de Matemática e Estatística"],
  ["Unicamp", "https://www.sg.unicamp.br/concursos/?status=abertos", "concursos docentes abertos, na Secretaria Geral"],
  ["IMECC-Unicamp", "https://www.ime.unicamp.br/en/administracao/concursos-processos-seletivos/abertos", "concursos e processos seletivos do instituto"],
  ["UEM", "https://prh.uem.br/res/em-andamento-docentes", "processos seletivos para docentes em andamento"],
  ["Unioeste", "https://concursos.unioeste.br/concurso", "concursos públicos e processos seletivos"],
  ["PCI Concursos", "https://www.pciconcursos.com.br/vagas/professor-matematica", "vagas de professor de matemática em todo o país e em todos os níveis"],
];
