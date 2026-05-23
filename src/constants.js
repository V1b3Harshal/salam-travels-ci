// ── Contact ───────────────────────────────────────────────────
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '+2250711366590'
export const PHONE_DISPLAY   = import.meta.env.VITE_PHONE_DISPLAY   ?? '+225 07 11 36 65 90'
export const EMAIL           = import.meta.env.VITE_EMAIL            ?? 'salamtravelsci@gmail.com'
export const ADDRESS         = import.meta.env.VITE_ADDRESS          ?? 'Abidjan, Côte d\'Ivoire'
export const WHATSAPP_MSG    = encodeURIComponent(
  import.meta.env.VITE_WHATSAPP_MSG ??
  'Bonjour Salam Travels CI, je souhaite avoir des informations pour organiser un voyage.'
)
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`

// ── Réseaux sociaux ───────────────────────────────────────────
export const SOCIAL = {
  facebook:  import.meta.env.VITE_FACEBOOK_URL  ?? 'https://www.facebook.com/Salamtravelsci',
  instagram: import.meta.env.VITE_INSTAGRAM_URL ?? 'https://www.instagram.com/salamtravelsci0',
  tiktok:    import.meta.env.VITE_TIKTOK_URL    ?? 'https://www.tiktok.com/@salamtravelsci0',
  whatsapp:  WHATSAPP_LINK,
}

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Services', href: '#services' },
  { label: 'Visa', href: '#visa' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Oumra', href: '#oumra' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES = [
  {
    icon: 'Star',
    title: 'Oumra organisée',
    description: 'Accompagnement spirituel et logistique pour votre pèlerinage. Dossier, conseils pratiques et suivi personnalisé.',
    cta: 'En savoir plus',
    href: '#oumra',
  },
  {
    icon: 'FileCheck',
    title: 'Assistance visa',
    description: 'Constitution, suivi et accompagnement complet de vos dossiers de visa selon votre destination.',
    cta: 'Demander ce service',
    href: '#contact',
  },
  {
    icon: 'Plane',
    title: 'Billetterie avion',
    description: 'Recherche et réservation de billets adaptés à votre budget, vos dates et votre destination.',
    cta: 'Réserver un billet',
    href: '#contact',
  },
  {
    icon: 'MapPin',
    title: 'Séjours touristiques',
    description: 'Organisation de séjours personnalisés pour familles, couples, groupes ou particuliers.',
    cta: 'Organiser mon séjour',
    href: '#contact',
  },
  {
    icon: 'Building2',
    title: 'Réservation hôtel',
    description: 'Sélection et réservation d\'hébergements adaptés à votre destination et votre budget.',
    cta: 'Réserver un hôtel',
    href: '#contact',
  },
  {
    icon: 'Users',
    title: 'Voyages organisés',
    description: 'Packages complets pour groupes, familles, entreprises ou associations avec programme inclus.',
    cta: 'Voir les voyages',
    href: '#contact',
  },
]

export const DESTINATIONS = [
  {
    name: 'Arabie Saoudite',
    description: 'La Mecque & Médine — Oumra et pèlerinage',
    image: 'https://images.unsplash.com/photo-1582434774985-2df748862c0d?auto=format&fit=crop&w=600&q=80',
    tag: 'Oumra & Hajj',
  },
  {
    name: 'Dubaï',
    description: 'Émirats Arabes Unis — Luxe et modernité',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
    tag: 'Tourisme',
  },
  {
    name: 'Turquie',
    description: 'Istanbul & Cappadoce — Entre orient et occident',
    image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80',
    tag: 'Culture & Histoire',
  },
  {
    name: 'Maroc',
    description: 'Marrakech & Fès — Richesse culturelle et artisanat',
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=600&q=80',
    tag: 'Culture',
  },
  {
    name: 'France',
    description: 'Paris & Côte d\'Azur — Romantisme et élégance',
    image: 'https://images.unsplash.com/photo-1431274172761-fcdab704f573?auto=format&fit=crop&w=600&q=80',
    tag: 'Europe',
  },
  {
    name: 'Égypte',
    description: 'Pyramides & Nil — Magie de l\'Antiquité',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=600&q=80',
    tag: 'Histoire',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Oumar K.',
    location: 'Abidjan, Cocody',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80',
    service: 'Oumra',
    quote:
      "Salam Travels CI m'a accompagné avec sérieux dans la préparation de ma Oumra. J'ai été rassuré du début à la fin. Une équipe vraiment professionnelle et disponible.",
  },
  {
    name: 'Fatima D.',
    location: 'Abidjan, Plateau',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=80&q=80',
    service: 'Visa & Billet',
    quote:
      "Service rapide et professionnel. J'ai reçu de bons conseils pour préparer mon voyage en France. Mon dossier visa a été bien préparé, je recommande vivement.",
  },
  {
    name: 'Ibrahim S.',
    location: 'Abidjan, Yopougon',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&q=80',
    service: 'Séjour Dubaï',
    quote:
      "L'équipe a été disponible, claire et à l'écoute. Je recommande Salam Travels CI pour organiser un voyage sans stress. Excellent suivi avant et pendant le séjour.",
  },
]

export const OFFERS = [
  {
    id: 'billet-visa',
    title: 'Billet & Visa',
    subtitle: 'Démarches simplifiées',
    description:
      'Accompagnement complet pour l\'achat de votre billet d\'avion et les démarches de visa selon votre destination.',
    features: [
      'Conseils personnalisés sur votre destination',
      'Assistance à la constitution du dossier visa',
      'Suivi des démarches étape par étape',
      'Recherche du meilleur billet selon votre budget',
      'Contact direct et rapide via WhatsApp',
    ],
    cta: 'Demander cette offre',
    highlighted: false,
  },
  {
    id: 'oumra',
    title: 'Oumra accompagnée',
    subtitle: 'Pèlerinage serein',
    description:
      'Accompagnement complet pour votre Oumra : conseils pratiques, assistance administrative et suivi personnalisé.',
    features: [
      'Conseils pratiques avant le départ',
      'Accompagnement administratif complet',
      'Aide à la préparation du voyage',
      'Suivi personnalisé de votre dossier',
      'Informations utiles sur La Mecque & Médine',
    ],
    cta: 'Demander les informations',
    highlighted: true,
  },
  {
    id: 'sejour',
    title: 'Séjour organisé',
    subtitle: 'Voyage clé en main',
    description:
      'Organisation de séjours personnalisés pour familles, couples, groupes ou particuliers selon votre budget.',
    features: [
      'Destination personnalisée selon vos envies',
      'Hôtel sélectionné selon votre budget',
      'Programme de séjour adapté',
      'Assistance complète avant le départ',
      'Accompagnement dans l\'organisation',
    ],
    cta: 'Organiser mon séjour',
    highlighted: false,
  },
]

export const VISA_COUNTRIES = [
  {
    flag: '🇬🇪',
    country: 'Géorgie',
    types: ['Visa Football'],
    delay: '30 jours',
    docs: ['Passeport', "Photo d'identité"],
    color: '#1B3580',
  },
  {
    flag: '🇪🇸',
    country: 'Espagne',
    types: ['Visa Football', 'Visa Travail'],
    delay: '30 jours',
    docs: ['Passeport', "Photo d'identité"],
    color: '#E8A500',
  },
  {
    flag: '🇨🇦',
    country: 'Canada',
    types: ['Visa Travail'],
    delay: '30 jours',
    docs: ['Passeport', "Photo d'identité"],
    color: '#1B3580',
  },
  {
    flag: '🇵🇱',
    country: 'Pologne',
    types: ['Visa Football'],
    delay: '30 jours',
    docs: ['Passeport', "Photo d'identité"],
    color: '#E8A500',
  },
  {
    flag: '🇺🇿',
    country: 'Ouzbékistan',
    types: ['Visa Travail'],
    delay: '30 jours',
    docs: ['Passeport', "Photo d'identité"],
    color: '#1B3580',
  },
  {
    flag: '🇦🇺',
    country: 'Australie',
    types: ['Visa Touristique', 'Visa Travail'],
    delay: '30 jours',
    docs: ['Passeport', "Photo d'identité"],
    color: '#E8A500',
  },
]

export const FLIGHT_ROUTES = {
  domestic: [
    { dest: 'Bouaké', simple: '40.000', retour: '60.000' },
    { dest: 'San Pedro', simple: '88.100', retour: '120.900' },
    { dest: 'Odienné', simple: '81.300', retour: '113.800' },
    { dest: 'Korogho', simple: '83.400', retour: '118.600' },
  ],
  international: [
    { dest: 'Paris', simple: '275.700', retour: '413.900' },
    { dest: 'Dakar', simple: '155.100', retour: '296.100' },
    { dest: 'Bamako', simple: '187.800', retour: '317.900' },
    { dest: 'Guangzhou', simple: '422.100', retour: '620.600' },
    { dest: 'Ouagadougou', simple: '215.100', retour: '339.700' },
    { dest: 'Dubaï', simple: '347.200', retour: '634.600' },
    { dest: 'Casablanca', simple: '254.600', retour: '516.100' },
    { dest: 'Beyrouth', simple: '301.200', retour: '522.200' },
    { dest: 'Conakry', simple: '223.900', retour: '388.700' },
    { dest: 'New York', simple: '455.500', retour: null },
    { dest: 'Montréal', simple: '424.600', retour: null },
  ],
}

export const WHY_ITEMS = [
  {
    icon: 'HeartHandshake',
    title: 'Accompagnement personnalisé',
    desc: 'Chaque client est écouté et conseillé selon son projet, son budget et sa destination.',
  },
  {
    icon: 'MessageCircle',
    title: 'Disponible sur WhatsApp',
    desc: 'Contactez-nous directement, obtenez des réponses rapides sans attendre.',
  },
  {
    icon: 'Shield',
    title: 'Sérieux et transparence',
    desc: 'Une agence organisée, claire dans ses propositions et honnête dans ses engagements.',
  },
  {
    icon: 'Clock',
    title: 'Suivi avant et après',
    desc: 'Nous sommes présents à chaque étape : de la demande jusqu\'au retour de voyage.',
  },
  {
    icon: 'Wallet',
    title: 'Solutions adaptées au budget',
    desc: 'Nous trouvons des options qui correspondent à vos moyens sans compromis sur la qualité.',
  },
  {
    icon: 'Globe',
    title: 'Large réseau de destinations',
    desc: 'Dubaï, Turquie, France, Maroc, Arabie Saoudite et bien d\'autres destinations accessibles.',
  },
]
