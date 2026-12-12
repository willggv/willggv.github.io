// Contador de acessos e downloads (GoatCounter: gratuito, sem cookies).
// Para ativar, crie uma conta em https://www.goatcounter.com, marque
// "Allow public access to the dashboard" e ponha aqui o código escolhido.
const GOATCOUNTER = "willianvelasco";
// Só conta visitas no site publicado (não na prévia nem em arquivos locais).
const DOMINIOS = ["willianvelasco.com.br", "www.willianvelasco.com.br", "willggv.github.io"];

(() => {
  if (!GOATCOUNTER) return;
  const base = `https://${GOATCOUNTER}.goatcounter.com`;
  const a = document.getElementById("acessos");
  if (a) { a.href = base; document.getElementById("acessos-w").hidden = false; }
  if (!DOMINIOS.includes(location.hostname)) return;
  window.goatcounter = { no_onload: true };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = base + "/count";
  const pagina = () => window.goatcounter.count?.({ path: location.pathname + (location.hash || "#inicio") });
  s.onload = () => { pagina(); addEventListener("hashchange", pagina); };
  document.head.appendChild(s);
  // downloads: PDFs, arquivos do site e links para Drive/Dropbox/repositórios
  const arquivo = /\.(pdf|zip|rar|tex|xopp|png|jpe?g)(\?|$)|drive\.google|dropbox\.com|repositorio|handle\.net|arxiv\.org\/pdf|hexagonmath\.org\/pdf/i;
  document.addEventListener("click", (e) => {
    const l = e.target.closest("a[href]");
    if (!l || !arquivo.test(l.href)) return;
    const nome = (l.closest("li,tr,.orientando")?.querySelector(".tit,td,h3")?.textContent || "").trim().slice(0, 80);
    window.goatcounter.count?.({ path: "download: " + l.getAttribute("href"), title: (nome ? nome + " · " : "") + l.textContent.trim(), event: true });
  });
})();
