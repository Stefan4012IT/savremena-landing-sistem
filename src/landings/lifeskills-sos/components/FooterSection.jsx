const sosLogo = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/sos_logo_2027_white-horizontal.svg'

const school = {
  name: 'Savremena osnovna škola',
  logo: sosLogo,
  website: 'www.savremena-osnovna.edu.rs',
  websiteUrl: 'https://www.savremena-osnovna.edu.rs',
  address: 'Bulevar heroja sa Košara 17, Novi Beograd',
  phone: '011.4011.222',
  phoneUrl: '+381114011222',
}

export function FooterSection() {
  return (
    <footer className="lifeskills-sos-footer">
      <div className="lifeskills-sos-footer__inner">
        <a className="lifeskills-sos-footer__logo" href={school.websiteUrl} aria-label={school.name}>
          <img src={school.logo} alt={school.name} />
        </a>
        <address className="lifeskills-sos-footer__contact">
          <a href={school.websiteUrl}>{school.website}</a>
          <span>{school.address}</span>
          <a href={`tel:${school.phoneUrl}`}>{school.phone}</a>
        </address>
      </div>
    </footer>
  )
}
