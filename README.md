# Página pessoal de Willian Velasco

Site estático (HTML, CSS e JavaScript puro), pronto para o GitHub Pages.

## Como atualizar o conteúdo
Quase tudo fica em `assets/data.js`: perfis, colaboradores, trabalhos, aulas e recomendações.
Para incluir uma palestra nova, por exemplo, copie uma linha de `TRABALHOS` e troque os campos.
Os textos de "Sobre" e "Pesquisa" ficam em `index.html`.

## Como publicar no GitHub Pages
1. Crie um repositório (ex.: `willianvelasco.github.io`) e envie estes arquivos.
2. Em Settings → Pages, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica em `https://<usuario>.github.io/`.

## Estrutura
- `index.html`: página única com as abas Saudações, Pesquisa, Trabalhos, Aulas e Recomendações (endereços `#pesquisa`, `#trabalhos` etc.).
- `assets/style.css`: visual (tema claro e escuro automáticos).
- `assets/app.js`: monta as listas, o filtro de trabalhos e a busca em todo o site.
- `robots.txt`: libera os buscadores, inclusive os de IA, e pede aos robôs de treino de IA que não coletem o site. As páginas também levam a meta tag `noai, noimageai`.
- `dados/concursos.json`: editais da página `#concursos`, gravados pelo robô (`tools/coletar-concursos.js`, que roda em `.github/workflows/concursos.yml`). Não edite à mão.
- `dados/concursos-manuais.json`: editais acrescentados à mão (por exemplo, de universidades estaduais). Cada um tem `tipo` (`concurso` ou `selecao`), `inst`, `sigla`, `uf`, `titulo`, `publicado` e `prazo` (aaaa-mm-dd) e `url`. O campo `inicio`, opcional, é o primeiro dia das inscrições, para editais que ainda vão abrir.
- `assets/pontos.js`: lista do buscador de referências por ponto (`#pontos`). Para um ponto novo, copie um item: `t` título, `k` outras formas de escrever, `ex` exemplo, `r` resumos com link e `l` livros, com o título igual ao de `assets/estudo.js`. O campo `w`, opcional, lista o que o Will usou naquele ponto.
- `assets/esqueletos.js`: o esqueleto do texto de cada ponto, com a mesma chave (o título) de `assets/pontos.js`.
- `assets/aulas.js`: as sugestões para a aula didática (três tipos de aula e o roteiro de apoio), com a mesma chave.
- `assets/completos.js`: a área, o que não pode faltar, o erro comum e as perguntas da banca de cada tema, com a mesma chave.
- `assets/tema-novo.js`: os modelos gerais do buscador para temas que não estão na lista.
- `materiais/concursos/`: o modelo de plano de aula, em Word e em LaTeX.

## Genealogia matemática
A página `genealogia/` é independente do resto do site. Pessoas e ligações ficam em `genealogia/dados.js` (o formato está explicado no topo do arquivo) e os retratos em `genealogia/fotos/`: `nome.jpg` é o da ficha e `nome-mini.jpg`, quadrado, é o do grafo.
