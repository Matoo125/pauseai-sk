// Our events, shown on the landing page above the photos (src/components/Events.astro).
// Once its `end` has passed, an event moves by itself into the collapsed list of past events, newest first.
// Keep it here; it is the page's event history.
//
//   start, end   date and time with the Slovak offset: +01:00 in winter, +02:00 in summer
//   repeats      for a regular meeting, in place of start and end: when it takes place
//   sk, en       one or two sentences about it; say who organises it if it isn't us
//   image        optional: the invitation's picture, a file in src/assets/akcie/pozvanky/
import type { ImageMetadata } from 'astro';
import rationality from '../assets/akcie/pozvanky/2026-12-03-umenie-racionality.jpg';
import giving from '../assets/akcie/pozvanky/2026-12-17-effective-giving-party.jpg';
import countryCall from '../assets/akcie/pozvanky/2026-12-30-prvy-hovor-pauseai-slovensko.jpg';
import { whatsappHref } from './site';

interface Text {
  sk: string;
  en: string;
}

export type UpcomingEvent = {
  /** A name, or one per language where it is translated. */
  title: string | Text;
  place: Text;
  about: Text;
  url: string;
  /** What the link says. */
  link: Text;
  image?: ImageMetadata;
} & ({ start: string; end: string } | { repeats: Text });

export const events: UpcomingEvent[] = [
  {
    start: '2026-12-03T18:00:00+01:00',
    end: '2026-12-03T22:00:00+01:00',
    title: 'Umenie racionality',
    place: { sk: 'Teabar.sk, Zámocká 18, Bratislava', en: 'Teabar.sk, Zámocká 18, Bratislava' },
    about: {
      sk: 'Viliam Búr o racionalistoch: čo ich motivuje, odkiaľ ich myšlienky pochádzajú a ako to súvisí s umelou inteligenciou. Organizuje Efektívny altruizmus Slovensko.',
      en: 'Viliam Búr on the rationalists: what drives them, where their ideas come from and what it has to do with artificial intelligence. Hosted by Effective Altruism Slovakia. In Slovak.',
    },
    url: 'https://luma.com/s5ypm6am',
    image: rationality,
    link: { sk: 'Podrobnosti a registrácia', en: 'Details and registration' },
  },
  {
    start: '2026-12-17T18:00:00+01:00',
    end: '2026-12-17T21:00:00+01:00',
    title: 'Effective Giving Party',
    place: { sk: 'Teabar.sk, Zámocká 18, Bratislava', en: 'Teabar.sk, Zámocká 18, Bratislava' },
    about: {
      sk: 'Večer prednášok a diskusie o tom, kam darovať. Úvod o rozhodovaní pri hlbokej neistote má Adam Timlett, krátko sa predstaví aj PauseAI. Na záver spoločne rozhodneme, kam peniaze pôjdu. Organizuje Efektívny altruizmus Slovensko. V angličtine.',
      en: 'An evening of talks and discussion on where to give. Adam Timlett opens with a talk on deciding under deep uncertainty, and PauseAI is among the groups presenting. At the end we decide together where the money goes. Hosted by Effective Altruism Slovakia. In English.',
    },
    url: 'https://luma.com/nnaorwtx',
    image: giving,
    link: { sk: 'Podrobnosti a registrácia', en: 'Details and registration' },
  },
  {
    start: '2026-12-30T18:00:00+01:00',
    end: '2026-12-30T19:00:00+01:00',
    title: { sk: 'Prvý celoslovenský hovor PauseAI', en: 'PauseAI Slovakia first country call' },
    place: { sk: 'Online, Google Meet', en: 'Online, Google Meet' },
    about: {
      sk: 'Otvorený hovor s medzinárodným tímom PauseAI o tom, ako by mohla vyzerať oficiálna slovenská skupina hnutia. Netreba žiadne odborné znalosti, stačí zvedavosť a otázky. Organizuje Irina Tavera z vedenia PauseAI. V angličtine.',
      en: "An open call with the PauseAI international team about what an official Slovak country group could look like. No expertise needed, just curiosity and questions. Hosted by Irina Tavera, PauseAI's organizing director. In English.",
    },
    url: 'https://luma.com/3e4a2uez',
    image: countryCall,
    link: { sk: 'Podrobnosti a registrácia', en: 'Details and registration' },
  },
  {
    repeats: { sk: 'Každú nedeľu o 11:00', en: 'Every Sunday at 11:00 CET' },
    title: { sk: 'Online hovor', en: 'Online call' },
    place: { sk: 'Online', en: 'Online' },
    about: {
      sk: 'Pravidelný hovor, na ktorom plánujeme ďalšie kroky. Odkaz posielame do WhatsApp skupiny.',
      en: 'A regular call where we plan what comes next, mostly in Slovak. The link is shared in the WhatsApp group.',
    },
    url: whatsappHref,
    link: { sk: 'Otvoriť WhatsApp skupinu', en: 'Open the WhatsApp group' },
  },
];
