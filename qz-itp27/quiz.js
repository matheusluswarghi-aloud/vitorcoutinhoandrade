/* Quiz que vende o ingresso da Imersão Taquiarritmias na Prática · as telas.
   Fonte da copy: 18-lancamento-pago/paginas-ingresso/copy/03-quiz.md (v6, 18/12, Copywriter) e quiz/casos.md.
   v6: o quiz começa pelo problema e pela dor; até a revelação no resultado, as 4 decisões aparecem em linguagem simples,
   sem "4 Ds" nem o nome de cada D.
   O motor (app.js) e o mapa (mapa.js) só leem daqui: mudou texto, opção ou caso → mude aqui e suba VERSAO.
   Tipos de tela: escolha · reguas (as 4 réguas dos Ds na mesma tela) · caso · captura.
   `d` num caso = o índice do D que ele testa (0 Detectar, 1 Determinar, 2 Diferenciar, 3 Decidir).
   `galho` = o rótulo exato que entra no mapa depois da resposta (copy v5, "O caminho que se desenha"). */
window.QUIZ = {
  VERSAO: "2026-12-19a",   // 19/12: as réguas começam em 5 (sem mexer, vale 5)
  nome: "Onde você trava na taquiarritmia?",
  // o ponto final do caminho: até a transição do resultado ele é "Onde você trava" (copy 6.1: a Imersão só aparece lá)
  destino: { t: "Imersão", data: "sáb 30/01", longo: "Imersão · sábado, 30/01", neutro: ["Onde você", "trava"] },

  /* os 4 Ds, com a pergunta do Vitor (texto exato da imagem dele, 18/12) */
  ds: [
    { chave: "detectar", nome: "Detectar", conf: "conf_detectar", caso: "caso1",
      regua_t: "Perceber se é arritmia de verdade", regua_cena: "ou uma taquicardia respondendo a febre, dor ou sangramento",
      decisao: "É arritmia de verdade?",
      pergunta: "É uma taquiarritmia ou uma resposta fisiológica a outra condição?",
      cena: "FC de 130 com febre, dor ou sangramento: é arritmia ou é o corpo respondendo?" },
    { chave: "determinar", nome: "Determinar", conf: "conf_determinar", caso: "caso2",
      regua_t: "Ver se o paciente está instável", regua_cena: "por causa da arritmia: pressão caindo, frio, sonolento",
      decisao: "O paciente está instável?",
      pergunta: "Existe instabilidade relacionada à arritmia?",
      cena: "Pressão caindo, paciente frio e sonolento: é a arritmia que está fazendo isso?" },
    { chave: "diferenciar", nome: "Diferenciar", conf: "conf_diferenciar", caso: "caso3",
      regua_t: "Reconhecer o ritmo", regua_cena: "no eletro: QRS estreito ou largo, regular ou irregular, com onda P ou sem",
      decisao: "Qual é o ritmo?",
      pergunta: "Qual taquiarritmia estamos enfrentando?",
      cena: "QRS estreito ou largo, regular ou irregular, com onda P ou sem." },
    { chave: "decidir", nome: "Decidir", conf: "conf_decidir", caso: "caso4",
      regua_t: "Escolher a conduta: droga ou choque", regua_cena: "qual droga, como prescrever, ou a hora de cardioverter",
      decisao: "Qual é a conduta?",
      pergunta: "Qual estratégia terapêutica é apropriada para esse paciente?",
      cena: "Qual droga, como prescrever, ou a hora de cardioverter." }
  ],

  capa: {
    nome: "Onde você trava na taquiarritmia?",
    // headline e sub-headline escolhidas pelo Matheus em 18/12 (opção 1 de 3); titulo1 vazio: o título é uma frase só
    titulo1: "",
    titulo2: "Descubra antes que o\u00a0próximo paciente taquicárdico\u00a0chegue.",   // quebra à mão (o título não passa pelo cola)
    destaque: "paciente taquicárdico",   // no vermelho de acento, como os destaques do H1 da página aberta (Matheus, 19/12)
    // sub escolhida pelo Matheus (18/12, à noite): a opção 2 do Copywriter com o acréscimo dele, palavra por palavra;
    // "por um cardiologista." fica colado para não sobrar palavra sozinha na última linha
    texto: "Veja em que decisão a sua conduta trava e receba a resposta comentada de cada caso por\u00a0um\u00a0cardiologista.",
    botao: "Ver onde eu travo",
    assinatura: "Dr. Vitor Coutinho · cardiologista · InCor (USP) · 10 anos de emergência"
  },

  /* rótulos simples dos 4 galhos até a revelação (copy v6, "O caminho que se desenha") */
  galhos_rotulos: ["É arritmia?", "Está instável?", "Qual ritmo?", "Qual conduta?"],

  telas: [
    /* v6: a identificação com a dor vem logo depois da capa e vira o primeiro galho do caminho (chave `dor`) */
    { chave: "dor", tipo: "escolha", titulo: "Quando chega um paciente taquicárdico no seu plantão, o que mais parece com você hoje?", opcoes: [
      { v: "dor_trava", t: "A FC bate 180 no monitor, a enfermeira pergunta “faço o quê?” e eu preciso de um tempo pra pensar", galho: "Trava com a FC em 180" },
      { v: "dor_droga_choque", t: "Fico entre a droga e o choque, sem saber o que vem primeiro", galho: "Droga ou choque?" },
      { v: "dor_foto_grupo", t: "Tiro foto do eletro e mando no grupo antes de decidir", galho: "Foto no grupo" },
      { v: "dor_confirmar", t: "Resolvo, mas preciso de alguém do lado pra confirmar", galho: "Precisa de confirmação" },
      { v: "dor_sem_apoio", t: "Ainda não peguei esse paciente sem ninguém do lado", galho: "Ainda com apoio" },
      { v: "dor_de_primeira", t: "Sei a conduta de primeira", galho: "Conduta de primeira" }
    ] },
    { chave: "profissao", tipo: "escolha", titulo: "Antes de começar: você é…", opcoes: [
      { v: "medico_mais2", t: "Médico formado há mais de 2 anos", galho: "Médico há mais de 2 anos" },
      { v: "medico_menos2", t: "Médico formado há menos de 2 anos", galho: "Médico há menos de 2 anos" },
      { v: "residente", t: "Residente", galho: "Residente" },
      { v: "estudante", t: "Estudante de medicina", galho: "Estudante de medicina" },
      { v: "outra", t: "Outra profissão da saúde", fora: true }
    ] },
    { chave: "seguranca", tipo: "reguas",
      cena: "Paciente taquicárdico na sua frente.",
      titulo: "De 0 a 10, quanta confiança você tem hoje para…",
      texto: "Arraste a barrinha para dar a sua nota.",   // Matheus, 19/12
      botao: "Agora, o primeiro paciente" },
    { chave: "caso1", tipo: "caso", d: 0, ecg: "ecg/qz-c1.svg", ecg_wh: [528, 342], ecg_alt: "Eletro do paciente 1: DII e V1", derivs: "DII · V1",
      fc: "118", pa: "112x70",
      paciente: "Homem, 70 anos, febre de 38,9 °C e tosse há 3 dias. PA 112x70, conversando. FC 118.",
      fala: "A enfermeira chama: “Taquicardia no monitor. Já faço a amiodarona?”",
      titulo: "O que você responde?",
      opcoes: [
        { v: "c1_amiodarona", t: "Amiodarona EV" },
        { v: "c1_metoprolol", t: "Metoprolol EV" },
        { v: "c1_causa", t: "Nenhum antiarrítmico: trata a causa", certo: true },
        { v: "c1_cardioversao", t: "Cardioversão elétrica" }
      ],
      gabarito: { nome: "Taquicardia sinusal", texto: "Tem onda P antes de cada QRS, e o paciente tem febre e tosse: o quadro é infeccioso. O coração está respondendo à doença. Antiarrítmico aqui não resolve: trata a causa." } },
    { chave: "caso2", tipo: "caso", d: 1, ecg: "ecg/qz-c2.svg", ecg_wh: [528, 312], ecg_alt: "Eletro do paciente 2: DII e V1", derivs: "DII · V1",
      fc: "190", pa: "78x48",
      paciente: "Mulher, 58 anos, palpitação há 40 minutos. PA 78x48, fria, suando, sonolenta. FC 190.",
      fala: "O acesso já está pego e a equipe olha pra você.",
      titulo: "Qual é a sua conduta agora?",
      opcoes: [
        { v: "c2_amiodarona", t: "Amiodarona EV" },
        { v: "c2_metoprolol", t: "Metoprolol EV" },
        { v: "c2_cardioversao", t: "Cardioversão elétrica sincronizada", certo: true },
        { v: "c2_esperar", t: "Esperar o cardiologista avaliar o eletro" }
      ],
      gabarito: { nome: "TPSV a 190, paciente instável", texto: "Pressão baixa, má perfusão, sonolência, com o coração a 190. Instável por causa da arritmia, o caminho é a cardioversão elétrica sincronizada. Não dá pra perder tempo testando droga nem esperando." } },
    { chave: "caso3", tipo: "caso", d: 2, ecg: "ecg/qz-c3.svg", ecg_wh: [528, 612], ecg_alt: "Eletro do paciente 3: DII, DIII, aVF e V1", derivs: "DII · DIII · aVF · V1",
      fc: "150", pa: "132x84",
      paciente: "Homem, 66 anos, palpitação desde a manhã. PA 132x84, conversando, sem dor. FC 150.",
      titulo: "Qual é o ritmo?",
      opcoes: [
        { v: "c3_tpsv", t: "Taquicardia paroxística supraventricular (TPSV)" },
        { v: "c3_flutter", t: "Flutter atrial com condução 2:1", certo: true },
        { v: "c3_sinusal", t: "Taquicardia sinusal" },
        { v: "c3_fa", t: "Fibrilação atrial" }
      ],
      gabarito: { nome: "Flutter atrial 2:1", texto: "Regular, estreito e a 150. Olha DII, DIII, aVF e V1: as ondas em serrote estão ali. O átrio bate a 300 e só passa um estímulo a cada dois. Viu 150 regular e estreito? Olha com calma: é flutter até prova em contrário." } },
    { chave: "caso4", tipo: "caso", d: 3, ecg: "ecg/qz-c4.svg", ecg_wh: [528, 312], ecg_alt: "Eletro do paciente 4: DII e V1", derivs: "DII · V1",
      fc: "~220", pa: "124x80",
      paciente: "Homem, 41 anos, palpitação súbita há 1 hora. Consciente, conversando, PA 124x80. FC em torno de 220.",
      titulo: "Qual é a sua conduta?",
      opcoes: [
        { v: "c4_amiodarona", t: "Amiodarona EV" },
        { v: "c4_metoprolol", t: "Metoprolol EV" },
        { v: "c4_adenosina", t: "Adenosina EV" },
        { v: "c4_cardioversao", t: "Cardioversão elétrica sincronizada", certo: true }
      ],
      gabarito: { nome: "Fibrilação atrial pré-excitada (Wolff-Parkinson-White)", texto: "Irregular, largo e muito rápido. Amiodarona, adenosina e metoprolol bloqueiam o nó AV, o estímulo desce só pela via acessória e a frequência dispara, com risco de virar fibrilação ventricular. A conduta é cardioversão elétrica, mesmo com o paciente estável." } },
    { chave: "plantao", tipo: "escolha", titulo: "Última pergunta: onde você dá plantão hoje?", opcoes: [
      { v: "upa_ps", t: "UPA ou pronto-socorro", galho: "UPA ou PS" },
      { v: "uti", t: "UTI", galho: "UTI" },
      { v: "samu", t: "SAMU ou pré-hospitalar", galho: "SAMU" },
      { v: "enfermaria", t: "Enfermaria ou outro setor do hospital", galho: "Enfermaria" },
      { v: "ambulatorio", t: "Consultório ou ambulatório", galho: "Consultório" },
      { v: "nao_da", t: "Ainda não dou plantão", galho: "Ainda sem plantão" }
    ] },
    { chave: "captura", tipo: "captura", titulo: "Seu resultado está pronto.",
      galho: "Seu resultado está pronto",
      texto: "Na próxima tela: onde a sua conduta trava, o que fazer com isso e a resposta comentada de cada um dos 4 casos.",
      email_obrigatorio: false,
      botao: "Ver meu resultado",
      aviso: "Ao continuar, você aceita receber mensagens do Dr. Vitor Coutinho no WhatsApp e no e‑mail. Você pode pedir para sair a qualquer momento. Seus dados não são repassados a ninguém." }
  ],

  /* status de cada D: nota alta = 6 ou mais (copy v5, "Como calcular") */
  status: {
    firme: "Firme",
    ponto_cego: "Ponto cego",
    sabe_mais: "Sabe mais do que acha",
    a_preparar: "A preparar"
  },
  rotulo_caso: "paciente {n} respondido",

  /* perfil (copy v5.1, 18/12): sai pelos casos errados e, sem erro, pela nota; as frentes a preparar seguem valendo para
     o mapa e para a evolução */
  perfis: {
    lugar: { nome: "Os 4 Ds no lugar", texto: "Você confia nas quatro perguntas e a sua conduta confirmou. O próximo passo é velocidade: o caso aparece, o tempo corre e a conduta sai, inclusive nos casos que fazem até médico experiente parar pra pensar." },
    melhor: { nome: "Você decide melhor do que acha", texto: "Você acertou os 4 pacientes, mas a sua nota não acompanhou. A conduta já está aí. Falta a segurança de falar em voz alta, na frente da equipe, sem precisar de alguém do lado pra confirmar. O próximo passo é treinar cada frente até a nota bater com o que você já sabe." },
    uma: { nome: "Uma conduta a acertar", texto: "Em três dos quatro pacientes a sua conduta saiu certa. Em um, ainda pega, e é o tipo de buraco que só aparece com o paciente na frente, e dá pra fechar antes que ele apareça de verdade." },
    duas: { nome: "Duas condutas a acertar", texto: "Metade dos pacientes você conduziu certo. Nos outros dois, a conduta ainda não saiu de primeira. Treinando essas duas frentes, uma de cada vez, as quatro entram em ordem." },
    tudo: { nome: "Tudo chega ao mesmo tempo", texto: "Hoje o eletro, a pressão, a droga e o choque chegam juntos na sua cabeça, e a decisão trava. Isso é falta de ordem. Os 4 Ds são essa ordem, e quem está assim é quem mais ganha seguindo ela." }
  },

  /* por onde começar: o primeiro D (1 → 4) em Ponto cego ou A preparar; se não houver, o primeiro em Sabe mais */
  comeco: [
    { t: "Comece pelo 1º D: Detectar.", p: "Antes de pensar em droga, a pergunta é se aquilo é arritmia ou uma taquicardia sinusal respondendo a febre, dor ou sangramento. Quem pula esse passo trata o número do monitor e não o paciente." },
    { t: "Comece pelo 2º D: Determinar.", p: "Quando a arritmia está deixando o paciente instável, a conduta é sempre a mesma: cardioversão elétrica. Não dá pra atrasar o choque testando droga. É o passo que mais pesa quando a sala inteira está olhando pra você." },
    { t: "Comece pelo 3º D: Diferenciar.", p: "Com o paciente estável, você precisa saber qual é a arritmia: QRS estreito ou largo, regular ou irregular, tem onda P ou não tem. É aqui que o flutter a 150 passa batido." },
    { t: "Comece pelo 4º D: Decidir.", p: "Você chega no ritmo, mas a conduta ainda pega. E tem taquiarritmia em que a droga que parece servir pra tudo pode piorar o paciente." }
  ],
  comeco_firme: { t: "Você está firme nos quatro.", p: "Você passou pelos quatro Ds sem tropeçar e confia em cada um. O que falta agora é velocidade, com o caso na tela e o tempo correndo." },

  /* topo do resultado: o problema (ainda sem o nome dos Ds) */
  resultado_titulo: "{nome}, é aqui que a sua conduta trava.",
  resultado_titulo_firme: "{nome}, a sua conduta passou pelas 4 decisões.",
  voce_disse: {
    dor_trava: "Você disse que, quando a FC bate 180 e a enfermeira pergunta “faço o quê?”, precisa de um tempo pra pensar.",
    dor_droga_choque: "Você disse que fica entre a droga e o choque.",
    dor_foto_grupo: "Você disse que manda foto do eletro no grupo antes de decidir.",
    dor_confirmar: "Você disse que resolve, mas precisa de alguém do lado pra confirmar.",
    dor_sem_apoio: "Você disse que ainda não pegou esse paciente sem ninguém do lado.",
    dor_de_primeira: "Você disse que sabe a conduta de primeira."
  },
  olha: "Olha onde isso acontece, decisão por decisão:",
  olha_primeira: "Olha se ela se sustenta, decisão por decisão:",
  /* a revelação: o método como solução */
  revela: {
    titulo: "Essas 4 decisões, sempre nesta ordem, são o Método dos 4 Ds.",
    texto: "É a ordem que eu sigo em todo paciente taquicárdico. A medicação só entra na última. Quem começa pela droga se enrola. Quem segue a ordem chega na conduta sem precisar de alguém do lado pra confirmar.",
    perfil: "O seu perfil: {perfil}"
  },

  /* a sua evolução até a Imersão: uma etapa por degrau; `linhas` = uma linha por frente a preparar */
  evolucao: {
    titulo: "A sua evolução até a Imersão.",
    sub: "Daqui até sábado, as suas frentes a preparar ficam assim.",
    etapas: [
      { n: 1, quando: "Assim que se inscrever", telas: ["tela-boas", "tela-bonus", "tela-des1", "tela-grupo"],
        texto: "Aula de boas-vindas, aula bônus <b>Como se tornar a referência no plantão</b>, Desafio&nbsp;1 e grupo VIP.",
        todas: "Em cada frente a preparar: o Desafio 1 mostra de onde você parte, e a aula da referência no plantão começa a tirar a necessidade de alguém do lado pra confirmar a sua conduta." },
      { n: 2, quando: "Segunda a quarta · uma aula por dia", telas: ["tela-aula1", "tela-aula2", "tela-aula3"],
        texto: "Aula 1 · Como identificar as taquiarritmias no ECG. Aula 2 · Quando e como realizar a cardioversão elétrica. Aula 3 · Como prescrever antiarrítmicos no plantão.",
        por_d: [
          "na Aula 1, você aprende a separar no eletro a taquicardia sinusal da taquiarritmia de verdade.",
          "na Aula 2, você aprende quando a instabilidade pede cardioversão e como fazer.",
          "na Aula 1, QRS estreito ou largo, regular ou irregular, com onda P ou sem, até nomear o ritmo.",
          "na Aula 3, qual antiarrítmico, como prescrever e quando ele não pode. Na Aula 2, quando a decisão é cardioverter."
        ],
        aulas_d: [[0], [1], [0], [2, 1]] },
      { n: 3, quando: "Quinta · Desafio 2", telas: ["tela-des2"],
        texto: "Você refaz o teste e compara com o Desafio 1.",
        // 18/12, Gerente: sem "em número" (não está confirmado que o Desafio 2 dá nota) e sem "desde a compra"
        // (Matheus: nada do argumento "na hora da compra", memória sem-argumento-na-compra)
        todas: "Você vê o quanto andou, e as suas frentes a preparar chegam no sábado com uma semana de treino." },
      { n: 4, quando: "Sábado, 30/01 · a Imersão, ao vivo comigo", telas: ["tela-sala"], vivo: true,
        texto: "Das 9h às 13h, online. Eu coloco o paciente na tela, com o eletro, e você me manda a sua conduta antes de eu mostrar a minha. Fibrilação atrial, taquicardia supraventricular, flutter, taquicardia ventricular: caso atrás de caso, pelos 4 Ds, até a droga e a cardioversão.",
        todas: "Detectar, Determinar, Diferenciar e Decidir: as quatro perguntas, na ordem, em todo paciente." }
    ],
    fecho: "Você chega na Imersão com {frentes} bem mais {preparada}. E no sábado coloca tudo em prática comigo.",
    fecho_firme: "Você chega na Imersão com os 4 Ds afiados. E no sábado coloca tudo em prática comigo.",
    erro: "Se errar no sábado, ótimo: ali não tem ninguém na maca."
  },

  casos_titulo: "Os 4 casos, com a resposta.",

  /* a transição (6.1): só aqui a Imersão aparece pela primeira vez; o ponto final do mapa vira "Imersão · sáb 30/01",
     vem o primeiro botão de ingresso e a barra fixa passa a aparecer */
  transicao: {
    titulo: "Esses 4 pacientes foram o seu ponto de partida.",
    texto: "Pra fechar essas frentes, eu montei a <b>Imersão Taquiarritmias na Prática</b>: uma jornada que começa de imediato e termina num sábado ao vivo comigo. Você aprende qual droga usar, como prescrever e quando cardioverter, do eletro à decisão, pra saber a conduta no próximo paciente taquicárdico do seu plantão."
  },
  quando: "Sábado, 30 de janeiro · 9h às 13h (horário de Brasília) · ao vivo e online",
  /* o que vem com o ingresso: os itens do bilhete da página aberta (copy/01, aprovada) */
  leva: [
    "O dia ao vivo comigo, com os casos na tela",
    "Aula de boas-vindas e a aula bônus <b>Como se tornar a referência no plantão</b>",
    "Desafio&nbsp;1 e o grupo VIP",
    "3 aulas na semana do evento, o Desafio&nbsp;2 e a preparação"
  ],
  preco_apoio: "Menos do que duas horas de plantão.",
  preco_sobe: "Conforme os ingressos vão saindo, o lote vira e o preço sobe.",
  garantia_t: "7 dias de garantia.",
  garantia: "Assiste ao que já está liberado, entra no grupo VIP e sente como é. Se não for pra você, é só pedir que eu devolvo todo o seu dinheiro.",
  perguntas: [
    ["E se eu tenho dificuldade com ECG?", "Vem do mesmo jeito. A Aula 1 da semana do evento é pra isso, e no sábado eu vou do traçado até a conduta."],
    ["E se eu tiver plantão no sábado?", "Se der, troca. São 4 horas, das 9h às 13h, e a Imersão foi feita pra ser vivida ao vivo: você manda a conduta e eu respondo na hora."],
    ["Como recebo o acesso?", "Assim que o pagamento é aprovado, o acesso chega no e‑mail e no WhatsApp que você colocou no checkout."],
    ["Sou estudante, posso?", "Pode. É para médicos e estudantes de medicina."]
  ],

  fora: {
    titulo: "Obrigado pelo interesse.",
    texto: "Este teste foi feito para médicos e estudantes de medicina, porque o foco é a decisão de conduta que cabe ao médico na hora: a droga, a indicação e a execução da cardioversão.",
    texto2: "Se quiser aprender eletro com o Dr. Vitor, ele publica casos toda semana no Instagram.",
    link: { t: "@vitorcoutinhoandrade", href: "https://www.instagram.com/vitorcoutinhoandrade/" }
  }
};
