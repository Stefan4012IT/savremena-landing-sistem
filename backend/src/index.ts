// import type { Core } from '@strapi/strapi';
import { najboljaOdlukaLanding } from './data/najbolja-odluka'
import { novoOdeljenjeLanding } from './data/novo-odeljenje'
import { maloMestaLanding } from './data/malo-mesta'
import { nijeKasnoZaBoljuSkoluLanding } from './data/nije-kasno-za-bolju-skolu'
import { josNijeKasnoZaBoljuSkoluLanding } from './data/jos-nije-kasno-za-bolju-skolu'
import { NijeKasnoZaBoljuSkoluIsLanding } from './data/why-wait'
import { NijeKasnoZaBoljuSkoluIsLandingEn } from './data/why-wait-en'

const previousNajboljaOdlukaSlug = 'najbolja-odluka'
const previousHeroImageUrls = {
  beforeImageUrl: 'https://www.savremena-gimnazija.edu.rs/wp-content/uploads/2026/06/bad_feelings_01.png',
  afterImageUrl: 'https://www.savremena-gimnazija.edu.rs/wp-content/uploads/2026/06/good_feelings_01.png',
}
const previousModernEducationImageUrls = [
  'https://placehold.co/720x520/284379/ffffff',
  'https://placehold.co/720x520/284379/ffffff?text=Savremena+gimnazija',
]
const landingPopulate = [
  'seo',
  'hero',
  'emotionalTurn',
  'specialConditions',
  'modernEducation',
  'directions',
  'directionCards',
  'programChoice',
  'benefits',
  'benefitCards',
  'specialOffer',
  'enrollmentHelp',
  'leadForm',
  'testimonials',
  'testimonialCards',
  'footer',
]

function withMissingField(existing, seeded, field: string) {
  if (!existing) {
    return seeded
  }

  if (existing[field] || !seeded?.[field]) {
    return existing
  }

  return {
    ...existing,
    [field]: seeded[field],
  }
}

function withMissingCardFields(existingCards, seededCards, fields: string[]) {
  if (!existingCards?.length) {
    return seededCards
  }

  return existingCards.map((card, index) => {
    const seededCard = seededCards?.[index]

    if (!seededCard) {
      return card
    }

    return fields.reduce((nextCard, field) => {
      if (nextCard[field] || !seededCard[field]) {
        return nextCard
      }

      return {
        ...nextCard,
        [field]: seededCard[field],
      }
    }, card)
  })
}

function shouldUseSeededHeroImage(existingHero, field: 'beforeImageUrl' | 'afterImageUrl') {
  return !existingHero?.[field] || existingHero[field] === previousHeroImageUrls[field]
}

function shouldUseSeededModernEducationImage(existingModernEducation) {
  return (
    !existingModernEducation?.imageUrl ||
    previousModernEducationImageUrls.includes(existingModernEducation.imageUrl)
  )
}

function shouldUseSeededDirectionCards(existingCards) {
  return (
    !existingCards?.some((card) => card.title === 'Sportski smer') ||
    existingCards.some((card) => !card.details)
  )
}

function withPreservedMediaFields(existing, seeded, fields: string[]) {
  if (!existing) {
    return seeded
  }

  return fields.reduce(
    (nextValue, field) => ({
      ...nextValue,
      [field]: existing[field] || seeded?.[field],
    }),
    seeded,
  )
}

function withPreservedCardMediaFields(existingCards, seededCards, fields: string[]) {
  return seededCards.map((seededCard, index) => {
    const existingCard = existingCards?.[index]

    if (!existingCard) {
      return seededCard
    }

    return withPreservedMediaFields(existingCard, seededCard, fields)
  })
}

function getNovoOdeljenjeUpdateData(existingLanding) {
  return {
    ...novoOdeljenjeLanding,
    hero: withPreservedMediaFields(existingLanding.hero, novoOdeljenjeLanding.hero, [
      'beforeImageUrl',
      'afterImageUrl',
    ]),
    modernEducation: withPreservedMediaFields(
      existingLanding.modernEducation,
      novoOdeljenjeLanding.modernEducation,
      ['imageUrl'],
    ),
    directionCards: withPreservedCardMediaFields(
      existingLanding.directionCards,
      novoOdeljenjeLanding.directionCards,
      ['imageUrl'],
    ),
    benefitCards: withPreservedCardMediaFields(
      existingLanding.benefitCards,
      novoOdeljenjeLanding.benefitCards,
      ['imageUrl'],
    ),
    enrollmentHelp: withPreservedMediaFields(
      existingLanding.enrollmentHelp,
      novoOdeljenjeLanding.enrollmentHelp,
      ['advisorImageUrl'],
    ),
    testimonialCards: withPreservedCardMediaFields(
      existingLanding.testimonialCards,
      novoOdeljenjeLanding.testimonialCards,
      ['avatarImageUrl', 'videoImageUrl'],
    ),
  }
}

