// Universidades federais e CEFETs: nome como aparece no Diário Oficial, sigla e estado da sede.
const F = "Universidade Federal ";
exports.INSTITUICOES = [
  ["do Acre", "UFAC", "AC"], ["de Alagoas", "UFAL", "AL"], ["do Agreste de Pernambuco", "UFAPE", "PE"], ["do Amapá", "UNIFAP", "AP"],
  ["do Amazonas", "UFAM", "AM"], ["da Bahia", "UFBA", "BA"], ["do Recôncavo da Bahia", "UFRB", "BA"], ["do Sul da Bahia", "UFSB", "BA"],
  ["do Oeste da Bahia", "UFOB", "BA"], ["do Ceará", "UFC", "CE"], ["do Cariri", "UFCA", "CE"], ["do Espírito Santo", "UFES", "ES"],
  ["de Goiás", "UFG", "GO"], ["de Catalão", "UFCAT", "GO"], ["de Jataí", "UFJ", "GO"], ["do Maranhão", "UFMA", "MA"],
  ["de Mato Grosso", "UFMT", "MT"], ["de Rondonópolis", "UFR", "MT"], ["de Mato Grosso do Sul", "UFMS", "MS"], ["da Grande Dourados", "UFGD", "MS"],
  ["de Minas Gerais", "UFMG", "MG"], ["de Alfenas", "UNIFAL", "MG"], ["de Itajubá", "UNIFEI", "MG"], ["de Juiz de Fora", "UFJF", "MG"],
  ["de Lavras", "UFLA", "MG"], ["de Ouro Preto", "UFOP", "MG"], ["de São João del-Rei", "UFSJ", "MG"], ["de São João del Rei", "UFSJ", "MG"],
  ["de Uberlândia", "UFU", "MG"], ["de Viçosa", "UFV", "MG"], ["do Triângulo Mineiro", "UFTM", "MG"], ["dos Vales do Jequitinhonha e Mucuri", "UFVJM", "MG"],
  ["do Pará", "UFPA", "PA"], ["do Oeste do Pará", "UFOPA", "PA"], ["do Sul e Sudeste do Pará", "UNIFESSPA", "PA"], ["Rural da Amazônia", "UFRA", "PA"],
  ["da Paraíba", "UFPB", "PB"], ["de Campina Grande", "UFCG", "PB"], ["do Paraná", "UFPR", "PR"], ["de Pernambuco", "UFPE", "PE"],
  ["Rural de Pernambuco", "UFRPE", "PE"], ["do Piauí", "UFPI", "PI"], ["do Delta do Parnaíba", "UFDPar", "PI"], ["do Rio de Janeiro", "UFRJ", "RJ"],
  ["Rural do Rio de Janeiro", "UFRRJ", "RJ"], ["do Estado do Rio de Janeiro", "UNIRIO", "RJ"], ["Fluminense", "UFF", "RJ"], ["do Rio Grande do Norte", "UFRN", "RN"],
  ["Rural do Semi-Árido", "UFERSA", "RN"], ["do Rio Grande do Sul", "UFRGS", "RS"], ["do Rio Grande", "FURG", "RS"], ["de Ciências da Saúde de Porto Alegre", "UFCSPA", "RS"],
  ["de Pelotas", "UFPel", "RS"], ["de Santa Maria", "UFSM", "RS"], ["do Pampa", "UNIPAMPA", "RS"], ["de Rondônia", "UNIR", "RO"], ["de Roraima", "UFRR", "RR"],
  ["de Santa Catarina", "UFSC", "SC"], ["da Fronteira Sul", "UFFS", "SC"], ["de São Carlos", "UFSCar", "SP"], ["de São Paulo", "UNIFESP", "SP"],
  ["do ABC", "UFABC", "SP"], ["de Sergipe", "UFS", "SE"], ["do Tocantins", "UFT", "TO"], ["do Norte do Tocantins", "UFNT", "TO"],
].map(([n, s, u]) => [F + n, s, u]).concat([
  ["Universidade Tecnológica Federal do Paraná", "UTFPR", "PR"], ["Universidade de Brasília", "UnB", "DF"], ["Fundação Universidade do Amazonas", "UFAM", "AM"],
  ["Universidade Federal da Integração Latino-Americana", "UNILA", "PR"],
  ["Universidade da Integração Internacional da Lusofonia Afro-Brasileira", "UNILAB", "CE"],
  ["Universidade Federal do Vale do São Francisco", "UNIVASF", "PE"], ["Centro Federal de Educação Tecnológica de Minas Gerais", "CEFET-MG", "MG"],
  ["Centro Federal de Educação Tecnológica Celso Suckow da Fonseca", "CEFET/RJ", "RJ"],
]);
