/* Quiz que vende o ingresso da Imersão Taquiarritmias na Prática · as telas.
   Fonte da copy: 18-lancamento-pago/paginas-ingresso/copy/03-quiz.md (v3, Copywriter, revisada) e quiz/casos.md.
   O motor (app.js) só lê daqui: mudou texto, opção ou caso → mude aqui e suba VERSAO.
   Tipos de tela: escolha · reguas (várias réguas de 0 a 10 na mesma tela) · caso · captura.
   `d` num caso = o D que ele testa; o primeiro caso errado, na ordem dos Ds, é onde a pessoa trava. */
window.QUIZ = {
  VERSAO: "2026-12-16b",
  nome: "Onde você trava na taquiarritmia",
  capa: {
    titulo: "Taquicardia no monitor. Qual é o seu primeiro passo?",
    texto: "4 pacientes, um eletro cada. Em 3 minutos você descobre em que passo da conduta trava e se a sua segurança bate com as suas decisões.",
    botao: "Começar",
    assinatura: "Dr. Vitor Coutinho · cardiologista · InCor (USP) · 10 anos de emergência"
  },
  telas: [
    { chave: "profissao", tipo: "escolha", titulo: "Antes de começar: você é…", opcoes: [
      { v: "medico_mais2", t: "Médico formado há mais de 2 anos" },
      { v: "medico_menos2", t: "Médico formado há menos de 2 anos" },
      { v: "residente", t: "Residente" },
      { v: "estudante", t: "Estudante de medicina" },
      { v: "outra", t: "Outra profissão da saúde", fora: true }
    ] },
    { chave: "seguranca", tipo: "reguas", titulo: "De 0 a 10, quanta segurança você tem hoje para…",
      texto: "Toque na régua. Ninguém vê essa nota além de você.", botao: "Ver o primeiro paciente",
      reguas: [
        { chave: "conf_detectar", t: "Separar taquiarritmia de taquicardia sinusal por febre, dor ou sangramento" },
        { chave: "conf_determinar", t: "Saber se o paciente está instável por causa da arritmia" },
        { chave: "conf_diferenciar", t: "Reconhecer qual é a arritmia no eletro" },
        { chave: "conf_decidir", t: "Escolher a conduta: a droga certa, ou a hora de cardioverter" }
      ] },
    { chave: "caso1", tipo: "caso", d: "Detectar", ecg: "ecg/qz-c1.svg", ecg_alt: "Eletro do paciente 1: DII e V1",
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
    { chave: "caso2", tipo: "caso", d: "Determinar", ecg: "ecg/qz-c2.svg", ecg_alt: "Eletro do paciente 2: DII e V1",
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
    { chave: "caso3", tipo: "caso", d: "Diferenciar", ecg: "ecg/qz-c3.svg", ecg_alt: "Eletro do paciente 3: DII, DIII, aVF e V1",
      paciente: "Homem, 66 anos, palpitação desde a manhã. PA 132x84, conversando, sem dor. FC 150.",
      titulo: "Qual é o ritmo?",
      opcoes: [
        { v: "c3_tpsv", t: "Taquicardia paroxística supraventricular (TPSV)" },
        { v: "c3_flutter", t: "Flutter atrial com condução 2:1", certo: true },
        { v: "c3_sinusal", t: "Taquicardia sinusal" },
        { v: "c3_fa", t: "Fibrilação atrial" }
      ],
      gabarito: { nome: "Flutter atrial 2:1", texto: "Regular, estreito e a 150. Olha DII, DIII, aVF e V1: as ondas em serrote estão ali. O átrio bate a 300 e só passa um estímulo a cada dois. Viu 150 regular e estreito? Olha com calma: é flutter até prova em contrário." } },
    { chave: "caso4", tipo: "caso", d: "Decidir", ecg: "ecg/qz-c4.svg", ecg_alt: "Eletro do paciente 4: DII e V1",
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
      { v: "upa_ps", t: "UPA ou pronto-socorro" },
      { v: "uti", t: "UTI" },
      { v: "samu", t: "SAMU ou pré-hospitalar" },
      { v: "enfermaria", t: "Enfermaria ou outro setor do hospital" },
      { v: "ambulatorio", t: "Consultório ou ambulatório" },
      { v: "nao_da", t: "Ainda não dou plantão" }
    ] },
    { chave: "captura", tipo: "captura", titulo: "Seu resultado está pronto.",
      texto: "Na próxima tela: o seu perfil, o passo em que você trava e a resposta comentada de cada um dos 4 casos.",
      email_obrigatorio: false,
      botao: "Ver meu resultado",
      aviso: "Ao continuar, você aceita receber mensagens do Dr. Vitor Coutinho no WhatsApp e no e-mail sobre a Imersão Taquiarritmias na Prática. Você pode pedir para sair a qualquer momento. Seus dados não são repassados a ninguém." }
  ],
  /* perfil: segurança alta = média das réguas ≥ 6 · decisão alta = 3 ou 4 acertos */
  perfis: {
    referencia: { nome: "Perto de ser a referência", texto: "Você decide bem e sabe disso. Falta ganhar velocidade nos casos que fogem do óbvio, aqueles que fazem até médico experiente parar pra pensar." },
    ponto_cego: { nome: "Confiante, com um ponto cego", texto: "Você tem segurança, mas nos casos a conduta não acompanhou. É um ponto que só aparece com o paciente na frente, e é ele que a gente fecha no dia ao vivo." },
    sabe_mais: { nome: "Sabe mais do que acha", texto: "Você acertou mais do que a sua segurança sugeria. O que falta é a ordem na cabeça, pra falar a conduta em voz alta, na frente da equipe, sem precisar de alguém do lado pra confirmar." },
    falta_ordem: { nome: "Falta a ordem de decisão", texto: "Hoje a taquiarritmia chega embaralhada: o eletro, a droga e o choque, tudo junto. Quem está assim é quem mais ganha com uma ordem fixa de decisão." }
  },
  ds_intro: "Os 4 Ds são o raciocínio que eu uso em todo paciente taquicárdico, nesta ordem. O seu ficou aqui:",
  ds: {
    Detectar: { t: "Você trava no 1º D: Detectar.", p: "Antes de pensar em droga, a pergunta é se aquilo é arritmia ou uma taquicardia sinusal respondendo a febre, dor ou sangramento. Quem pula esse passo trata o número do monitor e não o paciente.", s: "No sábado, todo caso começa por essa pergunta, antes de qualquer droga." },
    Determinar: { t: "Você trava no 2º D: Determinar.", p: "Quando a arritmia está deixando o paciente instável, a conduta é sempre a mesma: cardioversão elétrica. Não dá pra atrasar o choque testando droga. É o passo que mais pesa quando a sala inteira está olhando pra você.", s: "No sábado você treina reconhecer a instabilidade e agir, com a sala olhando." },
    Diferenciar: { t: "Você trava no 3º D: Diferenciar.", p: "Com o paciente estável, você precisa saber qual é a arritmia: QRS estreito ou largo, regular ou irregular, tem onda P ou não tem. É aqui que o flutter a 150 passa batido.", s: "No sábado é traçado atrás de traçado, até a leitura sair sem esforço." },
    Decidir: { t: "Você trava no 4º D: Decidir.", p: "Você chega no ritmo, mas a conduta ainda pega. E tem taquiarritmia em que a droga que parece servir pra tudo pode piorar o paciente.", s: "No sábado a gente vai até a prescrição e a cardioversão, passo a passo." },
    nenhum: { t: "Acertou os 4.", p: "Você passou pelos quatro Ds sem tropeçar.", s: "No sábado o ritmo é outro: o caso aparece, o tempo corre e você manda a conduta antes de mim." }
  },
  fora: {
    titulo: "Obrigado pelo interesse.",
    texto: "Este teste e a Imersão foram feitos para médicos e estudantes de medicina, porque o foco é a decisão de conduta que cabe ao médico na hora: a droga, a indicação e a execução da cardioversão.",
    texto2: "Se quiser aprender eletro com o Dr. Vitor, ele publica casos toda semana no Instagram.",
    link: { t: "@vitorcoutinhoandrade", href: "https://www.instagram.com/vitorcoutinhoandrade/" }
  },
  ponte: {
    titulo: "Esses 4 pacientes foram o aquecimento.",
    p: [
      "Eu separei um sábado só pra isso: a <b>Imersão Taquiarritmias na Prática</b>.",
      "Eu coloco o paciente na tela, com o eletro, e você me manda a sua conduta antes de eu mostrar a minha. Caso atrás de caso, pelos 4 Ds, até a medicação e a cardioversão.",
      "Se errar, ótimo: ali não tem ninguém na maca."
    ],
    quando: "Sábado, 30 de janeiro · 9h às 13h (horário de Brasília)",
    quando2: "Um dia ao vivo e online"
  },
  leva: [
    { fase: "Assim que você garante", itens: [
      "Aula bônus <b>Como se tornar a referência no plantão</b>, pra ser você a quem o colega pede ajuda",
      "Desafio 1, pra você saber de onde parte",
      "Grupo VIP fechado: só a equipe manda mensagem, só o que importa",
      "Aula de boas-vindas com o mapa da jornada"] },
    { fase: "Na semana do evento", itens: [
      "Aula 1 · Como identificar as taquiarritmias no ECG",
      "Aula 2 · Quando e como realizar a cardioversão elétrica",
      "Aula 3 · Como prescrever antiarrítmicos no plantão",
      "Desafio 2, pra comparar com o primeiro e ver o quanto você andou",
      "Preparação para a Imersão, na véspera"] },
    { fase: "No sábado", itens: ["O dia ao vivo comigo"] }
  ],
  preco_apoio: "Menos do que duas horas de plantão.",
  preco_sobe: "Conforme os ingressos vão saindo, o lote vira e o preço sobe.",
  garantia: "<b>7 dias de garantia.</b> Assiste ao que já está liberado, entra no grupo VIP e sente como é. Se não for pra você, é só pedir que eu devolvo todo o seu dinheiro.",
  perguntas: [
    ["E se eu tenho dificuldade com ECG?", "Vem do mesmo jeito. A Aula 1 da semana do evento é pra isso, e no sábado eu vou do traçado até a conduta."],
    ["E se eu tiver plantão no sábado?", "Se der, troca. São 4 horas, das 9h às 13h, e a Imersão foi feita pra ser vivida ao vivo: você manda a conduta e eu respondo na hora."],
    ["Como recebo o acesso?", "No e-mail e no WhatsApp que você colocou no checkout, logo depois da compra."],
    ["Sou estudante, posso?", "Pode. É para médicos e estudantes de medicina."]
  ]
};
