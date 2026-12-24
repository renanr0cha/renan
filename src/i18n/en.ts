export const en = {
  lang: 'en',
  ogLocale: 'en_CA',
  languageName: 'English',
  routes: { work: 'work', privacy: 'privacy', contact: 'contact', sent: 'sent', notSent: 'not-sent' },

  meta: {
    title: 'Renan Rocha, software engineer and designer near Moncton',
    description:
      'Brazilian software engineer and designer in the Moncton area, Canada. Apps, websites and games, from the first sketch to the server.',
    role: 'Software engineer and designer',
  },

  nav: {
    label: 'Main',
    skip: 'Skip to content',
    home: 'Renan Rocha, home',
    work: 'Work',
    about: 'About',
    contact: 'Contact',
    language: 'Language',
    toDark: 'Switch to dark colours',
    toLight: 'Switch to light colours',
  },

  hero: {
    /** Three short pieces that float on the water. Together they are the headline.
        Wide screens show the last two on one line, phones give each its own. */
    lines: ['I build', 'nice', 'things'],
    intro:
      'I’m Renan Rocha, a Brazilian software engineer and designer near Moncton, Canada. I make apps, websites and games, from the first sketch to the server.',
    toWork: 'See the work',
    toContact: 'Write to me',
    waveNote:
      'Where I come from and where I live, there’s a river that now and then runs backwards. Here the wave turns Portuguese into English. Drag the buoy.',
    waveAgain: 'Send another wave',
    waveLabel: 'Position of the wave',
    waveValue: ['The words are in English', 'The words are half in Portuguese, half in English', 'The words are in Portuguese'],
  },

  work: {
    title: 'What I’ve built',
    text: 'Apps, websites and games. Most are open for you to try right now.',
    groups: {
      canada: {
        title: 'For a new life in Canada',
        text: 'Waiting for papers, paying the rent on time, finding the cheap olive oil, and knowing what’s on this weekend.',
      },
      leisure: {
        title: 'For time off',
        text: 'Trips and games. Ask me about either and I’ll talk for a while.',
      },
      children: {
        title: 'For small children',
        text: 'Two games that notice when a child is stuck, and help.',
      },
      health: {
        title: 'For living with Parkinson’s',
        text: 'A pilot project with a public university in the Amazon.',
      },
    },
    read: 'How it works',
    readAbout: (name: string) => `Read about ${name}`,
  },

  status: {
    live: 'Live',
    beta: 'Live, in beta',
    stores: 'In development, coming to the App Store and Google Play',
    testing: 'In testing, not in the stores yet',
    rebuilding: 'Being rebuilt',
    pilot: 'Pilot project',
  },

  project: {
    status: 'Status',
    platform: 'Runs on',
    built: 'Built with',
    visit: (name: string) => `Open ${name}`,
    code: 'Read the code',
    demo: 'Watch the demo, in Portuguese',
    learned: 'What I learned',
    next: 'Next project',
    back: 'All projects',
    sample: 'Names and figures on these screens are sample data.',
  },

  does: {
    title: 'What I do',
    text: 'One person can carry a product a long way. These are the parts I take on, with a project where you can see each.',
    see: 'See it in',
    items: [
      {
        title: 'Design it',
        text: 'Flows, screens and type, first in Figma and then in the browser. I’m interested in cognitive psychology, so I spend time on what people notice, remember and misread.',
        slug: 'pousar',
      },
      {
        title: 'Build it for the web',
        text: 'TypeScript with React and Next.js, Vue and Nuxt, or Astro when a page should simply be fast. This site is Astro.',
        slug: 'vagante',
      },
      {
        title: 'Build it for the phone',
        text: 'React Native and Expo, one codebase for iPhone and Android, with as much as possible kept on the device.',
        slug: 'radis',
      },
      {
        title: 'Run what’s behind it',
        text: 'Node, Express and Prisma over SQL databases, or Elixir when many people are connected at once. Tests in Jest, Playwright and Selenium.',
        slug: 'typing-royale',
      },
      {
        title: 'Make it playful',
        text: 'Games in Godot and three.js. They taught this site its manners: respond at once, and never waste a frame.',
        slug: 'bobbin',
      },
    ],
  },

  open: {
    title: 'In other people’s code',
    text: 'bolhadev.chat is a free place for Brazilian developers to practise their English by talking to each other. I reworked its queue, call and feedback screens so they hold together on a phone and on a large monitor. It was merged in June 2024.',
    link: 'See the pull request',
  },

  about: {
    title: 'Two rivers',
    paragraphs: [
      'My roots are in the Amazon and my home is near Moncton, New Brunswick. That’s most of a continent apart, and yet both places have a wide brown river that sometimes changes its mind.',
      'The tide comes in, meets the current, and a wave runs the wrong way, upstream. In Brazil it’s the pororoca. In Moncton it’s the tidal bore, and people stand on the bank to watch it pass. The same ocean does both.',
    ],
    /** Both waves are drawn at the same scale. Heights: City of Moncton (0.5 to 1 m) and Wikipedia (up to 4 m). */
    waves: { far: 'Pororoca, Amazon', farHeight: 'up to 4 m', near: 'Tidal bore, Moncton', nearHeight: 'up to 1 m', scale: 'Same scale, seen from the bank.' },
    facts: [
      { title: 'My studio', text: 'I founded {studio}, and publish my apps, sites and games under its name.' },
      { title: 'Languages', text: 'English and Portuguese, and any other with a translator.' },
      { title: 'Studying now', text: 'Python, C# and Swift.' },
      { title: 'Ask me about', text: 'Web development, product design, places to travel to, and games.' },
    ],
    clients: 'Clients and organizations I’ve worked with',
    experience: 'Where I’ve worked',
    education: 'Where I’ve studied',
    now: 'now',
  },

  notes: {
    title: 'Writing',
    feed: 'Subscribe by RSS',
    back: 'Home',
  },

  contact: {
    title: 'Write to me',
    text: 'In English or Portuguese.',
    copy: 'Copy address',
    copied: 'Copied',
    elsewhere: 'Elsewhere',
    form: 'Use the form',
    need: 'Do you need something like this?',
    pageTitle: 'Contact Renan Rocha, software engineer near Moncton',
    description: 'Write to Renan Rocha about an app, a website or a game. Use the form or send an email, in English or Portuguese.',
    lead: 'Would you like something built, or do you have a question about something here? Tell me in a few sentences, in English or Portuguese.',
  },

  /** Answers may hold links. Say only what the site says elsewhere or what is certain. */
  questions: {
    title: 'Before you write',
    list: [
      ['What can you build for me?', 'Apps for iPhone and Android, websites and web apps, live systems for many people at once, and games. I do the design as well as the code, and I can run the server afterwards. <a href="/#work">The projects on this site</a> show each kind.'],
      ['Do I work with you or with Northedge?', 'With me, either way. I founded Northedge, and I publish under its name. Its <a href="https://northedge.app/faq/">questions page</a> has more about how a project goes.'],
      ['Where are you?', 'In Dieppe, New Brunswick, Canada, next to Moncton. I work remotely, with clients anywhere.'],
      ['Which languages do you work in?', 'English and Portuguese. Write in the one that’s easier for you. Any other language works too, with a translator.'],
      ['What do you build with?', 'For the web, TypeScript with React and Next.js, Vue and Nuxt, or Astro. For phones, React Native and Expo. Elixir when many people are connected at once, and Godot or three.js for games.'],
      ['What will it cost, and how long will it take?', 'That depends on what you need. Tell me about it and we’ll talk it through by email.'],
      ['What should I write?', 'A few plain sentences: what people should be able to do, who they are, and what exists already. A sketch or a spreadsheet counts.'],
    ] as [string, string][],
  },

  form: {
    message: 'What is it about?',
    name: 'Your name',
    email: 'Your email',
    trap: 'Leave this empty',
    send: 'Send',
    open: 'Open in my mail app',
    mail: 'Use my mail app instead',
    copy: 'Copy the text',
    /** {privacy} and {email} become links */
    fine: 'I use what you send to answer you, as the {privacy} says. You can also write to {email}.',
    finePrivacy: 'privacy page',
    fineMail: 'The button opens an email with your words in it, and you press send. You can also write to {email}.',
    greeting: 'Hello Renan,',
    subject: 'A message from your website',
    /** What the page says after the button is pressed. Most keys are words that worker/contact.js answers with. */
    says: {
      sending: 'Sending.',
      tick: 'One quick check first, just above the button.',
      missing: 'I still need your name, an email address I can answer to, and a few words.',
      check: 'The check that keeps robots out didn’t pass, so nothing was sent. Try once more, or use your mail app.',
      long: 'That’s longer than the form can take. Send it as an email instead.',
      busy: 'That’s a lot of messages in one minute. Wait a moment and try again.',
      failed: 'Something broke on my side and your message wasn’t sent. Your text is still here: try again, or use your mail app.',
      off: 'The form can’t send right now. Your text is still here: use your mail app instead.',
      mail: 'If no email opened, copy the text and send it to {email}.',
      toolong: 'That’s too long for a mail link, so I copied it. Paste it into the email that just opened.',
      copied: 'Copied. Paste it into an email to {email}.',
      nocopy: 'Your browser didn’t allow copying. Select your text above and copy it from there.',
    },
    sent: { title: 'I’ve got it', to: 'Thank you. I’ll write back to {to}.', lead: 'Thank you. I’ll write back to the address you gave.', wrong: 'Is that address wrong? Write to {email}.', next: 'See what I’ve built' },
    notSent: {
      title: 'Your message wasn’t sent',
      lead: 'It isn’t lost. Send it from your own mail app and it reaches me just the same.',
      why: {
        script: 'The form has to check that you’re a person and not a robot. That check needs JavaScript, which is off or blocked in your browser.',
        check: 'The check that keeps robots out didn’t pass.',
        missing: 'The form needs your name, an email address I can answer to, and a few words.',
        long: 'It was longer than the form can take. Go back to copy your text.',
        busy: 'There were a lot of messages from your connection in one minute.',
        failed: 'Something broke on my side.',
        off: 'The form can’t send right now.',
      },
      open: 'Open it in my mail app',
      text: 'If no email opens, copy the text below and send it to {email}.',
      label: 'Your message',
    },
  },

  footer: {
    privacy: 'Privacy',
    source: 'Source code',
    top: 'Back to the top',
  },
};

export type Dictionary = typeof en;
