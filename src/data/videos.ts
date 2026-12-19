// The videos on the landing page (src/components/Videos.astro): the first one is in the large player when the page
// opens, and all of them are thumbnails under it; a click on one plays it in the player. Nothing loads from YouTube
// before someone presses play or a thumbnail.
//
//   youtube      the video's id, the part after watch?v= in its address
//   poster       a 16:9 still in src/assets/videa/; YouTube's own thumbnail, or a frame from the video if the
//                thumbnail is clickbait (i.ytimg.com/vi/<id>/maxres1.jpg, maxres2.jpg and maxres3.jpg are frames)
//   title, about sk and en; say who speaks, how long it is and that it's in English
//   credit       the channel, linked to credit_url; one per language if it needs translating
import type { ImageMetadata } from 'astro';
import doNotAccept from '../assets/videa/do-not-accept.jpg';
import kurzgesagt from '../assets/videa/kurzgesagt.jpg';
import hinton from '../assets/videa/hinton-60-minutes.jpg';
import bengio from '../assets/videa/bengio-ted.jpg';
import aiInContext from '../assets/videa/ai-in-context.jpg';

interface Text {
  sk: string;
  en: string;
}

export interface GalleryVideo {
  youtube: string;
  poster: ImageMetadata;
  title: Text;
  about: Text;
  credit: string | Text;
  credit_url: string;
}

export const videos: GalleryVideo[] = [
  {
    youtube: '6vxSjxOL8GQ',
    poster: doNotAccept,
    title: { sk: 'Do Not Accept', en: 'Do Not Accept' },
    about: {
      sk: 'Krátky film kampane „AI companies are building our future on their terms“. Minúta a pol, po anglicky.',
      en: 'A short campaign film, “AI companies are building our future on their terms”. A minute and a half.',
    },
    credit: { sk: "Do Not Accept, kampaň MIRI a Don't Panic", en: "Do Not Accept, a campaign by MIRI and Don't Panic" },
    credit_url: 'https://donotaccept.ai/',
  },
  {
    youtube: 'fa8k8IQ1_X0',
    poster: kurzgesagt,
    title: { sk: 'Posledný vynález ľudstva?', en: "A.I. – Humanity's Final Invention?" },
    about: {
      sk: 'Animované vysvetlenie, čo by znamenalo, keby AI prekonala ľudskú inteligenciu. 17 minút, po anglicky.',
      en: 'An animated explainer on what it would mean for AI to surpass human intelligence. 17 minutes.',
    },
    credit: 'Kurzgesagt – In a Nutshell',
    credit_url: 'https://www.youtube.com/@kurzgesagt',
  },
  {
    youtube: 'qrvK_KuIeJk',
    poster: hinton,
    title: { sk: 'Geoffrey Hinton v relácii 60 Minutes', en: 'Geoffrey Hinton on 60 Minutes' },
    about: {
      sk: 'Nositeľ Nobelovej ceny a jeden z priekopníkov dnešnej AI o tom, prečo sa obáva toho, čo pomohol vytvoriť. 13 minút, po anglicky.',
      en: 'The Nobel laureate and one of the pioneers of today’s AI on why he fears what he helped create. 13 minutes.',
    },
    credit: '60 Minutes',
    credit_url: 'https://www.youtube.com/@60minutes',
  },
  {
    youtube: 'qe9QSCF-d88',
    poster: bengio,
    title: { sk: 'Yoshua Bengio: Riziká AI a bezpečnejšia cesta', en: 'Yoshua Bengio: The catastrophic risks of AI — and a safer path' },
    about: {
      sk: 'Jeden z najcitovanejších vedcov na svete o rizikách AI, ktorá koná samostatne, a o tom, čo s tým robiť. Prednáška TED, 15 minút, po anglicky.',
      en: 'One of the world’s most cited scientists on the risks of AI that acts on its own, and what to do about them. A TED talk, 15 minutes.',
    },
    credit: 'TED',
    credit_url: 'https://www.youtube.com/@TED',
  },
  {
    youtube: '5KVDDfAkRgc',
    poster: aiInContext,
    title: { sk: 'Nie sme pripravení na superinteligenciu', en: "We're not ready for superintelligence" },
    about: {
      sk: 'Scenár AI 2027 krok za krokom: ako by mohol prebehnúť rýchly nástup superinteligencie. 34 minút, po anglicky.',
      en: 'The AI 2027 scenario step by step: how a fast arrival of superintelligence could unfold. 34 minutes.',
    },
    credit: 'AI In Context',
    credit_url: 'https://www.youtube.com/@AI_In_Context',
  },
];
