import { defaultLandingData as supplementalData } from './supplementalContent.js'

export const globtrottersSosLandingData = {
  ...supplementalData,
  slug: 'globtrotters',
  name: 'Globtrotters | Savremena osnovna škola',
  brandScope: 'SOS',
  gtmId: 'GTM-TPSKNT5',
  seo: {
    title: 'Besplatna predavanja za roditelje tinejdžera | Savremena gimnazija',
    description: 'Besplatna predavanja za sve roditelje tinejdžera. Sledeće: 9. i 16. decembar u 17h.',
    ogImageUrl: 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/og_radionica_za_roditelje_1200x628.jpg',
  },
  hero: {
    label: 'Besplatno · otvoreno za sve roditelje',
    title: 'Podrška roditeljima u izazovima adolescencije',
    text: 'Savremena gimnazija organizuje besplatna predavanja i radionice za sve roditelje tinejdžera, bez obzira u koju školu dete ide.',
    event: 'Sledeće predavanje: sreda, 16. decembar, 17.00 · Savremena gimnazija',
    imageUrl: 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/sg_edukacija_za_roditelje-hero.jpg',
  },
  events: [
    {
      id: 'drama-free',
      label: 'Sledeće predavanje',
      title: '#DramaFree: od napetosti do povezanosti',
      text: 'Adolescencija donosi intenzivne emocije i nove izazove, i mladima i roditeljima. Na predstojećoj radionici u okviru ove inicijative Svetlana Shapovaliants, autorka knjige i pristupa #DramaFree, govori o tome kako da u trenucima napetosti bolje razumemo sebe i svoje dete i izađemo iz kruga međusobnog optuživanja.',
      takeaways: [
        'Kako prepoznati napetost i ponovo pronaći unutrašnju stabilnost.',
        'Kako jasnije sagledati šta se događa u odnosu sa adolescentom.',
        'Kako razdvojiti činjenice od ličnih očekivanja i pretpostavki.',
        'Kako pažljivije čuti sebe i svoje dete.',
        'Kako izaći iz kruga uzajamnog optuživanja.',
        'Kako graditi odnos zasnovan na poverenju i povezanosti.',
      ],
      details: ['Sreda, 16. decembar 2026.', '17.00 časova', 'Savremena gimnazija · Masarikova 5, Palata Beograd', 'Besplatno · 90 minuta'],
      speaker: 'Svetlana Shapovaliants',
      role: 'Sertifikovani kouč, poslovni trener i fasilitator',
      bio: 'Svetlana Shapovaliants je međunarodni izvršni i timski kouč, fasilitator i stručnjak za razvoj liderstva sa više od 25 godina iskustva u radu sa korporacijama. Danas vodi sopstvenu konsultantsku praksu Ancora Imparo i specijalizovana je za sistemsko modelovanje, Clean Language metodologiju i unapređenje timske saradnje bez konflikata.',
      imageUrl: 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/Svetlana_Shapovaliants.png',
    },
    {
      id: 'rizično-ponašanje',
      registrationOpen: false,
      label: 'Prethodno predavanje',
      title: 'Kako razgovarati sa tinejdžerom o rizičnom ponašanju i psihoaktivnim supstancama',
      subtitle: 'Štetnost psihoaktivnih supstanci u ranom adolescentskom uzrastu',
      text: 'Kako prepoznati prve znake rizičnog ponašanja? Koji faktori mogu da doprinesu upotrebi psihoaktivnih supstanci i kakva je uloga porodice u prevenciji? O ovim važnim pitanjima govori psiholog Nemanja Popović sa Fakulteta Eduka.',
      takeaways: [
        'Kako psihoaktivne supstance utiču na fizičko i mentalno zdravlje.',
        'Kako prepoznati rane znake rizičnog ponašanja.',
        'Koji faktori mogu da doprinesu upotrebi psihoaktivnih supstanci.',
        'Kakva je uloga porodice u prevenciji.',
      ],
      details: ['Sreda, 9. decembar 2026.', '17.00 časova', 'Savremena gimnazija · Masarikova 5, Palata Beograd', 'Besplatno · 90 minuta'],
      speaker: 'Nemanja Popović',
      role: 'Psiholog, Fakultet Eduka',
      bio: 'Psiholog Nemanja Popović diplomirao je na Filozofskom fakultetu u Novom Sadu. Kroz primenu naučnih metodologija teži unapređenju forenzičke psihologije i strateškoj aplikaciji bihejvioralnih nauka radi povećanja opšte javne bezbednosti. Trenutno je zaposlen na Fakultetu organizacionih studija Eduka kao saradnik u nastavi.',
      imageUrl: 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/Nemanja_Popovic.png',
    },
  ],
}

export const defaultLandingData = globtrottersSosLandingData
