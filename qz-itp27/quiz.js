/* Quiz que vende o ingresso da Imersão Taquiarritmias na Prática · as telas.
   Fonte da copy: 18-lancamento-pago/paginas-ingresso/copy/03-quiz.md (v6, 18/12, Copywriter) e quiz/casos.md.
   v6: o quiz começa pelo problema e pela dor; até a revelação no resultado, as 4 decisões aparecem em linguagem simples,
   sem "4 Ds" nem o nome de cada D.
   O motor (app.js) e o mapa (mapa.js) só leem daqui: mudou texto, opção ou caso → mude aqui e suba VERSAO.
   Tipos de tela: escolha · reguas (as 4 réguas dos Ds na mesma tela) · caso · captura.
   `d` num caso = o índice do D que ele testa (0 Detectar, 1 Determinar, 2 Diferenciar, 3 Decidir).
   `galho` = o rótulo exato que entra no mapa depois da resposta (copy v5, "O caminho que se desenha"). */
window.QUIZ = {
  VERSAO: "2026-12-25a",   // 25/12: PA do caso 1 em 78x54 (Vitor no grupo: "pode colocar 78x54"). 2026-12-22b: caso 2 com adenosina; capa B (A/B); tranquilidade depois dos 4 pacientes
  //   // 22/12: casos 1–3 do Vitor (FA a 130 com PA baixa; desfibrilação no 2; sem FC no 3)
  // 21/12: outra profissão segue o quiz, capa do Vitor, sem "travar", resultado enxuto
  nome: "Desafio do Plantonista",
  // o ponto final do caminho: até a transição do resultado ele é "Seu resultado" (a Imersão só aparece lá; sem "travar",
  // pedido do Vitor em 21/12: "o 'travar' me remete automaticamente a 'foi IA que fez'")
  destino: { t: "Imersão", data: "sáb 30/01", longo: "Imersão · sábado, 30/01", neutro: ["Seu", "resultado"] },

  /* os 4 Ds, com a pergunta do Vitor (texto exato da imagem dele, 18/12) */
  ds: [
    { chave: "detectar", nome: "Detectar", conf: "conf_detectar", caso: "caso1",
      regua_t: "Perceber se a arritmia é o problema", regua_cena: "ou a resposta a uma infecção, dor ou sangramento",
      decisao: "A arritmia é a causa?",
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
    // capa proposta pelo Vitor no grupo (21/12, 22:23), palavra por palavra, aprovada pelo Matheus: curiosidade, desafio
    // e segurança, falando também com quem acha que já está preparado. titulo1 vazio: o título é uma frase só
    nome: "Desafio do Plantonista",
    titulo1: "",
    titulo2: "Você está preparado para conduzir uma taquiarritmia no\u00a0plantão?",   // quebra à mão (o título não passa pelo cola)
    destaque: "taquiarritmia no\u00a0plantão?",   // no vermelho de acento, como na imagem do Vitor
    texto: "Teste seus conhecimentos em situações clínicas e receba a resolução comentada de cada caso por\u00a0um\u00a0cardiologista.",
    botao: "Testar meus conhecimentos",
    assinatura: "Dr. Vitor Coutinho · Cardiologista|InCor\u2011USP · 10 anos de experiência médica"   // "|" = quebra de linha
  },

  /* 22/12 · capa B do teste A/B da primeira tela: o texto do Vitor no grupo ("parecido com essa conversa com a enfermeira").
     Metade das visitas vê a A (acima), metade a B; ?capa=a ou ?capa=b força. A variante vai no banco (origem.capa). */
  capa_b: {
    nome: "Desafio do Plantonista",
    titulo: "“Doutor, a frequência está em\u00a0180. O\u00a0que\u00a0eu\u00a0faço?”",
    destaque: "O\u00a0que\u00a0eu\u00a0faço?”",
    texto: "Quatro pacientes vão chegar ao seu plantão. Você terá que interpretar os eletros, avaliar cada situação e decidir como conduzir os casos. Ao final, descubra em quais decisões você demonstrou segurança e quais merecem mais atenção.",
    itens: ["4 casos clínicos", "Eletrocardiogramas para interpretar", "Resolução comentada por um cardiologista"],
    botao: "Iniciar meu plantão",
    assinatura: "Gratuito · Dr. Vitor Coutinho · Cardiologista"
  },

  /* rótulos simples dos 4 galhos até a revelação (copy v6, "O caminho que se desenha") */
  galhos_rotulos: ["É a causa?", "Está instável?", "Qual ritmo?", "Qual conduta?"],

  telas: [
    /* v6: a identificação com a dor vem logo depois da capa e vira o primeiro galho do caminho (chave `dor`) */
    { chave: "dor", tipo: "escolha", titulo: "Quando chega um paciente taquicárdico no seu plantão, o que mais parece com você hoje?", opcoes: [
      { v: "dor_trava", t: "A FC bate 180 no monitor, a enfermeira pergunta “faço o quê?” e eu preciso de um tempo pra pensar", galho: "Um tempo pra pensar" },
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
      // Matheus, 21/12: outra profissão segue o quiz até a oferta ("não vamos não vender"); no banco vai fora_publico = true
      { v: "outra", t: "Outra profissão da saúde", galho: "Profissional da saúde" }
    ] },
    { chave: "seguranca", tipo: "reguas",
      cena: "Paciente taquicárdico na sua frente.",
      titulo: "De 0 a 10, quanta confiança você tem hoje para…",
      texto: "Arraste a barrinha para dar a sua nota.",   // Matheus, 19/12
      botao: "Agora, o primeiro paciente" },
    { chave: "caso1", tipo: "caso", d: 0, ecg: "ecg/qz-c1-fa.svg", ecg_wh: [528, 342], ecg_alt: "Eletro do paciente 1: DII e V1", derivs: "DII · V1",
      fc: "130", pa: "78x54",
      paciente: "Homem, 70 anos, febre de 38,9 °C e tosse há 3 dias. PA 78x54. FC 130.",
      fala: "A enfermeira chama: “FA no monitor e a pressão caindo. Já pego o cardioversor?”",
      titulo: "O que você responde?",
      opcoes: [
        { v: "c1_amiodarona", t: "Amiodarona EV" },
        { v: "c1_metoprolol", t: "Metoprolol EV" },
        { v: "c1_cardioversao", t: "Cardioversão elétrica sincronizada" },
        { v: "c1_causa", t: "Tratar a causa de base", certo: true }
      ],
      gabarito: { nome: "Fibrilação atrial a 130, por causa da infecção", texto: "Irregular e sem onda P: é FA. Mas a 130 a FA raramente derruba a pressão sozinha. Quem derrubou foi o quadro infeccioso: febre e tosse há 3 dias. Chocar sem tratar a causa não vai reverter. A conduta é tratar a causa de base." } },
    { chave: "caso2", tipo: "caso", d: 1, ecg: "ecg/qz-c2.svg", ecg_wh: [528, 312], ecg_alt: "Eletro do paciente 2: DII e V1", derivs: "DII · V1",
      fc: "190", pa: "78x48",
      paciente: "Mulher, 58 anos, palpitação há 40 minutos. PA 78x48, fria, suando, sonolenta. FC 190.",
      fala: "O acesso já está pego e a equipe olha pra você.",
      titulo: "Qual é a sua conduta agora?",
      opcoes: [
        { v: "c2_adenosina", t: "Adenosina EV" },   // Vitor, 22/12: "a principal conduta na taquissupra estável é adenosina"
        { v: "c2_amiodarona", t: "Amiodarona EV" },
        { v: "c2_cardioversao", t: "Cardioversão elétrica sincronizada", certo: true },
        { v: "c2_desfibrilacao", t: "Desfibrilação" }
      ],
      gabarito: { nome: "TPSV a 190, paciente instável", texto: "Pressão baixa, má perfusão, sonolência, com o coração a 190. Instável por causa da arritmia, o caminho é a cardioversão elétrica sincronizada. Adenosina é a primeira escolha na TPSV estável. Aqui ela está instável: não dá pra perder tempo testando droga. Sincronizada porque o choque sai junto com o QRS, longe da onda T, onde ele pode disparar uma fibrilação ventricular. A desfibrilação, sem sincronizar, é para FV e TV sem pulso." } },
    { chave: "caso3", tipo: "caso", d: 2, ecg: "ecg/qz-c3.svg", ecg_wh: [528, 612], ecg_alt: "Eletro do paciente 3: DII, DIII, aVF e V1", derivs: "DII · DIII · aVF · V1",
      fc: "", pa: "132x84",   // sem FC: o Vitor quer que a pessoa conte no eletro (21/12)
      paciente: "Homem, 66 anos, palpitação desde a manhã. PA 132x84, conversando, sem dor.",
      titulo: "Qual é o ritmo?",
      opcoes: [
        { v: "c3_tpsv", t: "Taquicardia paroxística supraventricular (TPSV)" },
        { v: "c3_flutter", t: "Flutter atrial com condução 2:1", certo: true },
        { v: "c3_sinusal", t: "Taquicardia sinusal" },
        { v: "c3_fa", t: "Fibrilação atrial" }
      ],
      gabarito: { nome: "Flutter atrial 2:1", texto: "Regular e estreito. Conta a FC no eletro: entre um QRS e o seguinte cabem 2 quadradões, e 300 ÷ 2 dá 150. Olha DII, DIII, aVF e V1: as ondas em serrote estão ali. O átrio bate a 300 e só passa um estímulo a cada dois. Viu 150 regular e estreito? Olha com calma: é flutter até prova em contrário." } },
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
    /* 22/12 · Vitor: "uma pergunta sobre o quão tranquila a pessoa se sentiria… depois dos 4 pacientes". Texto do Copywriter, sem
       rótulo em cima do título (o Matheus vetou rótulo pequeno em cima de título) */
    { chave: "tranquilidade", tipo: "tranquilidade",
      titulo: "Se esses 4 pacientes chegassem no seu próximo plantão, qual seria a sua tranquilidade de 0 a 10?",
      texto: "Arraste a barrinha para dar a sua nota.", rotulo: "Sua tranquilidade", galho: "Tranquilidade", botao: "Continuar" },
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
      texto: "Na próxima tela: como você se saiu em cada decisão e a resolução comentada dos 4 casos.",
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
    tudo: { nome: "Tudo chega ao mesmo tempo", texto: "Hoje o eletro, a pressão, a droga e o choque chegam juntos na sua cabeça, e a decisão demora. Isso é falta de ordem. Os 4 Ds são essa ordem, e quem está assim é quem mais ganha seguindo ela." }
  },

  /* por onde começar: o primeiro D (1 → 4) em Ponto cego ou A preparar; se não houver, o primeiro em Sabe mais */
  comeco: [
    { t: "Comece pelo 1º D: Detectar.", p: "Antes de pensar em droga ou choque, a pergunta é se a arritmia é o problema ou a resposta a uma infecção, dor ou sangramento." },
    { t: "Comece pelo 2º D: Determinar.", p: "Quando a arritmia está deixando o paciente instável, a conduta é sempre a mesma: cardioversão elétrica." },
    { t: "Comece pelo 3º D: Diferenciar.", p: "Com o paciente estável, você precisa saber qual é a arritmia. É aqui que o flutter a 150 passa batido." },
    { t: "Comece pelo 4º D: Decidir.", p: "Tem taquiarritmia em que a droga que parece servir pra tudo pode piorar o paciente." }
  ],
  comeco_firme: { t: "Você está firme nos quatro.", p: "O que falta agora é velocidade, com o caso na tela e o tempo correndo." },

  /* topo do resultado: o problema (ainda sem o nome dos Ds) */
  resultado_titulo: "{nome}, veja como você se saiu no desafio.",
  resultado_titulo_firme: "{nome}, a sua conduta passou pelas 4 decisões.",
  voce_disse: {
    dor_trava: "Você disse que, quando a FC bate 180 e a enfermeira pergunta “faço o quê?”, precisa de um tempo pra pensar.",
    dor_droga_choque: "Você disse que fica entre a droga e o choque.",
    dor_foto_grupo: "Você disse que manda foto do eletro no grupo antes de decidir.",
    dor_confirmar: "Você disse que resolve, mas precisa de alguém do lado pra confirmar.",
    dor_sem_apoio: "Você disse que ainda não pegou esse paciente sem ninguém do lado.",
    dor_de_primeira: "Você disse que sabe a conduta de primeira."
  },
  olha: "Veja decisão por decisão:",
  olha_primeira: "Veja se ela se sustentou, decisão por decisão:",
  /* a revelação: o método como solução */
  revela: {
    titulo: "Essas 4 decisões, sempre nesta ordem, são o Método dos 4 Ds.",
    texto: "É a ordem que eu sigo em todo paciente taquicárdico. A medicação só entra na última.",
    perfil: "O seu perfil: {perfil}"
  },

  /* a sua evolução até a Imersão: uma etapa por degrau; `linhas` = uma linha por frente a preparar */
  evolucao: {
    titulo: "A sua evolução até a Imersão.",
    sub: "Daqui até sábado, as suas frentes a preparar ficam assim.",
    // uma etapa por momento; cada item é um banner da área de membros (quiz/banners/, os mesmos das páginas e da Hotmart),
    // com a data, o nome e uma linha (nunca a mesma frase do banner: Matheus, 22/12). `d` = as frentes (0–3) que a aula prepara.
    etapas: [
      { n: 1, quando: "Assim que se inscrever", itens: [
        { b: "boas", qd: "De imediato", nome: "Aula de boas-vindas", um: "O caminho até sábado, passo a passo." },
        { b: "referencia", qd: "De imediato", nome: "Aula bônus · Como se tornar a referência no plantão", um: "Pare de depender de alguém do lado." },
        { b: "desafio1", qd: "De imediato", nome: "Desafio 1", um: "Descubra de onde você parte." },
        { b: "grupo", qd: "De imediato", nome: "Grupo VIP", um: "Cada aula liberada e o link do sábado chegam direto no seu celular." }
      ] },
      { n: 2, quando: "Segunda a quarta · uma aula por dia", itens: [
        { b: "aula1", qd: "Seg, 25/01", nome: "Aula 1 · Como identificar as taquiarritmias no ECG", um: "Do traçado ao nome do ritmo.", d: [0, 2] },
        { b: "aula2", qd: "Ter, 26/01", nome: "Aula 2 · Quando e como realizar a cardioversão elétrica", um: "Quando o choque vem antes da droga.", d: [1, 3] },
        { b: "aula3", qd: "Qua, 27/01", nome: "Aula 3 · Como prescrever antiarrítmicos no plantão", um: "Qual droga, como prescrever e quando ela não pode.", d: [3] }
      ] },
      { n: 3, quando: "Quinta · Desafio final", itens: [
        { b: "desafio2", qd: "Qui, 28/01", nome: "Desafio final", um: "Compare com o Desafio\u00a01 e veja o quanto você evoluiu." }
      ] },
      { n: 4, quando: "Sábado, 30/01 · o\u00a0grande\u00a0dia", vivo: true, itens: [
        { b: "aovivo", qd: "Sáb, 30/01 · 9h às 13h", nome: "Imersão Taquiarritmias na Prática", um: "O sábado em que você domina as taquiarritmias e vira o\u00a0médico que o plantão chama." }
      ] }
    ],
    fecho: "Você chega na Imersão com {frentes} bem mais {preparada}. E no sábado coloca tudo em prática comigo.",
    fecho_firme: "Você chega na Imersão com os 4 Ds afiados. E no sábado coloca tudo em prática comigo.",
    erro: "Se errar no sábado, ótimo: ali não tem ninguém na maca."
  },

  /* 22/12 · placar no topo do resultado (mockup do Vitor: "Lucas, você acertou 2 casos"): os acertos e a tranquilidade, e uma frase
     que cruza as duas. Antes da revelação, então sem o nome dos Ds. Texto do Copywriter, sem gênero (22/12) */
  placar: {
    acertos: "Você acertou {A} de 4 pacientes.",
    tranq: "Tranquilidade: {T}/10",
    cruza: {
      alta_baixo: "Você daria {T} de tranquilidade, mas a conduta escapou {onde}.",
      alta_alto: "A sua tranquilidade tem base: {A} de 4 condutas certas.",
      baixa_alto: "Você sabe mais do que acha: {A} de 4 condutas certas.",
      baixa_baixo: "A sua nota tem motivo, e dá pra resolver: veja abaixo por onde começar."
    }
  },

  casos_titulo: "Os 4 casos, com a resposta.",

  /* a transição (6.1): só aqui a Imersão aparece pela primeira vez; o ponto final do mapa vira "Imersão · sáb 30/01",
     vem o primeiro botão de ingresso e a barra fixa passa a aparecer */
  transicao: {
    titulo: "Esses 4 pacientes foram o seu ponto de partida.",
    texto: "Pra fechar essas frentes, eu montei a <b>Imersão Taquiarritmias na Prática</b>: uma jornada que começa de imediato e termina no grande dia, um sábado ao vivo comigo em que você vira o\u00a0médico que o plantão chama."
  },
  quando: "Sábado, 30 de janeiro · 9h às 13h (horário de Brasília) · ao vivo e online",
  /* o que vem com o ingresso: os itens do bilhete da página aberta (copy/01, aprovada) */
  leva: [
    "O grande dia: a Imersão ao vivo comigo",
    "Aula de boas-vindas e a aula bônus <b>Como se tornar a referência no plantão</b>",
    "Desafio&nbsp;1 e o grupo VIP",
    "3 aulas na semana do evento, o Desafio&nbsp;final e a preparação"
  ],
  preco_apoio: "Menos do que duas horas de plantão.",
  preco_sobe: "Conforme os ingressos vão saindo, o lote vira e o preço sobe.",
  garantia_t: "7 dias de garantia.",
  garantia: "Assiste ao que já está liberado, entra no grupo VIP e sente como é. Se não for pra você, é só pedir que eu devolvo todo o seu dinheiro.",
  perguntas: [
    ["E se eu tenho dificuldade com ECG?", "Vem do mesmo jeito. A Aula 1 da semana do evento é pra isso, e no sábado eu vou do traçado até a conduta."],
    ["E se eu tiver plantão no sábado?", "Se der, troca. São 4 horas, das 9h às 13h, e a Imersão foi feita pra ser vivida ao vivo: você manda a conduta e eu respondo na hora."],
    ["Como recebo o acesso?", "Assim que o pagamento é aprovado, o acesso chega no e‑mail e no WhatsApp que você colocou no checkout."],
    ["Não sou médico, posso?", "Pode. Estudantes de medicina e outros profissionais da saúde também participam."]
  ],

  fora: {
    titulo: "Obrigado pelo interesse.",
    texto: "Este teste foi feito para médicos e estudantes de medicina, porque o foco é a decisão de conduta que cabe ao médico na hora: a droga, a indicação e a execução da cardioversão.",
    texto2: "Se quiser aprender eletro com o Dr. Vitor, ele publica casos toda semana no Instagram.",
    link: { t: "@vitorcoutinhoandrade", href: "https://www.instagram.com/vitorcoutinhoandrade/" }
  }
};
