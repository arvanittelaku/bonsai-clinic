// ─────────────────────────────────────────────────────────────
// BONSAI CLINIC: SITE CONTENT (SQ / EN)
// Facts come from the public Google Maps listing (researched Dec 2026).
// Services and highlights are PROPOSED from the treatments guests mention
// most in reviews. The owner must confirm them before publication.
// ─────────────────────────────────────────────────────────────

export type Lang = 'sq' | 'en'

const q = (s: string) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s)

export const BUSINESS: {
  name: string; wordmark: string; subtitle: string; storageKey: string; address: string
  phoneDisplay?: string; phoneHref?: string; rating: string; reviews: string
  mapsReviews: string; mapsDirections: string; social?: { label: string; href: string }
} = {
  name: 'Bonsai Clinic',
  wordmark: 'BONSAI',
  subtitle: 'Clinic',
  storageKey: 'bonsai-lang',
  address: 'Rruga Bajram Kelmendi 22, Prishtinë 10000, Kosovo',
  phoneDisplay: '+383 49 288 433',
  phoneHref: 'tel:+38349288433', // Not confirmed as WhatsApp.
  rating: '4.9', // Snapshot. Re-check before launch.
  reviews: '114',
  mapsReviews: q('Bonsai Clinic Prishtinë'),
  mapsDirections: q('Bonsai Clinic, Rruga Bajram Kelmendi 22, Prishtinë'),
}

