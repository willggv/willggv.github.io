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
  ["UENP", "https://uenp.edu.br/", "site da universidade, com os editais da Pró-Reitoria de Recursos Humanos"],
  ["UEM", "https://prh.uem.br/res/em-andamento-docentes", "processos seletivos para docentes em andamento"],
  ["Unioeste", "https://concursos.unioeste.br/concurso", "concursos públicos e processos seletivos"],
  ["PCI Concursos", "https://www.pciconcursos.com.br/vagas/professor-matematica", "vagas de professor de matemática em todo o país e em todos os níveis"],
];

// Dicas do projeto Variáveis ocultas. As de Marcelo e Eliezer são resumos de mensagens que eles mandaram ao Will.
const VARIAVEIS_DICAS = [
  { id: "vo-estudar", titulo: "Como estudar para concursos", html: `
<p>Estas dicas valem para concursos efetivos e para seleções de substitutos e temporários. A primeira parte é o jeito como eu estudo. A segunda reúne os conselhos que recebi dos professores <strong>Marcelo Muniz Alves</strong> (UFPR) e <strong>Eliezer Batista</strong> (UFSC). Tudo parte do meu caso, então adapte ao seu cenário.</p>

<h4>Como eu escrevo os pontos</h4>
<p>O nível muda com a vaga. Do mestrado para baixo, rigor nas definições, muitos exemplos e muitas explicações. Do mestrado para cima, um texto mais técnico, com exemplos mais interessantes e elaborados.</p>
<p>A estrutura é uma história que leva a um grande teorema:</p>
<ol>
<li>contexto histórico;</li>
<li>problema motivador, se houver;</li>
<li>roteiro do que será feito, comentando a bibliografia;</li>
<li>definições, com exemplos e não exemplos;</li>
<li>proposições, com exemplos, não exemplos e a justificativa das hipóteses;</li>
<li>amarração dos conceitos para o grande teorema;</li>
<li>o teorema mais importante, também com exemplos, não exemplos e a justificativa das hipóteses;</li>
<li>encerramento: revisão do que foi feito e, se houver, um exemplo simples que aplica o teorema em outra área, para mostrar conexão.</li>
</ol>

<h4>Onde eu procuro referências</h4>
<p>Sempre em notas de minicurso, <em>surveys</em> e artigos de resumo, que em geral são autocontidos. Livro, nunca: é abrangente demais para um ponto de prova.</p>

<h4>Como eu memorizo</h4>
<ul>
<li>Escrevo tudo à mão. Consigo lembrar de umas 5 a 7 páginas, frente e verso; mais do que isso, não vou.</li>
<li>Primeiro escrevo uma versão de todos os pontos. Depois releio em ciclos, uns três resumos por dia.</li>
<li>Nessa fase faço uma única reescrita, com poucos acertos. É tentador demais ficar revisando e melhorando infinitamente: escrevo uma, reescrevo outra e pronto.</li>
<li>Toda regra tem exceção: uma vez, na semana da prova, deu um estalo, mudei um ponto inteiro, e foi justo esse que caiu.</li>
</ul>

<h4>Conheça a instituição e a banca</h4>
<p>Conhecer o lugar é parte importante do estudo, tanto quanto preparar os pontos.</p>
<ul>
<li><strong>A instituição:</strong> veja os cursos que ela oferece, as disciplinas que o departamento atende, se há pós-graduação e quais são os grupos de pesquisa.</li>
<li><strong>A banca:</strong> quando os nomes saírem, estude a especialidade de cada professor. Isso ajuda a escolher exemplos e aplicações e a imaginar as perguntas.</li>
<li><strong>Quem está lá:</strong> se possível, fale com um amigo que seja aluno ou professor do lugar, ou mande um e-mail a alguém que <strong>não esteja na banca</strong>. Apresente-se, diga que vai fazer o concurso e peça dicas.</li>
</ul>

<h4>Conselhos dos professores Marcelo Muniz Alves e Eliezer Batista</h4>
<p><strong>As dicas a seguir foram dadas pelos professores Marcelo Muniz Alves e Eliezer Batista.</strong> Eles as escreveram para mim, a partir de concursos que fiz e dos erros que cometi. Aqui eu combino e resumo o que os dois disseram.</p>
<p>Adivinhar o que a banca quer é difícil, e o edital ajuda pouco. Na prova escrita, vale equilibrar o tempo entre demonstrações e exemplos ou aplicações. Uma demonstração completa rende uma boa nota, mas uma demonstração quase completa, que mostra o que você sabe e vem com um exemplo interessante, pode render mais; se o exemplo foge do esperado, mais ainda. Ele não precisa ser exótico: no ponto de máximos e mínimos, dá para fazer o básico sobre pontos críticos, passar aos multiplicadores de Lagrange e, com eles, provar o Teorema Espectral para matrizes simétricas (o exemplo está mais abaixo). O que cansa a banca é ler a mesma prova muitas vezes. Muitos candidatos “psicografam” o mesmo livro, com a mesma notação e a mesma aplicação de sempre, como a existência e unicidade de soluções de EDOs no Teorema do Ponto Fixo.</p>
<p>Por isso, estude por fontes diferentes, com notações diferentes, e escreva antes da prova um texto próprio, com as ideias principais, a motivação, exemplos relevantes e ao menos um exemplo não trivial fora dos livros usuais. Comente as demonstrações, dizendo o que cada passo faz e por quê. Na prova, você psicografa o seu texto, não o do livro. Há uma lenda que ilustra bem isso: Frank Zappa procurava um guitarrista, Satriani tocou muito bem, e Zappa pensou “isso eu também sei fazer”. Depois veio Steve Vai, e ele pensou “isso eu <em>não</em> sei fazer”. Vai ficou com a vaga.</p>
<p>Para dominar um ponto, vale a piada do irreverente professor Eliezer: pergunte como o mineiro, <em>oncotô, doncovim, proncovô</em>. Brincadeira à parte, as três perguntas funcionam. <strong>Onde estou</strong> é o ponto central, quase sempre um teorema: saiba o enunciado, por que cada hipótese está ali, o que falha sem ela e o que sobra se for enfraquecida, e conheça a anatomia da demonstração, com os passos espinhosos e o lugar onde cada hipótese entra. <strong>De onde vim</strong> são as motivações, a história e os casos em que é fácil ver que o resultado vale. <strong>Para onde vou</strong> são as consequências e as aplicações em outras áreas da matemática e fora dela. Isso serve para a prova escrita, para a didática e para a vida de professor.</p>
<p>Na prova didática, solte-se das anotações. Foi um dos meus erros: fiquei preso a elas. A aula deve sair de cabeça, mesmo que isso custe muitos ensaios. Mesmo num tema básico, mostre que sabe mais do que está expondo: traga exemplos além dos essenciais e aponte a ligação com um tópico mais avançado, sem precisar entrar em detalhes. Faça isso com prudência, cuidando do tempo, sem fugir do tema e sem complicar demais. E conheça a instituição: essa expectativa é de universidades grandes, enquanto num instituto federal ou na UTFPR é provável que a banca queira ver sobretudo a sua didática.</p>
<p>No memorial, explique o seu problema de pesquisa com profundidade, além do anedótico, mas com clareza para uma banca que não é da sua área. No meu caso, a apresentação ficou mais perto da propaganda do que da parte técnica. Mostre também independência do orientador e da tese: quais ideias são suas, que problemas você quer resolver e por quê, dentro de um projeto maior e com colaboradores além do ex-orientador. Dose o tempo dado às outras atividades, e publique os artigos do doutorado o quanto antes: não ter publicado os meus pesou contra mim.</p>
<p>Há um roteiro para cada documento em <a href="#trabalhos" data-ir="vo-memorial" data-abre="1">Como preparar o memorial e o plano de trabalho</a>, em <a href="#trabalhos" data-ir="vo-projeto" data-abre="1">Como escrever um projeto de pesquisa</a> e em <a href="#trabalhos" data-ir="vo-plano-aula" data-abre="1">Como fazer um plano de aula</a>.</p>

<h4>Um exemplo de preparação: o Teorema Espectral com multiplicadores de Lagrange</h4>
<p>Esta dica é do professor Marcelo: usar os multiplicadores de Lagrange para demonstrar o Teorema Espectral. A demonstração pode ser encontrada no <em>Curso de Análise</em>, vol. 2, de Elon Lages Lima (IMPA, Projeto Euclides).</p>
<p>A ideia: seja <em>A</em> uma matriz real simétrica e considere <em>f</em>(<em>x</em>) = ⟨<em>Ax</em>, <em>x</em>⟩ na esfera unitária. A esfera é compacta, então <em>f</em> tem um ponto de máximo <em>v</em>. O gradiente de <em>f</em> em <em>v</em> é 2<em>Av</em>, e o de ⟨<em>x</em>, <em>x</em>⟩ é 2<em>v</em>; os multiplicadores de Lagrange dão <em>Av</em> = λ<em>v</em>, ou seja, <em>v</em> é um autovetor. Como <em>A</em> é simétrica, ela leva o complemento ortogonal de <em>v</em> nele mesmo. Repetindo o argumento ali, chega-se a uma base ortonormal de autovetores.</p>
<p>Assim, um ponto de cálculo termina num teorema central da álgebra linear, e fica claro onde entram a compacidade e a simetria.</p>

<h4>Outro exemplo: o Teorema Fundamental da Álgebra</h4>
<p>Uma das provas mais conhecidas usa o Teorema de Liouville. Uma alternativa que pode interessar à banca é a de <a href="https://arxiv.org/abs/2101.11406">Ricardo Pérez-Marco</a>, que tem cerca de uma página e não usa análise complexa. Ela usa só três fatos: um polinômio tem um número finito de raízes, o Teorema da Função Implícita, e o plano menos um número finito de pontos é aberto e conexo.</p>
<p>A ideia: tire do plano o conjunto finito <em>D</em> dos valores críticos de <em>P</em> e olhe para os valores <em>c</em> fora de <em>D</em> para os quais <em>P</em>(<em>z</em>) = <em>c</em> tem solução. Esse conjunto é não vazio, é aberto (função implícita) e é fechado em ℂ − <em>D</em> (as raízes ficam limitadas). Por conexidade, ele é ℂ − <em>D</em> inteiro. Se 0 não está em <em>D</em>, há raiz; se está, 0 é valor crítico e, portanto, também é atingido.</p>
<p>Ela ilustra bem os conselhos acima: é curta, foge do livro-padrão, liga álgebra, cálculo e topologia, e deixa claro onde cada fato entra.</p>

<h4>Onde achar bons resumos</h4>
<p>Já sabe o ponto? Use o <a href="#concursos" data-ir="pontos">buscador de referências por ponto</a>. Estas são as fontes de que mais gosto:</p>
<ul>
<li><a href="https://kconrad.math.uconn.edu/blurbs">Keith Conrad, <em>Expository papers</em></a>: dezenas de textos curtos, cada um sobre um tema, com muitos exemplos. É o modelo do que um ponto de concurso pode ser.</li>
<li><a href="https://plclark.github.io/PeteLClark/Expositions/">Pete L. Clark, <em>Expositions</em></a>: notas e textos expositivos.</li>
<li><a href="https://www.imaginary.org/snapshots"><em>Snapshots of modern mathematics</em>, Oberwolfach</a>: textos curtos de pesquisadores para não especialistas, bons para achar motivação e conexões.</li>
<li>As notas dos meus <a href="#trabalhos" data-filtro="minicurso">minicursos</a>, em Trabalhos.</li>
</ul>` },
  { id: "vo-memorial", titulo: "Como preparar o memorial e o plano de trabalho", html: `
<p>Estas dicas saíram da estrutura dos memoriais e planos que escrevi para os meus concursos mais recentes. Tirei o que era só meu e deixei o esqueleto, para você preencher com a sua história. É um ponto de partida, não um modelo oficial.</p>
<blockquote>
<p><strong>Antes de escrever: edital e barema.</strong> Cada instituição tem o seu modelo, os seus pesos e até os seus nomes para esses documentos. O barema, que é a tabela de pontos da banca, diz o que vai ser avaliado e quanto vale. Leia-o antes da primeira linha, volte a ele durante a escrita e confira tudo de novo antes de entregar. Se algo daqui for diferente do edital, vale o edital.</p>
</blockquote>
<p>A diferença é grande. Já me pediram produção intelectual com projeto de pesquisa, memorial descritivo com projeto de atividades acadêmicas e memorial com plano de trabalho para a instituição. As regras gerais também mudam:</p>
<ul>
<li>Na UFPA, pela <a href="https://sege.ufpa.br/boletim_interno/downloads/resolucoes/consepe/2022/5563%20Regulamenta%20a%20Realiza%C3%A7%C3%A3o%20de%20Concurso%20P%C3%BAblico%20para%20Docentes%20e%20revoga%20a%20Resolu%C3%A7%C3%A3o%205514-2022.pdf">resolução de 2022</a>, a prova de memorial elimina quem fica abaixo de 7, e o texto precisa trazer um plano de atuação para três anos.</li>
<li>Na UEL, pela <a href="https://sites.uel.br/prorh/wp-content/uploads/2024/07/Resolucao-CEPE-n.-82-2023-regulamenta-Concurso-Publico-Docente.pdf">resolução de 2023</a>, a defesa de memorial ou de projeto, quando existe, só classifica, e o departamento entrega um roteiro e os critérios.</li>
</ul>
<p class="nota">São só dois exemplos, e essas normas podem mudar. Confira sempre a que vale para o seu edital.</p>

<h4>O que procurar no edital</h4>
<ul class="checar">
<li>Quais documentos são pedidos, com que nome, tamanho e formato.</li>
<li>Quando e como entregar: na inscrição, depois da prova escrita, em papel ou em arquivo.</li>
<li>O peso de cada prova, e se ela elimina ou só classifica.</li>
<li>Os itens do barema e os pontos de cada um.</li>
<li>Como é a defesa: tempo de fala, tempo de perguntas e recursos permitidos.</li>
<li>Quais comprovantes valem e em que ordem devem estar.</li>
<li>Se saiu alguma retificação do edital.</li>
</ul>

<h4>Transforme o barema em sumário</h4>
<p>Antes de escrever, faça uma tabela como esta. Item que vale ponto precisa ser fácil de achar no texto, de preferência com um título próprio. Item que não vale ponto pode ficar em uma linha.</p>
<div class="tab-wrap"><table class="tab-texto">
<thead><tr><th>Item do barema</th><th>Pontos</th><th>Onde está no meu texto</th><th>Comprovante</th></tr></thead>
<tbody>
<tr><td>Experiência no ensino superior</td><td>30</td><td>Memorial, seção 3</td><td>Anexo 1</td></tr>
<tr><td>Produção científica</td><td>40</td><td>Memorial, seção 4</td><td>Anexo 2</td></tr>
<tr><td>Projeto adequado à área da vaga</td><td>30</td><td>Projeto, seções 1 e 4</td><td>não precisa</td></tr>
</tbody></table></div>
<p class="nota">Os itens e os pontos desta tabela são inventados, só para mostrar a ideia.</p>

<h4>O memorial</h4>
<p>O memorial não é o Lattes em frases compridas. O Lattes diz o que você fez; o memorial conta por que fez, o que aprendeu e como uma etapa levou à outra. Uma estrutura que funciona para mim:</p>
<ol>
<li><strong>Introdução.</strong> Para que serve o texto, como está organizado e, em uma frase, o fio que liga a sua trajetória.</li>
<li><strong>Identificação.</strong> Só os dados que o edital pede, com títulos, bolsas e estágios de pesquisa.</li>
<li><strong>Formação.</strong> Graduação, mestrado e doutorado. Para cada etapa, responda: o que fiz, o que aprendi, o que mudou em mim e como cheguei à etapa seguinte.</li>
<li><strong>Docência.</strong> Primeiro, como você ensina, em poucos princípios. Depois, onde ensinou e o que cada lugar trouxe. A lista completa de disciplinas pode virar uma tabela ou um anexo.</li>
<li><strong>Pesquisa.</strong> O problema central em um parágrafo sem fórmulas, as suas contribuições em três ou quatro blocos, o que está em andamento e com quem.</li>
<li><strong>Extensão, gestão e outras atividades.</strong> Projetos, bancas, eventos, minicursos, materiais didáticos e representação em colegiados.</li>
<li><strong>Considerações finais.</strong> O que você leva para aquele departamento, fazendo a ponte com o projeto ou com o plano de trabalho.</li>
<li><strong>Quadro síntese.</strong> Uma página com ensino, pesquisa, extensão e gestão. Ajuda a banca a achar o que precisa pontuar.</li>
<li><strong>Anexos.</strong> Os comprovantes, numerados na mesma ordem do barema.</li>
</ol>
<p>Para sair da lista e chegar ao texto, complete este parágrafo para cada atividade importante:</p>
<blockquote><p>“Entre [ano] e [ano], fiz [atividade] em [lugar]. O desafio era [problema]. Com isso aprendi [o que ficou], e foi o que me levou a [próxima etapa].”</p></blockquote>
<p>Mudou de área, trabalhou fora da universidade ou passou um tempo sem bolsa? Conte com naturalidade e diga o que essa experiência lhe deu. Uma mudança explicada mostra maturidade; um buraco sem explicação vira pergunta da banca.</p>

<h4>Se pedirem um projeto de pesquisa</h4>
<p>O projeto tem o seu próprio roteiro, com exemplo e modelo para baixar, em <a href="#trabalhos" data-ir="vo-projeto" data-abre="1">Como escrever um projeto de pesquisa</a>. O cuidado principal é que os dois textos contem a mesma história: a pesquisa que termina o memorial é a que começa o projeto.</p>

<h4>Se pedirem um plano de trabalho ou de atividades</h4>
<p>Aí a pesquisa é só uma parte. O esqueleto costuma ser o tripé da universidade mais a gestão:</p>
<ul>
<li><strong>Ensino:</strong> como você trabalha, quais disciplinas de lá pode assumir, orientações e um ou dois projetos, como nivelamento ou grupo de estudos.</li>
<li><strong>Pesquisa:</strong> um resumo do projeto, com os três prazos.</li>
<li><strong>Extensão:</strong> o que você faria, para que público e com quais alunos.</li>
<li><strong>Gestão:</strong> comissões, colegiados, coordenação, organização de eventos.</li>
</ul>
<p>Use os nomes de lá: os cursos, as disciplinas, os programas e os projetos que já existem. Isso mostra que você conhece o lugar. E prefira poucas propostas, cada uma com público, frequência e primeiro passo, a uma lista longa que ninguém conseguiria cumprir.</p>

<h4>Um documento-base, várias versões</h4>
<p>Não comece do zero a cada edital. Mantenha um documento-base com tudo e, para cada concurso, faça uma cópia, corte e reordene conforme o barema. Guarde os comprovantes numa pasta organizada desde já. Antes de entregar, confira:</p>
<ul class="checar">
<li>O nome da instituição, do departamento e do edital está certo em todas as páginas. O da cópia anterior sempre sobra em algum lugar.</li>
<li>A situação de cada artigo (em redação, submetido, aceito, publicado) é a mesma no memorial, no projeto, nos slides e no Lattes.</li>
<li>Datas, vínculos e nomes dos colaboradores estão atualizados.</li>
<li>Cada item do barema tem um lugar no texto e, se for o caso, um comprovante.</li>
<li>Uma pessoa de outra área leu o primeiro parágrafo do projeto e entendeu a pergunta.</li>
<li>Não há dados pessoais além dos que o edital pede.</li>
</ul>

<h4>A defesa</h4>
<p>Os slides seguem a mesma ordem: trajetória, pesquisa e plano para a instituição. Divida o tempo pelo peso do barema, não pelo que você mais gosta de contar. Deixe a parte técnica para um ou dois slides bem explicados e prepare respostas curtas para três perguntas: o que é seu na pesquisa, por que aquela instituição e o que você faria no primeiro ano. Ensaie com relógio.</p>

<h4>Por onde começar</h4>
<ol>
<li>Leia o edital e copie o barema para uma tabela.</li>
<li>Escreva o problema de pesquisa em um parágrafo sem fórmulas.</li>
<li>Faça uma linha do tempo com as suas atividades e marque as cinco que mais mudaram o seu caminho.</li>
<li>Complete o parágrafo-modelo para essas cinco. Você já tem metade do memorial.</li>
<li>Só depois junte o resto e os comprovantes.</li>
</ol>` },
  { id: "vo-projeto", titulo: "Como escrever um projeto de pesquisa", html: `
<p>Estas dicas saíram dos projetos que escrevi desde o fim do doutorado, para bolsas e pós-doutorados, e do que aprendi com quem leu e comentou cada um. Boa parte são conselhos do professor <strong>Marcelo Muniz Alves</strong> (UFPR), que orientou a minha tese e leu vários desses projetos. Resumi com as minhas palavras o que ele me ensinou, pensando no meu caso, então adapte ao seu.</p>
<blockquote>
<p><strong>Leia a chamada antes de tudo.</strong> Cada edital tem o seu modelo, os seus critérios e o seu limite de tamanho. Se algo daqui for diferente do que ele pede, vale o edital.</p>
</blockquote>

<h4>Cada chamada pede uma coisa</h4>
<p>Alguns exemplos de chamadas que li ou para as quais escrevi:</p>
<div class="tab-wrap"><table class="tab-texto">
<thead><tr><th>Chamada</th><th>O que pedia</th><th>O que isso muda no texto</th></tr></thead>
<tbody>
<tr><td>USP, edital 001/2023, pós-doutorado</td><td>Até 10 páginas, com resumo, palavras-chave, área, objetivos gerais e específicos, metodologia, cronograma e justificativa.</td><td>Cada item da lista precisa de um lugar visível.</td></tr>
<tr><td>Unicamp, pós-doutorado em Matemática, 2023</td><td>De preferência até 20 páginas, com o enunciado dos problemas, resultados esperados e formas de divulgação, além de um plano de atividades didáticas.</td><td>O plano de ensino também recebe nota e não pode ficar para o último dia.</td></tr>
<tr><td>INCTMat, 2023</td><td>Formulário com campos de 2.300 caracteres, contexto sem fórmulas para um público matemático amplo e até 20 referências.</td><td>O projeto inteiro vira meia dúzia de parágrafos.</td></tr>
<tr><td>FAPESC, 2024</td><td>Relação com os Objetivos de Desenvolvimento Sustentável e com as demandas do estado.</td><td>Pede uma seção que um projeto de matemática pura normalmente não teria.</td></tr>
</tbody></table></div>
<p class="nota">Essas regras valeram para aqueles editais e podem ter mudado. Confira também se você cumpre os requisitos: há chamadas que exigem artigo publicado ou um tempo máximo desde o doutorado.</p>

<h4>O esqueleto</h4>
<ol>
<li><strong>Título.</strong> Diz o objeto e o que se quer saber dele.</li>
<li><strong>Resumo.</strong> Dois ou três objetivos numerados: “Este projeto destina-se a (I)…, (II)… e (III)…”. São os mesmos problemas que aparecem depois, na mesma ordem.</li>
<li><strong>Contexto.</strong> De onde vem o assunto, quem trabalha nele e o que falta. Comece pelo que um matemático de outra área conhece e vá estreitando até a sua pergunta.</li>
<li><strong>O que você já fez.</strong> Os resultados que servem de base para o projeto, ditos com clareza.</li>
<li><strong>Problemas e estratégias.</strong> O coração do texto. Cada problema em destaque, como um teorema, seguido de um comentário sobre como atacá-lo.</li>
<li><strong>Por que ali.</strong> A relação com o supervisor, o grupo, o programa ou o departamento.</li>
<li><strong>O que a chamada pedir a mais.</strong> Impacto, atividades didáticas, formação de alunos, orçamento.</li>
<li><strong>Cronograma e resultados esperados.</strong></li>
<li><strong>Referências.</strong></li>
</ol>

<h4>A primeira página</h4>
<p>Quem avalia pode ser de outra área e ter muitos projetos para ler. A primeira página precisa fazer essa pessoa querer continuar. Um exemplo pequeno, só para mostrar a diferença:</p>
<div class="tab-wrap"><table class="tab-texto">
<tbody>
<tr><th>Correto, mas fechado</th><td>“Este projeto destina-se a classificar, a menos de isomorfismo, as ações parciais de grupos cíclicos finitos em conjuntos finitos.”</td></tr>
<tr><th>O mesmo, com a porta aberta</th><td>“Imagine um colar de contas que pode girar. Se todas as contas estão à vista, cada giro é uma simetria comum. Se uma parte está coberta, um giro só faz sentido para as contas que continuam visíveis depois dele. Essa é a ideia de uma ação parcial. Quantas situações diferentes existem para um colar de n contas? Este projeto propõe descrever todas.”</td></tr>
</tbody></table></div>
<p>A frase técnica não some: ela vem logo depois. Para o contexto, estes são os conselhos do Marcelo:</p>
<ul>
<li>Use pouca matemática e escolha bem: a definição principal, um exemplo e um resultado importante.</li>
<li>Defina cada objeto antes de usá-lo, do mais conhecido para o mais novo.</li>
<li>Mostre que a área está viva, com trabalhos clássicos e também recentes.</li>
<li>Diga por que o assunto interessa. Gostar dele basta para você começar, mas não para convencer outra pessoa.</li>
<li>Pare antes de virar um survey. O contexto existe para chegar aos problemas.</li>
</ul>

<h4>Diga o que é seu</h4>
<p>Outro conselho dele: enfatize os seus resultados. O que você já fez é a melhor prova de que consegue fazer o que propõe. Escreva “na minha tese, mostrei que…” ou “o proponente mostrou que…”, com o resultado em uma frase, e diga o que ele melhora ou reúne do que existia. Não deixe isso escondido numa citação numerada no meio de um parágrafo. Vale também para o que ainda não foi publicado, desde que a situação esteja clara: tese, preprint, artigo submetido ou aceito.</p>

<h4>De onde tirar os problemas</h4>
<ul>
<li>Uma pergunta que ficou aberta na tese ou no último artigo.</li>
<li>Um resultado seu que usa uma hipótese forte. Ela é mesmo necessária?</li>
<li>Duas construções que parecem a mesma coisa e que ninguém comparou.</li>
<li>Um caso particular que você sabe resolver e que sugere o geral.</li>
<li>Uma conversa com quem vai supervisionar ou colaborar. Muitas vezes ela muda o recorte para melhor.</li>
</ul>
<p>Escolher a definição que você vai usar não é um problema de pesquisa. Isso se resolve com uma frase no contexto.</p>
<p><strong>Quantos?</strong> A conta do Marcelo é boa: para um ano, três já é bastante. Pense com sinceridade: quanto tempo levou o seu último artigo? Terminar um trabalho em andamento também pode entrar, desde que você diga o que falta. Se houver uma ideia mais ousada, coloque-a por último, com um “se o tempo permitir”. Um projeto para concurso costuma olhar mais longe, e aí ajuda separar por prazo:</p>
<div class="tab-wrap"><table class="tab-texto">
<thead><tr><th>Prazo</th><th>Que problema colocar</th><th>O que escrever sobre ele</th></tr></thead>
<tbody>
<tr><td>Curto</td><td>Uma continuação natural do que você já fez, com caminho conhecido.</td><td>A pergunta, o que já está pronto e o que falta.</td></tr>
<tr><td>Médio</td><td>Uma extensão que pede uma ferramenta nova ou um colaborador.</td><td>Por que deve funcionar, com quem e qual caso particular vem primeiro.</td></tr>
<tr><td>Longo</td><td>A pergunta ambiciosa, que dá direção ao resto.</td><td>Por que importa e o que se aprende mesmo que não se resolva por inteiro.</td></tr>
</tbody></table></div>
<p>Pelo menos um dos problemas deve ser claramente seu, e não só uma continuação da tese. É um dos conselhos que recebi e que está em <a href="#trabalhos" data-ir="vo-estudar" data-abre="1">Como estudar para concursos</a>.</p>

<h4>Um problema bem apresentado</h4>
<p>Continuando o exemplo do colar, que é pequeno demais para um projeto de verdade, mas mostra o formato:</p>
<blockquote>
<p><strong>Problema 1.</strong> Descrever, a menos de isomorfismo, as ações parciais de um grupo cíclico finito em conjuntos finitos.</p>
<p><strong>O que se sabe.</strong> Toda ação parcial em um conjunto é a restrição de uma ação usual a um subconjunto que encontra todas as órbitas [referência].</p>
<p><strong>Estratégia.</strong> Estudar uma órbita de cada vez. Ela corresponde a um colar com contas visíveis e cobertas, com pelo menos uma visível.</p>
<p><strong>Primeiro caso.</strong> Grupos de ordem prima p, em que cada órbita tem 1 ou p elementos.</p>
<p><strong>Se não sair por inteiro.</strong> A lista completa para ordens pequenas já serve de exemplo e de tema para iniciação científica.</p>
</blockquote>
<p>Quando for possível, ligue um problema ao outro: a resposta do primeiro ajuda no segundo. Se a ligação não existir, não force.</p>

<h4>Por que ali</h4>
<p>“O professor trabalha na área” é pouco. Diga qual trabalho dele conversa com qual problema seu, cite esse trabalho nas referências e mencione os grupos, os seminários e as outras pessoas do lugar. Uma lista de pesquisadores do mundo inteiro ajuda menos do que uma boa conexão com quem está lá. E converse com o supervisor antes de enviar.</p>

<h4>O cronograma</h4>
<p>Um cronograma útil diz o que será feito em cada problema e o que fica pronto em cada etapa. Para um ano, ele pode ser assim:</p>
<div class="tab-wrap"><table class="tab-texto">
<thead><tr><th>Meses</th><th>O que fazer</th><th>O que fica pronto</th></tr></thead>
<tbody>
<tr><td>1 e 2</td><td>Leitura dirigida e seminários com o grupo.</td><td>Notas do seminário e exemplos do Problema 1.</td></tr>
<tr><td>3 a 5</td><td>Problema 1, a partir do primeiro caso.</td><td>Primeiro resultado escrito.</td></tr>
<tr><td>6 a 8</td><td>Problema 2; palestra ou minicurso num evento.</td><td>Rascunho do artigo.</td></tr>
<tr><td>9 a 11</td><td>Problema 3 e revisão do artigo.</td><td>Preprint e submissão.</td></tr>
<tr><td>12</td><td>Relatório e apresentação final.</td><td>Relatório entregue e lista do que ficou aberto.</td></tr>
</tbody></table></div>
<p>Aproveite o calendário do lugar, como a escola de verão, o simpósio e o seminário do grupo. Comece a escrever cedo: deixar o texto para o último mês quase nunca dá certo.</p>

<h4>O orçamento também é avaliado</h4>
<p>Esta dica é da professora <strong>Thaísa Raupp Tamusiunas</strong> (UFRGS): num projeto de pesquisa se avalia não só a matemática, mas também a organização dos recursos financeiros. Se o projeto pede recursos, é importante ter uma previsão realista, com referências para os valores. Não sei dizer em que generalidade isso se aplica, já que nem toda chamada pede orçamento, mas é bom ter em mente.</p>
<p>Uma tabela simples resolve: o item, a quantidade, o valor, de onde veio o valor (a tabela da agência de fomento, um orçamento, um preço com a data da consulta) e para qual parte do projeto ele serve.</p>

<h4>Um projeto, várias chamadas</h4>
<p>Não é preciso começar do zero a cada edital. O contexto e os resultados anteriores podem ser quase os mesmos; o recorte dos problemas e a relação com o lugar é que mudam.</p>
<div class="tab-wrap"><table class="tab-texto">
<thead><tr><th>Costuma ficar</th><th>Precisa mudar</th></tr></thead>
<tbody>
<tr><td>O contexto e as definições</td><td>O título e o resumo, conforme o recorte</td></tr>
<tr><td>Os seus resultados</td><td>A situação dos seus artigos</td></tr>
<tr><td>A parte comum dos problemas</td><td>O problema que conversa com o supervisor ou com o departamento</td></tr>
<tr><td>A base das referências</td><td>Os trabalhos recentes e os de quem está lá</td></tr>
<tr><td>A ideia do cronograma</td><td>As datas, a duração e os eventos</td></tr>
</tbody></table></div>
<p>Vale guardar três tamanhos do mesmo projeto: o texto completo, uma versão de duas páginas e uma de dois mil caracteres sem fórmulas. Formulários na internet quase sempre pedem a menor, e cortar com pressa é difícil.</p>
<p>Se a chamada pedir impacto social ou relação com os Objetivos de Desenvolvimento Sustentável, escreva uma ligação que você consiga defender numa conversa. Formação de professores e de alunos, material aberto e colaboração entre instituições são contribuições reais da matemática. Não prometa uma aplicação que o projeto não vai fazer.</p>

<h4>Peça para alguém ler</h4>
<p>Foi o que mais melhorou os meus. O ideal são duas leituras: uma pessoa da área, para dizer se os problemas são bons e cabem no prazo, e outra de fora, para dizer onde se perdeu. Pergunte à segunda: “qual é a pergunta deste projeto?”. Se a resposta demorar, volte à primeira página.</p>

<h4>Antes de enviar</h4>
<ul class="checar">
<li>Os objetivos do resumo são os mesmos problemas do texto, na mesma ordem.</li>
<li>Nome da instituição, do supervisor, número do edital e datas do cronograma são os desta chamada, e não os da anterior.</li>
<li>As palavras-chave estão preenchidas, e nenhuma citação ficou como [?].</li>
<li>As referências têm ano e editora ou revista, e os nomes próprios nos títulos estão com maiúscula. No BibTeX, isso pede chaves: {M}öbius.</li>
<li>A situação de cada artigo é a mesma no projeto, no memorial e no Lattes.</li>
<li>Os colaboradores citados sabem disso e concordaram. O resumo pode ficar público.</li>
<li>O prazo e a declaração sobre recursos estão certos: dizer que não precisa de nada pode deixar o projeto fora de editais futuros.</li>
<li>O arquivo respeita páginas, fonte, espaçamento e número de caracteres.</li>
</ul>

<h4>Um modelo para começar</h4>
<p>O modelo tem o esqueleto acima, com uma instrução curta em cada parte. Preencha, apague as instruções e adapte ao edital.</p>
<div class="lks"><a href="materiais/concursos/modelo-projeto-de-pesquisa.docx">Baixar o modelo em Word (.docx)</a> <a href="materiais/concursos/modelo-projeto-de-pesquisa.tex">Baixar o modelo em LaTeX (.tex)</a></div>
<p><strong>Para sair do zero hoje:</strong> escreva três perguntas que ficaram da sua tese. Para cada uma, anote o que já se sabe, qual é o caso mais simples e quanto tempo levaria. Fique com as que cabem no prazo. O contexto se escreve depois, para chegar até elas.</p>` },
  { id: "vo-plano-aula", titulo: "Como fazer um plano de aula, com um modelo", html: `
<p>O plano de aula é um texto curto, de uma ou duas páginas, que responde a três perguntas: o que o aluno vai saber fazer no fim, como a aula chega lá e como você vai saber se deu certo.</p>
<blockquote>
<p><strong>Confira primeiro o edital.</strong> Veja se o plano é exigido, se há um modelo próprio, quando e em quantas cópias entregar, a duração da aula e quanto o plano vale no barema. Se a instituição tiver um modelo, use o dela.</p>
</blockquote>
<p>O barema mostra onde caprichar. Na <a href="https://sites.uel.br/prorh/wp-content/uploads/2024/07/Resolucao-CEPE-n.-82-2023-regulamenta-Concurso-Publico-Docente.pdf">resolução da UEL de 2023</a>, por exemplo, o plano vale até 100 pontos: 40 para o conteúdo, 20 para os procedimentos didáticos e 10 para cada um dos outros itens, que são adequação ao tema, objetivos, avaliação e referências. Em outro lugar a conta será outra.</p>

<h4>Como fazer, em seis passos</h4>
<ol>
<li><strong>Recorte o tema.</strong> O ponto sorteado é grande; a aula é pequena. De “transformações lineares”, por exemplo, tire uma pergunta que caiba no tempo.</li>
<li><strong>Escreva o objetivo geral em uma frase.</strong> Comece por um verbo que dê para verificar: determinar, calcular, demonstrar, interpretar, comparar. “Compreender”, sozinho, é difícil de avaliar.</li>
<li><strong>Quebre em três ou quatro objetivos específicos.</strong> Cada um corresponde a um pedaço da aula.</li>
<li><strong>Liste os pré-requisitos.</strong> Só o que a aula usa de fato.</li>
<li><strong>Divida a aula em momentos, com minutos.</strong> Abertura, problema, desenvolvimento, participação da turma e fechamento. A soma tem de dar o tempo do edital, com uma folga.</li>
<li><strong>Feche com avaliação, recursos e referências.</strong> Diga como vai verificar cada objetivo e cite só os livros que usou.</li>
</ol>

<h4>Modelo para preencher</h4>
<div class="tab-wrap"><table class="tab-texto">
<tbody>
<tr><th>Identificação</th><td>Instituição, edital e área. Seu nome. Data e duração.</td></tr>
<tr><th>Ponto sorteado</th><td>Copie como está no edital.</td></tr>
<tr><th>Tema da aula</th><td>O seu recorte do ponto.</td></tr>
<tr><th>Público</th><td>Curso e disciplina em que a aula caberia.</td></tr>
<tr><th>Pré-requisitos</th><td>De dois a quatro itens.</td></tr>
<tr><th>Objetivo geral</th><td>No fim da aula, o aluno deve ser capaz de [verbo] [o quê].</td></tr>
<tr><th>Objetivos específicos</th><td>Três ou quatro, cada um com um verbo.</td></tr>
<tr><th>Conteúdo</th><td>Os tópicos, na ordem em que aparecem.</td></tr>
<tr><th>Metodologia</th><td>Uma frase: expositiva dialogada, resolução de problemas, trabalho em grupos.</td></tr>
<tr><th>Desenvolvimento</th><td>Os momentos da aula, com os minutos de cada um.</td></tr>
<tr><th>Recursos</th><td>Quadro, projetor, material impresso.</td></tr>
<tr><th>Avaliação</th><td>Pergunta durante a aula, exercício no fim, lista para casa.</td></tr>
<tr><th>Referências</th><td>De três a cinco, as que você usou.</td></tr>
</tbody></table></div>
<div class="lks"><a href="materiais/concursos/modelo-plano-de-aula.docx">Baixar o modelo em Word (.docx)</a> <a href="materiais/concursos/modelo-plano-de-aula.tex">Baixar o modelo em LaTeX (.tex)</a></div>

<h4>Um exemplo preenchido</h4>
<div class="tab-wrap"><table class="tab-texto">
<tbody>
<tr><th>Ponto</th><td>Espaços vetoriais e transformações lineares.</td></tr>
<tr><th>Tema</th><td>Encontrar uma transformação linear a partir de uma informação geométrica: a projeção ortogonal sobre o plano x + y + z = 0.</td></tr>
<tr><th>Público</th><td>Álgebra Linear, na graduação.</td></tr>
<tr><th>Pré-requisitos</th><td>Base e dimensão; núcleo e imagem; uma transformação linear fica determinada pelos valores numa base.</td></tr>
<tr><th>Objetivo geral</th><td>Determinar a expressão de uma transformação linear escolhendo uma base adequada ao problema.</td></tr>
<tr><th>Objetivos específicos</th><td>Interpretar a projeção geometricamente; identificar núcleo e imagem pelo desenho; montar uma base com dois vetores do plano e o vetor normal; obter a expressão na base canônica.</td></tr>
<tr><th>Metodologia</th><td>Expositiva dialogada, com perguntas à turma em cada etapa.</td></tr>
<tr><th>Desenvolvimento (40 min)</th><td>
<p><strong>5 min.</strong> Retomar os pré-requisitos e apresentar o problema.</p>
<p><strong>8 min.</strong> Desenho do plano. O que acontece com um vetor do plano? E com um perpendicular a ele?</p>
<p><strong>7 min.</strong> A base: u = (1, −1, 0) e v = (1, 0, −1), no plano, e w = (1, 1, 1), normal. Então T(u) = u, T(v) = v e T(w) = 0.</p>
<p><strong>13 min.</strong> Escrever (x, y, z) nessa base e aplicar T: T(x, y, z) = ⅓(2x − y − z, −x + 2y − z, −x − y + 2z).</p>
<p><strong>4 min.</strong> Conferir: a imagem é o plano, o núcleo é a reta gerada por w, e as dimensões somam 3.</p>
<p><strong>3 min.</strong> Fechamento: a base certa simplificou a conta. Na próxima aula, isso vira diagonalização.</p></td></tr>
<tr><th>Avaliação</th><td>Na aula, pedir T de um vetor novo. Para casa, uma lista com a projeção sobre outro plano e a pergunta: por que não funciona com x + y + z = 1?</td></tr>
</tbody></table></div>

<h4>O mesmo tema, de outro jeito</h4>
<p>Para trocar a metodologia, quase nada muda no plano: tema, objetivos e pré-requisitos continuam iguais. Mudam a metodologia e o desenvolvimento. Numa versão em grupos, o mesmo problema vira um guia com perguntas curtas, os alunos trabalham em grupos de três ou quatro, você circula fazendo perguntas, e cada grupo registra uma etapa no quadro. Vale ter as duas versões prontas e escolher conforme o lugar. Só diga no plano que a aula é ativa se ela for mesmo.</p>

<h4>Antes de entregar</h4>
<ul class="checar">
<li>Cada objetivo aparece em algum momento da aula e em alguma avaliação.</li>
<li>Os minutos somam o tempo do edital, e a aula já foi ensaiada com relógio.</li>
<li>O plano e a aula são os mesmos: o que está escrito será feito.</li>
<li>Se houver lista de exercícios, levo também a solução.</li>
<li>Ponto, data, área e número do edital conferem.</li>
</ul>
<p>Para escolher o que pôr em cada momento, veja as sugestões de aula por tema no <a href="#concursos" data-ir="pontos">buscador</a>.</p>` },
  { id: "vo-bancas", titulo: "Como ler um trabalho e participar de uma banca", html: `
<p>Estas dicas servem para bancas de TCC, mestrado e iniciação científica e para pareceres de relatório. Elas juntam duas fontes: os conselhos que recebi do professor <strong>Marcelo Muniz Alves</strong> (UFPR) quando fui convidado para uma banca de mestrado, recém-doutor, resumidos por mim e dados para aquele cenário; e o roteiro que uso para revisar os relatórios dos meus orientandos.</p>
<p>O Marcelo lembra que os critérios aparecem naturalmente se você pensar em como estuda um artigo e em como gostaria que ele estivesse escrito. É subjetivo, e é por isso que existe uma banca: se todos esperassem a mesma coisa, bastava chamar uma pessoa.</p>

<h4>A postura (Marcelo)</h4>
<ul>
<li>De um recém-doutor se espera, antes de tudo, que leia o texto inteiro com atenção, desde o início.</li>
<li>Fale numa boa com o candidato: em geral, ele está apavorado.</li>
<li>Às vezes não está. Observe a reação dele, para saber se leva a sério as correções.</li>
<li>Lembre o nível do trabalho. Muitas vezes o aluno trabalha localmente e não tem muita ideia do que há em volta.</li>
</ul>

<h4>Checklist de leitura</h4>
<p><strong>1. Primeira passada: o todo</strong></p>
<ul class="checar">
<li>Li o resumo e a introdução antes do resto. O resumo chama à leitura? A introdução dá o contexto, explica a estrutura e diz qual é o resultado principal? <em>(Marcelo)</em></li>
<li>Entendi o que o texto supõe que o leitor já saiba, e ele deixa isso claro. <em>(Marcelo)</em> Numa dissertação de álgebra, por exemplo, há quem recorde até a definição de anel e há quem já a suponha conhecida. As duas escolhas são boas, desde que o ponto de partida fique claro.</li>
<li>Anotei o que está bom, com a página. Isso também vai para a devolutiva.</li>
<li>Escolhi qual numeração de página vou citar: a impressa ou a do PDF.</li>
</ul>
<p><strong>2. Segunda passada: a matemática</strong></p>
<ul class="checar">
<li>As definições e os enunciados estão claros, e conferi cada definição com uma fonte.</li>
<li>Segui as demonstrações passo a passo. Onde entra cada hipótese?</li>
<li>Conferi os diagramas e as figuras.</li>
<li>Sei de que resultado cada resultado depende, e não há círculo.</li>
<li>As definições e os resultados têm exemplos. <em>(Marcelo)</em></li>
<li>Separei o que o texto demonstra, o que cita da literatura e o que é só intuição. Alguma afirmação é mais forte do que aquilo que a sustenta?</li>
</ul>
<p><strong>3. Terceira passada: o texto</strong></p>
<ul class="checar">
<li>A notação é homogênea? Espaços vetoriais não podem ser U, V, W num capítulo e A, B, C no outro. <em>(Marcelo)</em></li>
<li>As equações estão bem diagramadas? <em>(Marcelo)</em></li>
<li>Há muitos ou poucos erros de escrita? <em>(Marcelo)</em></li>
<li>Siglas, maiúsculas e expressões coloquiais estão cuidadas.</li>
<li>Fica claro que artigo ou livro foi usado em cada parte? <em>(Marcelo)</em></li>
<li>Tudo o que é citado está na lista de referências, e tudo o que está na lista é citado. Autor, título, ano e páginas conferem.</li>
</ul>
<p><strong>4. Antes de fechar</strong></p>
<ul class="checar">
<li>Reli o resumo e a introdução. O texto entrega o que eles prometem? O ideal é ler os dois duas vezes; na prática, diz o Marcelo, uma já está bom demais.</li>
<li>Separei os erros que afetam a matemática dos detalhes de escrita.</li>
<li>Marquei como “não verificado” o que não consegui conferir.</li>
</ul>

<h4>A crítica sanduíche</h4>
<p>Uma coisa boa, uma coisa não boa, uma coisa boa. O elogio de abertura mostra que você leu e tira o medo; a crítica vem no meio, com um caminho para resolver; o fechamento lembra o que já funciona e dá vontade de continuar. Por exemplo:</p>
<blockquote>
<p><strong>Boa:</strong> “O exemplo da página 12 deixa a definição muito clara.”</p>
<p><strong>Não boa:</strong> “Na proposição seguinte, a volta não está demonstrada. Sugiro começar pelo caso finito, que você já tem.”</p>
<p><strong>Boa:</strong> “A ideia da prova está certa, e com esse passo ela fica completa.”</p>
</blockquote>
<p>Dois cuidados. O elogio precisa ser verdadeiro e específico: “bom trabalho” não ajuda ninguém. E o recheio não pode sumir: se há um erro na matemática, o aluno deve sair sabendo qual é, onde está e como começar a corrigir.</p>

<h4>Roteiro para escrever a devolutiva</h4>
<ol>
<li><strong>Abertura.</strong> Um parágrafo curto: o que está bom, o tamanho do que falta e qual numeração de página você usou.</li>
<li><strong>Os pontos mais importantes.</strong> Uma lista curta do que afeta a matemática, uma linha para cada um, e a ordem em que você sugere resolver.</li>
<li><strong>Correções por página.</strong> Em ordem crescente, cada item com um rótulo (matemática, escrita, citação, figura). Sempre que der, junte uma sugestão de texto e a fonte que você consultou.</li>
<li><strong>Resultados.</strong> Para cada um, diga se está certo, se falta um passo ou se há erro, com uma dica. O que está certo também merece ser dito.</li>
<li><strong>Referências.</strong> O que corrigir, o que acrescentar e o que só o aluno pode resolver, voltando às fontes dele.</li>
<li><strong>Perguntas de escrita.</strong> Em vez de reescrever pelo aluno, pergunte: “de quem se fala aqui?”, “o que o leitor precisa saber antes deste parágrafo?”.</li>
<li><strong>Fechamento.</strong> Volte ao que está bom, lembre que não é preciso resolver tudo de uma vez e diga por onde começar.</li>
</ol>

<h4>Como dizer</h4>
<div class="tab-wrap"><table class="tab-texto">
<thead><tr><th>Em vez de</th><th>Experimente</th></tr></thead>
<tbody>
<tr><td>“Você não entendeu a definição.”</td><td>“Com esta definição, o exemplo 2 fica de fora. Era essa a intenção?”</td></tr>
<tr><td>“A prova está errada.”</td><td>“O passo da linha 5 usa que G é finito. Onde isso foi suposto?”</td></tr>
<tr><td>“Texto confuso.”</td><td>“Eu me perdi neste parágrafo. Sugiro dizer antes aonde ele quer chegar.”</td></tr>
<tr><td>“Faltam referências.”</td><td>“De onde vem este resultado? Vale citar o livro e o número do teorema.”</td></tr>
</tbody></table></div>
<p>Aponte o efeito no leitor ou na matemática, nunca a pessoa. Verbos como “sugiro”, “vale” e “podemos” ajudam.</p>

<h4>Como devolver</h4>
<ul>
<li><strong>Na defesa:</strong> comece por uma coisa boa, leve poucas perguntas, as que rendem conversa, e termine por outra coisa boa. Os erros de digitação vão por escrito.</li>
<li><strong>Por escrito:</strong> entregue as anotações organizadas ao aluno e ao orientador, com os pontos importantes separados dos detalhes.</li>
<li><strong>Depois:</strong> deixe claro o que é correção necessária e o que é sugestão, e fique à disposição para conversar.</li>
</ul>

<h4>Antes da defesa: mande as perguntas</h4>
<p>Se possível, é de bom tom enviar ao aluno, alguns dias antes da defesa, as suas considerações e as perguntas que você pretende fazer. Assim ele pode se preparar e chega sem medo.</p>` },
];