function shouldRefreshNovoOdeljenjeLanding(existingLanding) {
  return (
    existingLanding.seo?.title !== novoOdeljenjeLanding.seo.title ||
    existingLanding.gtmId !== novoOdeljenjeLanding.gtmId ||
    existingLanding.hero?.title !== novoOdeljenjeLanding.hero.title ||
    existingLanding.emotionalTurn?.title !== novoOdeljenjeLanding.emotionalTurn.title ||
    existingLanding.specialConditions?.eyebrow !== novoOdeljenjeLanding.specialConditions.eyebrow ||
    existingLanding.specialConditions?.title !== novoOdeljenjeLanding.specialConditions.title ||
    existingLanding.specialConditions?.imageUrl !== novoOdeljenjeLanding.specialConditions.imageUrl ||
    existingLanding.leadForm?.formName !== novoOdeljenjeLanding.leadForm.formName ||
    existingLanding.directionCards?.length !== novoOdeljenjeLanding.directionCards.length ||
    existingLanding.benefitCards?.length !== novoOdeljenjeLanding.benefitCards.length ||
    existingLanding.testimonialCards?.length !== novoOdeljenjeLanding.testimonialCards.length
  )
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    if (process.env.SKIP_LANDING_BOOTSTRAP === 'true') {
      return
    }

    let existingLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: najboljaOdlukaLanding.slug },
      populate: landingPopulate,
    })

    if (!existingLanding) {
      existingLanding = await strapi.documents('api::landing.landing').findFirst({
        filters: { slug: previousNajboljaOdlukaSlug },
        populate: landingPopulate,
      })
    }

    if (!existingLanding) {
      await strapi.documents('api::landing.landing').create({
        data: najboljaOdlukaLanding,
        status: 'published',
      })
    } else if (
      existingLanding.slug !== najboljaOdlukaLanding.slug ||
      (existingLanding.hero &&
        (shouldUseSeededHeroImage(existingLanding.hero, 'beforeImageUrl') ||
          shouldUseSeededHeroImage(existingLanding.hero, 'afterImageUrl'))) ||
      (existingLanding.modernEducation &&
        shouldUseSeededModernEducationImage(existingLanding.modernEducation)) ||
      (existingLanding.enrollmentHelp && !existingLanding.enrollmentHelp.advisorImageUrl) ||
      (existingLanding.leadForm && !existingLanding.leadForm.institution) ||
      shouldUseSeededDirectionCards(existingLanding.directionCards) ||
      existingLanding.directionCards?.some((card) => !card.imageUrl) ||
      existingLanding.benefitCards?.some((card) => !card.imageUrl) ||
      existingLanding.testimonialCards?.some((card) => !card.avatarImageUrl || (card.variant === 'video' && !card.videoImageUrl))
    ) {
      const landingUpdateData: Record<string, unknown> = {
        slug: najboljaOdlukaLanding.slug,
      }

      if (existingLanding.hero) {
        landingUpdateData.hero = {
          ...existingLanding.hero,
          beforeImageUrl: shouldUseSeededHeroImage(existingLanding.hero, 'beforeImageUrl')
            ? najboljaOdlukaLanding.hero.beforeImageUrl
            : existingLanding.hero.beforeImageUrl,
          afterImageUrl: shouldUseSeededHeroImage(existingLanding.hero, 'afterImageUrl')
            ? najboljaOdlukaLanding.hero.afterImageUrl
            : existingLanding.hero.afterImageUrl,
        }
      }

      if (existingLanding.modernEducation) {
        landingUpdateData.modernEducation = {
          ...existingLanding.modernEducation,
          imageUrl: shouldUseSeededModernEducationImage(existingLanding.modernEducation)
            ? najboljaOdlukaLanding.modernEducation.imageUrl
            : existingLanding.modernEducation.imageUrl,
        }
      }

      if (existingLanding.enrollmentHelp) {
        landingUpdateData.enrollmentHelp = withMissingField(
          existingLanding.enrollmentHelp,
          najboljaOdlukaLanding.enrollmentHelp,
          'advisorImageUrl',
        )
      }

      if (existingLanding.leadForm) {
        landingUpdateData.leadForm = withMissingCardFields(
          [existingLanding.leadForm],
          [najboljaOdlukaLanding.leadForm],
          [
            'childAgePlaceholder',
            'childAgeLabel',
            'institution',
            'formName',
            'submitLabel',
            'successTitle',
            'successMessage',
            'errorMessage',
          ],
        )[0]
      }

      if (existingLanding.directionCards?.length) {
        landingUpdateData.directionCards = shouldUseSeededDirectionCards(existingLanding.directionCards)
          ? najboljaOdlukaLanding.directionCards
          : withMissingCardFields(
              existingLanding.directionCards,
              najboljaOdlukaLanding.directionCards,
              ['imageUrl'],
            )
      }

      if (existingLanding.benefitCards?.length) {
        landingUpdateData.benefitCards = withMissingCardFields(
          existingLanding.benefitCards,
          najboljaOdlukaLanding.benefitCards,
          ['imageUrl'],
        )
      }

      if (existingLanding.testimonialCards?.length) {
        landingUpdateData.testimonialCards = withMissingCardFields(
          existingLanding.testimonialCards,
          najboljaOdlukaLanding.testimonialCards,
          ['avatarImageUrl', 'videoImageUrl'],
        )
      }

      await strapi.documents('api::landing.landing').update({
        documentId: existingLanding.documentId,
        data: landingUpdateData,
        status: 'published',
      })
    }

    const existingNovoOdeljenjeLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: novoOdeljenjeLanding.slug },
      populate: landingPopulate,
    })

    if (!existingNovoOdeljenjeLanding) {
      await strapi.documents('api::landing.landing').create({
        data: novoOdeljenjeLanding,
        status: 'published',
      })
    } else if (shouldRefreshNovoOdeljenjeLanding(existingNovoOdeljenjeLanding)) {
      await strapi.documents('api::landing.landing').update({
        documentId: existingNovoOdeljenjeLanding.documentId,
        data: getNovoOdeljenjeUpdateData(existingNovoOdeljenjeLanding),
        status: 'published',
      })
    }

    const existingMaloMestaLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: maloMestaLanding.slug },
      populate: ['seo', 'hero', 'programChoice', 'benefits', 'benefitCards', 'specialOffer', 'enrollmentHelp', 'leadForm', 'testimonials', 'testimonialCards'],
    })

    if (!existingMaloMestaLanding) {
      await strapi.documents('api::landing.landing').create({
        data: maloMestaLanding,
        status: 'published',
      })
    } else if (
      existingMaloMestaLanding.gtmId !== maloMestaLanding.gtmId ||
      existingMaloMestaLanding.seo?.title !== maloMestaLanding.seo.title ||
      existingMaloMestaLanding.seo?.description !== maloMestaLanding.seo.description ||
      existingMaloMestaLanding.seo?.ogImageUrl !== maloMestaLanding.seo.ogImageUrl ||
      existingMaloMestaLanding.hero?.title !== maloMestaLanding.hero.title ||
      existingMaloMestaLanding.hero?.eyebrow !== maloMestaLanding.hero.eyebrow ||
      existingMaloMestaLanding.hero?.lead !== maloMestaLanding.hero.lead ||
      existingMaloMestaLanding.programChoice?.title !== maloMestaLanding.programChoice.title ||
      existingMaloMestaLanding.programChoice?.paragraphs?.join('\n') !== maloMestaLanding.programChoice.paragraphs.join('\n') ||
      existingMaloMestaLanding.benefits?.title !== maloMestaLanding.benefits.title ||
      existingMaloMestaLanding.benefits?.eyebrow !== maloMestaLanding.benefits.eyebrow ||
      existingMaloMestaLanding.benefitCards?.length !== maloMestaLanding.benefitCards.length ||
      existingMaloMestaLanding.benefitCards?.some((card, index) => card.imageUrl !== maloMestaLanding.benefitCards[index]?.imageUrl) ||
      existingMaloMestaLanding.specialOffer?.title !== maloMestaLanding.specialOffer.title ||
      existingMaloMestaLanding.specialOffer?.eyebrow !== maloMestaLanding.specialOffer.eyebrow ||
      existingMaloMestaLanding.specialOffer?.text !== maloMestaLanding.specialOffer.text ||
      existingMaloMestaLanding.enrollmentHelp?.title !== maloMestaLanding.enrollmentHelp.title ||
      existingMaloMestaLanding.leadForm?.institutionLabel !== maloMestaLanding.leadForm.institutionLabel ||
      existingMaloMestaLanding.testimonials?.eyebrow !== maloMestaLanding.testimonials.eyebrow ||
      existingMaloMestaLanding.testimonials?.title !== maloMestaLanding.testimonials.title ||
      existingMaloMestaLanding.testimonialCards?.length !== maloMestaLanding.testimonialCards.length ||
      existingMaloMestaLanding.testimonialCards?.some(
        (card, index) => card.title !== maloMestaLanding.testimonialCards[index]?.title,
      )
    ) {
      await strapi.documents('api::landing.landing').update({
        documentId: existingMaloMestaLanding.documentId,
        data: {
          gtmId: maloMestaLanding.gtmId,
          seo: maloMestaLanding.seo,
          hero: maloMestaLanding.hero,
          programChoice: maloMestaLanding.programChoice,
          benefits: maloMestaLanding.benefits,
          benefitCards: maloMestaLanding.benefitCards,
          specialOffer: maloMestaLanding.specialOffer,
          enrollmentHelp: maloMestaLanding.enrollmentHelp,
          leadForm: maloMestaLanding.leadForm,
          testimonials: maloMestaLanding.testimonials,
          testimonialCards: maloMestaLanding.testimonialCards,
        },
        status: 'published',
      })
    }

    const existingNijeKasnoZaBoljuSkoluLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: nijeKasnoZaBoljuSkoluLanding.slug },
      populate: landingPopulate,
    })

    if (!existingNijeKasnoZaBoljuSkoluLanding) {
      await strapi.documents('api::landing.landing').create({
        data: nijeKasnoZaBoljuSkoluLanding,
        status: 'published',
      })
    } else if (
      existingNijeKasnoZaBoljuSkoluLanding.seo?.title !== nijeKasnoZaBoljuSkoluLanding.seo.title ||
      existingNijeKasnoZaBoljuSkoluLanding.seo?.description !== nijeKasnoZaBoljuSkoluLanding.seo.description ||
      existingNijeKasnoZaBoljuSkoluLanding.seo?.ogImageUrl !== nijeKasnoZaBoljuSkoluLanding.seo.ogImageUrl ||
      existingNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.text !== nijeKasnoZaBoljuSkoluLanding.emotionalTurn.text ||
      existingNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.paragraphs?.join('\n') !==
        nijeKasnoZaBoljuSkoluLanding.emotionalTurn.paragraphs.join('\n') ||
      existingNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.processTitle !==
        nijeKasnoZaBoljuSkoluLanding.emotionalTurn.processTitle ||
      existingNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.processText !==
        nijeKasnoZaBoljuSkoluLanding.emotionalTurn.processText ||
      existingNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.processPhone !==
        nijeKasnoZaBoljuSkoluLanding.emotionalTurn.processPhone ||
      existingNijeKasnoZaBoljuSkoluLanding.benefits?.title !== nijeKasnoZaBoljuSkoluLanding.benefits.title
    ) {
      await strapi.documents('api::landing.landing').update({
        documentId: existingNijeKasnoZaBoljuSkoluLanding.documentId,
        data: {
          seo: {
            ...existingNijeKasnoZaBoljuSkoluLanding.seo,
            title: nijeKasnoZaBoljuSkoluLanding.seo.title,
            description: nijeKasnoZaBoljuSkoluLanding.seo.description,
            ogImageUrl: nijeKasnoZaBoljuSkoluLanding.seo.ogImageUrl,
          },
          emotionalTurn: {
            ...existingNijeKasnoZaBoljuSkoluLanding.emotionalTurn,
            text: nijeKasnoZaBoljuSkoluLanding.emotionalTurn.text,
            paragraphs: nijeKasnoZaBoljuSkoluLanding.emotionalTurn.paragraphs,
            processTitle: nijeKasnoZaBoljuSkoluLanding.emotionalTurn.processTitle,
            processText: nijeKasnoZaBoljuSkoluLanding.emotionalTurn.processText,
            processPhone: nijeKasnoZaBoljuSkoluLanding.emotionalTurn.processPhone,
          },
          benefits: {
            ...existingNijeKasnoZaBoljuSkoluLanding.benefits,
            title: nijeKasnoZaBoljuSkoluLanding.benefits.title,
          },
        },
        status: 'published',
      })
    }

    const existingJosNijeKasnoZaBoljuSkoluLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: josNijeKasnoZaBoljuSkoluLanding.slug },
      populate: landingPopulate,
    })

    if (!existingJosNijeKasnoZaBoljuSkoluLanding) {
      await strapi.documents('api::landing.landing').create({
        data: josNijeKasnoZaBoljuSkoluLanding,
        status: 'published',
      })
    } else if (
      existingJosNijeKasnoZaBoljuSkoluLanding.seo?.title !== josNijeKasnoZaBoljuSkoluLanding.seo.title ||
      existingJosNijeKasnoZaBoljuSkoluLanding.seo?.description !== josNijeKasnoZaBoljuSkoluLanding.seo.description ||
      existingJosNijeKasnoZaBoljuSkoluLanding.seo?.ogImageUrl !== josNijeKasnoZaBoljuSkoluLanding.seo.ogImageUrl ||
      existingJosNijeKasnoZaBoljuSkoluLanding.modernEducation?.imageUrl !==
        josNijeKasnoZaBoljuSkoluLanding.modernEducation.imageUrl ||
      existingJosNijeKasnoZaBoljuSkoluLanding.directions?.title !==
        josNijeKasnoZaBoljuSkoluLanding.directions.title ||
      existingJosNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.processPhone !==
        josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.processPhone ||
      existingJosNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.processText !==
        josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.processText ||
      existingJosNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.text !==
        josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.text ||
      JSON.stringify(existingJosNijeKasnoZaBoljuSkoluLanding.emotionalTurn?.paragraphs ?? []) !==
        JSON.stringify(josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.paragraphs) ||
      existingJosNijeKasnoZaBoljuSkoluLanding.enrollmentHelp?.phonePrimary !==
        josNijeKasnoZaBoljuSkoluLanding.enrollmentHelp.phonePrimary ||
      existingJosNijeKasnoZaBoljuSkoluLanding.benefits?.title !==
        josNijeKasnoZaBoljuSkoluLanding.benefits.title ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[1]?.author !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[1]?.author ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[1]?.videoEmbedUrl !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[1]?.videoEmbedUrl ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[1]?.videoImageUrl !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[1]?.videoImageUrl ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.videoEmbedUrl !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.videoEmbedUrl ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.videoImageUrl !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.videoImageUrl ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.author !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.author ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.role !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.role ||
      existingJosNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.hideAttribution !==
        josNijeKasnoZaBoljuSkoluLanding.testimonialCards?.[3]?.hideAttribution ||
      existingJosNijeKasnoZaBoljuSkoluLanding.benefitCards?.[3]?.text !==
        josNijeKasnoZaBoljuSkoluLanding.benefitCards?.[3]?.text
    ) {
      await strapi.documents('api::landing.landing').update({
        documentId: existingJosNijeKasnoZaBoljuSkoluLanding.documentId,
        data: {
          seo: josNijeKasnoZaBoljuSkoluLanding.seo,
          modernEducation: {
            ...existingJosNijeKasnoZaBoljuSkoluLanding.modernEducation,
            imageUrl: josNijeKasnoZaBoljuSkoluLanding.modernEducation.imageUrl,
          },
          directions: {
            ...existingJosNijeKasnoZaBoljuSkoluLanding.directions,
            title: josNijeKasnoZaBoljuSkoluLanding.directions.title,
          },
          emotionalTurn: {
            ...existingJosNijeKasnoZaBoljuSkoluLanding.emotionalTurn,
            text: josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.text,
            paragraphs: josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.paragraphs,
            processTitle: josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.processTitle,
            processText: josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.processText,
            processPhone: josNijeKasnoZaBoljuSkoluLanding.emotionalTurn.processPhone,
          },
          enrollmentHelp: {
            ...existingJosNijeKasnoZaBoljuSkoluLanding.enrollmentHelp,
            phonePrimary: josNijeKasnoZaBoljuSkoluLanding.enrollmentHelp.phonePrimary,
          },
          benefits: {
            ...existingJosNijeKasnoZaBoljuSkoluLanding.benefits,
            title: josNijeKasnoZaBoljuSkoluLanding.benefits.title,
          },
          testimonialCards: josNijeKasnoZaBoljuSkoluLanding.testimonialCards,
          benefitCards: (existingJosNijeKasnoZaBoljuSkoluLanding.benefitCards ?? josNijeKasnoZaBoljuSkoluLanding.benefitCards).map(
            (card, index) => ({
              title: card.title,
              text: index === 3
                ? josNijeKasnoZaBoljuSkoluLanding.benefitCards[index].text
                : card.text,
              imageUrl: card.imageUrl,
            }),
          ),
        },
        status: 'published',
      })
    }

    const existingWhyWaitLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: NijeKasnoZaBoljuSkoluIsLanding.slug },
      populate: landingPopulate,
    })

    if (!existingWhyWaitLanding) {
      await strapi.documents('api::landing.landing').create({
        data: NijeKasnoZaBoljuSkoluIsLanding,
        status: 'published',
      })
    } else if (
      existingWhyWaitLanding.seo?.title !== NijeKasnoZaBoljuSkoluIsLanding.seo.title ||
      existingWhyWaitLanding.seo?.ogImageUrl !== NijeKasnoZaBoljuSkoluIsLanding.seo.ogImageUrl ||
      existingWhyWaitLanding.modernEducation?.imageUrl !== NijeKasnoZaBoljuSkoluIsLanding.modernEducation.imageUrl ||
      existingWhyWaitLanding.enrollmentHelp?.phonePrimary !== NijeKasnoZaBoljuSkoluIsLanding.enrollmentHelp.phonePrimary ||
      existingWhyWaitLanding.enrollmentHelp?.phoneSecondary !== NijeKasnoZaBoljuSkoluIsLanding.enrollmentHelp.phoneSecondary ||
      existingWhyWaitLanding.enrollmentHelp?.title !== NijeKasnoZaBoljuSkoluIsLanding.enrollmentHelp.title ||
      existingWhyWaitLanding.enrollmentHelp?.advisorImageUrl !== NijeKasnoZaBoljuSkoluIsLanding.enrollmentHelp.advisorImageUrl ||
      existingWhyWaitLanding.footer?.secondaryAddress !== NijeKasnoZaBoljuSkoluIsLanding.footer.secondaryAddress ||
      existingWhyWaitLanding.testimonials?.title !== NijeKasnoZaBoljuSkoluIsLanding.testimonials.title ||
      existingWhyWaitLanding.testimonialCards?.[1]?.videoEmbedUrl !== NijeKasnoZaBoljuSkoluIsLanding.testimonialCards?.[1]?.videoEmbedUrl ||
      existingWhyWaitLanding.testimonialCards?.[1]?.author !== NijeKasnoZaBoljuSkoluIsLanding.testimonialCards?.[1]?.author ||
      existingWhyWaitLanding.testimonialCards?.[3]?.videoEmbedUrl !== NijeKasnoZaBoljuSkoluIsLanding.testimonialCards?.[3]?.videoEmbedUrl ||
      existingWhyWaitLanding.testimonialCards?.[3]?.videoImageUrl !== NijeKasnoZaBoljuSkoluIsLanding.testimonialCards?.[3]?.videoImageUrl ||
      existingWhyWaitLanding.testimonialCards?.[3]?.title !== NijeKasnoZaBoljuSkoluIsLanding.testimonialCards?.[3]?.title ||
      existingWhyWaitLanding.testimonialCards?.[3]?.author !== NijeKasnoZaBoljuSkoluIsLanding.testimonialCards?.[3]?.author
    ) {
      // Keep the local CMS record fully aligned with the current IS landing content.
      await strapi.documents('api::landing.landing').update({
        documentId: existingWhyWaitLanding.documentId,
        data: NijeKasnoZaBoljuSkoluIsLanding,
        status: 'published',
      })
    }

    if (
      existingWhyWaitLanding &&
      (existingWhyWaitLanding.emotionalTurn?.text !== NijeKasnoZaBoljuSkoluIsLanding.emotionalTurn.text ||
        JSON.stringify(existingWhyWaitLanding.emotionalTurn?.paragraphs ?? []) !==
          JSON.stringify(NijeKasnoZaBoljuSkoluIsLanding.emotionalTurn.paragraphs) ||
        existingWhyWaitLanding.emotionalTurn?.processTitle !== NijeKasnoZaBoljuSkoluIsLanding.emotionalTurn.processTitle ||
        existingWhyWaitLanding.emotionalTurn?.processText !== NijeKasnoZaBoljuSkoluIsLanding.emotionalTurn.processText ||
        existingWhyWaitLanding.emotionalTurn?.processPhone !== NijeKasnoZaBoljuSkoluIsLanding.emotionalTurn.processPhone)
    ) {
      await strapi.documents('api::landing.landing').update({
        documentId: existingWhyWaitLanding.documentId,
          data: {
          emotionalTurn: NijeKasnoZaBoljuSkoluIsLanding.emotionalTurn,
        },
        status: 'published',
      })
    }

    if (existingWhyWaitLanding?.specialOffer?.title === 'Iskoristite priliku da obezbedite mesto u Savremenoj osnovnoj školi') {
      await strapi.documents('api::landing.landing').update({
        documentId: existingWhyWaitLanding.documentId,
        data: {
          specialOffer: {
            ...existingWhyWaitLanding.specialOffer,
            title: NijeKasnoZaBoljuSkoluIsLanding.specialOffer.title,
          },
        },
        status: 'published',
      })
    }

    if (existingWhyWaitLanding?.modernEducation?.title === 'Savremeno obrazovanje u svakom pogledu') {
      await strapi.documents('api::landing.landing').update({
        documentId: existingWhyWaitLanding.documentId,
        data: {
          modernEducation: {
            ...existingWhyWaitLanding.modernEducation,
            eyebrow: NijeKasnoZaBoljuSkoluIsLanding.modernEducation.eyebrow,
            title: NijeKasnoZaBoljuSkoluIsLanding.modernEducation.title,
            text: NijeKasnoZaBoljuSkoluIsLanding.modernEducation.text,
            paragraphs: NijeKasnoZaBoljuSkoluIsLanding.modernEducation.paragraphs,
          },
        },
        status: 'published',
      })
    }

    const existingWhyWaitEnglishLanding = await strapi.documents('api::landing.landing').findFirst({
      filters: { slug: NijeKasnoZaBoljuSkoluIsLandingEn.slug },
      populate: landingPopulate,
    })

    if (!existingWhyWaitEnglishLanding) {
      await strapi.documents('api::landing.landing').create({
        data: NijeKasnoZaBoljuSkoluIsLandingEn,
        status: 'published',
      })
    } else if (
      existingWhyWaitEnglishLanding.seo?.title !== NijeKasnoZaBoljuSkoluIsLandingEn.seo.title ||
      existingWhyWaitEnglishLanding.testimonials?.title !== NijeKasnoZaBoljuSkoluIsLandingEn.testimonials.title ||
      existingWhyWaitEnglishLanding.testimonialCards?.[3]?.videoImageUrl !== NijeKasnoZaBoljuSkoluIsLandingEn.testimonialCards?.[3]?.videoImageUrl
    ) {
      await strapi.documents('api::landing.landing').update({
        documentId: existingWhyWaitEnglishLanding.documentId,
        data: NijeKasnoZaBoljuSkoluIsLandingEn,
        status: 'published',
      })
    }

    try {
      const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' },
      })

      if (!publicRole) {
        return
      }

      for (const action of ['api::landing.landing.find', 'api::landing.landing.findOne']) {
        const permission = await strapi.query('plugin::users-permissions.permission').findOne({
          where: {
            action,
            role: publicRole.id,
          },
        })

        if (!permission) {
          await strapi.query('plugin::users-permissions.permission').create({
            data: {
              action,
              role: publicRole.id,
              enabled: true,
            },
          })
        } else if (!permission.enabled) {
          await strapi.query('plugin::users-permissions.permission').update({
            where: { id: permission.id },
            data: { enabled: true },
          })
        }
      }
    } catch (error) {
      strapi.log.warn(`Could not seed public landing permissions: ${error}`)
    }
  },
};
