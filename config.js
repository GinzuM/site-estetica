const SITE_CONFIG = {
  // Identidade e Contato
  nome: "Estética Terapêutica Vânia Maria",
  slogan: "Cuidado terapêutico e estética personalizada para o seu bem-estar.",
  subtituloHero: "Atendimento individualizado no Centro de Ibiúna focado em equilíbrio corporal, alívio de tensões e saúde da pele.",
  whatsapp: "5515981172937", // Apenas números com DDI (55) + DDD
  mensagemWhatsapp: "Olá! Vi o site da Estética Terapêutica Vânia Maria e gostaria de agendar um horário.",
  instagram: "", // Deixe vazio "" se o cliente não tiver; o botão se oculta sozinho

  // Localização e Horários
  endereco: "Rua XV de Novembro, 238 - Sala 4, Centro - Ibiúna/SP",
  horarios: [
    "Segunda a Sexta: 08h30 às 17h00",
    "Sábado: 08h30 às 12h30",
    "Domingo: Fechado"
  ],
  pagamentos: "Aceitamos Cartão de Crédito, Débito, PIX e Aproximação (NFC).",
  // Cole aqui o src do iframe do Google Maps (Compartilhar -> Incorporar um mapa)
  mapaIframeUrl: "https://www.google.com/maps?q=Rua+XV+de+Novembro,+238,+Ibiuna,+SP&output=embed",

  // Imagens (Use links WebP ou pasta local ./assets/foto.webp)
  imagens: {
    hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    sobre: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80"
  },

  // Diferenciais (3 pilares curtos)
  diferenciais: [
    {
      titulo: "Atendimento Individualizado",
      texto: "Protocolos adaptados à necessidade real do seu corpo e da sua pele, sem pressa."
    },
    {
      titulo: "Ambiente Reservado",
      texto: "Sala preparada para proporcionar silêncio, conforto e desconexão da rotina."
    },
    {
      titulo: "Experiência Consolidada",
      texto: "Atuação contínua em estética terapêutica e massoterapia desde 2019."
    }
  ],

  // Serviços (Adicione ou remova blocos livremente)
  servicos: [
    {
      titulo: "Massoterapia Terapêutica",
      descricao: "Técnicas manuais focadas no alívio de dores musculares, tensões acumuladas e melhora da circulação.",
      mensagemBotao: "Olá! Gostaria de saber mais sobre a Massoterapia Terapêutica."
    },
    {
      titulo: "Drenagem Linfática",
      descricao: "Estimulação suave do sistema linfático para redução de inchaço, retenção de líquidos e bem-estar geral.",
      mensagemBotao: "Olá! Gostaria de agendar uma sessão de Drenagem Linfática."
    },
    {
      titulo: "Estética Facial",
      descricao: "Cuidados voltados para limpeza profunda, hidratação e revitalização da pele com ativos selecionados.",
      mensagemBotao: "Olá! Gostaria de informações sobre os procedimentos de Estética Facial."
    },
    {
      titulo: "Protocolos Corporais",
      descricao: "Tratamentos personalizados combinando técnicas manuais para modelagem, relaxamento e saúde tecidual.",
      mensagemBotao: "Olá! Gostaria de conhecer os Protocolos Corporais."
    }
  ],

  // Seção Sobre
  sobre: {
    titulo: "Cuidado que une técnica e acolhimento",
    paragrafos: [
      "Na Estética Terapêutica Vânia Maria, cada atendimento é planejado de forma exclusiva. Mais do que procedimentos estéticos, o foco está em devolver leveza, aliviar tensões do dia a dia e promover saúde.",
      "Localizada no coração de Ibiúna, nossa sala oferece um espaço tranquilo e reservado para você cuidar de si com segurança e atenção aos detalhes."
    ]
  },

  // Avaliações (Prova Social)
  avaliacoes: [
    {
      autor: "Cliente verificado no Google",
      texto: "Atendimento impecável, ambiente super calmo e mãos excelentes. Saí renovada da sessão."
    },
    {
      autor: "Cliente verificado no Google",
      texto: "Profissional muito atenciosa e pontual. Recomendo para quem busca resultado e relaxamento de verdade."
    }
  ]
};