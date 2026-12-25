/* Desafio 1 da Imersão · motor (Web Designer 2, 23/12/2026). Uma questão por tela, o eletro em tela cheia com zoom de pinça,
   revisão antes de enviar e o resultado com as palavras do Vitor. É prova, não venda: sem oferta, sem preço e sem pixel.
   A correção é no Supabase: cada resposta vai na hora (itp27_desafio_responder) e o envio (itp27_desafio_enviar) devolve só o
   total e a faixa. Uma tentativa por telefone; quem volta vê o resultado; quem sai no meio continua de onde parou.
   ?c=<codigo> preenche o nome (itp27_aluno) · ?teste=1 marca a tentativa como teste · ?simulado=1 não usa a rede (prévia):
   o resultado sai de ?total= (padrão 9) e, na tela do resultado, dá para trocar a faixa.
   Rastreamento (24/12): abriu, começou, cada questão na tela e o tempo nela, troca de resposta, eletro ampliado, saídas e voltas, revisão, envio,
   resultado e o toque em "Abrir a área de membros" vão em lote para itp27_desafio_registrar (só escreve, não lê nada). */
(() => {
  "use strict";
  const D = window.DESAFIO, T = D.tela, N = D.questoes.length, V = "20261223a";
  const SUPA = "https://hzpekxhdosiyovimgwfe.supabase.co";
  const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6cGVreGhkb3NpeW92aW1nd2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAzMDgwMzEsImV4cCI6MjEwNTg4NDAzMX0.G0Hmx_MzX3CF_PuqEQd5g9hlwWATrd3Z8s18i-iF0n8";
  const aqui = new URLSearchParams(location.search);
  const TESTE = aqui.get("teste") === "1", SIM = aqui.get("simulado") === "1";
  const COD = (aqui.get("c") || "").trim();
  const CHAVE = "itp27-desafio" + D.desafio + (TESTE ? "-teste" : "") + (SIM ? "-simulado" : "");
  const app = document.getElementById("d-app");
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // número e unidade não se separam na quebra de linha (6 mg/2 mL, 2 mg/kg, 100 mL, 150 a 300 mg, 30 minutos), nem os sinais
  // vitais (PA 90 × 60 mmHg, FC 126 bpm, SatO₂ 98%, TEC = 4 segundos) e as soluções (SF 0,9%, SG 5%). O trecho vai com espaço
  // inseparável dentro de .nw (white-space:nowrap, do quiz.css), que também segura a barra de "mg/kg". O texto do Vitor não muda.
  const NUM = "\\d+(?:,\\d+)?", UNI = "(?:mmHg|mcg|mEq|mg|mL|kg|bpm|°C|J|anos|dias?|horas?|minutos?|segundos?|ampolas?)";
  const MEDIDA = new RegExp(`(^|[^\\w,.])((?:(?:PA|FC|SatO₂|SF|SG|TEC =) )?${NUM}(?: (?:a|×) ${NUM})?(?:%| ${UNI}(?:\\/(?:${NUM} )?${UNI})*(?![\\wÀ-ÿ])))`, "g");
  const txt = s => { s = String(s == null ? "" : s); let out = "", ult = 0;
    s.replace(MEDIDA, (m, antes, med, pos) => { const ini = pos + antes.length;
      out += esc(s.slice(ult, ini)) + (/[ /]/.test(med) ? `<span class="nw">${esc(med).replace(/ /g, "\u00a0")}</span>` : esc(med)); ult = ini + med.length; return m; });
    return out + esc(s.slice(ult)); };
  const SETA = '<svg class="seta" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
  const LUPA = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5M8.5 6v5M6 8.5h5"/></svg>';
  // tamanho dos eletros: [largura e altura na questão, largura e altura na tela cheia]
  const ECG = { q01: [1400, 628, 2554, 1146], q02: [1400, 872, 1558, 970], q03: [1400, 624, 1612, 718], q04: [1398, 596, 1398, 596],
    q05: [1072, 522, 1072, 522], q07: [836, 542, 836, 542], q11: [1400, 719, 1628, 836], q12: [1392, 686, 1392, 686],
    q13: [1400, 897, 1780, 1140], q15: [1400, 761, 1752, 952] };

  // ---------- estado (fica no aparelho: token, respostas com a letra, quais o banco já tem, posição) ----------
  let st; try { st = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (e) { st = null; }
  if (!st || st.versao !== D.VERSAO) st = { versao: D.VERSAO, respostas: {}, servidor: [], pos: 0 };
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} };
  const respondida = n => !!st.respostas[n] || st.servidor.indexOf(n) > -1;
  const primeiraEmBranco = () => { const i = D.questoes.findIndex(q => !respondida(q.n)); return i < 0 ? N : i; };

  // ---------- banco ----------
  const rpc = (f, corpo) => fetch(SUPA + "/rest/v1/rpc/" + f, { method: "POST", headers: { "Content-Type": "application/json", apikey: ANON, Authorization: "Bearer " + ANON }, body: JSON.stringify(corpo) })
    .then(r => r.json());
  const faixaDe = t => t <= 7 ? "f1" : t <= 10 ? "f2" : t <= 13 ? "f3" : "f4";   // só no simulado (no de verdade, vem do banco)
  const simula = (f, d) => {
    if (f === "itp27_aluno") return { ok: d.c === "demo", nome: "Mariana" };
    if (f === "itp27_desafio_iniciar") return { ok: true, estado: "andamento", token: "simulado", respondidas: [] };
    if (f === "itp27_desafio_responder") return { ok: true };
    if (f === "itp27_desafio_estado") return st.fim ? { ok: true, estado: "concluido", total: st.fim.total, faixa: st.fim.faixa } : { ok: true, estado: "andamento", respondidas: Object.keys(st.respostas).map(Number) };
    if (f === "itp27_desafio_enviar") { const t = Math.max(0, Math.min(N, +(aqui.get("total") || 9))); return { ok: true, estado: "concluido", total: t, faixa: faixaDe(t), de: N }; }
    return { ok: false };
  };
  const chama = (f, d) => SIM ? new Promise(r => setTimeout(() => r(simula(f, d)), 160)) : rpc(f, f === "itp27_aluno" ? d : { d });
  const origem = (() => { const o = { pagina: "desafio1-itp27", referrer: document.referrer.slice(0, 300) };
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "src", "sck"].forEach(k => { if (aqui.get(k)) o[k] = aqui.get(k).slice(0, 300); }); return o; })();

  // ---------- rastreamento (24/12): cada passo vai para itp27_desafio_registrar, em lote. Nada aqui espera resposta nem mostra
  // erro: se o rastreamento falhar, a prova segue igual. Sem IP; o aparelho é um número aleatório guardado neste navegador.
  // O que não chega (sem internet, página fechada) fica guardado e vai na próxima vez; o banco ignora o que já recebeu.
  const RAS = (() => {
    const nada = { ev() {}, envia() {} };
    if (SIM || !SUPA) return nada;   // prévia e artefato: nada sai daqui
    try {
      const KA = "itp27-desafio-aparelho", KO = KA + "-ordem", KF = CHAVE + "-eventos";
      const ler = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
      const poe = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
      const novoId = () => crypto.randomUUID ? crypto.randomUUID()
        : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
      let aparelho = ler(KA);
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aparelho || "")) { aparelho = novoId(); poe(KA, aparelho); }
      let fila = []; try { fila = JSON.parse(ler(KF) || "[]"); if (!Array.isArray(fila)) fila = []; } catch (e) { fila = []; }
      let timer = 0, indo = false;
      const guarda = () => poe(KF, JSON.stringify(fila));
      const manda = (lote, saindo) => fetch(SUPA + "/rest/v1/rpc/itp27_desafio_registrar", { method: "POST", keepalive: !!saindo,
        headers: { "Content-Type": "application/json", apikey: ANON, Authorization: "Bearer " + ANON },
        body: JSON.stringify({ d: { desafio: D.desafio, aparelho, token: st.token || "", codigo: COD, teste: TESTE, eventos: lote } }) });
      // no máximo 1,5 s depois do primeiro evento que ainda não foi (quem responde rápido não adia o envio)
      const agenda = ms => { if (!timer) timer = setTimeout(() => { timer = 0; envia(false); }, ms); };
      function envia(saindo) {
        try {
          if (!fila.length) return;
          if (saindo) { manda(fila.slice(0, 50), true).catch(() => {}); return; }   // saindo da página: vai sem esperar
          if (indo) return;
          indo = true; let chegou = false;
          const lote = fila.slice(0, 50), ult = lote[lote.length - 1].ordem;
          manda(lote, false).then(r => { if (r.ok) { chegou = true; fila = fila.filter(e => e.ordem > ult); guarda(); } })
            .catch(() => {}).finally(() => { indo = false; if (fila.length) agenda(chegou ? 300 : 5000); });
        } catch (e) { indo = false; }
      }
      const ev = (tipo, x) => { try {
        const ordem = (+ler(KO) || 0) + 1; poe(KO, String(ordem));   // contador do aparelho (lido de novo: outra aba pode ter contado)
        fila.push(Object.assign({ ordem, quando: Date.now(), tipo }, x || {}));
        if (fila.length > 300) fila = fila.slice(-300);
        guarda(); agenda(1500);
      } catch (e) {} };
      if (fila.length) agenda(800);   // o que ficou de uma vez anterior
      return { ev, envia };
    } catch (e) { return nada; }
  })();
  // o tempo de cada questão conta só com a página à vista; quando ela sai da frente, o que já passou vai no "saiu"
  let telaAgora = null, foraDesde = 0;
  const relogio = () => (window.performance && performance.now ? performance.now() : Date.now());
  const decorrido = () => !telaAgora ? 0 : Math.round(telaAgora.acum + (telaAgora.desde != null ? relogio() - telaAgora.desde : 0));
  function marcaTela(tipo, q) {
    if (telaAgora && telaAgora.tipo === "questao") RAS.ev("tempo", { questao: telaAgora.q, ms: decorrido() });
    telaAgora = { tipo, q, desde: document.hidden ? null : relogio(), acum: 0 };
    if (tipo === "questao") RAS.ev("questao", { questao: q });   // chegou na questão (diz onde parou, se fechar aqui)
  }
  document.addEventListener("visibilitychange", () => {
    if (!telaAgora) return;
    const q = telaAgora.tipo === "questao" ? telaAgora.q : undefined;
    if (document.hidden) {
      RAS.ev("saiu", { questao: q, ms: decorrido(), dados: { tela: telaAgora.tipo } });
      telaAgora.acum = 0; telaAgora.desde = null; foraDesde = Date.now(); RAS.envia(true);
    } else {
      telaAgora.desde = relogio();
      RAS.ev("voltou", { questao: q, ms: foraDesde ? Date.now() - foraDesde : undefined, dados: { tela: telaAgora.tipo } });
      foraDesde = 0;
    }
  });
  addEventListener("pagehide", () => RAS.envia(true));

  // as respostas vão uma a uma, na ordem; sem internet, ficam guardadas aqui e vão quando ela voltar
  const pend = {};
  let corrida = null, avisoEl = null;
  const aviso = sim => {
    if (sim && !(avisoEl && avisoEl.classList.contains("on"))) RAS.ev("erro", { dados: { onde: "rede" } });
    if (!avisoEl) { if (!sim) return; avisoEl = document.createElement("p"); avisoEl.className = "d-rede"; avisoEl.setAttribute("role", "status"); document.body.appendChild(avisoEl); }
    avisoEl.textContent = "Sem conexão. Suas respostas ficam guardadas aqui e vão quando a internet voltar."; avisoEl.classList.toggle("on", !!sim);
  };
  const espera = ms => new Promise(r => setTimeout(r, ms));
  // uma fila só: quem chama durante o envio recebe a mesma promessa, que termina quando não sobra resposta para mandar
  function despacha() { if (!corrida) corrida = esvazia().finally(() => { corrida = null; }); return corrida; }
  // para o envio: espera a fila, mas sem internet desiste em 8 s e avisa (a fila segue e manda quando a internet voltar)
  const esperaFila = () => Promise.race([despacha(), espera(8000)]);
  async function esvazia() {
    while (Object.keys(pend).length) {
      const n = +Object.keys(pend)[0], l = pend[n];
      let r = null;
      try { r = await chama("itp27_desafio_responder", { token: st.token, questao: n, letra: l }); } catch (e) { aviso(true); await espera(3000); continue; }
      aviso(false);
      if (pend[n] === l) delete pend[n];
      if (r && r.ok) { if (st.servidor.indexOf(n) < 0) { st.servidor.push(n); guardar(); } }
      else if (r && r.erro === "encerrado") { Object.keys(pend).forEach(k => delete pend[k]); break; }
    }
  }
  function responde(n, l) { st.respostas[n] = l; guardar(); pend[n] = l; despacha(); }

  // ---------- telas ----------
  function mostrar(html, foco) {
    app.innerHTML = html; scrollTo(0, 0);
    const h = app.querySelector(foco || "h1, h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  // abertura: nome e WhatsApp (com o país). Com ?c= válido, o nome já vem preenchido.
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
  let fechaLista = null;
  document.addEventListener("click", e => { if (fechaLista) fechaLista(e); });

  // o título é uma frase só (o trecho de abertura_destaque vai no vermelho de acento, como na capa do quiz) e a sub-headline vem
  // embaixo; abertura_texto, se houver, é uma linha a mais
  const titulo = () => { const t = esc(T.abertura_titulo), d = T.abertura_destaque ? esc(T.abertura_destaque) : "";
    return d && t.indexOf(d) > -1 ? t.replace(d, `<em>${d}</em>`) : t; };
  // o passo a passo da Imersão (tela.passos). Na abertura, a etapa deste desafio vem destacada ("Você está aqui"); no resultado,
  // a seguinte ("Próxima etapa"), e esta aparece como feita. As etapas antes desta (a ficha) ficam neutras: a página não sabe.
  const passos = (destaque, modo) => !T.passos || !T.passos.length ? "" : `<section class="d-passos" aria-labelledby="d-passos-t">
      <h2 id="d-passos-t">${esc(T.passos_titulo)}</h2>
      <ol>${T.passos.map((p, k) => { const agora = k === destaque, feito = modo === "resultado" && k === D.passo;
        const nota = agora ? (modo === "resultado" ? T.passo_proximo : T.passo_aqui) : feito ? T.passo_feito : "";
        return `<li class="${agora ? "agora" : feito ? "feito" : ""}"${agora && modo !== "resultado" ? ' aria-current="step"' : ""}><span>${txt(p)}</span>${nota ? `<small>${esc(nota)}</small>` : ""}</li>`; }).join("")}</ol></section>`;
  function abertura() {
    let ddi = st.ddi && st.ddi.num ? st.ddi : BR;
    marcaTela("abertura");
    mostrar(`<section class="d-tela d-abre">
      <h1>${titulo()}</h1>
      ${T.abertura_sub ? `<p class="sub">${txt(T.abertura_sub)}</p>` : ""}
      ${T.abertura_texto ? `<p class="lead">${txt(T.abertura_texto)}</p>` : ""}
      <form id="d-form" novalidate>
        <label class="campo"><span>Nome</span><input class="inp" name="nome" autocomplete="name" maxlength="80" value="${esc(st.nome || "")}" required></label>
        <div class="campo"><label for="whats"><span>WhatsApp</span></label>
          <div class="tel">
            <button type="button" class="ddi" id="ddi" aria-haspopup="listbox" aria-expanded="false" aria-controls="paises"><img id="ddi-flag" src="" width="22" height="16" alt=""><span id="ddi-cod"></span><i aria-hidden="true">▾</i></button>
            <input class="inp" id="whats" name="telefone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" value="${esc(mascara(st.tel || "", ddi))}" required>
            <div class="paises" id="paises" hidden><input class="inp" id="busca" type="search" placeholder="Buscar país" autocomplete="off" aria-label="Buscar país"><ul id="lista" role="listbox" aria-label="Países"></ul></div>
          </div></div>
        <p class="erro oculto" id="erro" role="alert"></p>
        <button class="bt" type="submit"><span>${esc(T.botao_comecar)}</span>${SETA}</button>
        <p class="d-nota">${esc(T.abertura_volta)}</p>
      </form>
      ${passos(D.passo, "abertura")}</section>`, "h1");
    const form = $("#d-form"), erro = $("#erro"), whats = $("#whats"), btDdi = $("#ddi"), caixa = $("#paises"), busca = $("#busca"), lista = $("#lista");
    const poeDdi = (novo, limpar) => { ddi = novo; $("#ddi-flag").src = bandeira(ddi.cod); $("#ddi-cod").textContent = "+" + ddi.num;
      btDdi.setAttribute("aria-label", `Código do país: ${ddi.nome} +${ddi.num}`); whats.placeholder = ddi.num === 55 ? "(11) 99999-9999" : "Número com código de área";
      if (limpar) whats.value = ""; st.ddi = ddi; guardar(); };
    poeDdi(ddi);
    const desenha = (f = "") => { const q = f.trim(), dig = /^[+\d]/.test(q) ? q.replace(/\D/g, "") : null, fl = semAcento(q);
      lista.innerHTML = (window.PAISES || []).filter(([nm, , k]) => dig !== null ? String(k).startsWith(dig) : semAcento(nm).includes(fl))
        .map(([nm, cod, k]) => `<li role="option" data-c="${cod}"><img src="${bandeira(cod)}" width="22" height="16" alt="" loading="lazy"><span>${esc(nm)}</span><b>+${k}</b></li>`).join(""); };
    const abre = sim => { caixa.hidden = !sim; btDdi.setAttribute("aria-expanded", sim); if (!sim) return; busca.value = ""; desenha(); caixa.scrollIntoView({ block: "nearest" }); };
    const escolhe = li => { const x = PAISES.find(q => q[1] === li.dataset.c); poeDdi({ nome: x[0], cod: x[1], num: x[2] }, true); abre(false); whats.focus(); };
    btDdi.onclick = () => abre(caixa.hidden);
    busca.oninput = () => desenha(busca.value);
    busca.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); const li = lista.querySelector("li"); if (li) escolhe(li); } else if (e.key === "Escape") { abre(false); btDdi.focus(); } };
    lista.onclick = e => { const li = e.target.closest("li"); if (li) escolhe(li); };
    fechaLista = e => { if (document.body.contains(caixa) && !caixa.hidden && !e.target.closest(".paises, .ddi")) abre(false); };
    whats.oninput = () => { whats.value = mascara(whats.value, ddi); };
    const falha = msg => { erro.textContent = msg; erro.classList.remove("oculto"); };
    // ?c= válido: o nome já vem do código da compra
    const cod = COD;
    if (cod && !st.nome) chama("itp27_aluno", { c: cod }).then(r => { if (r && r.ok && r.nome && !form.nome.value) { form.nome.value = r.nome; st.codigoOk = true; } }).catch(() => {});
    let indoForm = false;
    form.onsubmit = async e => {
      e.preventDefault(); erro.classList.add("oculto"); if (indoForm) return;
      const nome = form.nome.value.trim();
      const num = ddi.num === 55 ? whats.value.replace(/\D/g, "").replace(/^0+/, "") : whats.value.replace(/\D/g, "");
      if (nome.length < 2) return falha("Escreva o seu nome."), form.nome.focus();
      if (ddi.num === 55 ? !/^\d{2}9?\d{8}$/.test(num) : num.length < 6) return falha("Confira o WhatsApp, com o DDD."), whats.focus();
      indoForm = true; form.querySelector(".bt").disabled = true;
      let r = null;
      try { r = await chama("itp27_desafio_iniciar", { desafio: D.desafio, nome, telefone: String(ddi.num) + num, codigo: cod, teste: TESTE, origem }); }
      catch (err) { indoForm = false; form.querySelector(".bt").disabled = false; RAS.ev("erro", { dados: { onde: "iniciar", erro: "rede" } }); return falha("Sem conexão. Confira a internet e toque de novo."); }
      indoForm = false; form.querySelector(".bt").disabled = false;
      if (!r || !r.ok) { RAS.ev("erro", { dados: { onde: "iniciar", erro: (r && r.erro) || "resposta" } });
        return falha(r && r.erro === "telefone" ? "Confira o WhatsApp, com o DDD." : "Não deu para começar agora. Toque de novo em instantes."); }
      st.nome = nome; st.tel = num;
      if (r.estado === "concluido") { RAS.ev("comecou", { dados: { estado: "concluido" } }); st.fim = { total: r.total, faixa: r.faixa }; guardar(); return resultado(true); }
      st.token = r.token; st.servidor = r.respondidas || []; guardar();
      RAS.ev("comecou", { dados: { estado: "andamento", ja_respondidas: st.servidor.length, codigo_valido: !!st.codigoOk } });
      questao(primeiraEmBranco() < N ? primeiraEmBranco() : 0);
    };
  }

  // uma questão por tela
  function questao(i) {
    if (i >= N) return revisao();
    st.pos = i; guardar();
    marcaTela("questao", D.questoes[i].n);
    const q = D.questoes[i], sel = st.respostas[q.n] || "", feitas = D.questoes.filter(x => respondida(x.n)).length;
    const e = q.ecg && ECG[q.ecg];
    const ultima = i === N - 1, proxTxt = st.revisando || ultima ? "Revisar respostas" : "Próxima";
    mostrar(`<section class="d-tela d-q">
      <div class="d-prog" aria-label="Questão ${q.n} de ${N}"><div class="rot"><span>Questão ${q.n} de ${N}</span><span>${feitas} de ${N} respondidas</span></div>
        <div class="d-barra" aria-hidden="true">${D.questoes.map((x, k) => `<i class="${k === i ? "agora" : respondida(x.n) ? "feita" : ""}"></i>`).join("")}</div></div>
      <p class="d-caso">${txt(q.texto)}</p>
      ${e ? `<figure class="d-ecg"><button type="button" class="d-ecg-bt" aria-label="Ampliar o eletro da questão ${q.n}"><img src="ecg/${q.ecg}.webp?v=${V}" width="${e[0]}" height="${e[1]}" alt="Eletrocardiograma da questão ${q.n}" draggable="false"><span class="amp">${LUPA}Toque para ampliar o eletro</span></button></figure>` : ""}
      <h2 class="d-perg">${txt(q.pergunta)}</h2>
      <div class="d-ops" role="radiogroup" aria-label="Alternativas">${["A", "B", "C", "D"].map(L => `<button type="button" class="op${sel === L ? " sel" : ""}" data-l="${L}" role="radio" aria-checked="${sel === L}"><i class="op-q" aria-hidden="true">${L}</i><span>${txt(q.opcoes[L])}</span></button>`).join("")}</div>
      <div class="d-nav">${i > 0 ? `<button type="button" class="d-ant" id="d-ant">← Anterior</button>` : "<span></span>"}
        <button class="bt" type="button" id="d-prox"${sel ? "" : " disabled"}><span>${proxTxt}</span>${SETA}</button></div>
    </section>`, ".d-prog");
    app.querySelectorAll(".op").forEach(b => b.onclick = () => {
      app.querySelectorAll(".op").forEach(x => { const s = x === b; x.classList.toggle("sel", s); x.setAttribute("aria-checked", s); });
      const antes = st.respostas[q.n] || "";
      if (antes !== b.dataset.l) RAS.ev("resposta", { questao: q.n, de: antes || undefined, para: b.dataset.l, dados: st.revisando ? { revisao: true } : undefined });
      responde(q.n, b.dataset.l); $("#d-prox").disabled = false;
      app.querySelector(".rot span:last-child").textContent = `${D.questoes.filter(x => respondida(x.n)).length} de ${N} respondidas`;
      app.querySelectorAll(".d-barra i")[i].className = "agora feita";
    });
    $("#d-prox").onclick = () => { if (st.revisando || ultima) { st.revisando = false; guardar(); revisao(); } else questao(i + 1); };
    if ($("#d-ant")) $("#d-ant").onclick = () => questao(i - 1);
    const fig = app.querySelector(".d-ecg-bt"); if (fig) fig.onclick = () => abreEcg(q.ecg, q.n);
  }

  // revisão antes de enviar
  function revisao() {
    st.pos = N; guardar();
    const faltam = D.questoes.filter(q => !respondida(q.n)).map(q => q.n);
    marcaTela("revisao"); RAS.ev("revisao", { dados: { faltam: faltam.length } });
    mostrar(`<section class="d-tela d-rev">
      <h2 class="d-tit">${esc(T.revisao_titulo)}</h2><p class="lead">${esc(T.revisao_texto)}</p>
      <ol class="d-lista">${D.questoes.map((q, i) => { const l = st.respostas[q.n], srv = st.servidor.indexOf(q.n) > -1;
        return `<li><button type="button" data-i="${i}" class="${l || srv ? "" : "branco"}"><span class="nq">${q.n}</span><span class="lt">${l || (srv ? "✓" : "–")}</span><span class="tx">${l ? txt(q.opcoes[l]) : srv ? "Respondida em outro aparelho" : "Em branco"}</span></button></li>`; }).join("")}</ol>
      ${faltam.length ? `<p class="erro">Falta${faltam.length > 1 ? "m" : ""} a${faltam.length > 1 ? "s" : ""} questõ${faltam.length > 1 ? "es" : "o"} ${faltam.join(", ")}.</p>` : ""}
      <div class="d-envio"><button class="bt" type="button" id="d-enviar"${faltam.length ? " disabled" : ""}><span>${esc(T.botao_enviar)}</span>${SETA}</button></div>
      <div class="d-confirma" id="d-confirma" hidden><p>${esc(T.confirma_texto)}</p>
        <button class="bt" type="button" id="d-sim"><span>${esc(T.botao_confirma)}</span>${SETA}</button>
        <button type="button" class="d-ant" id="d-nao">Voltar e revisar</button><p class="erro oculto" id="d-erro" role="alert"></p></div>
    </section>`);
    app.querySelectorAll(".d-lista button").forEach(b => b.onclick = () => { st.revisando = true; guardar(); questao(+b.dataset.i); });
    const conf = $("#d-confirma");
    $("#d-enviar").onclick = () => { conf.hidden = false; $("#d-enviar").parentNode.hidden = true; conf.scrollIntoView({ block: "center", behavior: "smooth" }); };
    $("#d-nao").onclick = () => { conf.hidden = true; $("#d-enviar").parentNode.hidden = false; };
    $("#d-sim").onclick = envia;
  }
  async function envia() {
    const bt = $("#d-sim"), er = $("#d-erro"); bt.disabled = true; er.classList.add("oculto");
    const falha = m => { er.textContent = m; er.classList.remove("oculto"); bt.disabled = false; };
    // o que ficou só aqui (sem internet) vai antes do envio
    Object.keys(st.respostas).forEach(n => { if (st.servidor.indexOf(+n) < 0 && !(n in pend)) pend[n] = st.respostas[n]; });
    await esperaFila();
    if (Object.keys(pend).length) return falha("Sem conexão. Confira a internet e toque de novo.");
    let r = null;
    try { r = await chama("itp27_desafio_enviar", { token: st.token }); } catch (e) { return falha("Sem conexão. Confira a internet e toque de novo."); }
    if (r && r.ok === false && r.erro === "faltam") {   // o banco não tem alguma: manda de novo a que está aqui e tenta mais uma vez
      r.faltam.forEach(n => { if (st.respostas[n]) pend[n] = st.respostas[n]; }); await esperaFila();
      try { r = await chama("itp27_desafio_enviar", { token: st.token }); } catch (e) { return falha("Sem conexão. Confira a internet e toque de novo."); }
    }
    if (!r || !r.ok) { RAS.ev("erro", { dados: { onde: "enviar", erro: (r && r.erro) || "resposta" } });
      return falha(r && r.erro === "faltam" ? `Falta responder: ${r.faltam.join(", ")}.` : "Não deu para enviar agora. Toque de novo em instantes."); }
    st.fim = { total: r.total, faixa: r.faixa }; guardar();
    RAS.ev("enviou");
    resultado(false);
  }

  // resultado: só quantas acertou, a mensagem da faixa e a mensagem final (sem gabarito, sem dizer quais errou)
  function resultado(jaFez) {
    const R = st.fim, F = D.faixas[R.faixa] || D.faixas.f1;
    marcaTela("resultado"); RAS.ev("resultado", { dados: { ja_fez: !!jaFez } });
    mostrar(`<section class="d-tela d-res">
      ${jaFez ? `<p class="d-ja">${esc(T.ja_fez)}</p>` : ""}
      <div class="d-placar"><span>Você acertou</span><b>${R.total}<small>de ${N}</small></b></div>
      <h2 class="d-tit">${txt(F.titulo)}</h2>
      <div class="d-msg">${F.texto.map(p => `<p>${txt(p)}</p>`).join("")}</div>
      <div class="d-final"><h3>${txt(D.final.titulo)}</h3>${D.final.texto.map(p => `<p>${txt(p)}</p>`).join("")}
        <p class="d-ass"><img src="../qz-itp27/img/vitor-perfil.webp?v=${V}" width="44" height="44" alt="" draggable="false"><span>${esc(D.final.assinatura)}<small>Cardiologista</small></span></p></div>
      ${passos(D.passo + 1, "resultado")}
      ${D.area_membros ? `<a class="bt" href="${esc(D.area_membros)}"><span>${esc(T.botao_aulas)}</span>${SETA}</a>` : ""}
      ${SIM ? `<div class="d-sim"><p>Prévia: veja o resultado de cada faixa</p><div>${[7, 8, 10, 11, 13, 14].map(t => `<button type="button" data-t="${t}"${t === R.total ? ' class="on"' : ""}>${t}</button>`).join("")}</div><button type="button" class="d-ant" id="d-recomeca">Recomeçar a prévia</button></div>` : ""}
    </section>`);
    const aulas = app.querySelector(".d-res > a.bt");
    if (aulas) aulas.addEventListener("click", () => { RAS.ev("aulas"); RAS.envia(true); });
    if (SIM) {
      app.querySelectorAll(".d-sim [data-t]").forEach(b => b.onclick = () => { const t = +b.dataset.t; st.fim = { total: t, faixa: faixaDe(t) }; guardar(); resultado(jaFez); });
      $("#d-recomeca").onclick = () => { try { localStorage.removeItem(CHAVE); } catch (e) {} location.reload(); };
    }
  }

  // ---------- o eletro em tela cheia: pinça para ampliar, arrastar, toque duplo, botões; deitado fica maior ----------
  function abreEcg(id, n) {
    const fw = ECG[id][2], fh = ECG[id][3];
    RAS.ev("ecg", { questao: n });
    const ov = document.createElement("div"); ov.className = "ecg-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Eletro da questão " + n);
    ov.innerHTML = `<div class="ecg-bar"><b>Questão ${n}</b><button type="button" class="ecg-x"><span aria-hidden="true">←</span> Voltar à questão</button></div>
      <div class="ecg-area"><img src="ecg/${id}-full.webp?v=${V}" width="${fw}" height="${fh}" alt="Eletrocardiograma da questão ${n}, ampliado" draggable="false"></div>
      <div class="ecg-ctl"><button type="button" data-z="menos" aria-label="Diminuir">−</button><button type="button" data-z="ajustar">Ajustar</button><button type="button" data-z="mais" aria-label="Aumentar">+</button></div>
      <p class="ecg-dica">Use dois dedos para ampliar. Deitar o celular deixa o traçado maior.</p>`;
    document.body.appendChild(ov); document.body.classList.add("ecg-aberto");
    const area = ov.querySelector(".ecg-area"), img = ov.querySelector("img");
    let s = 1, x = 0, y = 0, fit = 1;
    const aplica = () => { img.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`; };
    const limita = () => { const W = area.clientWidth, H = area.clientHeight, w = fw * s, h = fh * s;
      x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, x)); y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, y)); };
    const ajusta = () => { fit = Math.min(area.clientWidth / fw, area.clientHeight / fh); s = fit; x = 0; y = 0; limita(); aplica(); };
    const zoom = (ns, cx, cy) => { ns = Math.max(fit, Math.min(fit * 8, ns)); x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; limita(); aplica(); };
    const pts = new Map(); let g = null, toque = { t: 0, x: 0, y: 0 }, mexeu = false;
    const rel = p => { const r = area.getBoundingClientRect(); return { x: p.x - r.left, y: p.y - r.top }; };
    const comeca = () => { const p = [...pts.values()];
      if (p.length >= 2) { const a = rel(p[0]), b = rel(p[1]); g = { k: 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s, x, y, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
      else if (p.length === 1) { const a = rel(p[0]); g = { k: 1, px: a.x, py: a.y, x, y }; } else g = null; };
    area.addEventListener("pointerdown", e => { area.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); mexeu = pts.size > 1; comeca(); });
    area.addEventListener("pointermove", e => { if (!pts.has(e.pointerId) || !g) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const p = [...pts.values()];
      if (g.k === 2 && p.length >= 2) { const a = rel(p[0]), b = rel(p[1]), d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const ns = Math.max(fit, Math.min(fit * 8, g.s * d / g.d)); x = mx - (g.mx - g.x) * ns / g.s; y = my - (g.my - g.y) * ns / g.s; s = ns; limita(); aplica(); }
      else if (g.k === 1 && p.length === 1) { const a = rel(p[0]); if (Math.abs(a.x - g.px) + Math.abs(a.y - g.py) > 6) mexeu = true; x = g.x + (a.x - g.px); y = g.y + (a.y - g.py); limita(); aplica(); } });
    const solta = e => { if (!pts.has(e.pointerId)) return; const a = rel({ x: e.clientX, y: e.clientY }); pts.delete(e.pointerId);
      if (!pts.size && !mexeu) { const agora = Date.now();   // toque duplo: amplia ali (ou volta a caber na tela)
        if (agora - toque.t < 320 && Math.abs(a.x - toque.x) + Math.abs(a.y - toque.y) < 30) { zoom(s > fit * 1.3 ? fit : fit * 2.6, a.x, a.y); toque.t = 0; } else toque = { t: agora, x: a.x, y: a.y }; }
      comeca(); };
    area.addEventListener("pointerup", solta); area.addEventListener("pointercancel", solta);
    ov.addEventListener("gesturestart", e => e.preventDefault());   // Safari: a pinça amplia o eletro, não a página
    area.addEventListener("wheel", e => { e.preventDefault(); const a = rel({ x: e.clientX, y: e.clientY }); zoom(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), a.x, a.y); }, { passive: false });
    ov.querySelector(".ecg-ctl").onclick = e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.z === "ajustar") ajusta(); else zoom(s * (b.dataset.z === "mais" ? 1.6 : 1 / 1.6), area.clientWidth / 2, area.clientHeight / 2); };
    const tecla = e => { if (e.key === "Escape") fecha(); };
    const fecha = () => { ov.remove(); document.body.classList.remove("ecg-aberto"); removeEventListener("resize", ajusta); removeEventListener("keydown", tecla); const b = app.querySelector(".d-ecg-bt"); if (b) b.focus({ preventScroll: true }); };
    ov.querySelector(".ecg-x").onclick = fecha; addEventListener("keydown", tecla); addEventListener("resize", ajusta);
    ov.querySelector(".ecg-x").focus({ preventScroll: true });
    ajusta(); if (!img.complete) img.onload = ajusta;
  }

  // ---------- começo: quem já terminou vê o resultado; quem saiu no meio continua de onde parou ----------
  (async () => {
    // abriu: antes do nome e do WhatsApp, para saber quem abriu o link e não começou (o ?c= vai junto, no lote)
    RAS.ev("abriu", { dados: { estado: st.fim ? "concluido" : st.token ? "andamento" : "novo", origem, largura: innerWidth, altura: innerHeight,
      toque: !!(window.matchMedia && matchMedia("(pointer: coarse)").matches) } });
    if (st.fim) return resultado(true);
    if (st.token) {
      let r = null; try { r = await chama("itp27_desafio_estado", { token: st.token }); } catch (e) { r = null; }
      if (r && r.ok && r.estado === "concluido") { st.fim = { total: r.total, faixa: r.faixa }; guardar(); return resultado(true); }
      if (r && r.ok) { st.servidor = r.respondidas || []; guardar(); Object.keys(st.respostas).forEach(n => { if (st.servidor.indexOf(+n) < 0) pend[n] = st.respostas[n]; }); despacha(); return questao(Math.min(st.pos || 0, N)); }
      if (r && r.ok === false) { st = { versao: D.VERSAO, respostas: {}, servidor: [], pos: 0, nome: st.nome, tel: st.tel, ddi: st.ddi }; guardar(); }
      else return questao(Math.min(st.pos || 0, N));   // sem internet: segue com o que está aqui
    }
    abertura();
  })();
})();
