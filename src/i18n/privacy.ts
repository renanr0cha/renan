import type { Locale } from '.';
import { analyticsToken, turnstileSiteKey } from '../config/settings.mjs';
import { person } from '../config/site';

/**
 * The privacy page. Say only what the site really does: when a setting or a feature
 * changes that, change this too, in every language, and set a new date.
 */
export const CHANGED = new Date('2026-12-23');

interface Privacy {
  title: string;
  description: string;
  lead: string;
  changed: string;
  /** Heading and paragraphs, as HTML */
  sections: [string, string[]][];
}
type Section = Privacy['sections'][number];
/** A section that is only true while a setting is filled in */
const only = (setting: string, section: Section): Section[] => (setting ? [section] : []);
const mail = `<a href="mailto:${person.email}">${person.email}</a>`;

const texts: Partial<Record<Locale, Privacy>> = {
  en: {
    title: 'Privacy',
    description: 'What Renan Rocha collects on this website and by email, why, who handles it, how long it’s kept, and how to have it deleted.',
    lead: 'What I collect on this website, why, and how to have it deleted.',
    changed: 'Last changed',
    sections: [
      ['Who I am', [`I’m Renan Rocha, a software engineer and designer near Moncton, New Brunswick, Canada. This is my personal website, and I’m the person in charge of personal information here. Write to ${mail}.`]],
      ['When you visit', [
        'Cloudflare hosts this website. To send you a page and to keep attacks away, it handles your IP address, your browser’s name and the address of the page you asked for. I can look at a sample of those requests in Cloudflare’s security reports for up to 31 days.',
        'If you press the button for light or dark colours, your browser remembers your choice. That stays on your device.',
      ]],
      ...only(analyticsToken, ['How I count visits', ['I use Cloudflare Web Analytics to see which pages people read, which site or country they come from, what kind of browser and device they use, and how fast the page loaded. It gives me totals, not a record of who you are, and it stores nothing on your device.']]),
      ['When you write to me', [`I get your address and whatever you put in the message.${turnstileSiteKey && ' The form asks for your name, your email address and your message, and sends all of it to me as an email. This website keeps no copy.'} I use it to answer you and, if we work together, to do the work. I don’t sell it, and I don’t put you on a mailing list.`]],
      ...only(turnstileSiteKey, ['The robot check', ['When you start filling in the form, Cloudflare Turnstile checks that you’re a person. It looks at your IP address and at technical details of your browser, and Cloudflare uses them to tell people from robots, as its <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Turnstile privacy notice</a> explains. If you’d rather not, write to me by email.']]),
      ['Who else handles it', [
        `Cloudflare delivers this website${analyticsToken && ' and counts the visits'}.${turnstileSiteKey && ' It also passes on what is sent with the form, and keeps a record of each message, with the beginning of its text, for up to 30 days.'} Google hosts my mailbox. Both keep information outside Canada too, including in the United States, where the law there applies to it.`,
        'I’d share a message with someone else only if you asked me to or the law made me.',
      ]],
      ['How long I keep it', ['Messages stay in my mailbox while we’re in touch or working together, and afterwards for as long as I may need to look something up. Ask me to delete yours and I will, unless the law says I have to keep it.']],
      ['What you can ask for', [
        `You can ask what I have about you, get a copy, have it corrected or deleted, or take back your permission to use it. Write to ${mail} and I’ll answer within 30 days.`,
        'If you’re not happy with the answer, you can complain to the <a href="https://www.priv.gc.ca/en/">Privacy Commissioner of Canada</a> or, in Quebec, to the <a href="https://www.cai.gouv.qc.ca/">Commission d’accès à l’information</a>.',
      ]],
      ['My projects', ['The apps and games I show here have their own websites, with their own rules. This page is only about this one.']],
    ],
  },
  pt: {
    title: 'Privacidade',
    description: 'O que Renan Rocha coleta neste site e por e-mail, por que, quem mais trata esses dados, por quanto tempo ficam guardados e como pedir para apagar.',
    lead: 'O que eu coleto neste site, por que, e como pedir para apagar.',
    changed: 'Última mudança',
    sections: [
      ['Quem sou eu', [`Sou Renan Rocha, engenheiro de software e designer, e moro perto de Moncton, em New Brunswick, no Canadá. Este é o meu site pessoal, e o responsável pelas informações pessoais aqui sou eu. Escreva para ${mail}.`]],
      ['Quando você visita', [
        'A Cloudflare hospeda este site. Para entregar a página e barrar ataques, ela trata o seu endereço IP, o nome do seu navegador e o endereço da página que você pediu. Posso ver uma amostra desses acessos nos relatórios de segurança da Cloudflare por até 31 dias.',
        'Se você usar o botão de cores claras ou escuras, o navegador guarda a sua escolha. Ela fica no seu aparelho.',
      ]],
      ...only(analyticsToken, ['Como conto as visitas', ['Uso o Cloudflare Web Analytics para saber quais páginas as pessoas leem, de que site ou país elas vêm, que tipo de navegador e aparelho usam e em quanto tempo a página carregou. Vejo totais, não quem você é, e nada fica gravado no seu aparelho.']]),
      ['Quando você me escreve', [`Recebo o seu endereço e o que você colocar na mensagem.${turnstileSiteKey && ' O formulário pede seu nome, seu e-mail e a mensagem, e me manda tudo por e-mail. Este site não guarda cópia.'} Uso isso para responder e, se formos trabalhar juntos, para fazer o trabalho. Não vendo seus dados nem coloco você em lista de e-mails.`]],
      ...only(turnstileSiteKey, ['A checagem contra robôs', ['Quando você começa a preencher o formulário, o Cloudflare Turnstile confere se você é uma pessoa. Ele olha o seu endereço IP e detalhes técnicos do navegador, e a Cloudflare usa isso para separar gente de robô, como explica o <a href="https://www.cloudflare.com/turnstile-privacy-policy/">aviso de privacidade do Turnstile</a>. Se preferir não passar por isso, me mande um e-mail.']]),
      ['Quem mais trata esses dados', [
        `A Cloudflare entrega este site${analyticsToken && ' e conta as visitas'}.${turnstileSiteKey && ' Ela também repassa o que é enviado pelo formulário e guarda um registro de cada mensagem, com o começo do texto, por até 30 dias.'} O Google hospeda a minha caixa de e-mail. As duas empresas também guardam informações fora do Canadá, inclusive nos Estados Unidos, onde vale a lei de lá.`,
        'Só mostro uma mensagem sua a outra pessoa se você pedir ou se a lei obrigar.',
      ]],
      ['Por quanto tempo guardo', ['As mensagens ficam na minha caixa enquanto estivermos em contato ou trabalhando juntos e, depois, pelo tempo em que eu ainda possa precisar consultar algo. Peça para apagar as suas e eu apago, a não ser que a lei me obrigue a guardar.']],
      ['O que você pode pedir', [
        `Você pode perguntar o que eu tenho sobre você, receber uma cópia, pedir para corrigir ou apagar, ou retirar a permissão de uso. Escreva para ${mail} e eu respondo em até 30 dias.`,
        'Se a resposta não resolver, você pode reclamar ao <a href="https://www.priv.gc.ca/en/">Comissário de Privacidade do Canadá</a> ou, no Quebec, à <a href="https://www.cai.gouv.qc.ca/">Commission d’accès à l’information</a>.',
      ]],
      ['Os projetos', ['Os aplicativos e jogos que mostro aqui têm seus próprios sites, com suas próprias regras. Esta página fala só deste.']],
    ],
  },
};

export function privacy(locale: Locale): Privacy {
  const found = texts[locale];
  if (!found) throw new Error(`src/i18n/privacy.ts has no "${locale}" text.`);
  return found;
}
