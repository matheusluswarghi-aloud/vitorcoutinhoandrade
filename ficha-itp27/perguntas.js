(function (raiz, dados) {
  if (typeof module !== "undefined" && module.exports) module.exports = dados;
  else raiz.FICHA = dados;
})(typeof self !== "undefined" ? self : this, (function () {
  const MEDICO = ["Médico(a) recém-formado(a), até 2 anos", "Médico(a) há mais de 2 anos"];
  const NAO_ATUA = "Ainda não atuo";
  const UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
    "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO", "Fora do Brasil"];

  const blocos = [
    {
      id: "voce", nome: "você", titulo: "formação e plantão",
      perguntas: [
        { chave: "formacao", col: "Formação", titulo: "Qual é a sua formação hoje?",
          ops: ["Estudante de medicina, ciclo básico", "Estudante de medicina, ciclo clínico ou internato", ...MEDICO,
            "Residente", "Enfermeiro(a)", "Técnico(a) de enfermagem", "Outro profissional de saúde"],
          outro: "Outro profissional de saúde", exemplo: "Qual? Ex.: fisioterapeuta" },
        { chave: "tempo_formado", col: "Formado há", titulo: "Formado(a) há quanto tempo?",
          ops: ["De 2 a 5 anos", "De 5 a 10 anos", "De 10 a 20 anos", "Mais de 20 anos"],
          se: r => r.formacao === MEDICO[1] },
        { chave: "onde", col: "Onde atua", tipo: "varios", titulo: "Onde você atua hoje?", ajuda: "Pode marcar mais de um.",
          exclusiva: NAO_ATUA,
          ops: ["UPA ou pronto-socorro", "UTI", "SAMU / atendimento pré-hospitalar", "Enfermaria", "Ambulatório",
            "Consultório", "UBS / Saúde da família", NAO_ATUA] },
        { chave: "eletro", col: "Eletro na mão", titulo: "Com que frequência um eletro chega na sua mão hoje?",
          ops: ["Todo plantão", "Algumas vezes por semana", "De vez em quando", "Raramente", "Ainda não acontece"] },
        { chave: "seguranca", col: "Segurança na emergência", titulo: "Diante de um paciente grave no plantão, como você se sente hoje?",
          ops: ["Preciso chamar alguém para conduzir junto", "Resolvo o comum, mas o grave ainda me assusta",
            "Conduzo a maioria, mas os casos difíceis me tiram a segurança", "Conduzo com segurança e quero me manter atualizado(a)",
            "Ainda não atendo emergência"] },
      ],
    },
    {
      id: "perfil", nome: "perfil", titulo: "sobre você",
      perguntas: [
        { chave: "idade", col: "Idade", titulo: "Qual é a sua faixa etária?",
          ops: ["De 18 a 24 anos", "De 25 a 30 anos", "De 31 a 34 anos", "De 35 a 44 anos", "De 45 a 54 anos",
            "De 55 a 64 anos", "65 anos ou mais"] },
        { chave: "genero", col: "Gênero", titulo: "Gênero", ops: ["Feminino", "Masculino", "Prefiro não dizer"] },
        { chave: "estado", col: "Estado", tipo: "uf", titulo: "Em que estado você mora?", ops: UFS },
        { chave: "renda", col: "Renda mensal", titulo: "Qual é a sua renda mensal?",
          ajuda: "Por alto. Ninguém vê esta resposta fora da equipe.",
          ops: ["Ainda não tenho renda", "Até R$ 5 mil", "De R$ 5 mil a R$ 10 mil", "De R$ 10 mil a R$ 30 mil",
            "De R$ 30 mil a R$ 50 mil", "Mais de R$ 50 mil", "Prefiro não dizer"] },
      ],
    },
    {
      id: "vitor", nome: "o Vitor", titulo: "como você chegou",
      perguntas: [
        { chave: "tempo_segue", col: "Acompanha o Vitor há", titulo: "Há quanto tempo você acompanha o Dr. Vitor?",
          ops: ["Conheci agora", "Menos de 3 meses", "De 3 a 6 meses", "De 6 meses a 1 ano", "Mais de 1 ano"] },
        { chave: "como_chegou", col: "Como chegou no Vitor", titulo: "Como você chegou até o Dr. Vitor?",
          ops: ["Anúncio no Instagram ou Facebook", "Já seguia no Instagram", "Indicação de um colega",
            "Grupo de WhatsApp", "YouTube", "Pesquisa no Google", "Outro"],
          outro: "Outro", exemplo: "Como foi?" },
        { chave: "ja_aluno", col: "Já tinha curso do Vitor", titulo: "Antes da Imersão, você já tinha algum curso do Dr. Vitor?",
          ops: ["Sim, o ECG Descomplicado", "Sim, o Clube do Plantonista", "Sim, outro curso dele", "Não, a Imersão é a primeira"] },
        { chave: "cursos_antes", col: "Outros cursos", titulo: "E de outros professores, já fez curso de ECG ou de emergência?",
          ops: ["Nunca fiz", "Já fiz e parei no meio", "Já fiz um", "Já fiz mais de um", "Estou fazendo outro atualmente"] },
      ],
    },
    {
      id: "imersao", nome: "a Imersão", titulo: "a sua decisão",
      perguntas: [
        { chave: "motivo", col: "Motivo principal", titulo: "O que mais te fez garantir o seu lugar na Imersão?",
          ajuda: "Escolha o principal.",
          ops: ["Quero me sentir seguro(a) no plantão", "Tenho medo de deixar passar algo grave",
            "Quero parar de depender de outro profissional para confirmar", "Vou começar a atuar em emergência ou UTI",
            "Quero ter o Dr. Vitor por perto para tirar dúvidas", "Quero evoluir profissionalmente",
            "Preciso para prova, residência ou concurso", "Outro"],
          outro: "Outro", exemplo: "Qual foi?" },
        { chave: "caso_duvida", col: "Caso que mais dá dúvida", tipo: "texto", opcional: true,
          titulo: "Qual paciente com taquicardia mais te deixa em dúvida no plantão?",
          ajuda: "Conte do seu jeito. Uma linha já ajuda, e o Dr. Vitor lê para montar os casos do dia 30.",
          exemplo: "Ex.: QRS largo, paciente conversando, e eu sem saber se é TV" },
        { chave: "outras_situacoes", col: "Outras situações que teme", tipo: "texto", opcional: true,
          titulo: "Quais outras situações você teme encontrar durante um plantão?",
          ajuda: "Pode ser além das taquiarritmias." },
        { chave: "proximas_imersoes", col: "Próximas imersões", tipo: "varios",
          titulo: "Quais outras imersões você gostaria de fazer com o Dr. Vitor?", ajuda: "Pode marcar mais de uma.",
          exclusiva: "Nenhuma",
          ops: ["ECG na emergência", "ACLS", "Dor torácica", "Drogas vasoativas", "Insuficiência cardíaca", "Bradiarritmias",
            "Intubação orotraqueal", "Nenhuma"] },
      ],
    },
  ];

  const fim = [
    { chave: "contato", tipo: "contato", titulo: "Os seus dados." },
  ];

  return { versao: "2026-12-25e", blocos, fim };
})());
