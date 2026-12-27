/* Imersão · comportamento comum das páginas (lê window.ITP27 de oferta.js). Vai no fim do <body>. */
/* Preenche a página: [data-o="preco"|"lote"|"preco-aluno"], tabela de lotes (.lotes [data-lote]) e links a.ir.
   Roda na hora (o script vem no fim do <body>), antes de a página aparecer: nada muda de altura. */
(function () {
  const O = window.ITP27, L = O.lotes[O.atual - 1];
  O.lote = L;
  const q = new URLSearchParams(location.search);
  const pagina = document.documentElement.dataset.pagina || "itp27";
  const aluno = document.documentElement.dataset.aluno === "1";
  const fill = (k, v) => document.querySelectorAll(`[data-o="${k}"]`).forEach(e => { e.textContent = v; });
  fill("preco", L.preco); fill("lote", L.nome); fill("preco-aluno", O.aluno.preco);
  const P = O.lotes[O.atual];  // próximo lote (undefined no último)
  O.proximo = P ? `No próximo, R$ ${P.preco}.` : "Último lote.";
  fill("proximo", O.proximo); fill("preco-proximo", P ? P.preco : "");
  document.querySelectorAll(".lotes [data-lote]").forEach(el => {
    const n = +el.dataset.lote;
    el.classList.toggle("aceso", !aluno && n === O.atual);
    el.classList.toggle("esgotado", n < O.atual);
  });
  // link do checkout com origem: src = página, sck = página_<utm_content>, UTMs repassadas
  const base = aluno ? O.aluno.checkout : L.checkout;
  const provisorio = /PROVISORIO/.test(base);
  const u = new URL(provisorio ? "https://pay.hotmart.com/" + base : base);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(k => { const v = q.get(k); if (v) u.searchParams.set(k, v.slice(0, 200)); });
  u.searchParams.set("src", pagina);
  const mc = (q.get("utm_content") || "").toLowerCase();
  u.searchParams.set("sck", q.get("sck") ? q.get("sck").slice(0, 200) : pagina + "_" + (/^[a-z0-9_-]{1,60}$/.test(mc) ? mc : "pagina"));
  // 25/12 (Gerente): o fbclid vai inteiro para o checkout, sem corte (cortado, o pixel da Hotmart não liga a compra ao clique).
  // Sem fbclid na URL, o link fica igual ao de antes.
  const fb = q.get("fbclid"); if (fb) u.searchParams.set("fbclid", fb);
  O.link = (extra) => { const v = new URL(u); if (extra) Object.entries(extra).forEach(([k, x]) => x && v.searchParams.set(k, x)); return v.toString(); };
  document.querySelectorAll("a.ir").forEach(a => { a.href = O.link(); });
  O.provisorio = provisorio;
  O.track = (ev, extra) => { if (typeof fbq === "function") fbq("track", ev, Object.assign({ content_name: O.produto.nome, value: aluno ? O.aluno.preco : L.preco, currency: "BRL" }, extra || {})); };
  O.sair = (href) => {
    if (O.provisorio) {
      let t = document.getElementById("aviso-prov");
      if (!t) { t = document.createElement("div"); t.id = "aviso-prov"; document.body.appendChild(t); }
      t.innerHTML = "<b>Checkout provisório.</b> O produto ainda não existe na Hotmart. Este botão vai abrir:<br><code></code>";
      t.querySelector("code").textContent = href; t.className = "on";
      clearTimeout(O._t); O._t = setTimeout(() => { t.className = ""; }, 7000);
      return;
    }
    location.href = href;
  };
  document.addEventListener("click", e => {
    const a = e.target.closest("a.ir");
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    O.track("InitiateCheckout");
    setTimeout(() => O.sair(a.href), typeof fbq === "function" ? 300 : 0);
  });
})();

/* Contador de visitas por página (26/12, pedido da Gerente para a tela de testes do painel). O lpv do Meta é por anúncio e não
   separa V1, V2 e V3; isto conta "viu a página" e "clicou no botão de comprar" (a.ir) por aparelho, página e dia, na tabela
   itp27_pagina_eventos (14-dados/supabase/migrations/20261226000000_itp27_paginas.sql). Nada pessoal: id aleatório do
   aparelho, página, anúncio (do sck) e UTMs cortadas. ?teste=1 e fora do domínio gravam como teste; robô não grava.
   sendBeacon em texto puro: não espera resposta, não atrasa a página nem o checkout, e qualquer erro é engolido. */
(function () {
  try {
    var URL_ = "https://hzpekxhdosiyovimgwfe.supabase.co/rest/v1/rpc/itp27_pagina_evento?apikey=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6cGVreGhkb3NpeW92aW1nd2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAzMDgwMzEsImV4cCI6MjEwNTg4NDAzMX0.G0Hmx_MzX3CF_PuqEQd5g9hlwWATrd3Z8s18i-iF0n8";
    var nav = navigator, ua = (nav.userAgent || "").toLowerCase();
    if (nav.webdriver || /bot|crawl|spider|slurp|facebookexternalhit|facebookcatalog|meta-externalagent|headless|lighthouse|pagespeed/.test(ua)) return;
    var pagina = document.documentElement.dataset.pagina;
    if (!pagina) return;
    var q = new URLSearchParams(location.search);
    var teste = q.get("teste") === "1" || !/(^|\.)vitorcoutinhoandrade\.com$/.test(location.hostname);
    var guarda = {};
    try { guarda = window.localStorage || {}; } catch (e) {}
    var ap = null;
    try { ap = guarda.getItem && guarda.getItem("itp27_ap"); } catch (e) {}
    if (!ap || !/^[A-Za-z0-9_-]{8,40}$/.test(ap)) {
      var b = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(b);
      ap = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      try { guarda.setItem("itp27_ap", ap); } catch (e) {}
    }
    var dia = "";
    try { dia = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }); } catch (e) {}
    var corta = function (k) { var v = q.get(k); return v ? v.slice(0, 120) : undefined; };
    var envia = function (ev) {
      try {
        var k = "itp27_c:" + ev + ":" + pagina + ":" + dia;   // uma vez por dia no aparelho (o banco também barra a repetição)
        try { if (dia && guarda.getItem && guarda.getItem(k)) return; } catch (e) {}
        var corpo = JSON.stringify({ e: ev, a: ap, p: pagina, sck: (q.get("sck") || "").slice(0, 60),
          uc: corta("utm_campaign"), um: corta("utm_medium"), ut: corta("utm_content"), uk: corta("utm_term"), t: teste ? 1 : 0 });
        var foi = false;
        if (nav.sendBeacon) foi = nav.sendBeacon(URL_, corpo);
        if (!foi && window.fetch) fetch(URL_, { method: "POST", body: corpo, keepalive: true, mode: "no-cors" }).catch(function () {});
        try { if (dia && guarda.setItem) guarda.setItem(k, "1"); } catch (e) {}
      } catch (e) {}
    };
    envia("viu");
    document.addEventListener("click", function (e) {
      try { if (e.target.closest && e.target.closest("a.ir")) envia("clicou"); } catch (x) {}
    }, true);
  } catch (e) {}
})();
