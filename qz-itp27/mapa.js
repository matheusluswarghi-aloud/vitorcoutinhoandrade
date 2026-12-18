/* Quiz da Imersão · o mapa (o caminho que se ramifica). 18/12/2026, Web Designer 2 (v2, depois do crítico de design).
   O tronco é a pessoa (profissão e plantão). Dele saem quatro galhos, os 4 Ds. Cada galho tem dois trechos:
   - A, do tronco até a estação do D: desenha quando a pessoa dá a nota (a espessura acompanha a nota);
   - B, da estação até a Imersão: desenha quando ela responde o paciente daquele D, e a ponta brilhando chega no nó.
   Os galhos convergem no último terço da largura e deságuam num ponto só: a Imersão de sábado, 30/01.
   Sem biblioteca: SVG desenhado aqui; o laço de animação só roda quando há algo andando e o mapa está à vista.
   Movimento reduzido (html.js-parado): tudo aparece pronto e parado.
   Três tamanhos: "cheio" (telas de escolha, capa, captura), "compacto" (casos, só os números) e "grande" (resultado, com o
   status escrito em cada galho).
   API: const m = new Mapa(caixa, QUIZ); m.pinta(estado)
   estado = { modo: "capa"|"quiz"|"pronto"|"resultado", tam: "cheio"|"compacto"|"grande", prof, plantao,
              notas:[n|null x4], casos:[bool x4], ativo: -1..3, baixas:[i…], status:[x4], certo:[bool x4], revela: bool }
   v6 (18/12): até a revelação, os galhos usam os rótulos simples (Q.galhos_rotulos); com revela: true, cada galho troca o
   rótulo pelo nome do D, um de cada vez. O status (Firme, Ponto cego…) aparece no resultado com ou sem a revelação.
   v6.1 (18/12): o ponto final se chama "Onde você trava" (Q.destino.neutro) até a transição do resultado; com
   imersao: true, os galhos descem de novo até ele e o rótulo vira "Imersão · sáb 30/01". Antes disso, nada de Imersão. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const parado = () => document.documentElement.classList.contains("js-parado");
  const GEO = {
    cheio: { H: 118, topo: 14, l2: 17, LY: [57, 74, 91, 108], d: 10, rot: 12.5, rot0: 13.5, rot1: 12, nota: 12, r0: 4.5, ra: 9, rm: 3.8, rc: 3.8, rp: 2.2 },
    compacto: { H: 40, topo: 0, LY: [6, 15, 24, 33], d: 5, rot: 11, num: true, r0: 3.2, ra: 6.5, rm: 2.8, rc: 2.6, rp: 1.7 },
    grande: { H: 212, topo: 16, l2: 19, LY: [70, 106, 142, 178], d: 12, rot: 14, rot0: 14, rot1: 13, nota: 13, st: 12.5, r0: 5, ra: 11, rm: 4.6, rc: 4.4, rp: 2.6 }
  };
  const ESP = { cheio: [1.4, 0.2], compacto: [1.1, 0.13], grande: [1.8, 0.26] };   // espessura do trecho A: base + nota × passo
  const novo = (tag, at, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; };
  const alta = s => String(s || "").toLocaleUpperCase("pt-BR");
  const suave = t => 1 - Math.pow(1 - t, 3);
  const largura = (t, f) => { try { return t.getComputedTextLength(); } catch (e) { return f; } };
  const ROT_ST = { firme: "Firme", ponto_cego: "Ponto cego", sabe_mais: "Sabe mais do que acha", a_preparar: "A preparar" };

  function Mapa(caixa, Q) {
    this.caixa = caixa; this.Q = Q; this.anim = []; this.part = []; this.rodando = false; this.visivel = true;
    this.est = { modo: "", tam: "cheio", notas: [null, null, null, null], casos: [false, false, false, false], ativo: -1, baixas: [] };
    this.svg = novo("svg", { class: "mapa-svg", "aria-hidden": "true", focusable: "false" });
    caixa.insertBefore(this.svg, caixa.firstChild);
    this.tam = "cheio"; this.geo = GEO.cheio; this.Wm = 0;
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { this.visivel = es[0].isIntersecting; if (this.visivel) this.roda(); }).observe(caixa);
    // só remonta se a largura do mapa mudou de verdade (no celular, a barra de endereço recolhendo também dispara resize)
    addEventListener("resize", () => { const w = caixa.clientWidth; if (w && this.Wm && Math.abs(w - this.Wm) > 2) this.refaz(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.refaz());
  }

  /* remonta na largura atual e repinta sem animar (troca de tamanho, giro da tela, fonte que chegou) */
  Mapa.prototype.refaz = function () {
    if (!this.caixa.clientWidth) return;
    this.tam = this.est.tam || "cheio"; this.geo = GEO[this.tam]; this.semTransicao(); this.monta(); this.aplica(this.est, true);
  };
  /* remontagem aparece pronta: sem transição por um quadro */
  Mapa.prototype.semTransicao = function () {
    const s = this.svg; s.classList.add("seco"); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.remove("seco")));
  };

  Mapa.prototype.escala = function () {
    if (!this.sonda) { this.sonda = document.createElement("i"); this.sonda.className = "sonda-u"; document.body.appendChild(this.sonda); }
    return (this.sonda.offsetWidth || 100) / 100;
  };

  Mapa.prototype.monta = function () {
    const g = this.geo, k = this.escala(), W = Math.max(260, Math.round(this.caixa.clientWidth / k)), s = this.svg;
    this.W = W; this.Wm = this.caixa.clientWidth; s.innerHTML = "";
    s.setAttribute("viewBox", `0 0 ${W} ${g.H}`);
    s.setAttribute("class", "mapa-svg g-" + this.tam);
    const x0 = g.r0 + 2, xn = W - g.ra - 3, yn = (g.LY[0] + g.LY[3]) / 2;
    const xe = Math.round(W * 0.66), xm = Math.round(W * (this.tam === "grande" ? 0.55 : 0.5)), c = (xn - xe) * 0.55;
    this.xm = xm; this.xe = xe;
    // camadas, de baixo para cima: tracejado, halo, traço vivo, estações, texto, destino, partículas, pontas
    const cBase = novo("g", { class: "c-base" }, s), cHalo = novo("g", { class: "c-halo" }, s), cViva = novo("g", { class: "c-viva" }, s),
          cEst = novo("g", { class: "c-est" }, s), cTxt = novo("g", { class: "c-txt" }, s), cDst = novo("g", { class: "no-destino" }, s);
    this.gPart = novo("g", { class: "particulas" }, s);
    const cCab = novo("g", { class: "c-cab" }, s);
    // tronco: a pessoa
    const y0 = g.topo || 2, dt = `M${x0} ${y0} V${g.LY[3] - g.d}`;
    novo("path", { class: "ln base", d: dt }, cBase);
    this.troncoViva = novo("path", { class: "ln viva tronco", d: dt }, cViva);
    this.no0 = novo("circle", { class: "no0", cx: x0, cy: y0, r: g.r0 }, cEst);
    this.no1 = g.l2 ? novo("circle", { class: "no0 no1", cx: x0, cy: y0 + g.l2, r: g.r0 - 1 }, cEst) : null;
    this.rot0 = this.rot1 = this.rot1a = this.rot1b = null;
    if (g.topo) {
      // linha 1: a dor que a pessoa marcou (o primeiro galho); linha 2: profissão · plantão
      this.rot0 = novo("text", { class: "rot0", x: x0 + 12, y: y0 + g.rot0 * 0.36, "font-size": g.rot0 }, cTxt);
      this.rot1 = novo("text", { class: "rot0 rot1", x: x0 + 12, y: y0 + g.l2 + g.rot1 * 0.36, "font-size": g.rot1 }, cTxt);
      this.rot1a = novo("tspan", {}, this.rot1); this.rot1b = novo("tspan", {}, this.rot1);
      // o ponto final: o rótulo neutro e o da Imersão, um sobre o outro; a classe "imersao" troca um pelo outro
      [["dst dst-n", this.Q.destino.neutro || ["", ""]], ["dst dst-i", [this.Q.destino.t, this.Q.destino.data]]].forEach(([cl, tx]) => {
        const gD = novo("g", { class: cl }, cTxt);
        novo("text", { class: "dst1", x: W, y: y0 + 4, "text-anchor": "end", "font-size": g.rot0 }, gD).textContent = alta(tx[0]);
        novo("text", { class: "dst2", x: W, y: y0 + 4 + g.rot0 + 1, "text-anchor": "end", "font-size": g.rot0 - 1.5 }, gD).textContent = alta(tx[1]);
      });
      novo("path", { class: "ln liga", d: `M${xn} ${y0 + g.rot0 + 10} V${yn - g.ra - 3}` }, cBase);
    }
    // os quatro galhos
    this.galhos = this.Q.ds.map((D, i) => {
      const y = g.LY[i];
      const dA = `M${x0} ${y - g.d} Q${x0} ${y} ${x0 + g.d} ${y} H${xm}`;
      const dB = `M${xm} ${y} H${xe} C${xe + c} ${y} ${xn - c} ${yn} ${xn - g.ra} ${yn}`;
      const G = { i, y };
      G.base = novo("path", { class: "ln base", d: `${dA} H${xe} C${xe + c} ${y} ${xn - c} ${yn} ${xn - g.ra} ${yn}` }, cBase);
      G.hA = novo("path", { class: "ln halo", d: dA }, cHalo); G.hB = novo("path", { class: "ln halo", d: dB }, cHalo);
      G.g = novo("g", { class: "galho" }, cViva);
      G.vA = novo("path", { class: "ln viva a", d: dA }, G.g); G.vB = novo("path", { class: "ln viva b", d: dB }, G.g);
      G.est = novo("circle", { class: "estacao", cx: xm, cy: y, r: g.rc }, cEst);
      G.t = novo("g", { class: "galho-txt" }, cTxt);
      G.rot = novo("text", { class: "rot", x: x0 + g.d + 6, y: y + g.rot * 0.36, "font-size": g.rot }, G.t);
      novo("tspan", { class: "n" }, G.rot).textContent = String(i + 1);
      G.rotS = g.num ? null : novo("tspan", {}, G.rot);
      if (!g.num) {
        G.rotD = novo("text", { class: "rot rotD", x: x0 + g.d + 6, y: y + g.rot * 0.36, "font-size": g.rot }, G.t);
        novo("tspan", { class: "n" }, G.rotD).textContent = String(i + 1);
        novo("tspan", {}, G.rotD).textContent = " " + alta(D.nome);
      }
      if (g.nota) G.nota = novo("text", { class: "nota", x: xm - g.rc - 6, y: y + g.nota * 0.36, "text-anchor": "end", "font-size": g.nota }, G.t);
      if (g.st) G.st = novo("text", { class: "st", x: x0 + g.d + 6, y: y + g.rot * 0.36 + g.st + 5, "font-size": g.st }, G.t);
      G.cab = novo("circle", { class: "cabeca", cx: x0, cy: y - g.d, r: g.rp + 0.6 }, cCab);
      return G;
    });
    novo("circle", { class: "anel", cx: xn, cy: yn, r: g.ra }, cDst);
    novo("circle", { class: "miolo", cx: xn, cy: yn, r: g.rm }, cDst);
    this.dst = cDst;
    // medidas
    this.galhos.forEach(G => {
      G.LA = G.vA.getTotalLength(); G.LB = G.vB.getTotalLength();
      [[G.vA, G.LA], [G.hA, G.LA], [G.vB, G.LB], [G.hB, G.LB]].forEach(([p, L]) => { p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    });
    this.Lt = this.troncoViva.getTotalLength();
    this.troncoViva.style.strokeDasharray = this.Lt; this.troncoViva.style.strokeDashoffset = this.Lt;
    this.part = []; this.anim = [];
  };

  /* entrada pública: troca o tamanho se precisar e aplica o estado com animação */
  Mapa.prototype.pinta = function (e) {
    const tam = e.tam || "cheio";
    if (!this.caixa.clientWidth) { this.est = Object.assign({}, this.est, e, { tam }); return; }   // escondido: pinta quando aparecer
    const troca = tam !== this.tam || !this.Wm || Math.abs(this.caixa.clientWidth - this.Wm) > 2;
    if (troca) { this.tam = tam; this.geo = GEO[tam]; this.monta(); this.aplica(Object.assign({}, this.est, { tam }), true); }
    this.aplica(Object.assign({}, e, { tam }), false);
  };

  Mapa.prototype.aplica = function (e, sem) {
    const a = sem ? { modo: "", notas: [null, null, null, null], casos: [false, false, false, false] } : this.est;
    const anima = !sem && !parado(), es = ESP[this.tam];
    e = { modo: e.modo || "quiz", tam: e.tam || "cheio", dor: e.dor || null, prof: e.prof || null, plantao: e.plantao || null,
          notas: (e.notas || [null, null, null, null]).slice(0, 4), casos: (e.casos || [false, false, false, false]).slice(0, 4),
          ativo: e.ativo == null ? -1 : e.ativo, baixas: e.baixas || [], status: e.status || null, certo: e.certo || null, revela: !!e.revela, imersao: !!e.imersao };
    this.caixa.dataset.modo = e.modo;
    // tronco
    const raiz = e.dor || e.prof;   // o tronco nasce na primeira resposta
    this.no0.classList.toggle("on", !!raiz);
    if (this.no1) this.no1.classList.toggle("on", !!e.prof);
    if (this.rot0) {
      this.rot0.textContent = e.dor ? alta(e.dor) : "VOCÊ";
      this.rot1a.textContent = e.prof ? alta(e.prof) : "";
      this.rot1b.textContent = e.prof && e.plantao ? " · " + alta(e.plantao) : "";
      if (anima && e.dor && !a.dor) this.acende(this.rot0);
      if (anima && e.prof && !a.prof) this.acende(this.rot1a);
      if (anima && e.plantao && !a.plantao) this.acende(this.rot1b);
    }
    if (raiz && !(a.dor || a.prof)) this.desenha(this.troncoViva, this.Lt, anima ? 480 : 0, null, 0);
    if (!raiz) this.troncoViva.style.strokeDashoffset = this.Lt;
    // galhos
    let fila = 0;
    this.galhos.forEach((G, i) => {
      const n = e.notas[i], tem = n != null, tinha = a.notas[i] != null, caso = !!e.casos[i], tinhaCaso = !!a.casos[i];
      const st = e.modo === "resultado" && e.status ? e.status[i] : "";
      const marca = { feito: tem, ativo: e.ativo === i, baixa: e.baixas.indexOf(i) > -1 && !st, aceso: !!st && st !== "firme", "com-st": !!st,
                      "st-firme": st === "firme", "st-ponto_cego": st === "ponto_cego", "st-sabe_mais": st === "sabe_mais", "st-a_preparar": st === "a_preparar" };
      [G.g, G.t, G.est, G.hA, G.hB].forEach(x => {
        for (const c in marca) x.classList.toggle(c, marca[c]);
        x.style.setProperty("--atraso", anima && st && a.modo !== "resultado" ? (1.05 + i * 0.38) + "s" : "0s");
      });
      G.est.classList.toggle("on", tem); G.est.classList.toggle("cheia", caso);
      if (G.rotS) G.rotS.textContent = e.modo === "capa" ? "" : " " + alta((this.Q.galhos_rotulos || [])[i] || "");
      // a revelação: o rótulo simples sai e entra o nome do D, um galho de cada vez, e o galho acende junto
      const rv = anima && e.revela && !a.revela ? (0.25 + i * 0.55) + "s" : "0s";
      [G.t, G.g, G.hA, G.hB, G.est].forEach(x => { x.classList.toggle("revelado", e.revela); x.style.setProperty("--revela", rv); });
      G.est.classList.toggle("errou", !!(st && e.certo && !e.certo[i]));
      if (G.nota) G.nota.textContent = tem ? n + "/10" : "";
      if (G.st) G.st.textContent = st ? alta(ROT_ST[st]) : "";
      G.vA.style.strokeWidth = tem ? (es[0] + n * es[1]).toFixed(2) : "";
      const at = anima && a.modo === e.modo ? 0 : (fila++) * 110;
      if (tem && !tinha) { this.desenha(G.vA, G.LA, anima ? 600 : 0, G.cab, at); this.desenha(G.hA, G.LA, anima ? 600 : 0, null, at); }
      if (!tem) { G.vA.style.strokeDashoffset = G.LA; G.hA.style.strokeDashoffset = G.LA; }
      if (caso && !tinhaCaso) {
        const atB = at + (anima && !tinha ? 600 : 0), fim = anima && a.modo === e.modo ? () => this.chega() : null;
        this.desenha(G.vB, G.LB, anima ? 650 : 0, G.cab, atB, fim); this.desenha(G.hB, G.LB, anima ? 650 : 0, null, atB);
      }
      if (!caso) { G.vB.style.strokeDashoffset = G.LB; G.hB.style.strokeDashoffset = G.LB; }
    });
    // quando o último nome entra, o ponto final pulsa: os quatro chegam no mesmo lugar
    if (anima && e.revela && !a.revela) setTimeout(() => this.chega(), (0.25 + 3 * 0.55 + 0.6) * 1000);
    // a transição para a Imersão: os galhos descem de novo até o ponto final, um depois do outro, e o rótulo troca
    const virouImersao = anima && e.imersao && !a.imersao;
    this.svg.classList.toggle("imersao", e.imersao);
    this.svg.style.setProperty("--imersao", virouImersao ? "0.95s" : "0s");
    if (virouImersao) this.galhos.forEach((G, i) => {
      if (!e.casos[i]) return;
      const at = i * 140, fim = i === 3 ? () => this.chega() : null;
      this.desenha(G.vB, G.LB, 700, G.cab, at, fim); this.desenha(G.hB, G.LB, 700, null, at);
    });
    const muda = a.modo !== e.modo || sem;
    this.est = e;
    if (muda) this.fluxo();
    this.roda();
  };

  /* desenha um traço do começo ao fim, com a ponta brilhando */
  Mapa.prototype.desenha = function (path, L, ms, cab, atraso, fim) {
    if (!ms) { path.style.strokeDashoffset = 0; return; }
    const t0 = performance.now() + (atraso || 0);
    path.style.strokeDashoffset = L;
    this.anim.push({ quadro: (t) => {
      const p = Math.max(0, Math.min(1, (t - t0) / ms)), q = suave(p);
      path.style.strokeDashoffset = (L * (1 - q)).toFixed(2);
      if (cab) {
        const pt = path.getPointAtLength(L * q), anda = p > 0 && p < 1;
        cab.setAttribute("cx", pt.x.toFixed(1)); cab.setAttribute("cy", pt.y.toFixed(1));
        cab.style.opacity = anda ? 1 : 0; cab._anda = anda;
      }
      if (p >= 1 && fim) fim();
      return p < 1;
    } });
  };

  /* a ponta chegou na Imersão: o nó pulsa uma vez */
  Mapa.prototype.chega = function () { this.dst.classList.remove("chega"); void this.dst.getBBox(); this.dst.classList.add("chega"); };
  Mapa.prototype.acende = function (tspan) { tspan.classList.remove("acende"); void tspan.getBBox(); tspan.classList.add("acende"); };

  /* partículas escorrendo da estação de cada D até a Imersão: fracas na capa, cheias no mapa pronto e no resultado */
  Mapa.prototype.fluxo = function () {
    this.gPart.innerHTML = ""; this.part = [];
    const m = this.est.modo;
    if (parado() || (m !== "pronto" && m !== "resultado" && m !== "capa")) return;
    const capa = m === "capa";
    this.galhos.forEach((G, i) => {
      const n = capa ? 1 : 2;
      for (let j = 0; j < n; j++) {
        const c = novo("circle", { class: "part" + (capa ? " fraca" : ""), r: this.geo.rp, cx: -9, cy: -9 }, this.gPart);
        this.part.push({ c, G, fase: (i * 0.27 + j / n) % 1, dur: capa ? 4600 : 2800 });
      }
    });
  };

  /* um laço só, ligado enquanto há o que andar e o mapa está à vista */
  Mapa.prototype.roda = function () {
    if (this.rodando || !this.visivel) return;
    if (!(this.anim.length || this.part.length || this.est.ativo > -1)) return;
    this.rodando = true;
    const passo = (t) => {
      this.anim = this.anim.filter(x => x.quadro(t));
      const at = this.est.ativo;
      // no paciente da vez, uma ponta fraca percorre o caminho que ainda falta até a Imersão
      this.galhos.forEach((G, i) => {
        if (G.cab._anda) return;
        if (i === at && !parado() && !this.est.casos[i]) {
          const p = (t % 2200) / 2200, pt = G.vB.getPointAtLength(G.LB * p);
          G.cab.setAttribute("cx", pt.x.toFixed(1)); G.cab.setAttribute("cy", pt.y.toFixed(1));
          G.cab.style.opacity = (0.8 * (p < .1 ? p / .1 : p > .85 ? (1 - p) / .15 : 1)).toFixed(2); G.cab._loop = 1;
        } else if (G.cab._loop) { G.cab._loop = 0; G.cab.style.opacity = 0; }
      });
      this.part.forEach(P => {
        const p = ((t / P.dur) + P.fase) % 1, pt = P.G.vB.getPointAtLength(P.G.LB * p);
        P.c.setAttribute("cx", pt.x.toFixed(1)); P.c.setAttribute("cy", pt.y.toFixed(1));
        P.c.style.opacity = (p < .15 ? p / .15 : p > .9 ? (1 - p) / .1 : 1).toFixed(2);
      });
      if (this.visivel && (this.anim.length || this.part.length || this.est.ativo > -1)) requestAnimationFrame(passo);
      else this.rodando = false;
    };
    requestAnimationFrame(passo);
  };

  window.Mapa = Mapa;
})();
