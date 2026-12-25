/* Desafio 1 da Imersão Taquiarritmias na Prática: o texto do Vitor (desafio-1-questoes-vitor-23-12.docx e
   mensagens-por-faixa-vitor-23-12.docx), como está. Só correções de digitação (lista no relatório da entrega):
   4D "Taquicardial" → "Taquicardia"; 10D "2mg" → "2 mg"; 11B "diferencias" → "diferenciar"; e "O ECG realizado abaixo" /
   "O ECG foi realizado abaixo" / "Realizado ECG abaixo" → "O ECG realizado está abaixo" (6, 11, 12, 13 e 15).
   SEM GABARITO: este repositório é público. A correção acontece no Supabase (itp27_desafio_enviar), que devolve só o total
   e a faixa. A 6 usa o mesmo traçado da 2, como no arquivo do Vitor (ele confirmou no grupo em 25/12: "isso, mesmo ECG").
   25/12: as alternativas da 14 foram reescritas depois da resposta do Vitor no grupo ("Pode ajustar"). */
window.DESAFIO = {
  desafio: 1,
  passo: 1,   // a etapa deste desafio no passo a passo (tela.passos, contando do 0): Desafio 1
  VERSAO: "2026-12-25a",   // muda quando o texto muda: o navegador de quem já abriu descarta o que guardou
  titulo: "Desafio 1",
  subtitulo: "Avaliação inicial",
  questoes: [
    { n: 1, ecg: "q01", texto: "Paciente masculino, 29 anos, procura a emergência por palpitação. Queixa-se de vômitos e diarreia há dois dias. Apresenta mucosas secas, TEC = 4 segundos, PA 90 × 60 mmHg, SatO₂ 98% e encontra-se consciente. O ECG está apresentado abaixo.",
      pergunta: "Qual a conduta inicial mais adequada?",
      opcoes: { A: "Administrar adenosina intravenosa.", B: "Realizar cardioversão elétrica sincronizada.", C: "Realizar reposição volêmica.", D: "Administrar metoprolol intravenoso para normalizar a frequência cardíaca." } },
    { n: 2, ecg: "q02", texto: "Paciente feminina, 83 anos, hipertensa, procura a emergência por palpitações e cansaço. PA 125 × 80 mmHg, SatO₂ 97%, consciente e bem perfundida. Observe o ECG.",
      pergunta: "Qual o diagnóstico eletrocardiográfico?",
      opcoes: { A: "Taquicardia atrial multifocal.", B: "Fibrilação atrial com alta resposta ventricular.", C: "Flutter atrial com condução atrioventricular variável.", D: "Taquicardia supraventricular paroxística." } },
    { n: 3, ecg: "q03", texto: "Paciente masculino, 61 anos, refere palpitações intensas há 4 horas. PA 120 × 75 mmHg, sem sinais de instabilidade. Observe o ECG.",
      pergunta: "Qual o diagnóstico mais provável?",
      opcoes: { A: "Taquicardia sinusal.", B: "Fibrilação atrial.", C: "Taquicardia supraventricular paroxística do tipo reentrada nodal.", D: "Flutter atrial com condução atrioventricular 2:1." } },
    { n: 4, ecg: "q04", texto: "Paciente feminina, 32 anos, previamente hígida, apresenta palpitações de início súbito há 30 minutos. PA 120 × 80 mmHg. Sem sinais de instabilidade. Observe o ECG.",
      pergunta: "Qual o diagnóstico mais provável?",
      opcoes: { A: "Taquicardia supraventricular paroxística do tipo reentrada nodal.", B: "Flutter atrial do tipo 2:1.", C: "Fibrilação atrial.", D: "Taquicardia atrial multifocal." } },
    { n: 5, ecg: "q05", texto: "Paciente masculino, 68 anos, com história de infarto prévio, apresenta palpitações há 1 hora. PA 120 × 75 mmHg, lúcido e bem perfundido. Observe o ECG.",
      pergunta: "Diante desse traçado, qual hipótese deve orientar a abordagem inicial?",
      opcoes: { A: "Taquicardia supraventricular com aberrância, pois o paciente está estável.", B: "Taquicardia sinusal com bloqueio de ramo direito.", C: "Taquicardia ventricular até que se prove o contrário.", D: "Fibrilação atrial de alta resposta ventricular." } },
    { n: 6, ecg: "q02", texto: "Paciente feminina, 76 anos, com arritmia previamente conhecida, apresenta febre e tosse há 3 dias. FC 126 bpm, PA 80 × 45 mmHg, temperatura 39,4 °C e hipoperfusão. O ECG realizado está abaixo.",
      pergunta: "Qual a melhor estratégia inicial para esta paciente na emergência?",
      opcoes: { A: "Cardioversão elétrica imediata visto taquiarritmia com instabilidade hemodinâmica.", B: "Priorizar a abordagem do provável choque séptico, reavaliando a contribuição da arritmia para a instabilidade.", C: "Administrar metoprolol IV até normalizar a FC e, posteriormente, reavaliar o choque.", D: "Administrar amiodarona para reverter a taquiarritmia em questão e, posteriormente, reavaliar o choque." } },
    { n: 7, ecg: "q07", texto: "Paciente masculino, 64 anos, com cardiopatia isquêmica, apresenta palpitações súbitas, confusão mental e sudorese. FC 195 bpm, PA 70 × 40 mmHg, pulso palpável. Observe o ECG.",
      pergunta: "Qual a conduta imediata mais adequada?",
      opcoes: { A: "Amiodarona intravenosa em ataque e manutenção.", B: "Adenosina intravenosa em bolus.", C: "Manobra de Valsalva modificada.", D: "Cardioversão elétrica sincronizada." } },
    { n: 8, texto: "Você prepara a cardioversão de um paciente com taquicardia ventricular monomórfica e pulso. Após ativar a função SYNC, percebe que alguns marcadores do cardioversor aparecem sobre a onda T.",
      pergunta: "Qual a conduta mais adequada antes de aplicar o choque, desde que a breve correção não atrase o tratamento de um paciente crítico?",
      opcoes: { A: "Ajustar a derivação ou o ganho até que os marcadores coincidam com os QRS.", B: "Aplicar o choque, pois basta o botão SYNC estar ligado.", C: "Desativar a sincronização e aplicar o choque.", D: "Aumentar a energia sem corrigir a sincronização." } },
    { n: 9, texto: "Paciente masculino, 70 anos, apresenta fibrilação atrial com FC 180 bpm e instabilidade hemodinâmica atribuível à arritmia. Você indica cardioversão elétrica sincronizada com desfibrilador bifásico.",
      pergunta: "Segundo o algoritmo de cardioversão da AHA 2025, qual energia inicial é sugerida para esse ritmo?",
      opcoes: { A: "50 J.", B: "100 J.", C: "120 J.", D: "200 J." } },
    { n: 10, texto: "Paciente masculino, 65 anos, 80 kg, apresenta taquicardia ventricular monomórfica sustentada, com FC 190 bpm e PA 80 × 50 mmHg. Encontra-se consciente, sudoreico e com extremidades frias. Você indica cardioversão elétrica sincronizada. O paciente já está monitorizado, com acesso venoso, equipe e material para suporte ventilatório disponíveis, sendo possível realizar a sedoanalgesia sem atrasar o procedimento.",
      pergunta: "Qual das seguintes estratégias você considera mais adequada nesse contexto?",
      opcoes: { A: "Fentanil 0,5 mcg/kg IV + Propofol 2 mg/kg IV.", B: "Fentanil 0,5 mcg/kg IV + Etomidato 0,1 mg/kg IV.", C: "Fentanil 1 mcg/kg IV, isoladamente.", D: "Morfina 2 mg IV + Midazolam 0,3 mg/kg IV." } },
    { n: 11, ecg: "q11", texto: "Paciente masculino, 42 anos, sem cardiopatia conhecida, procura a emergência por palpitações de início súbito há 40 minutos. PA 125 × 80 mmHg, SatO₂ 98%, consciente, orientado e sem sinais de hipoperfusão. O ECG realizado está abaixo.",
      pergunta: "Diante da dúvida diagnóstica entre taquicardia ventricular e taquicardia supraventricular com aberrância, qual das afirmativas abaixo está correta?",
      opcoes: { A: "A adenosina é contraindicada em qualquer taquicardia de QRS largo.", B: "A adenosina pode ser utilizada neste cenário para diferenciar essas duas arritmias.", C: "O verapamil é a medicação de escolha para diferenciar essas duas arritmias.", D: "A estabilidade hemodinâmica permite excluir o diagnóstico de taquicardia ventricular." } },
    { n: 12, ecg: "q12", texto: "Paciente feminina, 34 anos, previamente hígida, procura a emergência por palpitações de início súbito há 30 minutos. PA 120 × 80 mmHg, SatO₂ 98%, consciente, orientada e sem sinais de instabilidade. O ECG realizado está abaixo.",
      pergunta: "Após tentativa de manobra de Valsalva modificada, sem sucesso, você opta pela administração de adenosina. Considerando a apresentação de adenosina de 6 mg/2 mL e a utilização de acesso venoso periférico, qual a prescrição inicial correta?",
      opcoes: { A: "Administrar 2 ampolas diluídas em 100 mL de SF 0,9%, em 10 minutos.", B: "Administrar 2 ampolas em bolus rápido, seguidas de flush de 20 mL de SF 0,9%.", C: "Administrar 1 ampola em bolus rápido, seguida de flush de 20 mL de SF 0,9%.", D: "Administrar 1 ampola por via intravenosa lentamente, em 2 minutos." } },
    { n: 13, ecg: "q13", texto: "Paciente masculino, 28 anos, previamente hígido, procura a emergência por palpitações de início súbito há aproximadamente 1 hora. PA 110 × 75 mmHg, SatO₂ 98%, consciente, orientado e sem sinais de hipoperfusão. O ECG realizado está abaixo.",
      pergunta: "Diante do caso acima, qual das afirmativas está correta?",
      opcoes: { A: "A amiodarona intravenosa é a medicação de escolha neste caso.", B: "O metoprolol intravenoso deve ser utilizado para controle da frequência cardíaca.", C: "A adenosina pode ser utilizada para esclarecer o mecanismo da arritmia.", D: "A amiodarona intravenosa deve ser evitada pelo risco de degeneração para fibrilação ventricular." } },
    { n: 14, texto: "Paciente masculino, 67 anos, com antecedente de infarto agudo do miocárdio, procura a emergência por palpitações há aproximadamente 1 hora. PA 115 × 80 mmHg, SatO₂ 97%, consciente, orientado e sem sinais de hipoperfusão. O ECG evidencia taquicardia ventricular monomórfica sustentada. Você opta pelo tratamento farmacológico com amiodarona intravenosa.",
      pergunta: "Considerando a apresentação de 150 mg/3 mL, qual a prescrição inicial adequada, de acordo com o protocolo do ACLS?",
      opcoes: { A: "Amiodarona 150 mg IV em bolus rápido.", B: "Amiodarona 150 mg diluída em 100 mL de SG 5%, administrada em 10 minutos.", C: "Amiodarona 150 mg IV em bolus rápido, seguida de flush de SF 0,9%.", D: "Amiodarona 900 mg diluída em 100 mL de SG 5%, administrada em 24 horas." } },
    { n: 15, ecg: "q15", texto: "Paciente masculino, 65 anos, hipertenso, procura a emergência por palpitações e cansaço há aproximadamente 5 dias. PA 145 × 85 mmHg, SatO₂ 98% em ar ambiente, ausculta pulmonar sem alterações e extremidades quentes e bem perfundidas. Apresenta ecocardiograma recente com fração de ejeção de 62%. Não faz uso de anticoagulantes. O ECG realizado está abaixo.",
      pergunta: "Considerando o quadro clínico, qual a estratégia inicial mais adequada?",
      opcoes: { A: "Cardioversão elétrica sincronizada imediata para restabelecimento do ritmo sinusal.", B: "Amiodarona intravenosa com objetivo de reversão para ritmo sinusal.", C: "Metoprolol intravenoso para controle da frequência cardíaca.", D: "Deslanosídeo intravenoso para controle da frequência cardíaca." } }
  ],
  // as mensagens do Vitor por faixa (o título é a primeira linha dele) e a mensagem final comum a todos
  faixas: {
    f1: { titulo: "Calma, estamos apenas começando.", texto: [
      "Se você ficou inseguro em algumas questões, não se preocupe.",
      "Durante esta imersão, vou pegar na sua mão e ensinar, passo a passo, como tomar decisões diante das principais taquiarritmias do plantão.",
      "Confie no processo. Estamos apenas no início da nossa jornada."] },
    f2: { titulo: "Você já tem uma base. Vamos construir segurança.", texto: [
      "Seu resultado mostra que você já possui conhecimentos importantes, mas ainda existem pontos que precisam ser aprimorados para que você consiga tomar decisões com mais segurança.",
      "Nos próximos dias, vou ajudá-lo a organizar esse conhecimento e transformá-lo em raciocínio clínico aplicável ao plantão."] },
    f3: { titulo: "Você está no caminho certo!", texto: [
      "Você demonstrou um bom conhecimento sobre taquiarritmias.",
      "Agora, nosso objetivo é preencher as lacunas que ainda existem, aprimorar seu raciocínio e ajudar você a transformar conhecimento em segurança na tomada de decisão.",
      "Tenho certeza de que você ainda encontrará muito valor nos próximos dias."] },
    f4: { titulo: "Excelente resultado! Vamos além?", texto: [
      "Você demonstrou um excelente conhecimento sobre os temas avaliados.",
      "Mas saber responder uma questão e conduzir um paciente real, sob a pressão do plantão, são coisas diferentes.",
      "Durante esta imersão, vamos aprofundar o raciocínio clínico, discutir particularidades das condutas e trabalhar situações que exigem mais do que conhecimento teórico."] }
  },
  final: {
    titulo: "Este é o seu ponto de partida, não o seu ponto de chegada.",
    texto: ["Após nossas três aulas preparatórias, você realizará um novo desafio. Quero que você consiga perceber, na prática, a sua própria evolução.", "Nos vemos nas aulas!"],
    assinatura: "Dr. Vitor Coutinho"
  },
  // textos da tela (Web Designer 2; o conteúdo clínico é todo do Vitor). Abertura de 24/12: a opção 3, escolhida pelo Matheus
  // ("Pode ser a 3. Mas tem que estar escrito desafio 1 da imersão em algum lugar. Quero que fique bem claro, sabe? O passo a
  // passo."). As três opções estão na pasta local 18-lancamento-pago/desafio-1/previa/aberturas.json. O aviso de que não dá para
  // refazer fica na revisão.
  tela: {
    abertura_titulo: "Responda como se fosse o plantão de hoje à noite.",
    abertura_destaque: "o plantão de hoje à noite.",
    abertura_sub: "Este é o Desafio 1 da Imersão, a sua avaliação inicial, sem consulta e sem colega do lado. Depois das três aulas, é com ela que você vai ver o quanto evoluiu com o Dr. Vitor Coutinho.",
    abertura_texto: "",
    // o passo a passo da Imersão: na abertura, a etapa deste desafio em destaque; no resultado, a próxima. A ficha nunca aparece
    // como feita (a página não sabe). Sem link nas etapas.
    passos_titulo: "O passo a passo da Imersão",
    passos: ["Ficha de matrícula", "Desafio 1", "Três aulas na semana do evento", "Desafio final", "Imersão ao vivo, sábado, 30/01"],
    passo_aqui: "Você está aqui",
    passo_proximo: "Próxima etapa",
    passo_feito: "Feito",
    abertura_volta: "Se precisar sair, o desafio continua de onde parou.",
    botao_comecar: "Começar o desafio",
    revisao_titulo: "Revise antes de enviar.",
    revisao_texto: "Toque numa questão para trocar a resposta. Depois de enviar, não dá para refazer.",
    botao_enviar: "Enviar respostas",
    confirma_texto: "Tudo certo? Depois de enviar, as respostas não mudam mais.",
    botao_confirma: "Enviar agora",
    ja_fez: "Você já fez o Desafio 1. Este é o seu resultado.",
    botao_aulas: "Abrir a área de membros"
  },
  // a área de membros (Hotmart), do Agente Hotmart em 23/12; o botão "Abrir a área de membros" do resultado leva para cá (até 25/12 era "Ir para as aulas").
  // Vazio = o botão não aparece.
  area_membros: "https://hotmart.com/PT_BR/club/vitor-coutinho/products/9380249"
};
