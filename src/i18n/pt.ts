import type { Dictionary } from './en';

export const pt: Dictionary = {
  lang: 'pt-BR',
  ogLocale: 'pt_BR',
  languageName: 'Português',
  routes: { work: 'projetos', privacy: 'privacidade', contact: 'contato', sent: 'enviada', notSent: 'nao-enviada' },

  meta: {
    title: 'Renan Rocha, engenheiro de software e designer no Canadá',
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
      'Sou o Renan Rocha, engenheiro de software e designer brasileiro. Moro perto de Moncton, no Canadá, e faço aplicativos, sites e jogos, do primeiro rascunho até o servidor.',
    toWork: 'Ver os projetos',
    toContact: 'Falar comigo',
    waveNote:
      'De onde eu venho e onde eu moro tem um rio que, de vez em quando, corre ao contrário. Aqui a onda passa as palavras do inglês para o português. Arraste a boia.',
    waveAgain: 'Mandar outra onda',
    waveLabel: 'Posição da onda',
    waveValue: ['As palavras estão em português', 'As palavras estão metade em inglês, metade em português', 'As palavras estão em inglês'],
  },

  work: {
    title: 'O que eu já fiz',
    text: 'Aplicativos, sites e jogos. A maioria está no ar e você pode abrir agora.',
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
      { title: 'Meu estúdio', text: 'Fundei a {studio}, e é com esse nome que publico meus aplicativos, sites e jogos.' },
      { title: 'Idiomas', text: 'Português e inglês, e qualquer outro com a ajuda de um tradutor.' },
      { title: 'Estudando agora', text: 'Python, C# e Swift.' },
      { title: 'Puxe assunto sobre', text: 'Desenvolvimento web, design de produto, lugares para viajar e jogos.' },
    ],
    clients: 'Clientes e organizações com quem já trabalhei',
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
    form: 'Usar o formulário',
    need: 'Precisa de algo assim?',
    pageTitle: 'Fale com Renan Rocha, engenheiro de software',
    description: 'Escreva para Renan Rocha sobre um aplicativo, um site ou um jogo. Use o formulário ou mande um e-mail, em português ou em inglês.',
    lead: 'Quer que eu faça alguma coisa, ou ficou com uma dúvida sobre algo daqui? Me conte em poucas frases, em português ou em inglês.',
  },

  questions: {
    title: 'Antes de escrever',
    list: [
      ['O que você pode fazer para mim?', 'Aplicativos para iPhone e Android, sites e sistemas web, sistemas ao vivo para muita gente ao mesmo tempo, e jogos. Faço o design e o código, e depois posso cuidar do servidor. <a href="/pt/#work">Os projetos deste site</a> mostram cada tipo.'],
      ['Eu trabalho com você ou com a Northedge?', 'Comigo, de qualquer jeito. Fundei a Northedge e publico com esse nome. A <a href="https://northedge.app/faq/">página de perguntas</a> dela, em inglês, conta mais sobre como funciona um projeto.'],
      ['Onde você fica?', 'Em Dieppe, New Brunswick, no Canadá, ao lado de Moncton. Trabalho remotamente, com clientes de qualquer lugar.'],
      ['Em que línguas você trabalha?', 'Português e inglês. Escreva na que for mais fácil para você. Outras línguas também dão certo, com a ajuda de um tradutor.'],
      ['Com o que você constrói?', 'Na web, TypeScript com React e Next.js, Vue e Nuxt, ou Astro. No celular, React Native e Expo. Elixir quando muita gente se conecta ao mesmo tempo, e Godot ou three.js para jogos.'],
      ['Quanto custa e quanto tempo leva?', 'Depende do que você precisa. Me conte, e a gente conversa por e-mail.'],
      ['O que eu devo escrever?', 'Algumas frases simples: o que as pessoas precisam conseguir fazer, quem são elas e o que já existe. Um rascunho ou uma planilha já ajuda.'],
    ],
  },

  form: {
    message: 'Sobre o que é?',
    name: 'Seu nome',
    email: 'Seu e-mail',
    trap: 'Deixe este campo vazio',
    send: 'Enviar',
    open: 'Abrir no meu e-mail',
    mail: 'Prefiro usar o meu e-mail',
    copy: 'Copiar o texto',
    fine: 'Uso o que você mandar para responder, como explica a {privacy}. Você também pode escrever para {email}.',
    finePrivacy: 'página de privacidade',
    fineMail: 'O botão abre um e-mail com o seu texto, e quem envia é você. Você também pode escrever para {email}.',
    greeting: 'Olá, Renan,',
    subject: 'Mensagem pelo seu site',
    says: {
      sending: 'Enviando.',
      tick: 'Antes, uma checagem rápida, logo acima do botão.',
      missing: 'Ainda falta o seu nome, um e-mail para eu responder ou o texto da mensagem.',
      check: 'A checagem contra robôs não passou, então nada foi enviado. Tente mais uma vez ou use o seu e-mail.',
      long: 'O texto é maior do que o formulário aceita. Mande por e-mail.',
      busy: 'Foram muitas mensagens em um minuto. Espere um pouco e tente de novo.',
      failed: 'Algo quebrou aqui do meu lado e a sua mensagem não foi enviada. O texto continua aqui: tente de novo ou use o seu e-mail.',
      off: 'O formulário não está enviando agora. O texto continua aqui: mande pelo seu e-mail.',
      mail: 'Se nenhum e-mail abriu, copie o texto e mande para {email}.',
      toolong: 'O texto é longo demais para abrir direto no e-mail, então eu copiei. Cole no e-mail que acabou de abrir.',
      copied: 'Copiado. Cole em um e-mail para {email}.',
      nocopy: 'O seu navegador não deixou copiar. Selecione o texto acima e copie por lá.',
    },
    sent: { title: 'Recebi', to: 'Obrigado! Vou responder para {to}.', lead: 'Obrigado! Vou responder para o e-mail que você informou.', wrong: 'O endereço está errado? Escreva para {email}.', next: 'Ver o que eu já fiz' },
    notSent: {
      title: 'Sua mensagem não foi enviada',
      lead: 'Ela não se perdeu. Mande pelo seu e-mail e ela chega a mim do mesmo jeito.',
      why: {
        script: 'O formulário precisa conferir se você é uma pessoa, e não um robô. Essa checagem depende de JavaScript, que está desligado ou bloqueado no seu navegador.',
        check: 'A checagem contra robôs não passou.',
        missing: 'O formulário precisa do seu nome, de um e-mail para eu responder e de algumas palavras.',
        long: 'Ela era maior do que o formulário aceita. Volte para copiar o texto.',
        busy: 'Saíram muitas mensagens da sua conexão em um minuto.',
        failed: 'Algo quebrou aqui do meu lado.',
        off: 'O formulário não está enviando agora.',
      },
      open: 'Abrir no meu e-mail',
      text: 'Se nenhum e-mail abrir, copie o texto abaixo e mande para {email}.',
      label: 'Sua mensagem',
    },
  },

  footer: {
    privacy: 'Privacidade',
    source: 'Código-fonte',
    top: 'Voltar ao topo',
  },
};
