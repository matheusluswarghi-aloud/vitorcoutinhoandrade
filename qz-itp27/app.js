/* Quiz da Imersão · motor e telas. v5, 18/12/2026 (Web Designer 2): a identidade e os efeitos da página aberta, o mapa
   dos 4 Ds que se ramifica a cada resposta (mapa.js) e o resultado com a evolução até a Imersão.
   Lê window.QUIZ (quiz.js) e window.ITP27 (../itp27/oferta.js: lote, preço e checkout, a variável única das páginas).
   Grava cada resposta na hora no Supabase coutinho-dados, tabela itp27_quiz, pela função itp27_quiz_salvar (a chave anon
   só escreve o próprio registro; resposta nova vai no JSON `respostas`, o banco não muda). ?teste=1 grava com
   teste = true e não dispara pixel. Eventos do pixel: Lead na captura, ViewContent no resultado, InitiateCheckout no botão. */
(function () {
  const Q = window.QUIZ, O = window.ITP27, DS = Q.ds;
  const SUPA = "https://hzpekxhdosiyovimgwfe.supabase.co";
  const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6cGVreGhkb3NpeW92aW1nd2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAzMDgwMzEsImV4cCI6MjEwNTg4NDAzMX0.G0Hmx_MzX3CF_PuqEQd5g9hlwWATrd3Z8s18i-iF0n8";
  const app = document.getElementById("app"), caixaMapa = document.getElementById("mapa"), legEv = document.getElementById("leg-ev"),
        legDir = document.getElementById("leg-dir"), btVolta = document.getElementById("volta"), slotTopo = document.getElementById("slot-mapa");
  const aqui = new URLSearchParams(location.search);
  const TESTE = aqui.get("teste") === "1";
  const CHAVE = "itp27-quiz";
  const PARADO = document.documentElement.classList.contains("js-parado");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = s => app.querySelector(s);
  const SETA = '<svg class="seta" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
  const V = "20261225a";
  // a faixa vermelha da página aberta, com as mesmas frases (Matheus, 17/12)
  const FAIXA = ["Do eletro à cardioversão", "Imersão ao vivo", "Caso atrás de caso", "Domine a conduta", "Sábado, 30/01 · 9h"].map(x => `<span>${x}</span>`).join("");

  // ---------- oferta: o que o quiz usava de itp27/paginas.js, copiado para cá em 18/12 (cerca entre os dois Web Designers).
  // O lote, o preço e o link do checkout continuam vindo de itp27/oferta.js: virar o lote segue sendo mudar um lugar só.
  const L = O.lote = O.lotes[O.atual - 1], PROX = O.lotes[O.atual];
  const PAGINA = document.documentElement.dataset.pagina || "qz-itp27";
  const PROVISORIO = /PROVISORIO/.test(L.checkout);
  const URLCK = new URL(PROVISORIO ? "https://pay.hotmart.com/" + L.checkout : L.checkout);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(k => { const v = aqui.get(k); if (v) URLCK.searchParams.set(k, v.slice(0, 200)); });
  URLCK.searchParams.set("src", PAGINA);
  const mc = (aqui.get("utm_content") || "").toLowerCase();
  URLCK.searchParams.set("sck", aqui.get("sck") ? aqui.get("sck").slice(0, 200) : PAGINA + "_" + (/^[a-z0-9_-]{1,60}$/.test(mc) ? mc : "pagina"));
  // 25/12 (Gerente): o fbclid vai inteiro para o checkout, sem corte, como nas páginas (itp27/paginas.js). Sem fbclid, link igual.
  const FBCLID = aqui.get("fbclid"); if (FBCLID) URLCK.searchParams.set("fbclid", FBCLID);
  const linkCheckout = extra => { const v = new URL(URLCK); if (extra) Object.entries(extra).forEach(([k, x]) => x && v.searchParams.set(k, x)); return v.toString(); };
  const track = (ev, extra) => { if (typeof fbq === "function") fbq("track", ev, Object.assign({ content_name: O.produto.nome, value: L.preco, currency: "BRL" }, extra || {})); };
  let tAviso;
  const sair = href => {
    if (PROVISORIO) {
      let t = document.getElementById("aviso-prov");
      if (!t) { t = document.createElement("div"); t.id = "aviso-prov"; t.setAttribute("role", "status"); document.body.appendChild(t); }
      t.innerHTML = "<b>Checkout provisório.</b> O produto ainda não existe na Hotmart. Este botão vai abrir:<br><code></code>";
      t.querySelector("code").textContent = href; t.className = "on";
      clearTimeout(tAviso); tAviso = setTimeout(() => { t.className = ""; }, 7000);
      return;
    }
    location.href = href;
  };

  // ---------- estado (continua se recarregar; versão nova zera o estado velho) ----------
  // ?novo=1 = "Refazer o desafio" (Vitor, 21/12: "consegue mandar ela novamente no início?"): começa do zero, com id novo
  const NOVO = aqui.get("novo") === "1";
  if (NOVO) { aqui.delete("novo"); const qs = aqui.toString(); try { history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash); } catch (e) {} }
  let st;
  try { st = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (e) { st = null; }
  if (NOVO || !st || st.versao !== Q.VERSAO || st.teste !== TESTE || st.fim) st = null;
  if (!st) st = { id: (crypto.randomUUID ? crypto.randomUUID() : novoId()), versao: Q.VERSAO, teste: TESTE, r: {}, pos: null };
  function novoId() { return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }); }
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} };
  // teste A/B da primeira tela (Gerente, 22/12): metade vê a capa A, metade a B (texto do Vitor); ?capa=a ou ?capa=b força
  const capaPedida = (aqui.get("capa") || "").toLowerCase();
  if (capaPedida === "a" || capaPedida === "b") st.capa = capaPedida;
  if (st.capa !== "a" && st.capa !== "b") st.capa = Math.random() < 0.5 ? "a" : "b";
  guardar();
  const origem = (() => {
    const o = { pagina: PAGINA, referrer: document.referrer.slice(0, 300), capa: st.capa };
    // o fbclid vai até 500, o mesmo limite que o banco aplica (itp27_quiz_salvar corta cada campo da origem em 500)
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src", "sck"].forEach(k => { if (aqui.get(k)) o[k] = aqui.get(k).slice(0, k === "fbclid" ? 500 : 300); });
    return o;
  })();

  // ---------- gravação ----------
  function salvar(extra) {
    const d = Object.assign({ id: st.id, versao: Q.VERSAO, etapa: st.pos || "inicio", respostas: st.r, origem, teste: TESTE }, st.r.profissao === "outra" ? { fora_publico: true } : {}, extra || {});
    return fetch(SUPA + "/rest/v1/rpc/itp27_quiz_salvar", {
      method: "POST", keepalive: true,
      headers: { "Content-Type": "application/json", apikey: ANON, Authorization: "Bearer " + ANON },
      body: JSON.stringify({ d })
    }).catch(() => {});
  }

  // ---------- mapa ----------
  const mapa = new Mapa(caixaMapa, Q);
  const tela = k => Q.telas.find(t => t.chave === k);
  const galhoDe = (k, v) => ((tela(k) || { opcoes: [] }).opcoes.find(o => o.v === v) || {}).galho || null;
  function estadoMapa(modo, extra) {
    const r = st.r;
    return Object.assign({
      modo, tam: "cheio", dor: galhoDe("dor", r.dor), prof: galhoDe("profissao", r.profissao), plantao: galhoDe("plantao", r.plantao),
      notas: DS.map(D => typeof r[D.conf] === "number" ? r[D.conf] : null), casos: DS.map(D => !!r[D.caso]), ativo: -1, baixas: []
    }, extra || {});
  }
  // a legenda do mapa: o último galho que entrou (texto exato da copy) e, à direita, o destino
  function legenda(txt, dir, novo) {
    const t = txt || "";
    if (legEv.dataset.t !== t) {
      legEv.dataset.t = t;
      legEv.innerHTML = t ? `<span class="${novo && !PARADO ? "ev entra" : "ev"}">${novo ? '<i class="mais" aria-hidden="true"></i>' : ""}${esc(t)}</span>` : "";
    }
    legDir.textContent = dir || "";
  }
  const ultimo = () => st.ultimo || "";

  // ---------- sem palavra solta na quebra (o nb() da página aberta, aqui no texto já montado) ----------
  // cola palavra curta e número na palavra seguinte, "30 de janeiro" e "R$ 97"; a última palavra de cada bloco nunca fica sozinha
  const CURTA = /(^|[\s(“"])(a|o|e|é|de|da|do|das|dos|na|no|nas|nos|em|um|uma|com|que|pra|pro|ao|à|se|os|as|eu|me|te|já|só|não|nem|sem|por|mas|há|\d+) (?=\S)/gi;
  const UMA = /(^|[\s(“"])(a|o|e|é|à|\d+) (?=\S)/gi;
  function cola(raiz) {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("svg,script,style,output,input,textarea,[data-sem-cola]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const ns = []; while (w.nextNode()) ns.push(w.currentNode);
    ns.forEach(n => {
      let t = n.nodeValue; const t0 = t;
      const longo = (n.parentElement.closest("p,li") || {}).textContent;
      const re = longo && longo.length > 90 ? UMA : CURTA;
      for (let k = 0; k < 2; k++) t = t.replace(re, (m, a, b) => a + b + " ");
      t = t.replace(/(\d+) de (janeiro|fevereiro|dezembro)/g, "$1 de $2").replace(/R\$ /g, "R$ ");
      if (t !== t0) n.nodeValue = t;
    });
    raiz.querySelectorAll("p,h1,h2,h3,li,summary,.st,.c-t,.det").forEach(el => {
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let ult = null; while (tw.nextNode()) if (tw.currentNode.nodeValue.trim()) ult = tw.currentNode;
      if (!ult) return;
      ult.nodeValue = ult.nodeValue.replace(/ ([^\s]{1,14})(\s*)$/, " $1$2");
    });
  }

  // ---------- navegação ----------
  const telas = () => Q.telas.filter(t => !t.se || t.se(st.r));
  let trocando = false;
  function mostrar(html, op) {
    op = op || {};
    const vai = () => {
      document.body.className = "quiz " + (op.classe || "");
      app.innerHTML = html;
      cola(app);
      app.classList.remove("sai");
      const cont = new Map();
      [].forEach.call(app.querySelectorAll(".tela > *, .ops > *, .notas > *"), el => { const n = cont.get(el.parentElement) || 0; cont.set(el.parentElement, n + 1); el.style.setProperty("--i", Math.min(n, 10)); });
      app.classList.add("entra"); app.classList.remove("on");
      if (!PARADO) requestAnimationFrame(() => requestAnimationFrame(() => app.classList.add("on"))); else app.classList.add("on");
      scrollTo(0, 0);
      if (op.mapa) mapa.pinta(op.mapa);
      if (op.legenda) legenda(op.legenda[0], op.legenda[1], op.legenda[2]);
      btVolta.hidden = !op.volta;
      if (window.monitorar) monitorar(app);
      const foco = app.querySelector("h1,h2"); if (foco) { foco.setAttribute("tabindex", "-1"); foco.focus({ preventScroll: true }); }
      trocando = false;
      if (op.depois) op.depois();
    };
    trocando = true;
    if (app.children.length && !PARADO && !op.ja) { app.classList.add("sai"); setTimeout(vai, 190); } else vai();
  }
  function ir(chave, op) {
    st.pos = chave; guardar();
    const t = tela(chave);
    if (!t) return resultado();
    ({ escolha, reguas, caso, captura, tranquilidade })[t.tipo](t, op);
  }
  function proxima(chave) {
    const l = telas(), i = l.findIndex(t => t.chave === chave);
    if (i < l.length - 1) ir(l[i + 1].chave); else resultado();
  }
  btVolta.onclick = () => {
    if (trocando) return;
    const l = telas(), i = l.findIndex(t => t.chave === st.pos);
    if (i <= 0) capa(); else ir(l[i - 1].chave);
  };
  function responde(t, v) { st.r[t.chave] = v; guardar(); salvar({ etapa: t.chave }); }

  // ---------- capa ----------
  function capa() {
    st.pos = null; guardar();
    if (st.capa === "b" && Q.capa_b) return capaB();
    const slot = '<div class="slot-capa" id="slot-capa"></div>';
    mostrar(`<div class="tela capa">
      <i class="mon" aria-hidden="true"></i>
      <p class="chapeu">${esc(Q.capa.nome)}</p>
      <h1 data-sem-cola>${Q.capa.titulo1 ? `<span class="h1a">${esc(Q.capa.titulo1)}</span> ` : ""}${Q.capa.destaque ? esc(Q.capa.titulo2).replace(esc(Q.capa.destaque), "<em>$&</em>") : esc(Q.capa.titulo2)}</h1>
      <p class="lead">${esc(Q.capa.texto)}</p>
      ${slot}
      <button class="bt" id="comecar" type="button"><span>${esc(Q.capa.botao)}</span>${SETA}</button>
      <div class="assina"><img src="img/vitor-perfil.webp?v=${V}" alt="" width="44" height="44" draggable="false"><p>${esc(Q.capa.assinatura).split("|").join("<br>")}</p></div>
    </div>`, { classe: "na-capa", volta: false, legenda: ["", ""] , depois: () => {
      document.getElementById("slot-capa").appendChild(caixaMapa);
      mapa.pinta(estadoMapa("capa"));
      $("#comecar").onclick = comecar;
    } });
  }
  // capa B (teste A/B): o texto do Vitor, com a lista no lugar do mapa
  function capaB() {
    const C = Q.capa_b;
    mostrar(`<div class="tela capa capa-b">
      <i class="mon" aria-hidden="true"></i>
      <p class="chapeu">${esc(C.nome)}</p>
      <h1 data-sem-cola>${esc(C.titulo).replace(esc(C.destaque), "<em>$&</em>")}</h1>
      <p class="lead">${esc(C.texto)}</p>
      <ul class="capa-leva">${C.itens.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <button class="bt" id="comecar" type="button"><span>${esc(C.botao)}</span>${SETA}</button>
      <div class="assina"><img src="img/vitor-perfil.webp?v=${V}" alt="" width="44" height="44" draggable="false"><p>${esc(C.assinatura)}</p></div>
    </div>`, { classe: "na-capa", volta: false, legenda: ["", ""], depois: () => { $("#comecar").onclick = comecar; } });
  }
  // o mapa sobe da capa para o topo, e a primeira pergunta entra embaixo dele (na capa B o mapa só aparece no topo)
  function comecar() {
    if (trocando) return;
    salvar({ etapa: "capa" });
    const naCapa = !!(caixaMapa.parentNode && caixaMapa.parentNode.id === "slot-capa");
    const r0 = caixaMapa.getBoundingClientRect();
    slotTopo.appendChild(caixaMapa);
    const r1 = caixaMapa.getBoundingClientRect();
    if (!PARADO && naCapa) {
      caixaMapa.style.transition = "none";
      caixaMapa.style.transform = `translateY(${(r0.top - r1.top).toFixed(1)}px)`;
      requestAnimationFrame(() => requestAnimationFrame(() => { caixaMapa.style.transition = ""; caixaMapa.style.transform = ""; }));
    }
    ir(telas()[0].chave);
  }

  // ---------- telas de escolha ----------
  const opcoesHtml = (t) => `<div class="ops" role="list">${t.opcoes.map((o, k) => `<button type="button" class="op${st.r[t.chave] === o.v ? " sel" : ""}" data-v="${esc(o.v)}" role="listitem"><i class="op-q" aria-hidden="true">${"ABCDEF"[k]}</i><span>${esc(o.t)}</span></button>`).join("")}</div>`;
  function escolha(t) {
    mostrar(`<div class="tela q">
      <h2>${esc(t.titulo)}</h2>${opcoesHtml(t)}</div>`, { volta: true, mapa: estadoMapa("quiz"), legenda: [ultimo(), ""], depois: () => liga(t) });
  }
  function liga(t) {
    app.querySelectorAll(".op").forEach(b => b.onclick = () => {
      if (trocando) return;
      const o = t.opcoes.find(x => x.v === b.dataset.v);
      app.querySelectorAll(".op").forEach(x => x.classList.toggle("sel", x === b));
      responde(t, o.v);
      if (o.fora) { salvar({ etapa: t.chave, fora_publico: true }); trocando = true; return setTimeout(fora, 260); }
      st.ultimo = o.galho; guardar();
      mapa.pinta(estadoMapa("quiz")); legenda(o.galho, "", true);
      trocando = true;
      setTimeout(() => { trocando = false; proxima(t.chave); }, PARADO ? 120 : 520);
    });
  }

  // ---------- tranquilidade depois dos 4 pacientes (Vitor, 22/12), na mesma régua do começo ----------
  function tranquilidade(t) {
    if (typeof st.r[t.chave] !== "number") { st.r[t.chave] = 5; guardar(); }
    const v = st.r[t.chave];
    mostrar(`<div class="tela q reg tranq">
      ${t.chapeu ? `<p class="chapeu">${esc(t.chapeu)}</p>` : ""}
      <h2>${esc(t.titulo)}</h2>
      <p class="lead">${esc(t.texto)}</p>
      <ol class="notas"><li class="nota tocada">
        <div class="cab"><span class="nome"><b>${esc(t.rotulo)}</b></span><output aria-hidden="true">${v}</output></div>
        <input type="range" min="0" max="10" step="1" value="${v}" aria-label="${esc(t.rotulo)}, de 0 a 10" style="--p:${v * 10}%">
        <div class="escala" aria-hidden="true"><span>0</span><span>5</span><span>10</span></div>
      </li></ol>
      <button class="bt" id="seguir" type="button"><span>${esc(t.botao)}</span>${SETA}</button></div>`,
      { volta: true, mapa: estadoMapa("quiz"), legenda: [ultimo(), ""], depois: () => {
        const r = app.querySelector(".nota input"), out = app.querySelector(".nota output");
        const marca = () => {
          if (r.step !== "1") r.step = "1";
          const n = Math.round(+r.value); if (+r.value !== n) r.value = n;
          st.r[t.chave] = n; out.textContent = n; r.style.setProperty("--p", n * 10 + "%");
          st.ultimo = t.galho + " " + n + "/10"; guardar(); legenda(st.ultimo, "", false);
        };
        ["input", "change", "pointerup", "keyup"].forEach(ev => r.addEventListener(ev, marca));
        $("#seguir").onclick = () => { if (trocando) return; salvar({ etapa: t.chave }); proxima(t.chave); };
      } });
  }

  // ---------- autoavaliação: as 4 réguas dos Ds ----------
  // as duas notas mais baixas entre as já dadas (com duas ou mais); no empate, a que vem primeiro na ordem dos Ds
  function baixas() {
    const v = DS.map((D, i) => ({ i, n: st.r[D.conf] })).filter(x => typeof x.n === "number");
    if (v.length < 2) return [];
    const max = Math.max.apply(null, v.map(x => x.n));
    return v.filter(x => x.n < max).sort((a, b) => a.n - b.n || a.i - b.i).slice(0, 2).map(x => x.i);
  }
  function reguas(t) {
    DS.forEach(D => { if (typeof st.r[D.conf] !== "number") st.r[D.conf] = 5; });
    guardar();
    const linhas = DS.map((D, i) => {
      const v = st.r[D.conf], tem = typeof v === "number";
      return `<li class="nota${tem ? " tocada" : ""}" data-i="${i}">
        <div class="cab"><span class="num">${i + 1}</span><span class="nome"><b>${esc(D.regua_t)}</b><span class="pg">${esc(D.regua_cena)}</span></span><output aria-hidden="true">${tem ? v : "–"}</output></div>
        <input type="range" min="0" max="10" step="1" value="${tem ? v : 5}" aria-label="Sua confiança na pergunta ${i + 1}, de 0 a 10" style="--p:${tem ? v * 10 : 50}%">
        <div class="escala" aria-hidden="true"><span>0</span><span>5</span><span>10</span></div>
      </li>`;
    }).join("");
    mostrar(`<div class="tela q reg">
      <p class="chapeu">${esc(t.cena)}</p>
      <h2>${esc(t.titulo)}</h2>
      <p class="lead">${esc(t.texto)}</p>
      <ol class="notas">${linhas}</ol>
      <button class="bt" id="seguir" type="button"><span>${esc(t.botao)}</span>${SETA}</button></div>`,
      { volta: true, mapa: estadoMapa("quiz", { baixas: baixas() }), legenda: [ultimo(), ""], depois: () => ligaReguas(t) });
  }
  function ligaReguas(t) {
    const seguir = $("#seguir"), lis = [].slice.call(app.querySelectorAll(".nota"));
    const confere = () => { seguir.disabled = !DS.every(D => typeof st.r[D.conf] === "number"); };
    const acende = () => { const b = baixas(); lis.forEach((li, i) => li.classList.toggle("baixa", b.indexOf(i) > -1)); return b; };
    confere(); acende();
    app.querySelectorAll(".nota").forEach(li => {
      const i = +li.dataset.i, D = DS[i], r = li.querySelector("input"), out = li.querySelector("output");
      const marca = () => {
        // nota sempre inteira: um toque durante a dica de arrastar (step "any") vinha com casas decimais (21/12)
        if (r.step !== "1") r.step = "1";
        const v = Math.round(+r.value), nova = typeof st.r[D.conf] !== "number";
        if (+r.value !== v) r.value = v;
        st.r[D.conf] = v; guardar();
        li.classList.add("tocada"); out.textContent = v; r.style.setProperty("--p", v * 10 + "%");
        if (nova && !PARADO) { li.classList.remove("pulsa"); void li.offsetWidth; li.classList.add("pulsa"); }
        const rot = Q.galhos_rotulos[i] + " " + v + "/10";
        st.ultimo = rot; guardar();
        mapa.pinta(estadoMapa("quiz", { baixas: acende() })); legenda(rot, "", nova);
        confere();
      };
      r.addEventListener("input", marca);
      r.addEventListener("change", marca);
      r.addEventListener("pointerup", marca);
      r.addEventListener("keyup", marca);
    });
    seguir.onclick = () => { if (seguir.disabled || trocando) return; salvar({ etapa: t.chave }); proxima(t.chave); };
    if (!PARADO) {
      const r0 = lis[0].querySelector("input");
      let mexeu = false;
      r0.addEventListener("pointerdown", () => { mexeu = true; }, { once: true });
      setTimeout(() => {
        if (mexeu || !r0.isConnected) return;
        const v0 = +r0.value, dir = v0 >= 9 ? -1 : 1, t0 = performance.now(), dur = 950;
        r0.step = "any";
        const quadro = agora => {
          if (mexeu || !r0.isConnected) { r0.step = "1"; return; }
          const p = Math.min(1, (agora - t0) / dur), v = v0 + dir * 1.1 * Math.sin(Math.PI * p) * (1 - 0.25 * p);
          r0.value = v; r0.style.setProperty("--p", v * 10 + "%");
          if (p < 1) requestAnimationFrame(quadro);
          else { r0.step = "1"; r0.value = v0; r0.style.setProperty("--p", v0 * 10 + "%"); }
        };
        requestAnimationFrame(quadro);
      }, 1000);
    }
    // os 4 eletros já vão carregando enquanto a pessoa dá as notas
    Q.telas.filter(x => x.tipo === "caso").forEach(c => { const im = new Image(); im.src = c.ecg; });
  }

  // ---------- casos ----------
  function caso(t) {
    const n = Q.telas.filter(x => x.tipo === "caso").indexOf(t) + 1, D = DS[t.d];
    const cab = `Paciente ${n} de 4`;
    mostrar(`<div class="tela q q-caso">
      <p class="chapeu" id="chapeu-caso">${esc(cab)}</p>
      <figure class="ecg">
        <div class="papel"><img src="${esc(t.ecg)}" width="${t.ecg_wh[0]}" height="${t.ecg_wh[1]}" alt="${esc(t.ecg_alt)}" draggable="false"><i class="varre" aria-hidden="true"></i></div>
        <figcaption class="monitor"><span class="dv">${esc(t.derivs)}</span><span class="vit"><i class="vivo" aria-hidden="true"></i>${t.fc ? `<b>FC</b> <span class="fc">${esc(t.fc)}</span> ` : ""}<b>PA</b> ${esc(t.pa)}</span></figcaption>
      </figure>
      <div class="ficha"><h2 class="pac">${esc(t.paciente)}</h2>${t.fala ? `<p class="fala">${esc(t.fala)}</p>` : ""}</div>
      <p class="pergunta">${esc(t.titulo)}</p>${opcoesHtml(t)}</div>`,
      { volta: true, classe: "no-caso", mapa: estadoMapa("quiz", { tam: "compacto", ativo: t.d }), legenda: ["", ""], depois: () => ligaCaso(t, n) });
  }
  // no celular, a pergunta (e a 1ª opção, quando dá) aparece sem rolar: o eletro encolhe por inteiro, em escala, só o
  // necessário, e nunca abaixo de 64% (o serrote do flutter segue legível sem zoom). Gerente, 18/12.
  const topoDoc = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
  function ajustaEletro() {
    const fig = app.querySelector(".q-caso .ecg"), img = fig && fig.querySelector("img");
    if (!img) return;
    fig.style.width = "";
    if (matchMedia("(min-width:760px)").matches) return;   // no desktop o eletro fica ao lado da pergunta
    const op = app.querySelector(".q-caso .op"), q = app.querySelector(".q-caso .pergunta");
    const nat = img.offsetHeight, topo = topoDoc(img), folga = 10;
    const ateOp = topoDoc(op) + op.offsetHeight - (topo + nat), ateQ = topoDoc(q) + q.offsetHeight - (topo + nat);
    const cabeOp = innerHeight - folga - topo - ateOp, cabeQ = innerHeight - folga - topo - ateQ, min = nat * 0.64;
    let h = nat;
    if (cabeOp < nat) h = cabeOp >= min ? cabeOp : Math.max(min, Math.min(nat, cabeQ));
    if (h < nat - 2) fig.style.width = (h / nat * 100).toFixed(1) + "%";
  }
  let largEletro = innerWidth;   // só refaz se a largura mudar (girar a tela); a barra de endereço do celular não conta
  addEventListener("resize", () => { if (innerWidth !== largEletro && app.querySelector(".q-caso")) { largEletro = innerWidth; ajustaEletro(); } });
  function ligaCaso(t, n) {
    ajustaEletro();
    const im = $(".papel img"), fig = $(".ecg");
    const varre = () => fig.classList.add("varrendo");
    if (im.complete) varre(); else { im.onload = varre; im.onerror = varre; }
    app.querySelectorAll(".op").forEach(b => b.onclick = () => {
      if (trocando) return;
      app.querySelectorAll(".op").forEach(x => x.classList.toggle("sel", x === b));
      responde(t, b.dataset.v);
      const rot = Q.rotulo_caso.replace("{n}", n);
      st.ultimo = rot; guardar();
      mapa.pinta(estadoMapa("quiz", { tam: "compacto", ativo: -1 }));
      // o rótulo do galho (copy: "paciente N respondido") aparece no chapéu enquanto o galho chega na Imersão
      const ch = $("#chapeu-caso"); if (ch) { ch.textContent = rot.charAt(0).toUpperCase() + rot.slice(1); ch.classList.add("feito"); }
      trocando = true;
      setTimeout(() => { trocando = false; proxima(t.chave); }, PARADO ? 120 : 560);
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
    st.ultimo = t.galho; guardar();
    mostrar(`<div class="tela q cap">
      <h2>${esc(t.titulo)}</h2><p class="lead">${esc(t.texto)}</p>
      <form id="form" novalidate>
        <label class="campo"><span>Nome</span><input class="inp" name="nome" autocomplete="name" maxlength="120" value="${esc(c.nome || "")}" required></label>
        <div class="campo"><label for="whats"><span>WhatsApp</span></label>
          <div class="tel">
            <button type="button" class="ddi" id="ddi" aria-haspopup="listbox" aria-expanded="false" aria-controls="paises"><img id="ddi-flag" src="" width="22" height="16" alt=""><span id="ddi-cod"></span><i aria-hidden="true">▾</i></button>
            <input class="inp" id="whats" name="telefone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" value="${esc(mascara(c.telefone, ddi))}" required>
            <div class="paises" id="paises" hidden><input class="inp" id="busca" type="search" placeholder="Buscar país" autocomplete="off" aria-label="Buscar país"><ul id="lista" role="listbox" aria-label="Países"></ul></div>
          </div></div>
        <label class="campo"><span>E-mail${t.email_obrigatorio ? "" : " <em>(opcional)</em>"}</span><input class="inp" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" value="${esc(c.email || "")}"${t.email_obrigatorio ? " required" : ""}></label>
        <p class="erro oculto" id="erro" role="alert"></p>
        <button class="bt" type="submit"><span>${esc(t.botao)}</span>${SETA}</button>
        <p class="aviso">${esc(t.aviso)}</p>
      </form></div>`, { volta: true, mapa: estadoMapa("pronto"), legenda: [t.galho, "", true], depois: () => ligaCaptura(t, c, ddi) });
  }
  function ligaCaptura(t, c, ddi) {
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
    fechaLista = e => { if (document.body.contains(caixa) && !caixa.hidden && !e.target.closest(".paises, .ddi")) abre(false); };
    whats.oninput = () => { whats.value = mascara(whats.value, ddi); };
    form.oninput = e => { if (e.target !== busca) lembra(); };
    const falha = msg => { erro.textContent = msg; erro.classList.remove("oculto"); };
    form.onsubmit = e => {
      e.preventDefault(); erro.classList.add("oculto");
      if (trocando) return;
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
      track("Lead");
      resultado();
    };
  }

  // ---------- resultado ----------
  /* copy v5, "Como calcular": cada D tem a nota (alta = 6 ou mais) e o caso daquele D */
  function calcula() {
    const notas = DS.map(D => st.r[D.conf]), certo = DS.map(D => { const c = tela(D.caso), o = c.opcoes.find(x => x.v === st.r[D.caso]); return !!(o && o.certo); });
    const status = DS.map((D, i) => { const alta = (notas[i] || 0) >= 6; return alta ? (certo[i] ? "firme" : "ponto_cego") : (certo[i] ? "sabe_mais" : "a_preparar"); });
    const frentes = DS.map((D, i) => i).filter(i => status[i] !== "firme");
    let comeco = frentes.find(i => status[i] === "ponto_cego" || status[i] === "a_preparar");
    if (comeco == null) comeco = frentes.length ? frentes[0] : -1;
    const erros = certo.filter(x => !x).length;
    const perfil = erros >= 3 ? "tudo" : erros === 2 ? "duas" : erros === 1 ? "uma" : notas.every(v => (v || 0) >= 6) ? "lugar" : "melhor";
    const val = notas.filter(v => typeof v === "number");
    const seguranca = val.length ? Math.round(val.reduce((a, b) => a + b, 0) / val.length * 10) / 10 : 0;
    const tranq = typeof st.r.tranquilidade === "number" ? st.r.tranquilidade : null;
    return { notas, certo, status, frentes, comeco, perfil, acertos: certo.filter(Boolean).length, seguranca, tranq };
  }
  const juntaNomes = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1];
  function selo() {
    const A = "GARANTIA · 7 DIAS · GARANTIA · 7 DIAS · ";
    let s = '<svg class="anel" viewBox="0 0 80 80">';
    [...A].forEach((c, i) => { if (c !== " ") s += `<text x="40" y="10.2" transform="rotate(${(i * 360 / A.length).toFixed(2)} 40 40)">${c}</text>`; });
    return s + '</svg><svg class="miolo" viewBox="0 0 80 80"><circle cx="40" cy="40" r="22" fill="#F2553C"/><text class="n" x="40" y="43" text-anchor="middle">7</text><text class="u" x="40" y="53" text-anchor="middle">dias</text></svg>';
  }

  function resultado() {
    st.pos = "resultado"; guardar();
    const R = calcula(); st.resultado = R; guardar();
    const D0 = R.comeco > -1 ? DS[R.comeco].nome : "nenhum";
    salvar({ etapa: "resultado", concluido: true, resultado: {
      versao: Q.VERSAO, seguranca: R.seguranca, acertos: R.acertos, tranquilidade: R.tranq, capa: st.capa, perfil: R.perfil, comeco: D0, trava: D0,
      frentes: R.frentes.map(i => DS[i].chave),
      ds: Object.fromEntries(DS.map((D, i) => [D.chave, { nota: R.notas[i], acertou: R.certo[i], status: R.status[i] }]))
    } });
    const P = Q.perfis[R.perfil], nome = ((st.dados || st.contato || {}).nome || "").trim().split(/\s+/)[0];
    const firmeTodos = !R.frentes.length;
    const base = firmeTodos ? Q.resultado_titulo_firme : Q.resultado_titulo;
    const titulo = nome ? base.replace("{nome}", nome) : base.replace("{nome}, ", "").replace(/^./, c => c.toUpperCase());
    const tit = esc(titulo).replace(/(se saiu no desafio\.|pelas 4 decisões\.)$/, "<mark>$1</mark>");
    const disse = (Q.voce_disse[st.r.dor] ? Q.voce_disse[st.r.dor] + " " : "") + (st.r.dor === "dor_de_primeira" ? Q.olha_primeira : Q.olha);
    // placar (mockup do Vitor): os acertos, a tranquilidade e a frase que cruza as duas
    const PL = Q.placar, AC = R.acertos, TQ = R.tranq;
    const onde = AC === 0 ? "nos 4 pacientes" : `em ${4 - AC} dos 4 pacientes`;
    const ch = TQ == null ? null : TQ >= 7 ? (AC <= 2 ? "alta_baixo" : "alta_alto") : (AC >= 3 ? "baixa_alto" : "baixa_baixo");
    const cruza = ch ? PL.cruza[ch].replace("{A}", AC).replace("{T}", TQ).replace("{onde}", onde) : "";
    const placar = `<div class="placar"><div class="anel-p" aria-hidden="true"><svg viewBox="0 0 64 64"><circle class="f" cx="32" cy="32" r="27"/><circle class="v" cx="32" cy="32" r="27" style="stroke-dashoffset:${(169.65 * (1 - AC / 4)).toFixed(2)}"/></svg><b>${AC}<small>/4</small></b></div>
          <div class="pl-t"><p class="pl-a">${esc(PL.acertos.replace("{A}", AC))}</p>${TQ == null ? "" : `<p class="pl-q">${esc(PL.tranq.replace("{T}", TQ))}</p>`}${cruza ? `<p class="pl-c">${esc(cruza)}</p>` : ""}</div></div>`;
    const revT = esc(Q.revela.titulo).replace(/(Método dos 4 Ds\.)$/, "<mark>$1</mark>");
    const C = R.comeco > -1 ? Q.comeco[R.comeco] : Q.comeco_firme;
    const casos = Q.telas.filter(t => t.tipo === "caso");
    const frentes = R.frentes.length ? R.frentes : [0, 1, 2, 3];
    const nomesF = R.frentes.map(i => DS[i].nome);
    const fecho = R.frentes.length ? Q.evolucao.fecho.replace("{frentes}", (R.frentes.length > 1 ? "as frentes " : "a frente ") + juntaNomes(nomesF))
      .replace("{preparada}", R.frentes.length > 1 ? "preparadas" : "preparada") : Q.evolucao.fecho_firme;
    const btn = id => `<a class="bt vai-ck" id="${id}" href="#"><span>Garantir meu ingresso · ${esc(L.nome)}</span>${SETA}</a>`;

    const cartoes = DS.map((D, i) => {
      const s = R.status[i], acesa = s !== "firme", comeco = i === R.comeco;
      return `<li class="dcard st-${s}${acesa ? " acesa" : ""}${comeco ? " comeco-d" : ""}">
        <span class="num">${i + 1}</span>
        <div class="dtx"><span class="st">${esc(Q.status[s])}</span><b>${esc(D.decisao)}</b>
          <span class="barra-n" aria-hidden="true"><i style="--n:${(R.notas[i] || 0) * 10}%"></i></span>
          <span class="det"><span class="nw">Sua nota: <b>${R.notas[i] == null ? "–" : R.notas[i]}/10</b></span> · <span class="nw">Paciente ${i + 1}: <b>${R.certo[i] ? "acertou" : "errou"}</b></span></span></div>
      </li>`;
    }).join("");

    // a jornada (22/12): cada momento com os seus banners; a aula que prepara uma frente da pessoa fica acesa, com o número dela
    const banner = (it) => {
      const minhas = (it.d || []).filter(i => R.frentes.indexOf(i) > -1);
      return `<li class="etapa${minhas.length ? " foco" : ""}">
        <img class="banner" src="img/banner-${it.b}.webp?v=${V}" width="960" height="540" alt="${esc(it.nome)}" loading="lazy" draggable="false">
        <p class="qd">${esc(it.qd)}</p><b>${esc(it.nome)}</b><p class="um">${esc(it.um)}</p>
        ${minhas.length ? `<p class="frs">${minhas.length > 1 ? "Prepara as suas frentes" : "Prepara a sua frente"} ${minhas.map(i => `<span class="fr">${i + 1}</span>`).join("")}</p>` : ""}
      </li>`;
    };
    const degraus = Q.evolucao.etapas.map(E => `<li class="degrau dg${E.n}${E.vivo ? " vivo-dg" : ""}">
        <i class="pino" aria-hidden="true"></i>
        <p class="quando">${E.vivo ? '<i class="vivo" aria-hidden="true"></i>' : ""}${E.n} · ${esc(E.quando)}</p>
        <ul class="etapas">${E.itens.map(banner).join("")}</ul>
      </li>`).join("");

    const gab = casos.map((t, i) => {
      const sua = t.opcoes.find(o => o.v === st.r[t.chave]), boa = t.opcoes.find(o => o.certo);
      return `<details><summary><span class="mk ${R.certo[i] ? "ok" : "no"}">${R.certo[i] ? "acertou" : "errou"}</span>Paciente ${i + 1} · ${esc(DS[t.d].nome)} · ${esc(t.gabarito.nome)}</summary>
        <figure class="ecg mini"><img src="${esc(t.ecg)}" alt="${esc(t.ecg_alt)}" loading="lazy" draggable="false"></figure>
        <p class="resp">Sua resposta: <b>${esc(sua ? sua.t : "—")}</b>${R.certo[i] ? "" : `<br>A certa: <b>${esc(boa.t)}</b>`}</p>
        <p>${esc(t.gabarito.texto)}</p></details>`;
    }).join("");

    const lotes = O.lotes.map(x => `<li data-lote="${x.n}" class="${x.n === O.atual ? "aceso" : x.n < O.atual ? "esgotado" : ""}"><span>${esc(x.nome)}</span><b>R$ ${x.preco}</b><i><svg viewBox="0 0 16 16" aria-hidden="true"><use href="#i-cadeado"/></svg></i></li>`).join("");

    mostrar(`<div class="tela res">
      <section class="r-mapa">
        <h2 class="hc">${tit}</h2><i class="mon" aria-hidden="true"></i>
        ${placar}
        <p class="sub disse">${esc(disse)}</p>
        <div class="slot-res" id="slot-res"></div>
        <ol class="dcards">${cartoes}</ol>
      </section>
      <section class="revela">
        <h2 class="hc">${revT}</h2><i class="mon" aria-hidden="true"></i>
        <p class="sub">${esc(Q.revela.texto)}</p>
        <ol class="ds-lista">${DS.map((D, i) => `<li><span class="num">${i + 1}</span><div><b>${esc(D.nome)}</b><span>${esc(D.pergunta)}</span></div></li>`).join("")}</ol>
        <div class="comeco${R.comeco > -1 ? "" : " firme"}">${R.comeco > -1 ? `<span class="fr">${R.comeco + 1}</span>` : ""}<div><p class="perfil-n">${esc(Q.revela.perfil.replace("{perfil}", P.nome))}</p><p class="c-t">${esc(C.t)}</p><p>${esc(C.p)}</p></div></div>
      </section>
      <section class="gab">
        <h2 class="hc">Os 4 casos, <mark>com a resposta.</mark></h2><i class="mon" aria-hidden="true"></i>
        <div class="perg gab-l">${gab}</div>
      </section>
      <section class="transicao" id="transicao">
        <h2 class="hc">Esses 4 pacientes foram <mark>o seu ponto de partida.</mark></h2><i class="mon" aria-hidden="true"></i>
        <p class="sub">${Q.transicao.texto}</p>
        ${btn("comprar1")}
      </section>
      <div class="faixa" aria-hidden="true"><div class="corre">${FAIXA}${FAIXA}</div></div>
      <section class="evo">
        <h2 class="hc">A sua evolução <mark>até a Imersão.</mark></h2><i class="mon" aria-hidden="true"></i>
        <p class="sub">${esc(Q.evolucao.sub)}</p>
        <div class="trilha" style="--f:${frentes.length}">
          <svg class="trilha-svg" aria-hidden="true"></svg>
          <ol class="degraus">${degraus}</ol>
        </div>
        <p class="fecho">${esc(fecho)}</p>
        <p class="sub erro">${esc(Q.evolucao.erro)}</p>
      </section>
      <section class="oferta" id="oferta">
        <figure class="foto"><div class="tr-fundo">${window.TIRA_FUNDO || ""}</div><img class="vq" src="img/vitor-quem.webp?v=${V}" width="800" height="956" alt="Dr. Vitor Coutinho, de jaleco e estetoscópio" draggable="false" loading="lazy"><figcaption class="leg">Dr. Vitor Coutinho<span>Cardiologista · 10 anos de emergência</span></figcaption></figure>
        <p class="data-l">${esc(Q.quando)}</p>
        <div class="ing grande" id="bilhete">
          <div class="l1"><span>Ingresso</span><b>${esc(L.nome)}</b></div>
          <p class="titulo"><img src="img/logo-imersao.svg?v=${V}" alt="Imersão Taquiarritmias na Prática" width="1547" height="357" draggable="false"></p>
          <p class="quando"><svg viewBox="0 0 20 20" aria-hidden="true"><use href="#i-agenda"/></svg><span>Sábado, 30/01 · 9h às 13h · <span class="nw"><i class="vivo" aria-hidden="true"></i>ao vivo e online</span></span></p>
          <ul class="leva">${Q.leva.map(x => `<li>${x}</li>`).join("")}</ul>
          <div class="picote"></div>
          <div class="precos">
            <div class="agora"><span class="n"><small>R$</small><span class="num">${L.preco}<svg class="rabisco" viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17 C 40 9, 90 7, 196 11 M 22 22 C 70 16, 120 15, 178 18"/></svg></span></span></div>
            <ul class="lotes" aria-label="Preço de cada lote">${lotes}</ul>
          </div>
          <p class="obs">${esc(L.nome)} · valor total, à vista. ${esc(Q.preco_apoio)}</p>
          ${btn("comprar2")}
          <p class="sobe">${esc(Q.preco_sobe)}</p>
        </div>
        <div class="garantia"><div class="selo" aria-hidden="true">${selo()}</div><div><b>${esc(Q.garantia_t)}</b><p>${esc(Q.garantia)}</p></div></div>
        <div class="perg faq">${Q.perguntas.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join("")}</div>
        <p class="refazer"><a href="${(() => { const p = new URLSearchParams(location.search); p.set("novo", "1"); return "?" + p.toString(); })()}">Refazer o desafio</a></p>
      </section>
    </div>`, { classe: "no-res", volta: false, depois: () => {
      document.getElementById("slot-res").appendChild(caixaMapa);
      mapa.pinta(estadoMapa("resultado", { tam: "grande", status: R.status, certo: R.certo }));
      // o mapa aparece uma vez só, no topo (Vitor, 21/12: "não precisa ficar aparecendo duas vezes a mais"). Na revelação,
      // a lista dos 4 Ds entra em sequência quando chega à vista (o espaço já está reservado: a página não pula)
      const lista = app.querySelector(".ds-lista"), lis = [].slice.call(lista.children);
      lis.forEach((li, i) => { li.classList.add("rv"); li.style.setProperty("--d", PARADO ? "0s" : (0.2 + i * 0.45) + "s"); });
      let revelou = false;
      const revelar = () => { if (revelou) return; revelou = true; lis.forEach(li => li.classList.add("in")); };
      if (PARADO || !("IntersectionObserver" in window)) revelar();
      else {
        const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); setTimeout(revelar, 150); } }, { rootMargin: "0px 0px -30% 0px" });
        io.observe(lista);
      }
      montaResultado(R);
    } });
  }

  // efeitos do resultado: revelação na rolagem, trilha da evolução enchendo, barra fixa e botões do checkout
  let saiRolagem = null;
  function montaResultado(R) {
    const d = st.dados || {};
    const extra = { name: d.nome, email: d.email || "" };
    if (d.ddi === 55 && d.num) { extra.phoneac = d.num.slice(0, 2); extra.phonenumber = d.num.slice(2); }
    const href = linkCheckout(extra);
    app.querySelectorAll("a.vai-ck").forEach(a => { a.href = href; a.onclick = e => {
      e.preventDefault(); salvar({ etapa: "checkout", clicou_checkout: true });
      track("InitiateCheckout");
      setTimeout(() => sair(href), typeof fbq === "function" ? 300 : 0);
    }; });
    track("ViewContent");
    legEv.dataset.t = "res";
    legEv.innerHTML = `<span class="ev lg"><i class="lg-l"></i>${esc(Q.status.firme)}</span>` + (R.frentes.length ? `<span class="ev lg"><i class="lg-l acesa"></i>Frente a preparar</span>` : "") +
      `<span class="ev lg"><i class="lg-p"></i>Acertou</span><span class="ev lg"><i class="lg-p oco"></i>Errou</span>`;
    legDir.textContent = "";
    // revelação (a mesma da página aberta: sobe 22px e aparece, em cascata nas listas)
    const els = [].slice.call(app.querySelectorAll(".res h2, .res .sub, .dcard, .perfil, .comeco, .res > section > .bt, .degrau, .fecho, .perg details, .ing.grande, .garantia, .foto, .data-l"));
    const grupos = new Map();
    els.forEach(el => { const p = el.parentElement, n = grupos.get(p) || 0; if (/^(LI|DETAILS)$/.test(el.tagName)) { el.style.setProperty("--d", Math.min(n, 8) * 0.09 + "s"); grupos.set(p, n + 1); } el.classList.add("rv"); });
    if (!PARADO && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
      els.forEach(el => io.observe(el));
    } else els.forEach(el => el.classList.add("in"));
    // trilha: um galho por frente a preparar, descendo pelos degraus até o sábado
    const tr = app.querySelector(".trilha"), sv = tr.querySelector(".trilha-svg"), dgs = [].slice.call(tr.querySelectorAll(".degrau"));
    const frentes = R.frentes.length ? R.frentes : [0, 1, 2, 3];
    // cada galho é feito de 4 trechos, um por degrau, cada um mais grosso que o anterior: a frente chega no sábado mais forte
    let segs = [], cabs = [], nosEl = [], alt = 0, k = 1;
    const LARG = [1.5, 2.2, 3, 4.1];
    const desenhaTrilha = () => {
      k = (sv.clientWidth || 52) / 52;   // a página escala com a tela (--u): o desenho acompanha sem achatar os círculos
      const Hpx = tr.offsetHeight, H = Hpx / k, ys = dgs.map(li => (li.offsetTop + 22) / k), yf = (dgs[dgs.length - 1].offsetTop + 27) / k, n = frentes.length;
      alt = H; sv.setAttribute("viewBox", `0 0 52 ${H.toFixed(1)}`); sv.style.height = Hpx + "px";
      const xs = frentes.map((f, j) => n === 1 ? 26 : 9 + j * 34 / (n - 1)), xf = 26, y0 = 18;
      let s = "";
      // em cima de cada galho, o número do D: os mesmos galhos do mapa, descendo pela jornada
      xs.forEach((x, j) => { s += `<text class="tnum" x="${x.toFixed(1)}" y="11" text-anchor="middle">${frentes[j] + 1}</text>`; });
      xs.forEach((x, j) => {
        const fim = `C${x} ${(yf - 10).toFixed(1)} ${xf} ${(yf - 14).toFixed(1)} ${xf} ${yf.toFixed(1)}`, v = (yf - 30).toFixed(1);
        s += `<path class="tl base" d="M${x} ${y0} V${v} ${fim}"/>`;
        const cortes = [y0, ys[0], ys[1], ys[2]];
        cortes.forEach((y0, q) => {
          const d = q < 3 ? `M${x} ${y0.toFixed(1)} V${cortes[q + 1].toFixed(1)}` : `M${x} ${y0.toFixed(1)} V${v} ${fim}`;
          const ys0 = y0.toFixed(1), ys1 = (q < 3 ? cortes[q + 1] : yf).toFixed(1);
          s += `<path class="tl halo" d="${d}" style="stroke-width:${LARG[q] * 3.2}" data-y0="${ys0}" data-y1="${ys1}"/><path class="tl viva" d="${d}" style="stroke-width:${LARG[q]}" data-y0="${ys0}" data-y1="${ys1}"/>`;
        });
        ys.slice(0, -1).forEach((y, q) => { s += `<circle class="tn" cx="${x}" cy="${y.toFixed(1)}" r="${(2.3 + q * 0.8).toFixed(1)}"/>`; });
      });
      xs.forEach(() => { s += `<circle class="tcab" cx="${xf}" cy="${y0}" r="2.8"/>`; });
      s += `<circle class="tfim-anel" cx="${xf}" cy="${yf.toFixed(1)}" r="11"/><circle class="tfim" cx="${xf}" cy="${yf.toFixed(1)}" r="5.5"/>`;
      sv.innerHTML = s;
      segs = [].slice.call(sv.querySelectorAll(".viva")).map(p => { const L = p.getTotalLength(), h = p.previousElementSibling; [p, h].forEach(x => { x.style.strokeDasharray = L; x.style.strokeDashoffset = PARADO ? 0 : L; }); return { p, h, L, y0: +p.dataset.y0, y1: +p.dataset.y1 }; });
      cabs = [].slice.call(sv.querySelectorAll(".tcab"));
      nosEl = [].slice.call(sv.querySelectorAll(".tn"));
      rola();
    };
    let pend = false;
    function rola() {
      pend = false;
      if (!segs.length) return;
      const r = tr.getBoundingClientRect();
      const f = PARADO ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height)), y = f * alt;
      segs.forEach(sg => { const p = Math.max(0, Math.min(1, (y - sg.y0) / ((sg.y1 - sg.y0) || 1))), o = (sg.L * (1 - p)).toFixed(1); sg.p.style.strokeDashoffset = o; sg.h.style.strokeDashoffset = o; sg.at = p > 0 && p < 1 ? p : null; });
      nosEl.forEach(c => c.classList.toggle("on", +c.getAttribute("cy") <= y + 2));
      dgs.forEach(li => li.classList.toggle("chegou", (li.offsetTop + 22) / k <= y + 2));
      // a ponta brilhando na frente de cada galho
      cabs.forEach((c, j) => {
        const at = PARADO ? null : segs.slice(j * 4, j * 4 + 4).find(sg => sg.at != null);
        if (at) { const pt = at.p.getPointAtLength(at.L * at.at); c.setAttribute("cx", pt.x.toFixed(1)); c.setAttribute("cy", pt.y.toFixed(1)); c.style.opacity = 1; } else c.style.opacity = 0;
      });
    }
    // barra fixa: aparece depois do primeiro botão e some quando algum botão da página está à vista
    const barra = document.getElementById("barra"), bts = [].slice.call(app.querySelectorAll(".bt"));
    barra.querySelector(".pr b").innerHTML = `<i class="vivo" aria-hidden="true"></i>${esc(L.nome)} · R$&nbsp;${L.preco}`;
    const ver = () => { const vis = bts.some(b => { const q = b.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight; }); const passou = bts[0].getBoundingClientRect().bottom < 0; barra.classList.toggle("on", passou && !vis); };
    const naRolagem = () => { if (!pend) { pend = true; requestAnimationFrame(() => { rola(); ver(); }); } };
    if (saiRolagem) removeEventListener("scroll", saiRolagem);
    saiRolagem = naRolagem; addEventListener("scroll", naRolagem, { passive: true });
    addEventListener("resize", () => { if (document.body.contains(tr)) desenhaTrilha(); });
    // as imagens têm medida no HTML, então a trilha já sai no lugar; redesenha quando as fontes assentarem
    desenhaTrilha(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.body.contains(tr)) desenhaTrilha(); });
    document.querySelectorAll("#barra a").forEach(a => a.onclick = e => {
      e.preventDefault(); const bil = document.getElementById("bilhete"); if (!bil) return;
      const topo = document.querySelector(".topo").offsetHeight, y = bil.getBoundingClientRect().top + scrollY - topo - Math.max(12, (innerHeight - topo - bil.offsetHeight) / 2);
      scrollTo({ top: Math.max(0, y), behavior: PARADO ? "auto" : "smooth" });
    });
    ver();
  }

  function fora() {
    st.pos = "fora"; st.fim = true; guardar();
    const F = Q.fora;
    mostrar(`<div class="tela q fora"><h2>${esc(F.titulo)}</h2><p class="lead">${esc(F.texto)}</p><p class="lead">${esc(F.texto2)}</p>
      <p class="lead"><a href="${esc(F.link.href)}" rel="noopener" class="ig">${esc(F.link.t)}</a></p></div>`, { classe: "sem-mapa no-fim", volta: false });
  }

  // nada de arrastar ou salvar imagem segurando o dedo
  document.addEventListener("contextmenu", e => { if (e.target.closest("img,svg,.ecg,.telas")) e.preventDefault(); });
  document.addEventListener("dragstart", e => { if (e.target.closest("img,svg")) e.preventDefault(); });

  // ---------- início ----------
  if (st.pos === "resultado" && st.dados) resultado();
  else if (st.pos && Q.telas.some(t => t.chave === st.pos)) { slotTopo.appendChild(caixaMapa); ir(st.pos); }
  else capa();
})();
