import { useLandingData } from '../useLandingData'
import { englishMicrolearningContent as english } from '../microlearningContent.en'
import { PhotoMarquee } from './PhotoMarquee'
import understandingIcon from '../assets/icons/understanding.png'
import potentialIcon from '../assets/icons/potential.png'
import motivationIcon from '../assets/icons/motivation.png'
import responsiveTeachingIcon from '../assets/icons/responsive-teaching.png'
import confidenceIcon from '../assets/icons/confidence.png'
import independenceIcon from '../assets/icons/independence.png'

const benefitIcons = [understandingIcon, potentialIcon, motivationIcon, responsiveTeachingIcon, confidenceIcon, independenceIcon]

const approaches = [
  ['Edukacija i sertifikacija nastavnika u oblasti neurodivergentnosti', 'Nastavnici i stručni tim škole prolaze višemesečnu coaching obuku sa ciljem sticanja sertifikacije i dodatne ekspertize u oblasti neurodivergentnosti. Fokus obuke je na razumevanju različitih načina na koje učenici razmišljaju, uče, komuniciraju i usvajaju znanje, kao i na primeni nastavnih metoda koje uvažavaju njihove individualne kognitivne karakteristike, sposobnosti i potrebe.'],
  ['Nastavne metode zasnovane na istraživanju', 'International School sprovodi istraživanje faktora koji utiču na usvajanje znanja – od načina obrade informacija i održavanja pažnje, preko boje glasa nastavnika, do strukture i izbora nastavnih materijala. Rezultati istraživanja biće osnova za unapređenje nastavnog procesa prema stvarnim potrebama učenika.'],
  ['Microlearning planovi i metakognitivne strategije', 'U zavisnosti od potreba učenika, program obuhvata prilagođavanje nastavnih metoda i didaktičkih materijala, primenu metakognitivnih strategija i kreiranje microlearning planova koji omogućavaju postepeno savladavanje složenijih sadržaja.'],
]

const benefits = [
  ['Bolje razumevanje i usvajanje znanja', 'Kombinovanje vizuelnih, auditivnih, praktičnih i interaktivnih metoda otvara više mogućnosti za razumevanje gradiva.'],
  ['Razvoj sposobnosti i potencijala', 'Prepoznavanje sopstvenih snaga pomaže učenicima da razvijaju sposobnosti i prevazilaze izazove u učenju.'],
  ['Veća motivacija za učenje', 'Raznovrsne nastavne metode podstiču radoznalost, istraživanje i aktivnije učestvovanje na časovima.'],
  ['Nastava koja odgovara potrebama učenika', 'Način predstavljanja gradiva uvažava faktore koji utiču na pažnju, koncentraciju i usvajanje informacija.'],
  ['Više samopouzdanja', 'Razumevanje sopstvenih sposobnosti i prepoznavanje napretka podstiču sigurnost u znanje.'],
  ['Veća samostalnost u učenju', 'Učenici razvijaju efikasnije strategije učenja koje mogu da koriste tokom celokupnog obrazovanja.'],
]

function ArtworkSpace({ name, icon = false, dimensions = '1200 × 750 px' }) {
  const { locale } = useLandingData()
  return (
    <div className={`microlearning-advantage-programme-artwork${icon ? ' microlearning-advantage-programme-artwork--icon' : ''}`} role="img" aria-label={locale === 'en' ? `Illustration placeholder: ${icon ? 'icon' : 'programme'}, ${icon ? '264 × 264 px' : dimensions}` : `Predviđeno mesto za ilustraciju: ${name}`}>
      <span aria-hidden="true">{icon ? '✦' : 'IS'}</span>
      <small>{icon ? '264 × 264 px' : dimensions}</small>
    </div>
  )
}

