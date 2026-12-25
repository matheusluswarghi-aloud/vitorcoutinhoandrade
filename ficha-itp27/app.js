(function () {
  const F = window.FICHA;
  const SUPA = "https://hzpekxhdosiyovimgwfe.supabase.co";
  const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6cGVreGhkb3NpeW92aW1nd2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAzMDgwMzEsImV4cCI6MjEwNTg4NDAzMX0.G0Hmx_MzX3CF_PuqEQd5g9hlwWATrd3Z8s18i-iF0n8";
    const qs = new URLSearchParams(location.search);
  const codigo = (qs.get("c") || "").trim().toLowerCase().slice(0, 40);
  const teste = qs.get("teste") === "1";
  const CHAVE = "itp27_ficha:" + (codigo || "sem") + (teste ? ":t" : "");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = s => document.querySelector(s);
  const tela = $("#tela"), app = $("#app"), conta = $("#conta");
  const faixa = [...document.querySelectorAll("#faixa i")];
  document.getElementById("ano").textContent = new Date().getFullYear();

  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() :
    "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const espera = ms => new Promise(r => setTimeout(r, calmo ? 0 : ms));
  const ICON = {
    seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };
  const rpc = (fn, corpo, extra) => fetch(`${SUPA}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: ANON, authorization: "Bearer " + ANON, "content-type": "application/json" },
    body: JSON.stringify(corpo), ...(extra || {}),
  });

  function ler() { try { return JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (e) { return null; } }
  function guardar() { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} }
  const novo = () => ({ id: uuid(), respostas: {}, pos: null, feita: false, contato: {} });
  let st = ler();
  if (!st || !st.id) st = novo();
  let aluno = {};

  const origem = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src"]) if (qs.get(k)) origem[k] = qs.get(k).slice(0, 120);
  if (document.referrer && !document.referrer.includes(location.host)) origem.ref = document.referrer.slice(0, 200);

  let ufIP = "", aoUF = null;
  fetch("https://grupo.vitorcoutinhoandrade.com/api/regiao").then(r => r.ok ? r.json() : {}).then(d => { ufIP = d && d.uf || ""; if (aoUF) aoUF(); }).catch(() => {});

  const TODAS = [
    ...F.blocos.flatMap(b => b.perguntas.map(p => ({ ...p, bloco: b }))),
    ...F.fim.map(p => ({ ...p, bloco: null })),
  ];
  const visiveis = () => TODAS.filter(p => !p.se || p.se(st.respostas));
  const val = (v, r) => typeof v === "function" ? v(r) : v;
  const indice = chave => visiveis().findIndex(p => p.chave === chave);
  function respostasValidas() {
    const r = {};
    for (const p of visiveis()) if (st.respostas[p.chave] != null && st.respostas[p.chave] !== "") r[p.chave] = st.respostas[p.chave];
    return r;
  }

  let pendente = null, enviando = false, atraso = 0;
  function pacote(extra) {
    const lista = visiveis();
    return {
      id: st.id, codigo, versao: F.versao, teste, origem,
      respostas: respostasValidas(),
      etapa: Math.max(0, indice(st.pos)) + 1, total: lista.length,
      ...(extra || {}),
    };
  }
  const post = (p, keep) => rpc("itp27_ficha_salvar", { d: p }, keep ? { keepalive: true } : null);
  function salvar() { pendente = pacote(); st.sujo = true; guardar(); tentar(); }
  async function tentar() {
    if (enviando || !pendente) return;
    enviando = true;
    const p = pendente;
    try {
      const r = await post(p);
      if (r.status >= 500 || r.status === 0) throw new Error(r.status);
      if (pendente === p) { pendente = null; st.sujo = false; guardar(); }
      atraso = 0;
      enviando = false;
      if (pendente) tentar();
    } catch (e) {
      atraso = Math.min((atraso || 1000) * 2, 30000);
      setTimeout(() => { enviando = false; tentar(); }, atraso);
    }
  }
  addEventListener("online", () => { atraso = 0; tentar(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && pendente) { try { post(pendente, true); } catch (e) {} }
  });

  function progresso() {
    const lista = visiveis();
    const i = st.pos ? lista.findIndex(p => p.chave === st.pos) : -1;
    F.blocos.forEach((b, n) => {
      const doBloco = lista.map((p, k) => ({ p, k })).filter(x => x.p.bloco === b);
      const feitas = doBloco.filter(x => x.k < i).length;
      faixa[n].style.width = (i < 0 ? 0 : doBloco.length ? (feitas / doBloco.length) * 100 : 100) + "%";
    });
    conta.textContent = "matrícula";
  }
  function faixaCheia() { faixa.forEach(f => (f.style.width = "100%")); }

  function mostrar(html) {
    tela.className = "tela";
    tela.innerHTML = html;
    if (!calmo) { void tela.offsetWidth; tela.classList.add("entra"); }
    scrollTo(0, 0);
  }
  const primeiro = () => (st.contato && st.contato.nome || aluno.nome || "").trim().split(/\s+/)[0]
    .toLowerCase().replace(/^./, c => c.toUpperCase());

  function abertura() {
    st.pos = null;
    app.classList.remove("em-curso");
    faixa.forEach(f => (f.style.width = "0%"));
    conta.textContent = "matrícula";
    const nome = primeiro();
    const temRascunho = !st.feita && Object.keys(st.respostas).length > 0;
    mostrar(`
      <div class="abre">
        <h1>${nome ? `${esc(nome)}, falta` : "Falta"} completar a sua <span class="n">matrícula</span> na Imersão.</h1>
        <p class="sub">As suas respostas vão ajudar o Dr.&nbsp;Vitor a calibrar o conteúdo da Imersão para o que você vive no plantão.</p>
      </div>
      <div class="acoes junto">
        ${temRascunho
          ? `<button class="bt" id="seguir" type="button">Continuar de onde parei ${ICON.seta}</button>
             <button class="link" id="zerar" type="button">Começar do zero</button>`
          : `<button class="bt" id="seguir" type="button">Completar minha matrícula ${ICON.seta}</button>`}
      </div>`);
    $("#seguir").onclick = () => {
      const lista = visiveis();
      const prox = lista.find(p => p.tipo !== "contato" && (st.respostas[p.chave] == null || st.respostas[p.chave] === "") && !(p.opcional && p.chave in st.respostas)) || lista[lista.length - 1];
      ir(temRascunho ? prox.chave : lista[0].chave);
    };
    const z = $("#zerar");
    if (z) z.onclick = () => { st = novo(); guardar(); ir(visiveis()[0].chave); };
  }

  function ir(chave) {
    st.pos = chave;
    guardar();
    app.classList.add("em-curso");
    const p = visiveis().find(x => x.chave === chave);
    if (!p) return abertura();
    progresso();
    if (p.tipo === "contato") return contato(p);
    const r = st.respostas;
    const cab = p.bloco
      ? `<p class="lugar"><b>${esc(p.bloco.nome)}</b>${esc(p.bloco.titulo)}</p>`
      : `<p class="lugar so"><b>para terminar</b></p>`;
    const titulo = `<h2 id="qt">${esc(val(p.titulo, r))}</h2>${p.ajuda ? `<p class="ajuda">${esc(val(p.ajuda, r))}</p>` : ""}`;
    const ops = val(p.ops, r) || [];

    if (p.tipo === "uf") {
      const atual = ops.includes(r[p.chave]) ? r[p.chave] : (ops.includes(ufIP) ? ufIP : "");
      mostrar(`<div class="q">${cab}${titulo}
        <label class="campo"><span class="oculto">${esc(val(p.titulo, r))}</span>
          <select class="in sel" id="resp">
            <option value=""${atual ? "" : " selected"} disabled>Escolha o estado</option>
            ${ops.map(o => `<option${o === atual ? " selected" : ""}>${esc(o)}</option>`).join("")}
          </select></label></div>
        <div class="acoes junto"><button class="bt" id="seguir" type="button">Continuar ${ICON.seta}</button></div>`);
      const campo = $("#resp"), seguir = $("#seguir");
      const pinta = () => { seguir.disabled = !campo.value; };
      campo.onchange = pinta;
      pinta();
      aoUF = () => { if (document.body.contains(campo) && !campo.value && ops.includes(ufIP)) { campo.value = ufIP; pinta(); } };
      seguir.onclick = () => {
        if (seguir.disabled) return;
        r[p.chave] = campo.value;
        salvar();
        proxima(p.chave);
      };
      return;
    }

    if (!p.tipo) {
      const uf = false;
      const atualOutro = p.outro && String(r[p.chave] || "").startsWith(p.outro + ": ") ? r[p.chave].slice(p.outro.length + 2) : "";
      const marcado = o => r[p.chave] === o || (p.outro && o === p.outro && (atualOutro || r[p.chave] === p.outro));
      mostrar(`<div class="q">${cab}${titulo}
        <div class="${uf ? "ufs" : "ops radio"}" role="radiogroup" aria-labelledby="qt">
          ${ops.map(o => `<button class="op${marcado(o) ? " sim" : ""}" type="button" role="radio" aria-checked="${!!marcado(o)}"><span class="t">${esc(o)}</span></button>`).join("")}
        </div>
        ${p.outro ? `<div class="outro${marcado(p.outro) ? "" : " oculto"}" id="outro">
          <label class="campo"><span class="oculto">${esc(p.outro)}</span>
            <input class="in" id="resp" type="text" maxlength="200" autocomplete="off" placeholder="${esc(p.exemplo || "")}" value="${esc(atualOutro)}"></label>
          <div class="acoes junto"><button class="bt" id="seguir" type="button">Continuar ${ICON.seta}</button></div>
        </div>` : ""}</div>`);
      const caixa = $("#outro"), campo = $("#resp"), seguir = $("#seguir");
      const pinta = () => { if (seguir) seguir.disabled = !campo.value.trim(); };
      if (campo) {
        pinta();
        campo.oninput = pinta;
        campo.onkeydown = e => { if (e.key === "Enter" && !seguir.disabled) seguir.click(); };
        seguir.onclick = () => {
          if (seguir.disabled) return;
          r[p.chave] = p.outro + ": " + campo.value.trim();
          salvar();
          proxima(p.chave);
        };
      }
      let ocupado = false;
      tela.querySelectorAll(".op").forEach((b, k) => b.onclick = async () => {
        if (ocupado) return;
        tela.querySelectorAll(".op").forEach(x => { x.classList.remove("sim"); x.setAttribute("aria-checked", "false"); });
        b.classList.add("sim"); b.setAttribute("aria-checked", "true");
        if (p.outro && ops[k] === p.outro) { caixa.classList.remove("oculto"); campo.focus(); return; }
        if (caixa) caixa.classList.add("oculto");
        ocupado = true;
        r[p.chave] = ops[k];
        salvar();
        await espera(380);
        proxima(p.chave);
      });
      return;
    }

    if (p.tipo === "varios") {
      const marcadas = new Set((Array.isArray(r[p.chave]) ? r[p.chave] : []).filter(o => ops.includes(o)));
      mostrar(`<div class="q">${cab}${titulo}
        <div class="ops" role="group" aria-labelledby="qt">
          ${ops.map(o => `<button class="op" type="button" role="checkbox" aria-checked="false"><span class="t">${esc(o)}</span><span class="cx">${ICON.ok}</span></button>`).join("")}
        </div>
        <p class="aviso oculto" id="aviso">Já são ${p.max || ""}. Desmarque uma para trocar.</p></div>
        <div class="acoes junto"><button class="bt" id="seguir" type="button">Continuar ${ICON.seta}</button></div>`);
      const bts = [...tela.querySelectorAll(".op")], seguir = $("#seguir"), aviso = $("#aviso");
      const cheio = () => p.max && [...marcadas].filter(x => x !== p.exclusiva).length >= p.max;
      const pinta = () => {
        bts.forEach((b, k) => {
          const s = marcadas.has(ops[k]);
          b.classList.toggle("sim", s); b.setAttribute("aria-checked", s);
          b.setAttribute("aria-disabled", !s && cheio() && ops[k] !== p.exclusiva ? "true" : "false");
        });
        seguir.disabled = marcadas.size === 0;
      };
      bts.forEach((b, k) => b.onclick = () => {
        const o = ops[k];
        aviso.classList.add("oculto");
        if (marcadas.has(o)) marcadas.delete(o);
        else if (o === p.exclusiva) { marcadas.clear(); marcadas.add(o); }
        else {
          marcadas.delete(p.exclusiva);
          if (cheio()) { aviso.classList.remove("oculto"); return; }
          marcadas.add(o);
        }
        r[p.chave] = ops.filter(x => marcadas.has(x));
        pinta();
        salvar();
      });
      pinta();
      seguir.onclick = () => marcadas.size && proxima(p.chave);
      return;
    }

    const longo = p.tipo === "texto";
    const atual = typeof r[p.chave] === "string" ? r[p.chave] : "";
    mostrar(`<div class="q">${cab}${titulo}
      <label class="campo"><span class="oculto">${esc(val(p.titulo, r))}</span>
        ${longo
          ? `<textarea class="in" id="resp" rows="4" maxlength="3000" placeholder="${esc(val(p.exemplo, r) || "")}">${esc(atual)}</textarea>`
          : `<input class="in" id="resp" type="text" maxlength="200" autocomplete="off" placeholder="${esc(val(p.exemplo, r) || "")}" value="${esc(atual)}">`}
      </label></div>
      <div class="acoes junto">
        <button class="bt" id="seguir" type="button">Continuar ${ICON.seta}</button>
        ${p.opcional ? `<button class="bt vazado" id="pular" type="button">Pular</button>` : ""}
      </div>`);
    const campo = $("#resp"), seguir = $("#seguir");
    const pinta = () => { seguir.disabled = !campo.value.trim(); };
    let t;
    campo.oninput = () => {
      pinta();
      r[p.chave] = campo.value.trim();
      clearTimeout(t); t = setTimeout(salvar, 900);
    };
    if (!longo) campo.onkeydown = e => { if (e.key === "Enter" && !seguir.disabled) seguir.click(); };
    pinta();
    if (!matchMedia("(pointer:coarse)").matches) campo.focus();
    seguir.onclick = () => {
      if (seguir.disabled) return;
      clearTimeout(t);
      const v = campo.value.trim();
      if (v) r[p.chave] = v; else if (p.opcional) r[p.chave] = "";
      salvar();
      proxima(p.chave);
    };
    const pular = $("#pular");
    if (pular) pular.onclick = () => { clearTimeout(t); r[p.chave] = ""; salvar(); proxima(p.chave); };
  }

  function proxima(chave) {
    const lista = visiveis();
    const i = lista.findIndex(p => p.chave === chave);
    ir(lista[Math.min(i + 1, lista.length - 1)].chave);
  }
  $("#volta").onclick = () => {
    const lista = visiveis();
    const i = lista.findIndex(p => p.chave === st.pos);
    if (i <= 0) abertura(); else ir(lista[i - 1].chave);
  };

  function fone(d) {
    d = String(d || "").replace(/\D/g, "");
    if (!d) return "";
    if (d.startsWith("55") && (d.length === 12 || d.length === 13)) return `(${d.slice(2, 4)}) ${d.slice(4, -4)}-${d.slice(-4)}`;
    return "+" + d;
  }
  const PAISES = window.PAISES || [["Brasil", "br", 55]];
  const BR = { nome: "Brasil", cod: "br", num: 55 };
  const bandeira = c => `https://flagcdn.com/w40/${c}.png`;
  const semAcento = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const mascara = (v, ddi) => {
    const cru = String(v || ""), k = String(ddi.num);
    let d = cru.replace(/\D/g, "");
    if ((cru.trim().startsWith("+") || (ddi.num === 55 && d.length > 11)) && d.startsWith(k)) d = d.slice(k.length);
    if (ddi.num !== 55) return d.slice(0, 15);
    d = d.replace(/^0+/, ""); if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
    d = d.slice(0, 11);
    return d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  };
  let paisIp = null;
  const acharPais = () => paisIp || (paisIp = rpc("pais_ip", {}).then(r => r.json()).then(c => typeof c === "string" ? c : "").catch(() => ""));
  let fechaLista = null;
  document.addEventListener("click", e => { if (fechaLista) fechaLista(e); });
  function ligaFone(ddi, novoContato, mudou) {
    const whats = $("#whats"), bt = $("#ddi"), caixa = $("#paises"), busca = $("#busca"), lista = $("#lista");
    const poe = (x, limpar) => {
      ddi = x; $("#ddi-flag").src = bandeira(ddi.cod); $("#ddi-cod").textContent = "+" + ddi.num;
      bt.setAttribute("aria-label", `Código do país: ${ddi.nome} +${ddi.num}`);
      whats.placeholder = ddi.num === 55 ? "(31) 99999-9999" : "Número com código de área";
      if (limpar) whats.value = "";
      mudou();
    };
    poe(ddi);
    if (novoContato && !whats.value) acharPais().then(cod => {
      const x = cod && PAISES.find(q => q[1] === cod);
      if (x && !whats.value && document.body.contains(whats)) poe({ nome: x[0], cod: x[1], num: x[2] });
    });
    const desenha = (f = "") => {
      const q = f.trim(), dig = /^[+\d]/.test(q) ? q.replace(/\D/g, "") : null, fl = semAcento(q);
      lista.innerHTML = PAISES.filter(([nm, , k]) => dig !== null ? String(k).startsWith(dig) : semAcento(nm).includes(fl))
        .map(([nm, cod, k]) => `<li role="option" data-c="${cod}"><img src="${bandeira(cod)}" width="22" height="16" alt="" loading="lazy"><span>${esc(nm)}</span><b>+${k}</b></li>`).join("");
    };
    const abre = sim => {
      caixa.hidden = !sim; bt.setAttribute("aria-expanded", sim);
      if (!sim) return;
      busca.value = ""; desenha(); caixa.scrollIntoView({ block: "nearest" });
      if (!matchMedia("(pointer:coarse)").matches) setTimeout(() => busca.focus(), 50);
    };
    const escolhe = li => { const x = PAISES.find(q => q[1] === li.dataset.c); poe({ nome: x[0], cod: x[1], num: x[2] }, true); abre(false); whats.focus(); };
    bt.onclick = () => abre(caixa.hidden);
    busca.oninput = e => { e.stopPropagation(); desenha(busca.value); };
    busca.onkeydown = e => {
      if (e.key === "Enter") { e.preventDefault(); const li = lista.querySelector("li"); if (li) escolhe(li); }
      else if (e.key === "Escape") { abre(false); bt.focus(); }
    };
    lista.onclick = e => { const li = e.target.closest("li"); if (li) escolhe(li); };
    fechaLista = e => { if (document.body.contains(caixa) && !caixa.hidden && !e.target.closest(".paises, .ddi")) abre(false); };
    whats.oninput = () => { whats.value = mascara(whats.value, ddi); };
    return () => ddi;
  }
  function contato(p) {
    const comCodigo = !!(codigo && aluno.existe);
    const c = st.contato || {};
    const ddi0 = c.ddi && c.ddi.num ? c.ddi : BR;
    mostrar(`<div class="q"><p class="lugar so"><b>último passo</b></p>
      <h2>${comCodigo ? "Pronto. É só concluir." : esc(p.titulo)}</h2>
      <p class="ajuda">${comCodigo ? "A sua matrícula fica no nome da sua compra." : "Para a matrícula ficar no seu nome. Use o WhatsApp da compra."}</p>
      <form id="form" novalidate>
        ${comCodigo ? "" : `<label class="campo"><span>Nome</span><input class="in" name="nome" autocomplete="name" maxlength="120" value="${esc(c.nome || "")}" required></label>
        <div class="campo"><label for="whats">WhatsApp</label>
          <div class="tel">
            <button type="button" class="ddi" id="ddi" aria-haspopup="listbox" aria-expanded="false" aria-controls="paises"><img id="ddi-flag" src="" width="22" height="16" alt=""><span id="ddi-cod"></span><i aria-hidden="true">▾</i></button>
            <input class="in" id="whats" name="telefone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" value="${esc(mascara(c.telefone, ddi0))}" required>
            <div class="paises" id="paises" hidden><input class="in" id="busca" type="search" placeholder="Buscar país" autocomplete="off" aria-label="Buscar país"><ul id="lista" role="listbox" aria-label="Países"></ul></div>
          </div></div>`}
        <p class="erro oculto" id="erro" role="alert"></p>
      </form></div>
      <div class="acoes junto">
        <button class="bt" id="enviar" type="submit" form="form">Concluir matrícula ${ICON.seta}</button>
        ${comCodigo ? "" : `<p class="priv">Os seus dados ficam só com a equipe do Dr. Vitor.</p>`}
      </div>`);
    const form = $("#form"), erro = $("#erro"), bt = $("#enviar");
    let pais = () => ddi0;
    const lembra = () => {
      if (comCodigo) return;
      st.contato = { nome: form.nome.value.trim(), telefone: form.telefone.value.replace(/\D/g, ""), ddi: pais() };
      guardar();
    };
    if (!comCodigo) pais = ligaFone(ddi0, !c.ddi, () => setTimeout(lembra));
    form.oninput = lembra;
    const falha = msg => { erro.textContent = msg; erro.classList.remove("oculto"); };
    form.onsubmit = async e => {
      e.preventDefault();
      erro.classList.add("oculto");
      let d = {};
      if (!comCodigo) {
        const br = pais().num === 55, whats = form.telefone;
        let num = whats.value.replace(/\D/g, "");
        if (br) num = num.replace(/^0+/, "").replace(/^55(?=\d{10,11}$)/, "");
        d = { nome: form.nome.value.trim(), telefone: String(pais().num) + num };
        if (!d.nome) return falha("Escreva o seu nome."), form.nome.focus();
        if (num.length < (br ? 10 : 6)) return falha(br ? "Coloque o WhatsApp com DDD." : "Confira o número do WhatsApp."), whats.focus();
        if (br && num.length === 11 && num[2] !== "9" && whats.dataset.avisado !== num) {
          whats.dataset.avisado = num;
          return falha("Esse número não é de celular do Brasil. Se o seu WhatsApp é de outro país, toque na bandeira e escolha o país. Se o número estiver certo, toque no botão de novo."), whats.focus();
        }
        lembra();
      }
      bt.classList.add("carrega");
      bt.innerHTML = "Enviando…";
      const final = pacote({ completa: true, ...d });
      let ok = false, recusado = false;
      for (let n = 0; n < 4 && !ok && !recusado; n++) {
        try {
          const r = await post(final);
          if (r.ok) { if ((await r.json()) === true) ok = true; else recusado = true; }
          else if (r.status >= 400 && r.status < 500) recusado = true;
        } catch (e2) {}
        if (!ok && !recusado) await new Promise(res => setTimeout(res, 1200 * (n + 1)));
      }
      bt.classList.remove("carrega");
      bt.innerHTML = `Concluir matrícula ${ICON.seta}`;
      if (ok) {
        pendente = null;
        st.feita = true; st.sujo = false;
        guardar();
        return fim();
      }
      if (recusado) return falha("Não consegui concluir agora. Fale com o suporte e a gente resolve.");
      pendente = final; tentar();
      falha("Não consegui enviar agora. As suas respostas estão guardadas neste aparelho. Toque em concluir de novo.");
    };
  }

  function fim(jaEstava) {
    st.pos = null;
    app.classList.remove("em-curso");
    faixaCheia();
    conta.textContent = "matrícula completa";
    const nome = primeiro();
    mostrar(`<div class="fim">
        <h1>Matrícula completa${nome ? `, ${esc(nome)}` : ""}.</h1>
        <p>${jaEstava ? "A sua matrícula já estava completa. Não precisa preencher de novo." : "Obrigado. As suas respostas já estão com o Dr.&nbsp;Vitor."}</p>
        <p>A Imersão é no sábado, 30/01, às 9h, ao vivo. Os avisos chegam no grupo VIP.</p>
      </div>`);
  }

  function comecar() {
    if (st.sujo && !st.feita && Object.keys(st.respostas).length) { pendente = pacote(); tentar(); }
    if (st.feita) fim();
    else if (aluno.concluida && !teste) fim(true);
    else if (st.pos && visiveis().some(p => p.chave === st.pos)) ir(st.pos);
    else abertura();
  }
  function abriu() { rpc("itp27_ficha_abrir", { d: { codigo, origem, teste } }).catch(() => {}); }

  if (!codigo) { abriu(); comecar(); }
  else {
    let feito = false;
    const segue = a => {
      if (feito) return;
      feito = true;
      aluno = a || {};
      abriu();
      comecar();
    };
    setTimeout(() => segue({}), 4000);
    rpc("itp27_ficha_aluno", { c: codigo }).then(r => r.ok ? r.json() : {}).then(segue).catch(() => segue({}));
  }
})();
