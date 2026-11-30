#!/usr/bin/env node
// Links numerados da Black do ECG (30/11/2026). O GitHub Pages não tem rota curinga, então cada link vira uma pastinha
// com um index.html que encaminha para /pv-bf26-ecg/ levando a origem no utm_content (que vira o sck do checkout).
// Pasta própria = resposta 200 com as tags og, e a prévia do link aparece no WhatsApp. Número fora da faixa ainda abre
// pelo ../404.html (mesmo encaminhamento), só que sem prévia.
//   node 09-site-vsl/pv-bf26-ecg/gerar-links.mjs            → gera api-9 até api-60 e bio
//   node 09-site-vsl/pv-bf26-ecg/gerar-links.mjs 61 120     → estende a faixa da API
// O número vem do registro do projeto: node whatsapp/links-numerados.mjs reservar api "…" --ecg
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [de = 9, ate = 60] = process.argv.slice(2).map(Number);

const pagina = (marca, utm) => {
  const q = new URLSearchParams({ ...utm, utm_campaign: 'ecg-bf26', utm_content: marca }).toString();
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Black Friday · ECG Descomplicado vitalício</title>
<meta property="og:type" content="website">
<meta property="og:title" content="Black Friday · ECG Descomplicado vitalício, só hoje">
<meta property="og:description" content="O curso de eletro do Dr. Vitor para sempre, com o app ECG GO incluso. Até 23h59.">
<meta property="og:image" content="https://vitorcoutinhoandrade.com/pv-bf26-ecg/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<!-- Link numerado ${marca} (gerado por pv-bf26-ecg/gerar-links.mjs). O que vier na URL manda sobre o padrão. -->
<script>
(function () {
  var q = new URLSearchParams(location.search), p = new URLSearchParams(${JSON.stringify(q)});
  p.forEach(function (v, k) { if (!q.get(k)) q.set(k, v); });
  location.replace("/pv-bf26-ecg/?" + q.toString() + location.hash);
})();
</script>
<noscript><meta http-equiv="refresh" content="0; url=/pv-bf26-ecg/?${q.replace(/&/g, '&amp;')}"></noscript>
<style>html,body{background:#0F0E0D;color:#ADA59C;font-family:system-ui,sans-serif;text-align:center;padding:40px 20px}a{color:#F2ECE4}</style>
</head>
<body><p><a href="/pv-bf26-ecg/?${q.replace(/&/g, '&amp;')}">Black Friday · ECG Descomplicado vitalício</a></p></body>
</html>
`;
};

const grava = (slug, html) => { const d = path.join(SITE, slug); mkdirSync(d, { recursive: true }); writeFileSync(path.join(d, 'index.html'), html); };
for (let n = de; n <= ate; n++) grava(`pv-bf26-ecg-api-${n}`, pagina(`api-${n}`, { utm_source: 'whatsapp', utm_medium: 'api' }));
grava('pv-bf26-ecg-bio', pagina('bio', { utm_source: 'ig', utm_medium: 'bio' }));
console.log(`gerados: pv-bf26-ecg-api-${de} até pv-bf26-ecg-api-${ate} e pv-bf26-ecg-bio`);
