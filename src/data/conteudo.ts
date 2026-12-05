type ItemMenu = { rotulo: string; href: string }

type Ciclo = { rotulo: string; modulos: string[] }

export const menu: ItemMenu[] = [
  { rotulo: 'Sobre', href: '#sobre' },
  { rotulo: 'Metodologia', href: '#metodologia' },
  { rotulo: 'Módulos', href: '#modulos' },
]

export const conteudo = {
  header: {
    logo: 'IBPMS',
    botao: 'Área do Aluno',
  },

  hero: {
    titulo: 'Quer transformar sua jornada teológica?',
    // TODO confirmar com o cliente ("a Distância" no lugar de "à Distância")
    descricao:
      'Se você anseia por estudar teologia, mergulhar nas escrituras e cultivar uma vida cristã sólida e enriquecedora, o Instituto Bíblico Pentecostal Monte Sinai é o seu lugar! Proporcionamos uma ampla grade curricular de ensino em teologia na modalidade EAD (Ensino a Distância). Acesse agora e amplie seu conhecimento teológico.',
    botao: 'Comece Agora',
  },

  sobre: {
    titulo: 'Uma instituição comprometida com o seu crescimento',
    paragrafos: [
      'Somos o Instituto Bíblico Pentecostal Monte Sinai (IBPMS). Nosso compromisso é com o desenvolvimento espiritual e a formação sólida dos discípulos de Cristo.',
      'Acreditamos que o estudo teológico não deve ser restrito. Enxergamos o nosso curso como uma ferramenta poderosa para preparar o corpo de Cristo como um todo — pastores, líderes, professores, missionários e membros que desejam mergulhar nas escrituras.',
    ],
  },

  metodologia: {
    titulo: 'Nossa Metodologia',
    destaque: 'Editora Sã Palavra',
    descricao:
      'Todo o conteúdo do curso é baseado nos manuais da Editora Sã Palavra, reconhecida por sua excelência no ensino teológico e compromisso com a Palavra de Deus.',
    itens: [
      'Livros formatados para o estudo autodidata, facilitando a compreensão.',
      'Doutrina alinhada à Declaração de Fé da IDPB.',
      'Material parceiro da AETAL (Associação Evangélica de Educação Teológica na América Latina).',
    ],
    botao: 'Conheça a Editora',
  },

  modulos: {
    titulo: 'Módulos',
    ciclos: [
      {
        rotulo: 'Ciclo I',
        modulos: [
          'Bibliologia',
          'O Pentateuco',
          'Os Livros Históricos',
          'Os Livros Poéticos',
          'Os Livros Proféticos I',
          'Os Livros Proféticos II',
        ],
      },
      {
        rotulo: 'Ciclo II',
        modulos: [
          'Teologia Bíblica',
          'Teontologia',
          'Cristologia',
          'Pneumatologia',
          'Ética Cristã',
          'Antropologia e Hamartiologia',
        ],
      },
    ] satisfies Ciclo[],
  },

  cta: {
    titulo: 'Pronto para iniciar sua jornada teológica?',
    descricao:
      'Crie sua conta na plataforma agora, escolha seu módulo e comece a se aprofundar nas Escrituras Sagradas.',
    botao: 'Acessar Plataforma / Criar Conta',
  },

  footer: {
    logo: 'IBPMS',
    // TODO confirmar com o cliente ("Sinai" no lugar de "Sinal")
    descricao:
      'Instituto Bíblico Pentecostal Monte Sinai. Ensino com base na verdade da Bíblia e no Poder do Espírito Santo!',
    navegacao: {
      titulo: 'NAVEGAÇÃO',
      entrar: 'Entrar no Sistema',
    },
    contato: {
      titulo: 'CONTATO',
      endereco: 'Rua Coronel Miranda Reis, 52 - Petrópolis Manaus-AM | CEP: 69079-310',
      telefone: '+55 92 98136-9550',
      email: 'institutoibpms@gmail.com',
      horario: 'Segunda - Sexta 09:00 - 17:00',
    },
    copyright: '2026 Instituto Bíblico Pentecostal Monte Sinai. Todos os direitos reservados.',
  },

  moduloPopup: {
    titulo: 'Bibliologia',
    descricao:
      'Trata de assuntos relacionados à Bíblia – livro sagrado que é a base confiável da Teologia.\nO conteúdo desta disciplina leva o aluno a uma melhor compreensão das Sagradas Escrituras, como a Palavra de Deus revelada ao homem.\nOs temas abordados são:\n- Características sobrenaturais da Bíblia; A formação do cânon bíblico;\n- Os períodos do AT e do NT;\n- Os livros do AT e do NT, e seus respectivos autores e temas.',
    botao: 'Adquirir Módulo',
  },
}
