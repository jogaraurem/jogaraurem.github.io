// Jogo instalado: guarda os arquivos do jogo no aparelho. Gerado no build (vite.config.ts), que troca LISTA pelos arquivos da versão.
// A página vem da rede quando há rede, então quem está conectado joga sempre a versão nova; sem rede, abre a última que guardou.
// Os outros arquivos têm o nome trocado a cada mudança: o que já está guardado nunca envelhece, e o que a versão nova não usa é apagado.
const LISTA = ["assets/acampamento-DEhT1770.mp3","assets/alegreya-latin-500-normal-C25lLdV_.woff2","assets/alegreya-latin-700-normal-Vpz_43wJ.woff2","assets/alegreya-sans-latin-500-normal-DS713u5J.woff2","assets/alegreya-sans-latin-700-normal-DEbcy2sF.woff2","assets/alegreya-sans-latin-800-normal-CpHsWMQ0.woff2","assets/almendra-latin-700-italic-CckiX87c.woff2","assets/almendra-latin-700-normal-DadPt8-H.woff2","assets/altamonte-CO5_Pk20.mp3","assets/alvenaria-CWpfCmWe.webp","assets/aqueduto-Dz_Kkqul.webp","assets/arada-6hHzmFcL.webp","assets/aro-mapa-CrShUX3F.webp","assets/aro-retrato-BmqoRyoT.webp","assets/aurem-B1mJbQO1.webp","assets/baixada-CjYwBld8.mp3","assets/bardo-Ds7GCSUi.bin","assets/bichos-BVeg6y7x.bin","assets/bichos-C1eJw4v6.webp","assets/branca-DGywCbOP.webp","assets/brasa-DXesGa_2.webp","assets/brejo-CeffK9hr.mp3","assets/breu-Bishmi5c.mp3","assets/bruma-BJFkgScx.webp","assets/c-altamonte-Jv1_MZ0J.webp","assets/c-baixada-qGqXErQU.webp","assets/c-brasa-CDDyO_lp.webp","assets/c-brejo-Bjo0XZTs.webp","assets/c-breu-BXLb1tuo.webp","assets/c-encosta-BZaMA2mw.webp","assets/c-estrada-ClLPzF7E.webp","assets/c-fala-sGm7bIuc.webp","assets/c-ferrovale-Cg3wnJ5o.webp","assets/c-floresta-CYAymg8O.webp","assets/c-garganta-Pp-FqulB.webp","assets/c-legua7-DqqtqsbR.webp","assets/c-morro-CgCaAJ2R.webp","assets/c-passo-DcpPnByU.webp","assets/c-pocodoce-B5zx7tRa.webp","assets/c-pouso-BTwyBvuy.webp","assets/c-salinas-D_sYVjzN.webp","assets/c-seara-C8l4x2R4.webp","assets/c-tabuado-BKU2rdxz.webp","assets/c-toco-BxDba6yQ.webp","assets/c-vale-XpWa32bY.webp","assets/c-vau-CsNIg7T1.webp","assets/c-vigilia-DUu125dV.webp","assets/c-volta-JfJ5i3WC.webp","assets/calcada-BcHm6VSx.webp","assets/cantaria-CrvQGYzv.webp","assets/casca-CFD-0-Da.webp","assets/cascalho-CgUR8nxt.webp","assets/castelo-DX88AIVE.mp3","assets/casulos-DBwm4EFh.mp3","assets/cena-barbaro-Ct1m8JoT.webp","assets/cena-bardo-CTrRFGZ5.webp","assets/cena-bardo-longe-BkAl87Mz.webp","assets/cena-cacador-BwS7fRLb.webp","assets/cena-clerigo-BEygGoR7.webp","assets/cena-clerigo-longe-Chnh3H5r.webp","assets/cena-guerreiro-C2JVj_LQ.webp","assets/cena-ladino-C5ohLAAs.webp","assets/cena-mago-CGXJ_stY.webp","assets/cena-mago-longe-DXGo8ksL.webp","assets/cena-paladino-DpIKYp1N.webp","assets/chefe-BEDZywVO.mp3","assets/classes-B9YoiUmF.webp","assets/continente-BsITL-w-.webp","assets/corte-bardo-CajQNwsb.webp","assets/corte-clerigo-DpHGDZ1D.webp","assets/corte-ladino-BmSDM1yB.webp","assets/corte-paladino-h9lsV8TQ.webp","assets/couro-C2Yntw8G.webp","assets/couro-CZ1BpkpM.webp","assets/cripta-DeJYGwIa.mp3","assets/esconderijo-DWrQFPWp.mp3","assets/escultor.worker-CjD8nHhd.js","assets/estrada-B43k1kaX.mp3","assets/ferro-Dq1gEo8h.webp","assets/ferrovale-B1M8YWQ6.mp3","assets/floresta-BGOB3SxX.mp3","assets/folha-BIIh9Luu.webp","assets/folhico-C6potKRA.webp","assets/forte-C36ryeJx.mp3","assets/fortim-CsT8IyV2.mp3","assets/garganta-CZOjwuG5.mp3","assets/geral-CjQ2rLao.bin","assets/golpes-Bq-Oms0x.webp","assets/golpes-C3abthTb.bin","assets/grama-BfMeXpWd.webp","assets/grenze-gotisch-latin-800-normal-CuwYW79A.woff2","assets/heroi-barbaro-h-DPqMDUAV.webp","assets/heroi-barbaro-m-DIlY7Isu.webp","assets/heroi-bardo-h-BsbPRI6_.webp","assets/heroi-bardo-m-DQ4JYatM.webp","assets/heroi-cacador-h-Cw_MPNy4.webp","assets/heroi-cacador-m-Bu56KKG5.webp","assets/heroi-clerigo-h-BxRqdy-l.webp","assets/heroi-clerigo-m-DOZA8hb3.webp","assets/heroi-guerreiro-h-BQBbgDm3.webp","assets/heroi-guerreiro-m-Cm2Nfd-Y.webp","assets/heroi-ladino-h-C7x5omBD.webp","assets/heroi-ladino-m-g3ZRO14V.webp","assets/heroi-mago-h-C4LrNvCH.webp","assets/heroi-mago-m-kDpdQ28K.webp","assets/heroi-paladino-h-9R43mF33.webp","assets/heroi-paladino-m-C5wNBN-3.webp","assets/index-BifNcZEd.js","assets/index-DVEItdc9.css","assets/inicio-DaOkSPYM.webp","assets/itens-CMA3ZQ9D.webp","assets/lajota-BzxnWDCb.webp","assets/lasca-BZXV8PJA.webp","assets/logo-BiM4xb4e.webp","assets/lugar-DuTKWVme.bin","assets/madeira-Dzd5IUY7.webp","assets/menu-B8fHS7si.webp","assets/menu-BTN6B_Yd.mp3","assets/mina-Ba1__ptk.mp3","assets/moinho-BWsw71Lp.mp3","assets/moldura-k-v-LQ0B.webp","assets/montarias-svh0Bq1Y.webp","assets/morro-XwfPudjX.mp3","assets/mundo-C9FQyfkY.webp","assets/new-rocker-latin-400-normal-BsPYUVtU.woff2","assets/palha-0-aKOy55.webp","assets/pano-8S0DNsn8.webp","assets/particulas-BTTX_yDm.webp","assets/passo-C8wEBbIe.mp3","assets/patio-CXBZy4dL.webp","assets/pedra-C9_mlQXl.webp","assets/pedreira-CGJU05q9.mp3","assets/pelo-C3aM-XzB.webp","assets/pocos-DBTnavwP.mp3","assets/r-altamonte-DI6QjLtG.webp","assets/r-baixada-yfjDc3Jj.webp","assets/r-brejo-DPVhbc48.webp","assets/r-breu-CIMHLWFr.webp","assets/r-estrada-B6jgqTfE.webp","assets/r-ferrovale-bJjTJ7G_.webp","assets/r-floresta-BmhixUKP.webp","assets/r-garganta-CgPgyYvK.webp","assets/r-morro-D04BLmWg.webp","assets/r-passo-CWg1mpYT.webp","assets/r-salinas-BcJkVQJO.webp","assets/r-vale-BtND6JBy.webp","assets/reboco-BwG3vBbG.webp","assets/retratos-DQfcdPsF.webp","assets/rocha-B8AFJ6yy.webp","assets/salinas-DAwZylT0.mp3","assets/serraria-S5x4jTji.mp3","assets/telha-DTfAx8GQ.webp","assets/terra-BykTFkZY.webp","assets/tijolo-wRA-OQ24.webp","assets/tresvias-BwzIVxEX.mp3","assets/v-aceita-CziyaEg9.mp3","assets/v-lugar-C1nGA5CH.mp3","assets/v-missao-D9pgJ8vI.mp3","assets/v-morte-DMSu5GMA.mp3","assets/v-nivel-By1blsc1.mp3","assets/v-raro-VlYrbFyp.mp3","assets/v-vitoria-C6iWMw7o.mp3","assets/vale-DCDM8UFY.mp3","assets/verde-ChrNT-pX.webp","convite","icone-192.png","icone-32.png","icone-512.png","icone-apple.png","icone-cheio-512.png","manifest.webmanifest"], CASA = "valdera", PRONTO = "./completo";
const abs = (p) => new URL(p, self.registration.scope).href;
let baixando = null;
async function baixa(avisa) {
  const c = await caches.open(CASA), tem = new Set((await c.keys()).map((r) => r.url)), falta = LISTA.map(abs).filter((u) => !tem.has(u));
  let n = LISTA.length - falta.length;
  const um = async () => {
    for (let u; (u = falta.shift()); ) { const r = await fetch(u); if (!r.ok) throw new Error(u); await c.put(u, r); avisa?.(++n / LISTA.length); }
  };
  await Promise.all([um(), um(), um(), um()]);
  await c.put(abs(PRONTO), new Response("1"));
  avisa?.(1);
}
self.addEventListener("install", (e) => e.waitUntil((async () => {
  const c = await caches.open(CASA);
  await c.put(abs("./"), await fetch(abs("./"), { cache: "reload" }));
  if (await c.match(abs(PRONTO))) await baixa().catch(() => {}); // já tinha o jogo inteiro: continua tendo
})()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const c = await caches.open(CASA), fica = new Set([...LISTA, "./", PRONTO].map(abs));
  for (const r of await c.keys()) if (!fica.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || r.headers.has("range")) return;
  if (r.mode === "navigate" && u.pathname.includes("/convite")) return; // a página de convite não é o jogo: não pode ficar guardada no lugar dele
  if (r.mode === "navigate") {
    return e.respondWith((async () => {
      const c = await caches.open(CASA);
      try {
        const n = await fetch(r);
        if (n.ok) e.waitUntil(c.put(abs("./"), n.clone()));
        return n;
      } catch (x) {
        const g = await c.match(abs("./"));
        if (g) return g;
        throw x;
      }
    })());
  }
  if (!u.pathname.includes("/assets/") && !LISTA.some((p) => abs(p) === u.href)) return;
  e.respondWith((async () => {
    const c = await caches.open(CASA), g = await c.match(u.href);
    if (g) return g;
    const n = await fetch(r);
    if (n.status === 200) e.waitUntil(c.put(u.href, n.clone()));
    return n;
  })());
});
self.addEventListener("message", (e) => {
  if (e.data !== "baixa") return;
  const conta = async (k) => { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage({ k }); };
  baixando ??= baixa(conta).catch(() => conta(-1)).finally(() => (baixando = null));
  e.waitUntil(baixando);
});
