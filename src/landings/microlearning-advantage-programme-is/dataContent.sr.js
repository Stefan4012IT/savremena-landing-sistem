import { defaultDataContent as baseDataContent } from './baseDataContent.js'

export const defaultDataContent = {
  ...baseDataContent,
  slug: 'microlearning-advantage-programme',
  apiSlug: 'microlearning-advantage-programme-sr',
  locale: 'sr',
  name: 'Microlearning Advantage Programme | International School',
  seo: {
    title: 'Microlearning Advantage Programme | International School',
    description:
      'Otkrijte Microlearning Advantage Programme u International Schoolu: metode učenja prilagođene potrebama vašeg deteta za razvoj potencijala i Cambridge uspeh.',
    ogImageUrl: 'https://www.international-school.edu.rs/wp-content/uploads/2026/12/og_microlearning_1200x628.jpg',
  },
  hero: {
    ...baseDataContent.hero,
    titleFirstLine: 'Upis za',
    titleSecondLine: '2027/28. je u',
    titleEmphasis: 'TOKU!',
    copyBefore: 'Iskoristite najbolji trenutak i obezbedite prestižno ',
    copyCambridge: 'Cambridge',
    copyBetween: ' obrazovanje po ',
    copyLowest: 'povlašćenim',
    copyAfter: ' cenama.',
  },
  emotionalTurn: {
    ...baseDataContent.emotionalTurn,
    eyebrow: '',
    title: 'Upis je počeo – obezbedite mesto na vreme!',
    text: '',
    paragraphs: [
      'Upis u International School je počeo, a sada je pravi trenutak da svom detetu obezbedite mesto za narednu školsku godinu.',
      'Upravo sada je idealan trenutak da upoznate program i sve prednosti International School, kao i da na vreme svom detetu obezbedite mesto u željenom razredu.',
      'Broj mesta je ograničen, zato preporučujemo da prijavu ne odlažete.',
    ],
    processTitle: 'Kako izgleda proces upisa?',
    processText:
      'Dovoljno je da se prijavite online ili nas pozovete na 011/40-11-220. Konsultanti za upis će vam predstaviti program, odgovoriti na sva pitanja i pomoći vam tokom celog procesa.',
    processPhone: '011/40-11-220',
    ctaText: 'Započnite upis već danas i obezbedite svom detetu mesto u International School.',
  },
  leadForm: {
    ...baseDataContent.leadForm,
    formName: 'microlearning-advantage-programme - is - sr',
  },
}