export function MicrolearningSections() {
  const { locale } = useLandingData()
  const isEnglish = locale === 'en'
  return (
    <>
      <section className="microlearning-advantage-programme-program" aria-labelledby="microlearning-program-title">
        <div className="microlearning-advantage-programme-landing-container">
          <p className="microlearning-advantage-programme-micro-eyebrow">Microlearning Advantage Programme</p>
          <h2 id="microlearning-program-title">{isEnglish ? english.title : "Microlearning Advantage Programme – inovativni program za uspešnije učenje"}</h2>
          <p className="microlearning-advantage-programme-program__intro">{isEnglish ? english.intro : "U International Schoolu proces učenja razvija se kroz poseban program koji se prilagođava svakom učeniku i podržava razvoj njegovih potencijala, zasnovan na stručnom usavršavanju nastavnika, istraživanju kognitivnih procesa i savremenim svetskim praksama u obrazovanju."}</p>
          <div className="microlearning-advantage-programme-program__grid">
            {(isEnglish ? english.approaches : approaches).map(([title, copy], index) => (
              <article className="microlearning-advantage-programme-program__card" key={title}>
                <img
                  className="microlearning-advantage-programme-program__image"
                  src={`https://www.international-school.edu.rs/wp-content/uploads/2026/12/mclr_adventage_${index + 1}.jpg`}
                  alt={title}
                  width="1200"
                  height="750"
                  loading="lazy"
                />
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
          <p className="microlearning-advantage-programme-program__statement">{isEnglish ? english.statement : "Ključ uspeha naših učenika leži u prilagođavanju metoda učenja njihovim individualnim sposobnostima i potrebama. Razumevanjem načina na koji svaki učenik razmišlja i usvaja znanje omogućavamo mu da razvije svoj puni potencijal, ostvari izuzetne akademske rezultate i dostigne visoke Cambridge standarde obrazovanja."}</p>
        </div>
      </section>

      <PhotoMarquee />
      <section className="microlearning-advantage-programme-outcomes" aria-labelledby="microlearning-outcomes-title">
        <div className="microlearning-advantage-programme-landing-container">
          <p className="microlearning-advantage-programme-micro-eyebrow">{isEnglish ? "Benefits for your child" : "Prednosti za vaše dete"}</p>
          <h2 id="microlearning-outcomes-title">{isEnglish ? english.outcomesTitle : "Šta ovakav način obrazovanja znači za vaše dete?"}</h2>
          <div className="microlearning-advantage-programme-outcomes__grid">
            {(isEnglish ? english.benefits : benefits).map(([title, copy], index) => (
              <article className="microlearning-advantage-programme-outcomes__card" key={title}>
                <img className="microlearning-advantage-programme-outcomes__icon" src={benefitIcons[index]} alt="" width="88" height="88" loading="lazy" />
                <h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
          <a className="microlearning-advantage-programme-micro-button" href="#prijava">{isEnglish ? english.cta : "Otkrijte mogućnosti za svoje dete"} <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="microlearning-advantage-programme-understanding" aria-labelledby="microlearning-understanding-title">
        <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-understanding__inner">
          <div>
            <p className="microlearning-advantage-programme-micro-eyebrow">One Classroom. Many Brains</p>
            <h2 id="microlearning-understanding-title">{isEnglish ? english.understandingTitle : "Uspešnije učenje počinje boljim razumevanjem učenika"}</h2>
            <p>{isEnglish ? english.understanding[0] : "U International Schoolu neurodivergentnost se posmatra iz perspektive potencijala, a ne ograničenja. Nastavnici i stručni tim kroz specijalizovanu obuku razvijaju ekspertizu za rad sa neurodivergentnim učenicima, primenu savremenih strategija učenja i prepoznavanje njihovih kognitivnih snaga."}</p>
            <p>{isEnglish ? english.understanding[1] : "Nastavne metode unapređuju se na osnovu istraživanja faktora koji utiču na proces učenja, sa ciljem da učenici efikasnije usvajaju znanje, prevazilaze izazove i razvijaju svoje sposobnosti uz očuvanje visokih Cambridge akademskih standarda."}</p>
            <a className="microlearning-advantage-programme-understanding__link" href="https://sr.international-school.edu.rs/jedina-skola-u-regionu-program-za-uspesnije-ucenje-i-razvoj-potencijala-neurodivergentnih-ucenika/">{isEnglish ? english.learnMore : "Saznajte više o programu za neurodivergentne učenike"} <span aria-hidden="true">→</span></a>
          </div>
          <ArtworkSpace name="One Classroom. Many Brains" dimensions="1200 × 900 px" />
        </div>
      </section>

      <section className="microlearning-advantage-programme-lifelong" aria-labelledby="microlearning-lifelong-title">
        <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-lifelong__inner">
          <ArtworkSpace name="Prednost za ceo život" dimensions="1200 × 900 px" />
          <div>
            <p className="microlearning-advantage-programme-micro-eyebrow">{isEnglish ? "An advantage that lasts" : "Prednost koja ostaje"}</p>
            <h2 id="microlearning-lifelong-title">{isEnglish ? english.lifelongTitle : "Razumevanje sopstvenog načina učenja je prednost za ceo život"}</h2>
            <p>{isEnglish ? english.lifelong[0] : "Učenici koji razumeju kako usvajaju znanje mogu lakše da organizuju informacije, razvijaju efikasnije strategije učenja i samostalnije pristupaju novim izazovima."}</p>
            <p><strong>{isEnglish ? english.lifelong[1] : "To je sposobnost čija vrednost prevazilazi školske ocene."}</strong></p>
          </div>
        </div>
      </section>
    </>
  )
}
