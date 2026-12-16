/* Quiz da Imersão · motor. Lê window.QUIZ (quiz.js) e window.ITP27 (../itp27/oferta.js).
   Grava cada resposta na hora no Supabase coutinho-dados, tabela itp27_quiz, pela função itp27_quiz_salvar (chave anon
   só escreve o próprio registro). ?teste=1 grava com teste = true e não dispara pixel. */
(function () {
  const Q = window.QUIZ, O = window.ITP27;
  const SUPA = "https://hzpekxhdosiyovimgwfe.supabase.co";
  const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6cGVreGhkb3NpeW92aW1nd2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAzMDgwMzEsImV4cCI6MjEwNTg4NDAzMX0.G0Hmx_MzX3CF_PuqEQd5g9hlwWATrd3Z8s18i-iF0n8";
  const app = document.getElementById("app");
  const aqui = new URLSearchParams(location.search);
  const TESTE = aqui.get("teste") === "1";
  const CHAVE = "itp27-quiz";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = s => app.querySelector(s);

  // ---------- estado (continua se recarregar) ----------
  let st;
  try { st = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (e) { st = null; }
  if (!st || st.versao !== Q.VERSAO || st.teste !== TESTE || st.fim) st = null;
  if (!st) st = { id: (crypto.randomUUID ? crypto.randomUUID() : novoId()), versao: Q.VERSAO, teste: TESTE, r: {}, pos: null };
  function novoId() { return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }); }
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} };
  const origem = (() => {
    const o = { pagina: "qz-itp27", referrer: document.referrer.slice(0, 300) };
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src", "sck"].forEach(k => { if (aqui.get(k)) o[k] = aqui.get(k).slice(0, 300); });
    return o;
  })();

  // ---------- gravação ----------
  function salvar(extra) {
    const d = Object.assign({ id: st.id, versao: Q.VERSAO, etapa: st.pos || "inicio", respostas: st.r, origem, teste: TESTE }, extra || {});
    return fetch(SUPA + "/rest/v1/rpc/itp27_quiz_salvar", {
      method: "POST", keepalive: true,
      headers: { "Content-Type": "application/json", apikey: ANON, Authorization: "Bearer " + ANON },
      body: JSON.stringify({ d })
    }).catch(() => {});
  }

  // ---------- navegação ----------
  const telas = () => Q.telas.filter(t => !t.se || t.se(st.r));
  function mostrar(html, classe) {
    app.className = classe || "";
    document.body.classList.toggle("sem-rod", !(classe === "na-capa" || classe === "no-res"));
    app.innerHTML = html;
    scrollTo(0, 0);
    const foco = app.querySelector("h1,h2"); if (foco) { foco.setAttribute("tabindex", "-1"); foco.focus({ preventScroll: true }); }
  }
  function progresso() {
    const l = telas(), i = l.findIndex(t => t.chave === st.pos);
    const p = st.pos === "resultado" ? 100 : i < 0 ? 0 : Math.round((i + 1) / (l.length + 1) * 100);
    return `<div class="prog" aria-hidden="true"><s style="width:${p}%"></s></div>`;
  }
  function topo(voltar) {
    return `${progresso()}<div class="qtopo">${voltar ? `<button class="volta" id="volta" type="button" aria-label="Voltar">←</button>` : `<span></span>`}
      <p class="qmarca"><span>Imersão</span> Taquiarritmias <em>na Prática</em></p><span></span></div>`;
  }
  function ir(chave) {
    st.pos = chave; guardar();
    const t = Q.telas.find(x => x.chave === chave);
    if (!t) return resultado();
    ({ escolha, reguas, caso, captura })[t.tipo](t);
    const v = $("#volta"); if (v) v.onclick = voltar;
  }
  function proxima(chave) {
    const l = telas(), i = l.findIndex(t => t.chave === chave);
    if (i < l.length - 1) ir(l[i + 1].chave); else resultado();
  }
  function voltar() {
    const l = telas(), i = l.findIndex(t => t.chave === st.pos);
    if (i <= 0) capa(); else ir(l[i - 1].chave);
  }
  function responde(t, v) {
    st.r[t.chave] = v; guardar();
    salvar({ etapa: t.chave });
  }

  // ---------- telas ----------
  function capa() {
    st.pos = null; guardar();
    mostrar(`<div class="capa">
      <p class="qmarca grande"><span>Imersão</span> Taquiarritmias <em>na Prática</em></p>
      <div class="tira-capa" aria-hidden="true">${window.TIRA || ""}</div>
      <h1>${esc(Q.capa.titulo).replace("monitor. ", "monitor.<br>")}</h1>
      <p class="lead">${esc(Q.capa.texto)}</p>
      <button class="bt" id="comecar" type="button">${esc(Q.capa.botao)}</button>
      <div class="assina-of capa-a"><img src="../itp27/img/vitor-quem.webp?v=20261216e" alt="" width="56" height="56"><p>${esc(Q.capa.assinatura)}</p></div>
    </div>`, "na-capa");
    $("#comecar").onclick = () => { salvar({ etapa: "capa" }); ir(telas()[0].chave); };
  }
  function opcoesHtml(t) {
    return `<div class="ops" role="list">${t.opcoes.map(o => `<button type="button" class="op${st.r[t.chave] === o.v ? " sel" : ""}" data-v="${esc(o.v)}" role="listitem">${esc(o.t)}</button>`).join("")}</div>`;
  }
  function escolha(t) {
    mostrar(`${topo(true)}<div class="q"><h2>${esc(t.titulo)}</h2>${opcoesHtml(t)}</div>`);
    app.querySelectorAll(".op").forEach(b => b.onclick = () => {
      const o = t.opcoes.find(x => x.v === b.dataset.v);
      b.classList.add("sel");
      responde(t, o.v);
      if (o.fora) { salvar({ etapa: t.chave, fora_publico: true }); return setTimeout(fora, 160); }
      setTimeout(() => proxima(t.chave), 160);
    });
  }
  function reguas(t) {
    const linha = (g) => { let b = ""; for (let k = 0; k <= 10; k++) b += `<button type="button" class="n${st.r[g.chave] === k ? " sel" : ""}" data-g="${g.chave}" data-v="${k}" aria-label="${k}">${k}</button>`; return b; };
    mostrar(`${topo(true)}<div class="q"><h2>${esc(t.titulo)}</h2><p class="lead">${esc(t.texto)}</p>
      <div class="reguas">${t.reguas.map(g => `<div class="regua"><p>${esc(g.t)}</p><div class="trilho" role="group" aria-label="${esc(g.t)}">${linha(g)}</div></div>`).join("")}
      <div class="escala-rot"><span>0 · nenhuma</span><span>10 · total</span></div></div>
      <button class="bt" id="seguir" type="button" disabled>${esc(t.botao)}</button></div>`);
    const seguir = $("#seguir");
    const confere = () => { seguir.disabled = !t.reguas.every(g => typeof st.r[g.chave] === "number"); };
    confere();
    app.querySelectorAll(".trilho .n").forEach(b => b.onclick = () => {
      const g = b.dataset.g;
      app.querySelectorAll(`.n[data-g="${g}"]`).forEach(x => x.classList.toggle("sel", x === b));
      app.querySelectorAll(`.n[data-g="${g}"]`).forEach(x => x.classList.toggle("ate", +x.dataset.v <= +b.dataset.v));
      st.r[g] = +b.dataset.v; guardar(); confere();
    });
    t.reguas.forEach(g => { const v = st.r[g.chave]; if (typeof v === "number") app.querySelectorAll(`.n[data-g="${g.chave}"]`).forEach(x => x.classList.toggle("ate", +x.dataset.v <= v)); });
    seguir.onclick = () => { if (seguir.disabled) return; salvar({ etapa: t.chave }); proxima(t.chave); };
  }
  function caso(t) {
    const n = Q.telas.filter(x => x.tipo === "caso").indexOf(t) + 1;
    mostrar(`${topo(true)}<div class="q caso">
      <p class="caso-n">Paciente ${n}</p>
      <figure class="ecg"><img src="${esc(t.ecg)}" alt="${esc(t.ecg_alt)}" draggable="false"></figure>
      <h2 class="pac">${esc(t.paciente)}</h2>
      ${t.fala ? `<p class="fala">${esc(t.fala)}</p>` : ""}
      <p class="pergunta">${esc(t.titulo)}</p>${opcoesHtml(t)}</div>`);
    app.querySelectorAll(".op").forEach(b => b.onclick = () => {
      b.classList.add("sel"); responde(t, b.dataset.v); setTimeout(() => proxima(t.chave), 160);
    });
  }

  // ---------- captura ----------
  const BR = { nome: "Brasil", cod: "br", num: 55 };
  const bandeira = c => `https://flagcdn.com/w40/${c}.png`;
  const semAcento = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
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
  const acharPais = () => paisIp || (paisIp = fetch(SUPA + "/rest/v1/rpc/pais_ip", { method: "POST", headers: { "Content-Type": "application/json", apikey: ANON, Authorization: "Bearer " + ANON }, body: "{}" })
    .then(r => r.json()).then(c => typeof c === "string" ? c : "").catch(() => ""));
  let fechaLista = null;
  document.addEventListener("click", e => { if (fechaLista) fechaLista(e); });

  function captura(t) {
    const c = st.contato || {};
    let ddi = c.ddi && c.ddi.num ? c.ddi : BR;
    mostrar(`${topo(true)}<div class="q cap">
      <h2>${esc(t.titulo)}</h2><p class="lead">${esc(t.texto)}</p>
      <form id="form" novalidate>
        <label class="campo"><span>Nome</span><input class="in" name="nome" autocomplete="name" maxlength="120" value="${esc(c.nome || "")}" required></label>
        <div class="campo"><label for="whats"><span>WhatsApp</span></label>
          <div class="tel">
            <button type="button" class="ddi" id="ddi" aria-haspopup="listbox" aria-expanded="false" aria-controls="paises"><img id="ddi-flag" src="" width="22" height="16" alt=""><span id="ddi-cod"></span><i aria-hidden="true">▾</i></button>
            <input class="in" id="whats" name="telefone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" value="${esc(mascara(c.telefone, ddi))}" required>
            <div class="paises" id="paises" hidden><input class="in" id="busca" type="search" placeholder="Buscar país" autocomplete="off" aria-label="Buscar país"><ul id="lista" role="listbox" aria-label="Países"></ul></div>
          </div></div>
        <label class="campo"><span>E-mail${t.email_obrigatorio ? "" : " <em>(opcional)</em>"}</span><input class="in" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" value="${esc(c.email || "")}"${t.email_obrigatorio ? " required" : ""}></label>
        <p class="erro oculto" id="erro" role="alert"></p>
        <button class="bt" type="submit">${esc(t.botao)}</button>
        <p class="aviso">${esc(t.aviso)}</p>
      </form></div>`);
    const form = $("#form"), erro = $("#erro"), whats = $("#whats"), btDdi = $("#ddi"), caixa = $("#paises"), busca = $("#busca"), lista = $("#lista");
    const lembra = () => { st.contato = { nome: form.nome.value.trim(), email: form.email.value.trim(), telefone: whats.value.replace(/\D/g, ""), ddi }; guardar(); };
    const poeDdi = (novo, limpar) => {
      ddi = novo; $("#ddi-flag").src = bandeira(ddi.cod); $("#ddi-cod").textContent = "+" + ddi.num;
      btDdi.setAttribute("aria-label", `Código do país: ${ddi.nome} +${ddi.num}`);
      whats.placeholder = ddi.num === 55 ? "(11) 99999-9999" : "Número com código de área";
      if (limpar) whats.value = ""; lembra();
    };
    poeDdi(ddi);
    if (!c.ddi && !whats.value && window.PAISES) acharPais().then(cod => {
      const x = cod && PAISES.find(q => q[1] === cod);
      if (x && !whats.value && document.body.contains(whats)) poeDdi({ nome: x[0], cod: x[1], num: x[2] });
    });
    const desenha = (f = "") => {
      const q = f.trim(), dig = /^[+\d]/.test(q) ? q.replace(/\D/g, "") : null, fl = semAcento(q);
      lista.innerHTML = PAISES.filter(([nm, , k]) => dig !== null ? String(k).startsWith(dig) : semAcento(nm).includes(fl))
        .map(([nm, cod, k]) => `<li role="option" data-c="${cod}"><img src="${bandeira(cod)}" width="22" height="16" alt="" loading="lazy"><span>${esc(nm)}</span><b>+${k}</b></li>`).join("");
    };
    const abre = sim => { caixa.hidden = !sim; btDdi.setAttribute("aria-expanded", sim); if (!sim) return; busca.value = ""; desenha(); caixa.scrollIntoView({ block: "nearest" }); if (!matchMedia("(pointer:coarse)").matches) setTimeout(() => busca.focus(), 50); };
    const escolhe = li => { const x = PAISES.find(q => q[1] === li.dataset.c); poeDdi({ nome: x[0], cod: x[1], num: x[2] }, true); abre(false); whats.focus(); };
    btDdi.onclick = () => abre(caixa.hidden);
    busca.oninput = () => desenha(busca.value);
    busca.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); const li = lista.querySelector("li"); if (li) escolhe(li); } else if (e.key === "Escape") { abre(false); btDdi.focus(); } };
    lista.onclick = e => { const li = e.target.closest("li"); if (li) escolhe(li); };
    fechaLista = e => { if (!caixa.hidden && !e.target.closest(".paises, .ddi")) abre(false); };
    whats.oninput = () => { whats.value = mascara(whats.value, ddi); };
    form.oninput = e => { if (e.target !== busca) lembra(); };
    const falha = msg => { erro.textContent = msg; erro.classList.remove("oculto"); };
    form.onsubmit = e => {
      e.preventDefault(); erro.classList.add("oculto");
      const num = ddi.num === 55 ? whats.value.replace(/\D/g, "").replace(/^0+/, "").replace(/^55(?=\d{10,11}$)/, "") : whats.value.replace(/\D/g, "");
      const d = { nome: form.nome.value.trim(), email: form.email.value.trim().toLowerCase(), telefone: ddi.num + num, num, ddi: ddi.num };
      if (!d.nome) return falha("Escreva o seu nome."), form.nome.focus();
      if (num.length < (ddi.num === 55 ? 10 : 6)) return falha(ddi.num === 55 ? "Coloque o WhatsApp com DDD." : "Confira o número do WhatsApp."), whats.focus();
      if (ddi.num === 55 && num.length === 11 && num[2] !== "9" && whats.dataset.avisado !== num) {
        whats.dataset.avisado = num;
        return falha("Esse número não é de celular do Brasil. Se o seu WhatsApp é de outro país, toque na bandeira e escolha o país. Se o número estiver certo, toque no botão de novo."), whats.focus();
      }
      if ((t.email_obrigatorio || d.email) && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return falha("Confira o e-mail."), form.email.focus();
      lembra(); st.dados = d; guardar();
      salvar({ etapa: "captura", nome: d.nome, telefone: d.telefone, email: d.email, consentimento: true });
      if (O.track) O.track("Lead");
      resultado();
    };
  }

  // ---------- resultado ----------
  function calcula() {
    const regs = (Q.telas.find(t => t.tipo === "reguas") || { reguas: [] }).reguas.map(g => st.r[g.chave]).filter(v => typeof v === "number");
    const casos = Q.telas.filter(t => t.tipo === "caso");
    const certo = casos.map(t => { const o = t.opcoes.find(x => x.v === st.r[t.chave]); return !!(o && o.certo); });
    const seg = regs.length ? Math.round(regs.reduce((a, b) => a + b, 0) / regs.length * 10) / 10 : 0;
    const acertos = certo.filter(Boolean).length;
    const erro = casos.find((t, i) => !certo[i]);
    const altaS = seg >= 6, altaD = acertos >= 3;
    const perfil = altaD ? (altaS ? "referencia" : "sabe_mais") : (altaS ? "ponto_cego" : "falta_ordem");
    return { seguranca: seg, acertos, total: casos.length, trava: erro ? erro.d : "nenhum", perfil, certo };
  }
  const num = v => String(v).replace(".", ",");
  function resultado() {
    st.pos = "resultado"; guardar();
    const R = calcula(); st.resultado = R; guardar();
    salvar({ etapa: "resultado", resultado: { seguranca: R.seguranca, acertos: R.acertos, trava: R.trava, perfil: R.perfil }, concluido: true });
    const P = Q.perfis[R.perfil], D = Q.ds[R.trava], nome = ((st.dados || st.contato || {}).nome || "").split(/\s+/)[0];
    const ordem = ["Detectar", "Determinar", "Diferenciar", "Decidir"];
    const L = O.lote, lote = L.nome;
    const btn = (id) => `<a class="bt" id="${id}" href="#"><span>Garantir meu ingresso · ${esc(lote)}</span></a>`;
    const casos = Q.telas.filter(t => t.tipo === "caso");
    mostrar(`${topo(false)}<div class="res">
      <p class="ola">${nome ? esc(nome) + ", o seu perfil:" : "O seu perfil:"}</p>
      <h1>${esc(P.nome)}</h1>
      <div class="notas">
        <div><b>${num(R.seguranca)}<small>/10</small></b><span>Segurança que você declarou</span></div>
        <div><b>${R.acertos}<small> de ${R.total}</small></b><span>Decisões certas</span></div>
      </div>
      <p class="perfil">${esc(P.texto)}</p>
      <p class="ds-intro">${esc(Q.ds_intro)}</p>
      <div class="ds-tira trava-d${ordem.indexOf(R.trava) + 1}">${window.TIRA_DS || ""}</div>
      <div class="onde"><p><b>${esc(D.t)}</b> ${esc(D.p)}</p><p>${esc(D.s)}</p></div>
      ${btn("comprar1")}
      <div class="gab"><h2>Os 4 casos, com a resposta</h2>
        ${casos.map((t, i) => { const sua = t.opcoes.find(o => o.v === st.r[t.chave]), boa = t.opcoes.find(o => o.certo);
          return `<details><summary><span class="mk ${R.certo[i] ? "ok" : "no"}">${R.certo[i] ? "acertou" : "errou"}</span> Paciente ${i + 1} · ${esc(t.gabarito.nome)}</summary>
          <figure class="ecg mini"><img src="${esc(t.ecg)}" alt="${esc(t.ecg_alt)}" loading="lazy" draggable="false"></figure>
          <p class="resp">Sua resposta: <b>${esc(sua ? sua.t : "—")}</b>${R.certo[i] ? "" : `<br>A certa: <b>${esc(boa.t)}</b>`}</p>
          <p>${esc(t.gabarito.texto)}</p></details>`; }).join("")}
      </div>
      <div class="oferta" id="oferta">
        <h2>${esc(Q.ponte.titulo)}</h2>
        ${Q.ponte.p.map(x => `<p class="pp">${x}</p>`).join("")}
        <p class="quando">${esc(Q.ponte.quando)}<span class="av">${esc(Q.ponte.quando2)}</span></p>
        <div class="assina-of"><img src="../itp27/img/vitor-quem.webp?v=20261216e" alt="" width="64" height="64"><p><b>Dr. Vitor Coutinho</b>Cardiologista · InCor (USP) · Einstein · 10 anos de emergência</p></div>
        ${Q.leva.map(f => `<h3>${esc(f.fase)}</h3><ul>${f.itens.map(x => `<li>${x}</li>`).join("")}</ul>`).join("")}
        <p class="lotes-l">${O.lotes.map(x => `<span class="${x.n === O.atual ? "aceso" : x.n < O.atual ? "esgotado" : ""}">${esc(x.nome)} R$\u00a0${x.preco}</span>`).join(" · ")}</p>
        <p class="valor"><span class="rs">R$</span><span class="n">${L.preco}</span><span class="qual">${esc(lote)} · à vista. ${esc(Q.preco_apoio)}</span></p>
        ${btn("comprar2")}
        <p class="sobe">${esc(Q.preco_sobe)}</p>
        <p class="gar">${Q.garantia}</p>
        <div class="perg">${Q.perguntas.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join("")}</div>
      </div>
    </div>`, "no-res");
    const d = st.dados || {};
    const extra = { name: d.nome, email: d.email || "" };
    if (d.ddi === 55 && d.num) { extra.phoneac = d.num.slice(0, 2); extra.phonenumber = d.num.slice(2); }
    const href = O.link(extra);
    ["comprar1", "comprar2"].forEach(id => { const a = $("#" + id); a.href = href; a.onclick = e => {
      e.preventDefault(); salvar({ etapa: "checkout", clicou_checkout: true });
      if (O.track) O.track("InitiateCheckout");
      setTimeout(() => O.sair(href), 300);
    }; });
    if (O.track) O.track("ViewContent");
  }
  function fora() {
    st.pos = "fora"; st.fim = true; guardar();
    const F = Q.fora;
    mostrar(`${topo(false)}<div class="q fora"><h2>${esc(F.titulo)}</h2><p class="lead">${esc(F.texto)}</p><p class="lead">${esc(F.texto2)}</p>
      <p class="lead"><a href="${esc(F.link.href)}" rel="noopener" class="ig">${esc(F.link.t)}</a></p></div>`);
  }

  // ---------- início ----------
  if (st.pos === "resultado" && st.dados) resultado();
  else if (st.pos && Q.telas.some(t => t.chave === st.pos)) ir(st.pos);
  else capa();
})();
