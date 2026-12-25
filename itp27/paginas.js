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
