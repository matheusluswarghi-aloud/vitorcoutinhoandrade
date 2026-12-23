/* Imersão Taquiarritmias na Prática · a variável única de oferta.
   Virar o lote = mudar só a linha `atual` (1, 2 ou 3) e publicar. Páginas e quiz leem daqui.
   CHECKOUT (23/12, Matheus: "pode ligar"): o 1º lote abre a oferta de R$ 97 (qhbd7sfm) do produto 9380249. Os lotes 2 e 3 e o
   aluno ainda não têm oferta na Hotmart. Enquanto `checkout` tiver "PROVISORIO", o botão não sai da página: mostra o link
   que seria aberto, já com UTMs e src/sck.
   Parcela: só preencher depois de conferir o valor no checkout (os juros do parcelado são maiores). */
window.ITP27 = {
  atual: 1,
  lotes: [
    { n: 1, nome: "1º lote", preco: 97,  checkout: "https://pay.hotmart.com/O109131523I?off=qhbd7sfm" },
    { n: 2, nome: "2º lote", preco: 127, checkout: "PROVISORIO-LOTE-2" },
    { n: 3, nome: "3º lote", preco: 147, checkout: "PROVISORIO-LOTE-3" }
  ],
  aluno: { preco: 47, checkout: "PROVISORIO-ALUNO" },   // aluno do ECG Descomplicado; não muda com os lotes
  // Ingressos restantes (barra do bilhete): só com número real. vagas = tamanho do lote; vendidos = vendas do lote atual.
  // Enquanto vagas não estiver preenchido, a barra não aparece (no ?teste=1 aparece com um exemplo marcado).
  vendidos: null,
  parcela: null,          // ex.: { n: 12, valor: "9,74" }, só depois de conferido no checkout
  // PIXEL (17/12, Matheus: "já pode instalar o Pixel"): os mesmos dois das outras páginas do Vitor.
  // 1165898412096025 = "PIXEL - TypeBot" (o que os anúncios otimizam); 1742493520573514 = "Pixel Instituto VC".
  // PageView ao abrir, ViewContent no botão da primeira dobra, InitiateCheckout no botão do checkout (paginas.js).
  pixels: ["1165898412096025", "1742493520573514"],
  produto: { nome: "Imersão Taquiarritmias na Prática", id: "9380249" }
};
/* Pixel: só no domínio, fora do ?teste=1 e se houver id em `pixels`. */
(function () {
  const O = window.ITP27;
  O.teste = new URLSearchParams(location.search).get("teste") === "1";
  if (!O.pixels.length || O.teste || !/(^|\.)vitorcoutinhoandrade\.com$/.test(location.hostname)) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  O.pixels.forEach(id => fbq("init", id));
  fbq("track", "PageView");
})();
