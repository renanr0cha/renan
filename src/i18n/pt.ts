import type { Dictionary } from './en';

export const pt: Dictionary = {
  lang: 'pt-BR',
  ogLocale: 'pt_BR',
  languageName: 'Português',
  routes: { work: 'projetos' },

  meta: {
    title: 'Renan Rocha, engenheiro de software e designer',
    description:
      'Engenheiro de software e designer brasileiro na região de Moncton, no Canadá. Aplicativos, sites e jogos, do primeiro rascunho ao servidor.',
    role: 'Engenheiro de software e designer',
  },

  nav: {
    label: 'Principal',
    skip: 'Pular para o conteúdo',
    home: 'Renan Rocha, início',
    work: 'Projetos',
    about: 'Sobre',
    contact: 'Contato',
    language: 'Idioma',
    toDark: 'Mudar para cores escuras',
    toLight: 'Mudar para cores claras',
  },

  hero: {
    lines: ['Eu faço', 'coisas', 'legais'],
    intro:
      'Sou o Renan Rocha, engenheiro de software brasileiro que também é designer. Faço aplicativos, sites e jogos, do primeiro rascunho até o servidor.',
    toWork: 'Ver os projetos',
    toContact: 'Falar comigo',
    waveNote:
      'Minhas raízes estão na Amazônia e moro perto de Moncton, no Canadá. Os dois lugares têm um rio em que a maré empurra uma onda rio acima. Esta aqui passa as palavras do inglês para o português: arraste a boia.',
    waveAgain: 'Mandar outra onda',
    waveLabel: 'Posição da onda',
    waveValue: ['As palavras estão em português', 'As palavras estão metade em inglês, metade em português', 'As palavras estão em inglês'],
  },

  work: {
    title: 'O que eu já fiz',
    text: 'Projetos meus, desenhados e programados por mim. A maioria está no ar e você pode abrir agora.',
    groups: {
      canada: {
        title: 'Para a vida nova no Canadá',
        text: 'Esperar os papéis, pagar o aluguel em dia, achar o azeite mais barato e saber o que tem para fazer no fim de semana.',
      },
      leisure: {
        title: 'Para as horas de folga',
        text: 'Viagens e jogos. Puxe um dos dois assuntos e a conversa vai longe.',
      },
      children: {
        title: 'Para crianças pequenas',
        text: 'Dois jogos que percebem quando a criança travou, e ajudam.',
      },
      health: {
        title: 'Para quem convive com o Parkinson',
        text: 'Um projeto-piloto com uma universidade pública da Amazônia.',
      },
    },
    read: 'Como funciona',
    readAbout: (name: string) => `Ler sobre o projeto ${name}`,
  },

  status: {
    live: 'No ar',
    beta: 'No ar, em beta',
    stores: 'Em desenvolvimento, em breve na App Store e no Google Play',
    testing: 'Em testes, ainda fora das lojas',
    rebuilding: 'Em reconstrução',
    pilot: 'Projeto-piloto',
  },

  project: {
    status: 'Situação',
    platform: 'Roda em',
    built: 'Feito com',
    visit: (name: string) => `Abrir ${name}`,
    code: 'Ler o código',
    demo: 'Ver os vídeos de demonstração',
    learned: 'O que eu aprendi',
    next: 'Próximo projeto',
    back: 'Todos os projetos',
    sample: 'Os nomes e valores nestas telas são dados de exemplo.',
  },

  does: {
    title: 'O que eu faço',
    text: 'Uma pessoa só consegue levar um produto bem longe. Estas são as partes de que eu cuido, cada uma com um projeto onde dá para ver.',
    see: 'Veja em',
    items: [
      {
        title: 'Desenhar',
        text: 'Fluxos, telas e tipografia, primeiro no Figma e depois no navegador. Gosto de psicologia cognitiva, então presto atenção no que as pessoas percebem, lembram e entendem errado.',
        slug: 'pousar',
      },
      {
        title: 'Fazer para a web',
        text: 'TypeScript com React e Next.js, Vue e Nuxt, ou Astro quando a página só precisa ser rápida. Este site é Astro.',
        slug: 'vagante',
      },
      {
        title: 'Fazer para o celular',
        text: 'React Native e Expo, um código só para iPhone e Android, guardando no aparelho tudo o que der.',
        slug: 'radis',
      },
      {
        title: 'Cuidar do que fica por trás',
        text: 'Node, Express e Prisma com bancos SQL, ou Elixir quando muita gente se conecta ao mesmo tempo. Testes em Jest, Playwright e Selenium.',
        slug: 'typing-royale',
      },
      {
        title: 'Fazer brincar',
        text: 'Jogos em Godot e three.js. Foi com eles que este site aprendeu bons modos: responder na hora e não desperdiçar nenhum quadro.',
        slug: 'bobbin',
      },
    ],
  },

  open: {
    title: 'No código dos outros',
    text: 'O bolhadev.chat é um lugar gratuito para devs brasileiros treinarem inglês conversando entre si. Refiz o layout das telas de fila, de chamada e de avaliação para funcionarem bem tanto no celular quanto em um monitor grande. O código entrou no projeto em junho de 2024.',
    link: 'Ver o pull request',
  },

  about: {
    title: 'Dois rios',
    paragraphs: [
      'Minhas raízes estão na Amazônia e minha casa fica perto de Moncton, em New Brunswick. É quase um continente de distância, mas os dois lugares têm um rio largo e barrento que, de vez em quando, muda de ideia.',
      'A maré sobe, encontra a correnteza e uma onda corre ao contrário, rio acima. No Brasil é a pororoca. Em Moncton é o “tidal bore”, e tem gente que para na beira do rio só para ver passar. É o mesmo oceano que faz os dois.',
    ],
    waves: { far: 'Pororoca, Amazônia', farHeight: 'até 4 m', near: 'Tidal bore, Moncton', nearHeight: 'até 1 m', scale: 'Na mesma escala, vistas da margem.' },
    facts: [
      { title: 'No trabalho', text: 'Desenvolvedor de software com uma pitada de UX e UI design, na {job}.' },
      { title: 'Por conta própria', text: 'Os aplicativos, sites e jogos desta página, que eu publico como {studio}.' },
      { title: 'Estudando agora', text: 'Python, C# e Swift.' },
      { title: 'Puxe assunto sobre', text: 'Desenvolvimento web, design de produto, lugares para viajar e jogos.' },
    ],
    experience: 'Onde trabalhei',
    education: 'Onde estudei',
    now: 'hoje',
  },

  notes: {
    title: 'Textos',
    feed: 'Assinar por RSS',
    back: 'Início',
  },

  contact: {
    title: 'Me escreva',
    text: 'Em português ou em inglês.',
    copy: 'Copiar endereço',
    copied: 'Copiado',
    elsewhere: 'Outros lugares',
  },

  footer: {
    made: 'Desenhado e programado por mim. Sem cookies nem rastreadores.',
    source: 'Código-fonte',
    top: 'Voltar ao topo',
  },
};
