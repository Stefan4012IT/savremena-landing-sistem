import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defaultLandingData as najboljaOdluka } from '../src/landings/najbolja-odluka/landingContent.js'
import { defaultLandingData as desetSlobodnihMesta } from '../src/landings/10-slobodnih-mesta/landingContent.js'
import { defaultLandingData as nijeKasnoZaBoljuSkolu } from '../src/landings/nije-kasno-za-bolju-skolu-sg/landingContent.js'
import { defaultLandingData as josNijeKasnoZaBoljuSkolu } from '../src/landings/nije-kasno-za-bolju-skolu-sos/landingContent.js'
import { defaultDataContent as upisJeOtvorenSos } from '../src/landings/upis-je-otvoren-sos/dataContent.js'
import { defaultDataContent as upisJeOtvorenSosAbTest } from '../src/landings/upis-je-otvoren-sos-ab-test/dataContent.js'
import { defaultDataContent as upisJeOtvorenSg } from '../src/landings/upis-je-otvoren-sg/dataContent.js'
import { defaultDataContent as upisJeOtvorenIs } from '../src/landings/upis-je-otvoren-is/dataContent.js'
import { defaultDataContent as upisJeOtvorenIsSerbian } from '../src/landings/upis-je-otvoren-is/dataContent.sr.js'
import { defaultDataContent as microlearningEnglish } from '../src/landings/microlearning-advantage-programme-is/dataContent.js'
import { defaultDataContent as microlearningSerbian } from '../src/landings/microlearning-advantage-programme-is/dataContent.sr.js'
import { defaultDataContent as softskillsIs } from '../src/landings/softskills-is/dataContent.js'
import { defaultDataContent as softskillsIsSerbian } from '../src/landings/softskills-is/dataContent.sr.js'
import { defaultDataContent as openDayIsSecondary } from '../src/landings/open-day-is-secondary/dataContent.js'
import { defaultDataContent as openDayIsSecondarySerbian } from '../src/landings/open-day-is-secondary/dataContent.sr.js'
import { defaultLandingData as whyWait } from '../src/landings/nije-kasno-za-bolju-skolu-is/landingContent.js'
import { defaultLandingData as whyWaitEnglish } from '../src/landings/nije-kasno-za-bolju-skolu-is/landingContent.en.js'
import { defaultLandingData as novoOdeljenje } from '../src/landings/novo-odeljenje/landingContent.js'
import { defaultLandingData as maloMesta } from '../src/landings/malo-mesta/landingContent.js'
import { defaultLandingData as softskillsSosSg } from '../src/landings/softskills-sos-sg/landingContent.js'
import { defaultLandingData as lifeskillsSos } from '../src/landings/lifeskills-sos/landingContent.js'
import { defaultLandingData as blackFridaySosSg } from '../src/landings/black-friday-sos-sg/landingContent.js'
import { defaultDataContent as blackFridayIs } from '../src/landings/black-friday-is/dataContent.js'
import { defaultDataContent as blackFridayIsSerbian } from '../src/landings/black-friday-is/dataContent.sr.js'
import { defaultDataContent as newYearIs } from '../src/landings/novogodisnja-akcija-is/dataContent.js'
import { defaultDataContent as newYearIsSerbian } from '../src/landings/novogodisnja-akcija-is/dataContent.sr.js'
import { defaultLandingData as newYearSosSg } from '../src/landings/novogodisnja-akcija-sos-sg/landingContent.js'
import { defaultLandingData as praviTrenutakSosSg } from '../src/landings/pravi-trenutak-sos-sg/landingContent.js'
import { defaultDataContent as praviTrenutakIs } from '../src/landings/pravi-trenutak-is/dataContent.js'
import { defaultDataContent as praviTrenutakIsSerbian } from '../src/landings/pravi-trenutak-is/dataContent.sr.js'
import { defaultLandingData as parentEducation } from '../src/landings/besplatna-edukacija-za-roditelje/landingContent.js'
import { defaultLandingData as globtrotters } from '../src/landings/globtrotters-sos/landingContent.js'

const distDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const templatePath = path.join(distDirectory, 'index.html')
const siteUrl = (process.env.VITE_PUBLIC_SITE_URL || 'https://iss.savremena.edu.rs').replace(/\/$/, '')

const landingData = [
  najboljaOdluka,
  desetSlobodnihMesta,
  nijeKasnoZaBoljuSkolu,
  josNijeKasnoZaBoljuSkolu,
  upisJeOtvorenSos,
  upisJeOtvorenSosAbTest,
  upisJeOtvorenSg,
  upisJeOtvorenIs,
  upisJeOtvorenIsSerbian,
  microlearningEnglish,
  microlearningSerbian,
  softskillsIs,
  softskillsIsSerbian,
  openDayIsSecondary,
  openDayIsSecondarySerbian,
  whyWait,
  whyWaitEnglish,
  novoOdeljenje,
  maloMesta,
  softskillsSosSg,
  lifeskillsSos,
  blackFridaySosSg,
  blackFridayIs,
  blackFridayIsSerbian,
  newYearIs,
  newYearIsSerbian,
  newYearSosSg,
  praviTrenutakSosSg,
  praviTrenutakIs,
  praviTrenutakIsSerbian,
  parentEducation,
  globtrotters,
  {
    ...globtrotters,
    slug: `${globtrotters.slug}/hvala`,
    seo: { ...globtrotters.seo, title: 'Prijava je primljena | Globtrotters' },
  },
  {
    ...parentEducation,
    slug: `${parentEducation.slug}/hvala`,
    seo: {
      ...parentEducation.seo,
      title: 'Prijava za predavanje je primljena | Savremena gimnazija',
    },
  },
]

const defaultTitle = 'Savremena obrazovna grupa'
const defaultDescription = 'Savremeno obrazovanje za sigurnu budućnost učenika.'

const institutionNames = {
  SOS: 'Savremena osnovna škola',
  SG: 'Savremena gimnazija',
  IS: 'International School',
  'SOS+SG': 'Savremena',
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function metadataTags(data) {
  const title = data.seo?.title || defaultTitle
  const description = data.seo?.description || defaultDescription
  const canonicalUrl = `${siteUrl}/${data.slug}`
  const imageUrl = data.seo?.ogImageUrl || ''
  const siteName = institutionNames[String(data.brandScope).trim().toUpperCase()] || 'Savremena obrazovna grupa'
  const tags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${data.locale === 'en' ? 'en_GB' : 'sr_RS'}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="${imageUrl ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  ]

  if (imageUrl) {
    tags.push(
      `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
      `<meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />`,
      `<meta property="og:image:alt" content="${escapeHtml(title)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    )
  }

  return tags.join('\n    ')
}

const template = fs.readFileSync(templatePath, 'utf8')

for (const data of landingData) {
  const routeDirectory = path.join(distDirectory, data.slug)
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(data.seo?.title || defaultTitle)}</title>`)

  if (data.locale === 'en') {
    html = html.replace(/<html\s+lang=["']sr["']/i, '<html lang="en"')
  }

  html = html.replace(/<meta\s+name=["']description["'][^>]*>\n?/gi, '')
  html = html.replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\n?/gi, '')
  html = html.replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\n?/gi, '')
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>\n?/gi, '')
  html = html.replace('</head>', `${metadataTags(data)}\n  </head>`)

  fs.mkdirSync(routeDirectory, { recursive: true })
  fs.writeFileSync(path.join(routeDirectory, 'index.html'), html)
}

fs.writeFileSync(
  path.join(distDirectory, 'serve.json'),
  JSON.stringify({
    rewrites: landingData.flatMap(({ slug }) => [
      { source: `/${slug}`, destination: `/${slug}/index.html` },
      { source: `/${slug}/`, destination: `/${slug}/index.html` },
    ]),
  }, null, 2),
)

console.log(`Generated static metadata pages for ${landingData.length} landing routes.`)
