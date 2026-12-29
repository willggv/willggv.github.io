// Sugestões para a aula didática, no buscador da página Concursos (#pontos).
// AULAS_PONTOS: a chave é o título do ponto em assets/pontos.js; cada item traz
//   x: os exemplos da aula expositiva, na ordem; d: o que demonstrar na aula teórica;
//   m: como equilibrar na aula mista; f: a pergunta para fechar com a turma.
// AULA_TIPOS: os roteiros, com tempos para 50 minutos. {x}, {d}, {m} e {f} são trocados pelo texto do ponto.
const AULA_AVISO = "Acertar o que a banca gostaria de ver numa aula didática é mais difícil do que na prova escrita: depende do lugar, da banca e também de você. Estas sugestões não garantem isso. Elas servem para sair do zero e pelo menos começar.";
const AULA_TIPOS = [
  { t: "Mais expositiva, com exemplos", q: "Quando a banca quer ver sobretudo a sua didática, o que é provável num instituto federal, na UTFPR ou em turmas de início de curso.",
    r: [
      ["5 min", "Abertura", "Comece pela pergunta ou pelo problema do primeiro parágrafo do esqueleto. Diga aonde a aula quer chegar."],
      ["8 min", "Definição", "Faça a definição sair de um exemplo. Mostre logo um caso que não serve."],
      ["22 min", "Exemplos", "{x}"],
      ["7 min", "O resultado", "Enuncie com cuidado e explique a ideia da demonstração em palavras ou com um desenho. Diga que é a ideia, e não a prova."],
      ["5 min", "Pergunta para a turma", "{f}"],
      ["3 min", "Fechamento", "Retome o problema da abertura e aponte, em uma frase, um assunto mais avançado que vem depois."],
    ] },
  { t: "Mais teórica, com demonstrações", q: "Quando a vaga é de uma área específica, em universidade grande ou com pós-graduação, e você tem segurança para demonstrar sem olhar as anotações.",
    r: [
      ["5 min", "Abertura", "Motive em poucas frases e diga qual teorema vai ser demonstrado."],
      ["8 min", "Definições e notação", "Só o que a demonstração usa, com um exemplo de cada."],
      ["5 min", "O enunciado", "Escreva-o num canto do quadro que não será apagado e explique cada hipótese."],
      ["20 min", "A demonstração", "{d}"],
      ["7 min", "As hipóteses", "Mostre um exemplo em que falta uma hipótese e o resultado falha. O quarto parágrafo do esqueleto ajuda."],
      ["5 min", "Fechamento", "{f} Termine com uma consequência ou uma ligação com outra área."],
    ] },
  { t: "Mista e equilibrada", q: "Quando você não conhece bem a banca. Costuma ser um bom ponto de partida: dá para puxar para um lado ou para o outro nos ensaios.",
    r: [
      ["5 min", "Abertura", "Comece por um problema concreto e diga o que vai ser explicado e o que vai ser demonstrado."],
      ["8 min", "Definição", "Um exemplo antes, a definição e um caso que não serve."],
      ["27 min", "O centro da aula", "{m}"],
      ["6 min", "Pergunta para a turma", "{f}"],
      ["4 min", "Fechamento", "Volte ao problema da abertura, resuma e aponte um assunto mais avançado."],
    ] },
];
const AULA_APOIO = [
  ["Uma folha, e só uma", "Escreva o objetivo da aula em uma frase, o que o aluno já precisa saber e os blocos com os horários. Ela é para uma consulta rápida, não para ler: a aula deve sair de cabeça."],
  ["O quadro", "Desenhe antes como ele vai ficar: o que permanece até o fim, o que pode ser apagado e onde vão as figuras. Letra legível, sempre."],
  ["O que cortar e o que acrescentar", "Marque um exemplo que pode sair, se o tempo apertar, e deixe outro pronto, se sobrar."],
  ["Um pouco além", "Tenha um exemplo fora dos livros de sempre e uma ligação com um tópico mais avançado, sem entrar em detalhes e sem fugir do tema."],
  ["Perguntas prováveis", "Prepare respostas curtas: onde entra cada hipótese, o que falha sem ela, para que serve e como você explicaria a um aluno com dificuldade."],
  ["O ensaio", "Dê a aula inteira em voz alta, no quadro e com relógio, até soltar as anotações. Se puder, peça a alguém que assista."],
  ["O edital", "Confira a duração, o recurso permitido e se é preciso entregar plano de aula. Os tempos daqui são para 50 minutos: ajuste aos do edital."],
];
const AULAS_PONTOS = {
  // Cálculo e análise
  "Multiplicadores de Lagrange": {
    x: "O retângulo de maior área com perímetro fixo; o ponto de uma reta mais próximo da origem; o máximo e o mínimo de xy no círculo x² + y² = 1, com as curvas de nível tangentes ao círculo.",
    d: "O teorema com uma restrição, por curvas contidas nela. Se houver tempo, aplique ao máximo de ⟨Ax, x⟩ na esfera e obtenha um autovetor de A simétrica.",
    m: "Resolva xy no círculo pelo desenho das curvas de nível, conjecture ∇f = λ∇g, demonstre com uma curva na restrição e aplique a um segundo exemplo.",
    f: "Se ∇f = λ∇g num ponto, ele é sempre um extremo?" },
  "Máximos e mínimos de funções de várias variáveis": {
    x: "x² + y², x² − y² e x³ − 3x + y², com os gráficos; depois, a caixa sem tampa de volume fixo que gasta menos material.",
    d: "Que extremo interior é ponto crítico e, em seguida, o teste da hessiana no caso positiva definida, por Taylor e pela compacidade da esfera.",
    m: "Classifique os pontos críticos de x³ − 3x + y² pelo gráfico, enuncie o teste e demonstre só o caso do mínimo. Os outros ficam por analogia.",
    f: "O que o teste diz sobre x⁴ + y⁴ e x⁴ − y⁴ na origem?" },
  "Derivada de funções de várias variáveis e regra da cadeia": {
    x: "O plano tangente a x² + y² num ponto; a temperatura ao longo de um caminho, pela regra da cadeia; a mudança para coordenadas polares.",
    d: "Que diferenciável implica contínua e, depois, a regra da cadeia, com os dois restos escritos lado a lado.",
    m: "Calcule a variação da temperatura num caminho de dois jeitos, substituindo e pela regra da cadeia. Demonstre a regra para f(γ(t)) e enuncie o caso geral.",
    f: "Ter todas as derivadas parciais num ponto garante a continuidade ali?" },
  "Teoremas da função inversa e da função implícita": {
    x: "O círculo e os dois pontos em que y não é função de x; uma curva como x³ + y³ = 6xy, com a reta tangente em (3, 3) por derivação implícita; as coordenadas polares e o que ocorre na origem.",
    d: "A função implícita para F(x, y) = 0 no plano: existência pelo sinal de ∂F/∂y e pelo Valor Intermediário, depois continuidade e derivada. Cabe melhor no tempo do que o caso geral.",
    m: "Trabalhe o círculo e a reta tangente a x³ + y³ = 6xy. Depois demonstre o caso de duas variáveis pelo sinal da derivada parcial e enuncie a versão geral.",
    f: "Em que pontos do círculo não dá para escrever y como função de x? E x como função de y?" },
  "Teoremas de Green, Gauss e Stokes": {
    x: "O trabalho do campo (−y, x) no círculo; a área da elipse por integral de linha; e o planímetro, que mede áreas percorrendo a fronteira.",
    d: "O Teorema de Green numa região simples nas duas direções, uma parcela de cada vez, e como passar a regiões que se decompõem nesses pedaços.",
    m: "Calcule o trabalho de (−y, x) no círculo pela definição e por Green. Demonstre a parcela em P e deixe a de Q como simétrica. Feche com a área da elipse.",
    f: "Por que Green não se aplica a (−y, x)/(x² + y²) no disco unitário?" },
  "Integrais múltiplas e mudança de variáveis": {
    x: "O volume sob um plano num retângulo; uma integral que só sai ao trocar a ordem, como a de e^(y²) no triângulo 0 ≤ x ≤ y ≤ 1; a área do disco em polares.",
    d: "O caso linear da mudança de variáveis, em que o determinante mede a área do paralelogramo, e a passagem ao caso geral por aproximação, deixando claro o que é só ideia.",
    m: "Calcule a área do disco em cartesianas e em polares, explique o fator r por um pedacinho de coroa, demonstre o caso linear e termine com a gaussiana.",
    f: "O que acontece com a conta se esquecermos o fator r?" },
  "Teorema Fundamental do Cálculo": {
    x: "A distância percorrida a partir do gráfico da velocidade; a área sob x² em [0, 1] por retângulos e pelo teorema; a derivada da integral de cos(t²) até x.",
    d: "As duas partes, para f contínua: a primeira pelo valor médio para integrais, e a segunda como consequência da primeira.",
    m: "Parta do gráfico da velocidade, defina a função área e demonstre a primeira parte com o desenho da faixa entre x e x + h. Use a segunda para calcular a área sob x².",
    f: "O que há de errado em dizer que a integral de 1/x² de −1 a 1 vale −2?" },
  "Teorema do Valor Médio": {
    x: "O carro que passa por dois radares; x³ em [0, 2] e o ponto c; |x| em [−1, 1], em que falha; e a desigualdade |sen a − sen b| ≤ |a − b|.",
    d: "Rolle a partir de Weierstrass e, dele, o Valor Médio pela reta secante. Consequência: derivada nula num intervalo implica função constante.",
    m: "Conte a história dos radares, ache o ponto c para x³, enuncie Rolle com um desenho e demonstre o Valor Médio a partir dele. Aplique ao crescimento de funções.",
    f: "Se f′ = 0 em todo o domínio, f é constante? E se o domínio for a união de dois intervalos separados?" },
  "Limites e continuidade": {
    x: "(x² − 1)/(x − 1) perto de 1, com tabela e gráfico; uma função com salto; sen(1/x) perto de 0; e uma raiz de x³ + x − 1 pelo Valor Intermediário.",
    d: "O Teorema do Valor Intermediário, pelo supremo ou por bisseção. Diga em que passo a completude dos reais é usada.",
    m: "Trate dois limites, um que existe e um que não existe, defina continuidade e demonstre o Valor Intermediário por bisseção, que já ensina a calcular a raiz.",
    f: "Existe um instante em que a sua altura, em metros, foi exatamente 1? O que você está supondo?" },
  "Fórmula de Taylor": {
    x: "As retas e parábolas que imitam cos x em 0; uma aproximação de sen(0,1) com estimativa do erro; o limite de (1 − cos x)/x².",
    d: "A fórmula com resto de Lagrange, por uma função auxiliar e Rolle, e a irracionalidade de e como aplicação.",
    m: "Construa o polinômio de grau 2 pedindo que as derivadas coincidam, demonstre o resto no caso de ordem 1 e enuncie o geral. Calcule e com três casas.",
    f: "Quantos termos bastam para calcular e com erro menor que 0,001?" },
  "Sequências e séries numéricas": {
    x: "A soma 1/2 + 1/4 + 1/8 + ⋯ com um quadrado dividido em pedaços; 0,999… = 1; a harmônica, agrupada em blocos maiores que 1/2; a de 1/n² por comparação.",
    d: "A divergência da harmônica e o critério da razão, por comparação com uma série geométrica.",
    m: "Some a série geométrica, mostre a divergência da harmônica pelos blocos, enuncie a comparação e demonstre a razão a partir dela.",
    f: "Se o termo geral tende a zero, a série converge?" },
  "Sequências e séries de funções": {
    x: "xⁿ em [0, 1], com os gráficos; sen(nx)/n, que converge uniformemente, e o que ocorre com as derivadas; a série geométrica como função.",
    d: "Que o limite uniforme de contínuas é contínuo, pelos três épsilons, e o teste M de Weierstrass.",
    m: "Use xⁿ para mostrar que a convergência pontual não basta, desenhe a faixa de largura ε, demonstre o teorema da continuidade e aplique o teste M a um exemplo.",
    f: "xⁿ converge uniformemente em [0, 1/2]?" },
  "Espaços métricos e compacidade": {
    x: "A métrica usual, a do táxi e a discreta, com as bolas desenhadas; (0, 1) e uma cobertura que não se reduz; [0, 1] e a existência de máximo.",
    d: "Que [a, b] é compacto, pelo argumento do supremo, e que a imagem contínua de compacto é compacta.",
    m: "Mostre a cobertura de (0, 1) sem subcobertura finita, defina compacto, demonstre que contínua em compacto tem máximo e enuncie Heine–Borel.",
    f: "Num espaço com a métrica discreta, quais conjuntos são compactos?" },
  "Conexidade": {
    x: "Um intervalo e dois intervalos separados; ℝ sem um ponto e ℝ² sem um ponto; a curva do seno do topólogo, com desenho.",
    d: "Que os intervalos são conexos e que a imagem contínua de conexo é conexa. O Valor Intermediário sai em uma linha.",
    m: "Comece pelo Valor Intermediário, defina conexo, demonstre que a imagem contínua de conexo é conexa e use isso para ver que ℝ e ℝ² não são homeomorfos.",
    f: "Existe função contínua e sobrejetiva de [0, 1] em {0, 1}?" },
  "Teorema do Ponto Fixo de Banach": {
    x: "A tecla cosseno da calculadora; o mapa da cidade aberto no chão da própria cidade; o cálculo de √2 pela iteração de (x + 2/x)/2 em [1, 2].",
    d: "O teorema completo: a sequência de iterados é de Cauchy, o limite é ponto fixo, e ele é único. Inclua a estimativa do erro.",
    m: "Faça a iteração do cosseno, desenhe o diagrama em teia, demonstre o teorema e use a estimativa para dizer quantos passos bastam em √2.",
    f: "x ↦ x/2 em (0, 1) é uma contração. Por que não tem ponto fixo ali?" },
  "Equações diferenciais ordinárias: existência e unicidade": {
    x: "y′ = y, com a condição y(0) = 1; y′ = y², que explode em tempo finito; y′ = 3y^(2/3), com duas soluções pela origem.",
    d: "O Teorema de Picard pelo ponto fixo, com o cuidado na escolha do intervalo.",
    m: "Mostre a falta de unicidade em y′ = 3y^(2/3), enuncie Picard, transforme o problema em equação integral e faça as iterações para y′ = y. Dê só o plano do resto da prova.",
    f: "Duas soluções de y′ = y podem se cruzar?" },
  "Equações diferenciais lineares e sistemas": {
    x: "A mola sem atrito, y″ + y = 0; com atrito fraco e forte; e um caso de raiz dupla, y″ − 2y′ + y = 0.",
    d: "Que as soluções da homogênea de segunda ordem formam um espaço de dimensão 2, a partir da existência e unicidade.",
    m: "Resolva a mola testando exponenciais, explique as três possibilidades para as raízes e demonstre que duas soluções independentes dão todas as outras.",
    f: "Por que eˣ sozinha não basta em y″ − 2y′ + y = 0? Qual é a outra solução?" },
  "Funções holomorfas e Teorema de Cauchy": {
    x: "z² como função do plano, com o efeito numa grade; a conjugação, que não é derivável; a integral de 1/z e a de z² no círculo unitário.",
    d: "O Teorema de Goursat num triângulo, com as quatro subdivisões e a estimativa do perímetro.",
    m: "Deduza Cauchy–Riemann por dois caminhos, calcule as integrais de z² e 1/z no círculo e demonstre Cauchy por Green, com a hipótese extra de derivada contínua. Comente que Goursat a dispensa.",
    f: "Qual hipótese do Teorema de Cauchy falha para 1/z no círculo unitário?" },
  "Teorema dos Resíduos": {
    x: "O resíduo de 1/(z² + 1) em i; o de e^(1/z) em 0; e a integral de 1/(1 + x²) na reta, conferida com o arco tangente.",
    d: "O teorema, isolando as singularidades em círculos pequenos, e a fórmula do resíduo num polo de ordem m.",
    m: "Calcule a integral de (z − a)ⁿ num círculo, tire dela a definição de resíduo, demonstre o teorema com um desenho de dois polos e aplique a 1/(1 + x²).",
    f: "Por que a integral no arco grande tende a zero no caso de 1/(1 + x²)?" },
  "Medida e integral de Lebesgue": {
    x: "Contar dinheiro por ordem de chegada ou por valor da nota, que é a comparação de Lebesgue; ℚ com medida nula; a integral da função de Dirichlet; o conjunto de Cantor.",
    d: "O teorema da convergência monótona ou, supondo o Lema de Fatou, o da convergência dominada.",
    m: "Compare as duas maneiras de somar, mostre que ℚ tem medida nula, defina a integral por funções simples e demonstre a convergência dominada a partir de Fatou.",
    f: "Para fₙ = n em (0, 1/n) e 0 fora, o limite das integrais é a integral do limite?" },
  "Espaços normados e espaços de Banach": {
    x: "As bolas unitárias das normas 1, 2 e ∞ no plano; C[0, 1] com a norma do supremo; o operador derivada, que não é limitado.",
    d: "Que um operador linear é contínuo se, e só se, é limitado, e que C[0, 1] com a norma do supremo é completo.",
    m: "Desenhe as três bolas, defina operador limitado, demonstre a equivalência com a continuidade e mostre, com tⁿ, que a derivada não é limitada.",
    f: "Em dimensão finita existe operador linear descontínuo?" },
  "Zeros de funções e métodos iterativos": {
    x: "A raiz de x³ + x − 1 por bisseção; √2 pelo método de Newton, com tabela; e um chute inicial que faz Newton ficar oscilando, como x³ − 2x + 2 a partir de 0.",
    d: "A convergência quadrática de Newton perto de um zero simples, por Taylor.",
    m: "Compare bisseção e Newton na mesma equação, numa tabela. Deduza a fórmula de Newton pela reta tangente e demonstre a estimativa do erro.",
    f: "Quantos passos de bisseção em [0, 1] garantem erro menor que 0,001?" },
  "Teorema da Aplicação Aberta, Gráfico Fechado e Limitação Uniforme": {
    x: "A projeção de ℝ² em ℝ, que é aberta; a derivada em C¹[0, 1], com gráfico fechado; e funcionais em sequências finitas, limitados ponto a ponto e não uniformemente.",
    d: "A limitação uniforme a partir de Baire. É a mais curta das três e cabe com folga.",
    m: "Enuncie os três num quadro com hipótese e conclusão, demonstre a limitação uniforme e obtenha o gráfico fechado da aplicação aberta em poucas linhas.",
    f: "Onde a completude do domínio foi usada na demonstração?" },
  "Séries e transformada de Fourier": {
    x: "A onda quadrada e as primeiras somas parciais; a transformada da indicadora de [−1, 1]; e a ideia de separar as notas de um acorde.",
    d: "A desigualdade de Bessel e a convergência em média quadrática, ou a fórmula da transformada da derivada. Escolha uma só.",
    m: "Calcule os coeficientes da onda quadrada, explique-os como projeções ortogonais, demonstre Bessel e mostre o gráfico das somas parciais.",
    f: "O que a série de Fourier da onda quadrada vale no ponto do salto?" },
  "Métodos iterativos para sistemas lineares": {
    x: "Um sistema 2 × 2 com diagonal dominante, resolvido por Jacobi e por Gauss-Seidel em tabelas; o mesmo sistema com as equações trocadas, em que o método diverge.",
    d: "Que norma da matriz de iteração menor que 1 garante a convergência, e que a dominância diagonal estrita dá isso para Jacobi.",
    m: "Faça três iterações de cada método, observe a diferença, escreva a forma matricial e demonstre a convergência de Jacobi com diagonal dominante.",
    f: "Trocar a ordem das equações pode mudar a convergência?" },
  "Teorema de Poincaré–Bendixson": {
    x: "O retrato de fase do pêndulo; r′ = r(1 − r²), θ′ = 1, com o ciclo limite; e uma região em forma de anel de onde as órbitas não saem.",
    d: "O lema da monotonia numa seção transversal, com a Curva de Jordan, e a conclusão do teorema a partir dele, supondo a caixa de fluxo.",
    m: "Resolva r′ = r(1 − r²), θ′ = 1, desenhe o anel, enuncie o teorema e demonstre só o lema da monotonia, com o desenho.",
    f: "Por que o teorema não vale em dimensão 3?" },
  "Lema de Urysohn e Teorema de Tietze": {
    x: "A função d(x, A)/(d(x, A) + d(x, B)) num espaço métrico; o que é um espaço normal, com desenho; a extensão de uma função definida em dois intervalos fechados.",
    d: "O Lema de Urysohn, com os abertos indexados pelos racionais diádicos.",
    m: "Demonstre o caso métrico em uma linha, explique por que ele não serve em geral, construa os três primeiros abertos encaixados e descreva o passo de indução.",
    f: "Por que 1/x em (0, 1] não se estende de forma contínua a [0, 1]?" },
  "Teorema de Tychonoff": {
    x: "O quadrado como produto de intervalos; o cubo de Hilbert; as sequências de 0 e 1, comparando a topologia produto com a das caixas.",
    d: "O teorema por ultrafiltros ou pelo Teorema da Sub-base de Alexander. Escolha o caminho que você faz sem olhar.",
    m: "Demonstre o caso de dois fatores, mostre onde o argumento para em infinitos fatores e apresente a ideia da prova por ultrafiltros.",
    f: "Que aberto básico da topologia das caixas não é aberto na topologia produto?" },
  "Grupo fundamental e Teorema de Van Kampen": {
    x: "Laços no plano e no plano sem um ponto; a esfera; a figura oito, com os dois geradores; o toro como quadrado com lados colados.",
    d: "A parte dos geradores: todo laço é produto de laços em cada aberto. Deduza que a esfera é simplesmente conexa. Enuncie as relações.",
    m: "Explique a homotopia com desenhos, enuncie Van Kampen, demonstre a parte dos geradores e calcule a figura oito e o toro.",
    f: "Por que dois arcos que cobrem o círculo não servem para aplicar o teorema?" },

  // Álgebra linear e geometria
  "Teorema Espectral": {
    x: "A matriz de linhas (2, 1) e (1, 2), com os autovetores desenhados; a elipse 5x² + 4xy + 2y² = 1 e os seus eixos; uma rotação, que não é simétrica.",
    d: "O teorema real por indução. O primeiro autovetor vem do máximo de ⟨Ax, x⟩ na esfera.",
    m: "Diagonalize a matriz 2 × 2, observe a ortogonalidade, demonstre que ela sempre ocorre para autovalores distintos e dê o passo de indução.",
    f: "O produto de duas matrizes simétricas é simétrico?" },
  "Autovalores, autovetores e diagonalização": {
    x: "Uma reflexão e os seus autovetores; uma matriz 2 × 2 diagonalizada passo a passo; a sequência de Fibonacci; e uma matriz que não se diagonaliza.",
    d: "Que autovetores de autovalores distintos são independentes e o critério de diagonalização pela soma das dimensões dos autoespaços.",
    m: "Use Fibonacci como problema, calcule os autovalores, demonstre a independência dos autovetores e termine com a fórmula fechada.",
    f: "Uma matriz com um único autovalor pode ser diagonalizável? Quais são elas?" },
  "Transformações lineares e Teorema do Núcleo e da Imagem": {
    x: "A projeção no plano, com núcleo e imagem desenhados; a derivada em polinômios de grau até 3; um sistema linear visto como T(x) = b.",
    d: "O teorema, completando uma base do núcleo, e a equivalência entre injetiva e sobrejetiva quando as dimensões são iguais.",
    m: "Ache núcleo e imagem na projeção e na derivada, conte as dimensões, conjecture a igualdade e demonstre.",
    f: "Existe transformação linear injetiva de ℝ³ em ℝ²?" },
  "Espaços vetoriais, base e dimensão": {
    x: "Retas e planos pela origem; polinômios de grau até 2; as soluções de um sistema homogêneo e uma base para elas.",
    d: "O lema da troca e, dele, que duas bases têm o mesmo número de elementos.",
    m: "Ache duas bases diferentes do mesmo plano, note que têm o mesmo tamanho e demonstre o caso geral a partir do fato sobre sistemas homogêneos com mais incógnitas que equações.",
    f: "Três vetores de ℝ² podem ser linearmente independentes?" },
  "Determinantes e sistemas lineares": {
    x: "Dois sistemas 2 × 2, um com solução única e um sem; a área do paralelogramo; um 3 × 3 por escalonamento, acompanhando o determinante.",
    d: "Que a matriz é invertível se, e só se, o determinante não é zero, por operações elementares. Se der tempo, det(AB) = det A · det B.",
    m: "Mostre pela área como cada operação muda o determinante, calcule um 3 × 3 por escalonamento e demonstre o critério de invertibilidade.",
    f: "O que acontece com o determinante de uma matriz 3 × 3 se dobramos todas as entradas?" },
  "Forma canônica de Jordan": {
    x: "Um bloco 2 × 2 que não se diagonaliza; uma matriz 3 × 3 com a base construída passo a passo; as potências de um bloco de Jordan.",
    d: "O caso nilpotente, com as cadeias, e como a decomposição em autoespaços generalizados reduz tudo a ele.",
    m: "Trabalhe um exemplo 3 × 3 nilpotente, explique as cadeias por um diagrama de setas, enuncie o teorema e demonstre a unicidade pelas dimensões dos núcleos.",
    f: "Quantas formas de Jordan existem para uma matriz 3 × 3 nilpotente?" },
  "Produto interno e projeção ortogonal": {
    x: "O ponto de uma reta mais próximo de outro; Gram–Schmidt com dois vetores; a reta que melhor se ajusta a três pontos.",
    d: "Cauchy–Schwarz e o teorema da projeção em subespaço de dimensão finita, com a unicidade.",
    m: "Resolva o ajuste de três pontos como problema de distância, demonstre o teorema da projeção e volte ao ajuste com as equações normais.",
    f: "Se v é ortogonal a todos os vetores de uma base, quem é v?" },
  "Cônicas e quádricas": {
    x: "A elipse feita com barbante; a parábola e a antena; e a equação 5x² + 4xy + 2y² = 1, com a rotação que elimina o termo xy.",
    d: "A classificação das equações de segundo grau em duas variáveis, pela diagonalização e pelo completamento de quadrados.",
    m: "Deduza a equação da elipse pelos focos, faça a rotação num exemplo e demonstre que os sinais dos autovalores decidem o tipo, com os casos degenerados à parte.",
    f: "Que curva é xy = 1? Qual rotação mostra isso?" },
  "Curvas e superfícies: curvatura": {
    x: "O círculo osculador de uma curva; o plano, o cilindro e a esfera; a sela; e a casca de laranja que não se achata sem rasgar.",
    d: "As fórmulas das curvaturas a partir das duas formas fundamentais, ou o Theorema Egregium em coordenadas ortogonais. O caso geral toma tempo demais.",
    m: "Calcule a curvatura do cilindro e da esfera, enuncie o Theorema Egregium, dê o plano da prova e conclua que nenhum mapa plano da Terra é fiel.",
    f: "O cone tem curvatura gaussiana nula fora do vértice? Como ver isso com papel?" },
  "Geometria euclidiana e axiomática": {
    x: "A soma dos ângulos por recorte de papel; a construção da mediatriz com régua e compasso; um triângulo na esfera com três ângulos retos.",
    d: "Que a soma dos ângulos é 180°, e o teorema do ângulo externo sem usar as paralelas.",
    m: "Recorte o triângulo, pergunte se isso é uma prova, demonstre pela paralela e mostre a esfera como lugar em que o resultado falha.",
    f: "Em que frase da demonstração usamos o axioma das paralelas?" },

  // Álgebra
  "Teorema de Lagrange para grupos finitos": {
    x: "As simetrias do triângulo e os seus subgrupos; as classes laterais num relógio de 12 horas; as ordens dos elementos de S₃.",
    d: "O teorema completo: as classes particionam o grupo e têm o mesmo tamanho. Depois, dois corolários.",
    m: "Liste os subgrupos de S₃ e note as ordens, desenhe as classes, demonstre o teorema e tire o Pequeno Teorema de Fermat.",
    f: "Um grupo de ordem 7 pode ter subgrupos além dos triviais?" },
  "Homomorfismos e grupos quocientes": {
    x: "Par e ímpar; o relógio ℤ/12; o determinante de matrizes invertíveis; e um subgrupo de S₃ que não é normal, com a operação que não funciona.",
    d: "Que a operação nas classes está bem definida quando o subgrupo é normal, e o Primeiro Teorema do Isomorfismo.",
    m: "Mostre em S₃ uma conta que depende do representante, defina subgrupo normal, demonstre o Teorema do Isomorfismo e aplique ao determinante.",
    f: "A que grupo conhecido ℝ/ℤ é isomorfo? Qual é o homomorfismo?" },
  "Teoremas de Sylow": {
    x: "Os subgrupos de Sylow de S₃ e de A₄; um grupo de ordem 15; e um de ordem 20, que não pode ser simples.",
    d: "A existência, por ação do grupo em subconjuntos ou por indução com a equação de classes. Enuncie as outras partes e use-as.",
    m: "Ache os Sylow de S₃, enuncie os três teoremas, demonstre a existência e classifique os grupos de ordem 15.",
    f: "Quantos 5-subgrupos de Sylow pode ter um grupo de ordem 20?" },
  "Ações de grupos": {
    x: "As simetrias do quadrado nos vértices; as rotações do cubo, contadas pela órbita de uma face; os colares de contas, com o Lema de Burnside.",
    d: "O teorema da órbita e do estabilizador e, a partir dele, a equação de classes e o centro dos p-grupos.",
    m: "Conte as rotações do cubo, demonstre o teorema da órbita e do estabilizador e use Burnside num colar pequeno.",
    f: "Quantas rotações tem o tetraedro regular? Conte pela órbita de um vértice." },
  "Grupos de permutações": {
    x: "O embaralhamento de quatro cartas em ciclos; a ordem de uma permutação pelo mmc; o jogo do 15 e uma posição impossível.",
    d: "Que o sinal está bem definido, contando inversões, e o Teorema de Cayley.",
    m: "Escreva permutações em ciclos, demonstre que uma transposição troca o sinal e explique por que uma certa posição do jogo do 15 não se resolve.",
    f: "Qual é a maior ordem de um elemento de S₅?" },
  "Grupos abelianos finitos": {
    x: "ℤ/2 × ℤ/2 e ℤ/4, pelas tabelas; ℤ/6 e ℤ/2 × ℤ/3; a lista dos grupos abelianos de ordem 72.",
    d: "A decomposição em partes primárias, por Bézout, e o passo do somando cíclico num p-grupo.",
    m: "Compare ℤ/4 com ℤ/2 × ℤ/2 pela ordem dos elementos, demonstre quando ℤ/m × ℤ/n é cíclico, enuncie a classificação e liste os de ordem 72.",
    f: "Quantos grupos abelianos de ordem 16 existem, a menos de isomorfismo?" },
  "Anéis e ideais": {
    x: "ℤ e os múltiplos de n; os polinômios que se anulam num ponto; ℝ[x]/(x² + 1), que é ℂ.",
    d: "Que I é maximal se, e só se, A/I é corpo, e a versão para ideais primos, num anel comutativo com unidade.",
    m: "Faça contas em ℝ[x]/(x² + 1), reconheça ℂ, demonstre o critério para ideais maximais e aplique a ℤ/n.",
    f: "Para quais n o anel ℤ/n é corpo?" },
  "Domínios euclidianos, principais e fatoriais": {
    x: "O algoritmo de Euclides em ℤ e em ℚ[x]; a divisão nos inteiros de Gauss, com a grade de pontos; as duas fatorações de 6 em ℤ[√−5].",
    d: "Que euclidiano implica principal e que, num domínio principal, irredutível implica primo. Daí a unicidade da fatoração.",
    m: "Mostre a falha em ℤ[√−5], demonstre que euclidiano implica principal e faça uma divisão nos inteiros de Gauss com o desenho.",
    f: "2 é primo nos inteiros de Gauss?" },
  "Polinômios e irredutibilidade": {
    x: "x² + 1 em ℝ e em ℂ; x⁴ + 4, que se fatora sem ter raiz real; x³ − 2 por Eisenstein e pela falta de raízes racionais.",
    d: "O critério de Eisenstein por redução módulo p, supondo o Lema de Gauss, ou o próprio Lema de Gauss. Escolha um.",
    m: "Discuta três polinômios que parecem iguais e não são, demonstre Eisenstein e aplique, com a troca de variável, a x⁴ + x³ + x² + x + 1.",
    f: "Um polinômio de grau 4 sem raízes em ℚ é irredutível em ℚ[x]?" },
  "Extensões de corpos e Teoria de Galois": {
    x: "ℚ(√2) e a conjugação; ℚ(√2, √3), com o diagrama de corpos e o de subgrupos lado a lado; a duplicação do cubo.",
    d: "A multiplicatividade dos graus e a impossibilidade de duplicar o cubo. A correspondência completa não cabe bem numa aula só.",
    m: "Monte o exemplo ℚ(√2, √3) inteiro, enuncie a correspondência, demonstre que automorfismos permutam raízes e aponte o que muda em ℚ(∛2).",
    f: "Quantos automorfismos tem ℚ(∛2)?" },
  "Corpos finitos": {
    x: "ℤ/5 e as suas tabelas; o corpo com 4 elementos por ℤ/2[x]/(x² + x + 1); um uso em códigos corretores de erros.",
    d: "Que a ordem é potência de primo e que o grupo multiplicativo é cíclico.",
    m: "Construa o corpo com 4 elementos, compare com ℤ/4, demonstre que a ordem é potência de primo e enuncie a existência e a unicidade.",
    f: "Por que não existe corpo com 6 elementos?" },
  "Teorema Fundamental da Álgebra": {
    x: "As raízes de z³ = 1 no plano; a imagem de círculos grandes e pequenos por um polinômio, com a ideia das voltas em torno da origem; a fatoração de x⁴ + 1 sobre ℂ e sobre ℝ.",
    d: "A prova pelo mínimo de |P(z)|, que só usa compacidade e raízes n-ésimas, ou a de Pérez-Marco, pela função implícita.",
    m: "Mostre a ideia das voltas com um desenho, demonstre pelo mínimo do módulo e termine com a fatoração sobre os reais.",
    f: "Por que todo polinômio real de grau ímpar tem raiz real? Precisamos do teorema?" },
  "Módulos": {
    x: "Grupos abelianos como ℤ-módulos; um operador linear como módulo sobre polinômios; ℤ/2, que não tem base.",
    d: "O Teorema do Isomorfismo e que todo módulo é quociente de um livre; ou a diagonalização de uma matriz inteira, para o teorema de estrutura.",
    m: "Compare com espaços vetoriais numa tabela do que vale e do que falha, diagonalize uma matriz inteira 2 × 2 e leia o grupo abeliano que ela apresenta.",
    f: "Em ℤ, visto como ℤ-módulo, {2, 3} gera? Contém uma base?" },
  "Localização de anéis": {
    x: "De ℤ a ℚ; as frações de denominador ímpar; as funções racionais definidas num ponto; e ℤ/6 localizado em (2), que dá ℤ/2.",
    d: "A propriedade universal e a correspondência entre ideais primos.",
    m: "Parta das frações usuais, mostre em ℤ/6 por que a relação precisa do fator extra, demonstre a propriedade universal e enuncie a correspondência dos primos.",
    f: "O que acontece com o anel se 0 pertence ao conjunto dos denominadores?" },
  "Anéis e módulos noetherianos": {
    x: "As cadeias de ideais em ℤ, a partir de (60); os polinômios em infinitas variáveis, com uma cadeia que não para; e sistemas de infinitas equações que se reduzem a finitas.",
    d: "O Teorema da Base de Hilbert, pelos coeficientes líderes.",
    m: "Trabalhe as cadeias em ℤ, demonstre a equivalência entre cadeias que param e ideais finitamente gerados, e dê o plano da prova de Hilbert com o passo principal completo.",
    f: "Todo subanel de um anel noetheriano é noetheriano?" },
  "Anéis semissimples e Teorema de Wedderburn–Artin": {
    x: "Matrizes 2 × 2 e as suas colunas como módulos simples; ℤ/6, que é semissimples, e ℤ/4, que não é; o anel de grupo de ℤ/2 sobre ℂ.",
    d: "O Lema de Schur e o teorema, pelos endomorfismos do anel como módulo sobre si.",
    m: "Decomponha as matrizes 2 × 2 em colunas, demonstre Schur, enuncie o teorema e aplique ao anel de grupo de S₃ sobre ℂ, contando dimensões.",
    f: "Para quais n o anel ℤ/n é semissimples?" },
  "Representações de grupos finitos": {
    x: "Rotações do plano como representação de ℤ/n; S₃ agindo no triângulo; e a tabela de caracteres de S₃, montada com a turma.",
    d: "O Teorema de Maschke, pela média sobre o grupo, e o Lema de Schur.",
    m: "Decomponha a ação de S₃ em ℂ³, demonstre Maschke, enuncie a ortogonalidade dos caracteres e confira na tabela.",
    f: "Quantas representações irredutíveis complexas tem ℤ/5? De que dimensão?" },
  "Séries de composição, Jordan–Hölder e grupos solúveis": {
    x: "As séries de ℤ/12, comparadas com a fatoração de 12; a série de S₄; e S₅, que para em A₅.",
    d: "O Teorema de Jordan–Hölder por indução, com o diagrama da interseção.",
    m: "Escreva duas séries de ℤ/12, note os mesmos quocientes, demonstre Jordan–Hölder e comente a ligação com equações por radicais.",
    f: "Dois grupos com os mesmos quocientes de composição são isomorfos?" },
  "Grupos livres e apresentações": {
    x: "Palavras em a e b e a redução; ℤ e ℤ² por geradores e relações; o grupo diedral do quadrado.",
    d: "A propriedade universal e que todo grupo é quociente de um livre.",
    m: "Reduza palavras no quadro, enuncie e demonstre a propriedade universal e use-a para apresentar o grupo diedral.",
    f: "Que grupo é gerado por a e b com a única relação ab = ba?" },

  // Aritmética e fundamentos
  "Congruências e Teorema Chinês dos Restos": {
    x: "O relógio e os dias da semana; o dígito verificador do CPF; o último algarismo de 7¹⁰⁰; o problema de Sun Zi.",
    d: "Quando existe inverso módulo n e o Teorema Chinês dos Restos, com a construção da solução.",
    m: "Resolva o problema de Sun Zi por tentativa, demonstre o teorema para dois módulos e use a construção para resolver de novo.",
    f: "Qual é o resto da divisão de 2¹⁰⁰ por 7?" },
  "Divisibilidade e números primos": {
    x: "O mdc por subtrações e por divisões; o crivo de Eratóstenes até 50; a fatoração usada para mdc e mmc.",
    d: "Bézout, o Lema de Euclides e a unicidade da fatoração.",
    m: "Calcule um mdc pelo algoritmo, volte as contas para obter Bézout, demonstre o Lema de Euclides e, dele, a unicidade.",
    f: "O número 2 · 3 · 5 · 7 · 11 · 13 + 1 é primo?" },
  "Indução e métodos de demonstração": {
    x: "A fila de dominós; a soma 1 + 3 + 5 + ⋯ com desenho de quadrados; a torre de Hanói; e a falsa prova dos cavalos.",
    d: "Que a boa ordenação implica a indução e que a indução forte segue da simples. Demonstre a existência da fatoração em primos.",
    m: "Descubra a soma dos ímpares pelo desenho, demonstre por indução, aplique à torre de Hanói e peça que a turma ache o erro na prova dos cavalos.",
    f: "Em que passo a prova dos cavalos falha?" },
  "Conjuntos enumeráveis e cardinalidade": {
    x: "O hotel de Hilbert com um hóspede novo e com infinitos; a lista dos inteiros; o caminho das diagonais para as frações.",
    d: "Que ℝ não é enumerável, pela diagonal, e o Teorema de Cantor sobre o conjunto das partes.",
    m: "Conte o hotel, enumere ℚ pelas diagonais, demonstre que ℝ não é enumerável e conclua que há números transcendentes.",
    f: "O conjunto dos irracionais é enumerável?" },
  "Categorias e funtores": {
    x: "Conjuntos, grupos e espaços como categorias; uma ordem parcial como categoria; o grupo fundamental e o dual como funtores.",
    d: "A unicidade dos objetos universais, a menos de isomorfismo, e o Lema de Yoneda.",
    m: "Dê três exemplos que a turma já conhece, defina funtor, demonstre a unicidade do produto e apresente Yoneda pelo Teorema de Cayley.",
    f: "Quando um grupo é visto como categoria de um só objeto, o que é um funtor dela nos conjuntos?" },
  "Teoria dos grafos": {
    x: "As pontes de Königsberg; o desenho da casinha sem tirar o lápis do papel; as amizades numa festa e a soma dos graus.",
    d: "A soma dos graus e o Teorema de Euler, nas duas direções.",
    m: "Desenhe as pontes, demonstre a direção fácil de Euler, construa um circuito num exemplo e tire dele a ideia da outra direção.",
    f: "Numa festa, o número de pessoas que apertaram um número ímpar de mãos pode ser ímpar?" },
  // Acrescentados em 29/12/2026
  "Equações diferenciais parciais: calor, onda e Laplace": {
    x: "A barra com dado inicial sen(πx/L), que só decai; um dado com dois senos, em que o mais rápido some primeiro; a corda vibrante, para comparar.",
    d: "A unicidade para a equação do calor pelo método da energia: derive a integral de w² no tempo e integre por partes.",
    m: "Resolva o caso de um só seno, some dois deles, conjecture a solução geral e demonstre a unicidade pela energia.",
    f: "Se eu aquecer só um ponto da barra, quanto tempo leva para a outra ponta sentir?" },
  "Transformada de Laplace": {
    x: "As transformadas de 1, e^(at) e sen(at); a equação y″ + y = 0 com dados iniciais; a mesma equação com uma força que liga em t = π.",
    d: "A transformada da derivada, com as hipóteses, e o Teorema da Convolução por Fubini.",
    m: "Calcule duas transformadas, demonstre a regra da derivada e use-a para resolver uma equação com força descontínua.",
    f: "Por que a condição inicial aparece sozinha quando usamos este método?" },
  "Estabilidade de equilíbrios e funções de Lyapunov": {
    x: "x′ = −x e x′ = x; um centro; x′ = −x³, em que a linearização não decide e V = x² resolve; o pêndulo pela energia.",
    d: "O teorema da estabilidade de Lyapunov, com o argumento do mínimo na esfera.",
    m: "Comece pelo pêndulo sem atrito, veja a energia constante, enuncie o teorema, demonstre a estabilidade e volte ao caso com atrito.",
    f: "A energia não aumenta. Isso já garante que o pêndulo para?" },
  "Espaços de Hilbert": {
    x: "A projeção em ℝ³; a projeção de uma função no espaço das constantes, que dá a média; a melhor aproximação por senos e cossenos.",
    d: "O teorema da projeção pela identidade do paralelogramo e, como consequência, a representação de Riesz.",
    m: "Calcule a projeção sobre as constantes em L², enuncie o teorema geral, demonstre a existência e deixe Riesz como aplicação.",
    f: "Se o subespaço não for fechado, o que pode dar errado?" },
  "Teorema de Hahn–Banach": {
    x: "Um funcional numa reta de ℝ² com a norma do máximo, com várias extensões; o mesmo com a norma euclidiana, com uma só; a separação de um ponto e um convexo no plano.",
    d: "O passo de uma dimensão em detalhe e a conclusão pelo Lema de Zorn.",
    m: "Estenda um funcional no plano, veja que há liberdade na escolha, faça o passo geral e explique em palavras como Zorn conclui.",
    f: "Quando a extensão é única?" },
  "Interpolação polinomial": {
    x: "A reta por dois pontos; a parábola por três; o seno aproximado em cinco pontos; o exemplo de Runge, para mostrar o limite do método.",
    d: "Existência e unicidade, e a fórmula do erro pelo Teorema de Rolle.",
    m: "Construa a parábola por três pontos na forma de Lagrange, generalize, demonstre a unicidade e mostre o exemplo de Runge.",
    f: "Com mais pontos a aproximação é sempre melhor?" },
  "Integração numérica": {
    x: "A integral de x² pelo trapézio com 1, 2 e 4 partes; a de x³ por Simpson, que sai exata; a de e^(−x²) em [0, 1], com controle do erro.",
    d: "O erro do trapézio num subintervalo e a soma para a regra composta.",
    m: "Compare trapézio e Simpson num exemplo, veja o erro cair ao dividir h por 2, conjecture a ordem e demonstre a do trapézio.",
    f: "Se eu dobrar o número de partes, por quanto o erro é dividido?" },
  "Métodos numéricos para equações diferenciais ordinárias": {
    x: "y′ = y com h = 1, 1/2 e 1/4, comparando com e; o oscilador harmônico; y′ = −50y, em que h grande faz a solução explodir.",
    d: "A convergência do método de Euler, com o erro local e a desigualdade discreta.",
    m: "Faça a tabela de y′ = y com três passos, observe o erro cair pela metade, enuncie a convergência e demonstre a estimativa.",
    f: "Por que o erro de cada passo é h² e o erro no fim é só h?" },
  "Espaços topológicos e topologia quociente": {
    x: "O círculo a partir do intervalo; o toro e a faixa de Möbius a partir do quadrado; a reta com a relação “x − y é racional”, em que a topologia quociente é a trivial.",
    d: "A propriedade universal e o homeomorfismo entre o intervalo colado e o círculo.",
    m: "Cole o intervalo, conjecture que dá o círculo, enuncie a propriedade universal, demonstre o homeomorfismo e mostre o quadrado como desafio.",
    f: "Colar pontos pode estragar a separação de Hausdorff?" },
  "Funcionais lineares e espaço dual": {
    x: "Os funcionais em ℝ² desenhados por retas de nível; a base dual de (1, 1) e (1, −1); a avaliação e a integral em polinômios de grau até 2.",
    d: "A base dual e o isomorfismo natural com o bidual, dizendo o que “natural” quer dizer.",
    m: "Calcule uma base dual em ℝ², generalize, demonstre a dimensão do dual e termine com a avaliação e o bidual.",
    f: "Todo funcional em ℝⁿ é o produto interno com algum vetor?" },
  "Vetores, retas e planos": {
    x: "A reta por dois pontos; o plano por três pontos; duas retas reversas numa caixa de sapatos; a distância de um ponto a um plano.",
    d: "A distância de um ponto a um plano por projeção e o critério das retas coplanares pelo produto misto.",
    m: "Use a caixa de sapatos para ver retas reversas, traduza em vetores, demonstre o critério e calcule uma distância.",
    f: "Duas retas que não se encontram são sempre paralelas?" },
  "Variedades diferenciáveis": {
    x: "A esfera por projeções estereográficas; a esfera como pré-imagem de 1; o grupo das matrizes ortogonais como pré-imagem da identidade.",
    d: "O teorema do valor regular e a aplicação ao grupo ortogonal.",
    m: "Mostre a esfera por cartas e depois por uma equação, compare o trabalho, enuncie o valor regular e demonstre com a função implícita.",
    f: "Por que xy = 0 não é uma variedade?" },
  "Formas diferenciais e Teorema de Stokes": {
    x: "O gradiente e a integral de linha; ω = x dy e a área de uma região; a forma do ângulo no plano sem a origem.",
    d: "Stokes no semiespaço, em detalhe, e a passagem ao caso geral por partição da unidade.",
    m: "Reescreva Green com formas, enuncie Stokes, demonstre no semiespaço e aplique à área de uma elipse.",
    f: "Se dω = 0, a forma ω é sempre a derivada de alguma outra?" },
  "Equações diofantinas": {
    x: "Notas de 5 e 20; 6x + 10y = 14, com todas as soluções; as ternas 3, 4, 5 e 5, 12, 13 e uma fórmula que as produz.",
    d: "O critério do mdc com a solução geral ou a parametrização das ternas pitagóricas.",
    m: "Resolva 6x + 10y = 14 por tentativa, organize com Euclides, demonstre o critério e termine com as ternas pitagóricas como convite.",
    f: "Como provar que uma equação não tem solução inteira?" },
  "Contagem e princípio da casa dos pombos": {
    x: "Meias na gaveta; cinco pontos num quadrado de lado 2, com dois a distância no máximo √2; a soma de números consecutivos divisível por n.",
    d: "Entre n inteiros quaisquer, alguns consecutivos têm soma divisível por n, pelos restos das somas parciais.",
    m: "Comece pelas meias, passe aos cinco pontos no quadrado, enuncie a versão geral, demonstre e resolva o das somas.",
    f: "Neste problema, quem são os pombos e quem são as casas?" },
  "Probabilidade condicional e independência": {
    x: "Dois dados com a informação “a soma é 8”; o exame médico com uma população de 10 000 pessoas; o problema de Monty Hall.",
    d: "A probabilidade total, Bayes e um exemplo de três eventos independentes dois a dois e não em conjunto.",
    m: "Resolva o exame com uma tabela de 10 000 pessoas, reconheça a fórmula, demonstre Bayes e volte ao exame com outra prevalência.",
    f: "Se eu repetir o exame e der positivo de novo, o que muda?" },
  "Variáveis aleatórias e teoremas limite": {
    x: "A moeda com 10, 100 e 1000 lançamentos; a soma de dois e de três dados, com o histograma ganhando forma de sino; uma margem de erro de pesquisa.",
    d: "Chebyshev e a Lei Fraca dos Grandes Números, com o cálculo da variância da média.",
    m: "Veja a soma de dados ganhar forma de sino, demonstre a Lei Fraca e enuncie o Teorema Central do Limite como a explicação do sino.",
    f: "Depois de dez caras seguidas, coroa fica mais provável?" },
  "Números complexos": {
    x: "Multiplicar por i como giro de 90°; as raízes cúbicas de 8 no plano; cos 3θ a partir de De Moivre.",
    d: "De Moivre e a descrição das n raízes, com a prova de que são n e distintas.",
    m: "Multiplique alguns números por i, conjecture que é um giro, demonstre a regra do módulo e do argumento e ache as raízes cúbicas de 8.",
    f: "Quantas soluções tem zⁿ = 1, e que figura elas formam?" },
  "Funções exponencial e logarítmica": {
    x: "Dobras do papel; juros compostos cada vez mais frequentes, até o número e; a meia-vida de um remédio, com o logaritmo dando o tempo.",
    d: "A caracterização da exponencial pela equação funcional, dos racionais aos reais.",
    m: "Compare crescimento linear e exponencial numa tabela, isole a propriedade f(x + y) = f(x)f(y), demonstre a caracterização e aplique à meia-vida.",
    f: "O que quer dizer 2 elevado a √2?" },
  "Resolução de problemas no ensino de matemática": {
    x: "Os quadrados no tabuleiro; o problema dos apertos de mão; um problema aberto, com mais de uma resposta certa.",
    d: "A fundamentação: Pólya, as três abordagens e o que a pesquisa em educação matemática diz sobre elas, com referências.",
    m: "Resolva o tabuleiro com a turma, discuta duas estratégias, formalize a soma de quadrados e feche nomeando as etapas que foram usadas.",
    f: "O que você faria com um aluno que achou a resposta certa por um caminho errado?" },
};
