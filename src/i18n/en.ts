export const en = {
  lang: 'en',
  ogLocale: 'en_CA',
  languageName: 'English',
  routes: { work: 'work' },

  meta: {
    title: 'Renan Rocha, software engineer and designer',
    description:
      'Brazilian software engineer and designer in the Moncton area, Canada. Apps, websites and games, from the first sketch to the server they run on.',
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
      'I’m Renan Rocha, a Brazilian software engineer who also designs. I make apps, websites and games, from the first sketch to the server they run on.',
    toWork: 'See the work',
    toContact: 'Write to me',
    waveNote:
      'My roots are in the Amazon and I live near Moncton, Canada. Each has a river where the tide sends a wave upstream. This one turns Portuguese into English: drag the buoy.',
    waveAgain: 'Send another wave',
    waveLabel: 'Position of the wave',
    waveValue: ['The words are in English', 'The words are half in Portuguese, half in English', 'The words are in Portuguese'],
  },

  work: {
    title: 'What I’ve built',
    text: 'My own projects. I design and build them myself, and most are open for you to try right now.',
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
      { title: 'At work', text: 'Software developer with a pinch of UX and UI design, at {job}.' },
      { title: 'On my own', text: 'The apps, sites and games on this page. I publish them as {studio}.' },
      { title: 'Studying now', text: 'Python, C# and Swift.' },
      { title: 'Ask me about', text: 'Web development, product design, places to travel to, and games.' },
    ],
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
  },

  footer: {
    made: 'Designed and built by me. No cookies, no trackers.',
    source: 'Source code',
    top: 'Back to the top',
  },
};

export type Dictionary = typeof en;