// Unsplash stock photos (Unsplash License). NOT the clinic's own photos.
const u = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`

export const IMG = {
  hero: (w: number) => u('1560750588-73207b1ef5b8', w),
  heroPos: '65% center',
  about: u('1616394584738-fc6e612e71b9', 1200, 1400),
  services: ['1570172619644-dfd03ed5d881', '1515377905703-c4788e51af15', '1612817288484-6f916006741a', '1540555700478-4be289fbecef'].map((id) => u(id, 1000, 1250)),
  gallery: [
    { id: '1600334089648-b0d9d3028eb2', tall: true },
    { id: '1598440947619-2c35fc9aa908', tall: false },
    { id: '1620916566398-39f1143ab7be', tall: true },
    { id: '1556228578-8c89e6adf883', tall: false },
    { id: '1519824145371-296894a0daa9', tall: false },
    { id: '1544161515-4ab6ce6db874', tall: true },
  ].map((g) => ({ thumb: u(g.id, 800, g.tall ? 1000 : 560), full: u(g.id, 1800), tall: g.tall })),
}

export const T = {
  sq: {
    meta: { title: 'Bonsai Clinic | Kujdes i lëkurës në Prishtinë' },
    nav: { home: 'Ballina', services: 'Trajtimet', gallery: 'Galeria', about: 'Rreth Nesh', contact: 'Kontakti', cta: 'Rezervoni Termin' },
    a11y: {
      skip: 'Kalo te përmbajtja', nav: 'Navigimi kryesor', menuOpen: 'Hap menynë', menuClose: 'Mbyll menynë', lang: 'Zgjidhni gjuhën',
      home: 'Bonsai Clinic, kthehu në fillim', scroll: 'Lëviz poshtë', close: 'Mbyll', prev: 'Fotografia e mëparshme', next: 'Fotografia e radhës',
      openImg: 'Hap fotografinë', stars: 'Vlerësim 4.9 nga 5 yje', newTab: '(hapet në skedë të re)',
    },
    hero: {
      loc: 'Prishtinë, Kosovë',
      title: ['Lëkurë e shëndetshme.', 'Kujdes i qetë.'],
      sub: 'Klinikë për kujdesin e lëkurës në Prishtinë, me atmosferë të qetë dhe këshillë të personalizuar për çdo klient.',
      cta1: 'Rezervoni Termin', cta2: 'Shihni Trajtimet', cta2Target: 'services',
      imgAlt: 'Hapësirë e qetë relaksi me bimë dhe dritë natyrale',
    },
    about: {
      kicker: 'Rreth Nesh',
      title: 'Një hapësirë e qetë për lëkurën tuaj.',
      paras: [
        'Bonsai Clinic është një klinikë për kujdesin e lëkurës në Prishtinë.',
        'Klientët e veçojnë stafin profesional dhe mikpritës, atmosferën e qetë dhe vëmendjen ndaj nevojave të secilit.',
      ],
      imgAlt: 'Trajtim i fytyrës me maskë në një klinikë',
      tags: ['Kujdes i lëkurës', 'Prishtinë', 'E hënë – E shtunë'],
    },
    services: {
      kicker: 'Trajtimet',
      title: 'Trajtime për çdo lloj lëkure.',
      intro: 'Na kontaktoni për të gjetur trajtimin më të përshtatshëm për lëkurën tuaj.',
      items: [
        { t: 'Hydrafacial', d: 'Trajtim i fytyrës për pastrim të thellë dhe hidratim, për një lëkurë më të freskët.', alt: 'Trajtim i fytyrës në klinikë' },
        { t: 'Largimi i qimeve me laser', d: 'Largim i qimeve me teknologji lazer, i kryer me kujdes nga stafi i klinikës.', alt: 'Serum kozmetik me pikatore' },
        { t: 'Pastrimi i fytyrës', d: 'Pastrim profesional i fytyrës që e lë lëkurën të pastër dhe të rifreskuar.', alt: 'Produkte natyrale për kujdesin e lëkurës' },
        { t: 'Këshillim për lëkurën', d: 'Këshilla të personalizuara për kujdesin e lëkurës, në klinikë dhe në shtëpi.', alt: 'Produkte kozmetike me lule dhe peshqir' },
      ],
      more: 'Pyetni për trajtimin',
      note: 'Trajtimet e propozuara bazuar në vlerësimet publike. Lista përfundimtare dhe çmimet konfirmohen nga klinika.',
    },
    gallery: {
      kicker: 'Galeria',
      title: 'Qetësi, kujdes, rezultate.',
      note: 'Fotografi ilustruese për këtë propozim. Do të zëvendësohen me fotografi të klinikës.',
      alts: ['Trajtim relaksues me gurë', 'Produkte për kujdesin e lëkurës', 'Krem për trup mbi peshqir', 'Produkt kozmetik mes kaktusëve', 'Masazh profesional', 'Trajtim relaksues me vaj'],
    },
    reviews: {
      kicker: 'Vlerësimet',
      label: 'vlerësime në Google',
      themes: ['Staf profesional', 'Atmosferë e qetë', 'Staf mikpritës', 'Hydrafacial'],
      note: 'Vlerësimi dhe temat më të përmendura sipas Google Maps, në kohën e hulumtimit.',
      cta: 'Lexoni Vlerësimet në Google',
    },
    contact: {
      kicker: 'Kontakti',
      title: 'Rezervoni terminin tuaj.',
      addr: 'Adresa', phone: 'Telefoni', hours: 'Orari',
      hoursRows: [['E hënë – E shtunë', '11:00 – 19:30'], ['E diel', 'Mbyllur']],
      hoursNote: '',
      call: 'Telefononi Tani', dir: 'Merrni Udhëzimet',
    },
    footer: {
      rights: 'Të gjitha të drejtat e rezervuara.',
      demo: 'Koncept uebfaqeje i përgatitur si propozim. Informacionet e biznesit dhe përmbajtja vizuale i nënshtrohen miratimit të pronarit.',
    },
  },
  en: {
    meta: { title: 'Bonsai Clinic | Skin Care in Prishtina' },
    nav: { home: 'Home', services: 'Treatments', gallery: 'Gallery', about: 'About', contact: 'Contact', cta: 'Book Appointment' },
    a11y: {
      skip: 'Skip to content', nav: 'Main navigation', menuOpen: 'Open menu', menuClose: 'Close menu', lang: 'Choose language',
      home: 'Bonsai Clinic, back to top', scroll: 'Scroll down', close: 'Close', prev: 'Previous photo', next: 'Next photo',
      openImg: 'Open photo', stars: 'Rated 4.9 out of 5 stars', newTab: '(opens in a new tab)',
    },
    hero: {
      loc: 'Prishtina, Kosovo',
      title: ['Healthy skin.', 'Calm, careful care.'],
      sub: 'A skin care clinic in Prishtina with a calm atmosphere and personalised advice for every client.',
      cta1: 'Book Appointment', cta2: 'View Treatments', cta2Target: 'services',
      imgAlt: 'Calm relaxation space with plants and natural light',
    },
    about: {
      kicker: 'About',
      title: 'A calm space for your skin.',
      paras: [
        'Bonsai Clinic is a skin care clinic in Prishtina.',
        "Clients highlight the professional, welcoming staff, the calm atmosphere and the attention given to each person's needs.",
      ],
      imgAlt: 'Facial mask treatment in a clinic',
      tags: ['Skin care', 'Prishtina', 'Monday – Saturday'],
    },
    services: {
      kicker: 'Treatments',
      title: 'Treatments for every skin type.',
      intro: 'Get in touch to find the treatment that suits your skin best.',
      items: [
        { t: 'Hydrafacial', d: 'A facial treatment for deep cleansing and hydration, for fresher-looking skin.', alt: 'Facial treatment at a clinic' },
        { t: 'Laser Hair Removal', d: 'Hair removal with laser technology, carried out carefully by the clinic team.', alt: 'Cosmetic serum with a dropper' },
        { t: 'Facial Cleansing', d: 'A professional facial cleanse that leaves skin clean and refreshed.', alt: 'Natural skin care products' },
        { t: 'Skin Consultation', d: 'Personalised advice on caring for your skin, in the clinic and at home.', alt: 'Cosmetics with flowers and a towel' },
      ],
      more: 'Ask about this treatment',
      note: 'Proposed treatments based on public reviews. The final list and prices are confirmed by the clinic.',
    },
    gallery: {
      kicker: 'Gallery',
      title: 'Calm, care, results.',
      note: "Illustrative photography for this proposal. To be replaced with the clinic's own photos.",
      alts: ['Relaxing hot stone treatment', 'Skin care products', 'Body lotion on a towel', 'Cosmetic product among cacti', 'Professional massage', 'Relaxing oil treatment'],
    },
    reviews: {
      kicker: 'Reviews',
      label: 'Google reviews',
      themes: ['Professional staff', 'Calm atmosphere', 'Welcoming staff', 'Hydrafacial'],
      note: 'Rating and most-mentioned topics from Google Maps at the time of research.',
      cta: 'Read Google Reviews',
    },
    contact: {
      kicker: 'Contact',
      title: 'Book your appointment.',
      addr: 'Address', phone: 'Phone', hours: 'Hours',
      hoursRows: [['Monday – Saturday', '11:00 – 19:30'], ['Sunday', 'Closed']],
      hoursNote: '',
      call: 'Call Now', dir: 'Get Directions',
    },
    footer: {
      rights: 'All rights reserved.',
      demo: 'Website concept prepared as a proposal. Business information and visual content subject to owner approval.',
    },
  },
}
