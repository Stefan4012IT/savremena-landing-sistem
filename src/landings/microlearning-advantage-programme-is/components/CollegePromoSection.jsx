import { useLandingData } from '../useLandingData'
import { englishMicrolearningContent as english } from '../microlearningContent.en'

export function CollegePromoSection() {
  const { locale = 'sr' } = useLandingData()
  const isEnglish = locale === 'en'

  return (
    <section
      className="microlearning-advantage-programme-landing-section microlearning-advantage-programme-college-promo"
      aria-labelledby="college-promo-title"
    >
      <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-college-promo__box">
        <div className="microlearning-advantage-programme-college-promo__content">
          <p className="microlearning-advantage-programme-college-promo__eyebrow">
            {isEnglish ? 'Your child’s passport to a global future.' : 'Pasoš vašeg deteta za globalnu budućnost'}
          </p>
          <h2 id="college-promo-title">{isEnglish ? 'Opening the doors to the world’s leading universities' : 'Otvaramo vrata vodećih svetskih univerziteta'}</h2>
          {isEnglish ? <>
            <p>{english.passport[1]}</p>
            <p>{english.passport[2]}</p>
          </> : <>
            <p>International School objedinjuje celokupno Cambridge obrazovanje za učenike uzrasta od 5 do 19 godina, obuhvatajući <strong>Primary, Lower Secondary i Secondary programe</strong> u okviru jedinstvenog, međunarodno priznatog obrazovnog sistema.</p>
            <p>Od prvih školskih koraka do sticanja Cambridge IGCSE, AS i A Level kvalifikacija, učenici se obrazuju uz visoke akademske standarde, individualizovani pristup i nastavu na engleskom jeziku, pripremajući se za uspešan nastavak obrazovanja na vodećim svetskim univerzitetima.</p>
          </>}
          {isEnglish ? (
            <>
              <p>
                International School graduates are now successful students of biomedicine, software engineering, business and economics, political science and many other disciplines.
              </p>
              <p>
                They study at leading universities, work for major companies and achieve success in many fields. As many as 62% of International School students choose to study abroad at universities such as <strong>Cesar Ritz College (Switzerland)</strong>, <strong>EU Business School (Germany)</strong>, <strong>BA in Global Business Management (Switzerland)</strong>, <strong>Glion Institute of Higher Education (Switzerland)</strong>, <strong>Sheffield City College (Greece)</strong> and many others.
              </p>
            </>
          ) : (
            <>
              <p>
                Nekadašnji učenici International Schoola danas su uspešni studenti biomedicine, softverskog inženjerstva, biznisa i ekonomije, političkih nauka i brojnih drugih disciplina.
              </p>
              <p>
                Studiraju na vodećim univerzitetima, rade u velikim kompanijama i ostvaruju uspehe u različitim oblastima. Čak 62% učenika International Schoola odlučuje se za nastavak obrazovanja u inostranstvu, na visokoškolskim ustanovama kao što su <strong>Cesar Ritz College (Švajcarska)</strong>, <strong>EU Business School (Nemačka)</strong>, <strong>Glion Institute of Higher Education (Švajcarska)</strong>, <strong>Sheffield City College (Grčka)</strong> i mnoge druge.
              </p>
            </>
          )}
        </div>
        <figure className="microlearning-advantage-programme-college-promo__image">
          <img
            src="https://www.international-school.edu.rs/wp-content/uploads/2026/09/college_is_promo.jpg"
            alt={isEnglish ? 'International School students on their path to global universities' : 'Učenici International Schoola na putu ka svetskim univerzitetima'}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  )
}
