import heroImg from '../assets/images/hero-paris.jpg'
import logoTaxiImg from '../assets/images/logo-taxi.png'
import normalCarImg from '../assets/images/fleet-normale.jpg'
import luxuryCarImg from '../assets/images/fleet-luxe.jpg'
import vanImg from '../assets/images/fleet-van.jpg'

// Numéro d'appel téléphonique direct (affichage français + lien international universel)
export const PHONE_DISPLAY = '01 59 17 61 61'
export const PHONE_TEL_URL = 'tel:+33159176161'

// Informations légales (obligatoires en France pour la conformité Google Ads)
export const LEGAL_INFO = {
  companyName: 'Taxi Paris & Banlieue',
  domain: 'https://www.taxi2paris.fr',
  contactPhone: '01 59 17 61 61',
  host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA',
}

export const HERO_IMAGE = heroImg
export const LOGO_IMAGE = logoTaxiImg

export const COUNTRY_CODES = [
  { code: '+33', label: '🇫🇷 +33', country: 'France' },
  { code: '+32', label: '🇧🇪 +32', country: 'Belgique' },
  { code: '+41', label: '🇨🇭 +41', country: 'Suisse' },
  { code: '+44', label: '🇬🇧 +44', country: 'Royaume-Uni' },
  { code: '+1', label: '🇺🇸 +1', country: 'USA / Canada' },
  { code: '+49', label: '🇩🇪 +49', country: 'Allemagne' },
  { code: '+34', label: '🇪🇸 +34', country: 'Espagne' },
  { code: '+39', label: '🇮🇹 +39', country: 'Italie' },
  { code: '+31', label: '🇳🇱 +31', country: 'Pays-Bas' },
  { code: '+352', label: '🇱🇺 +352', country: 'Luxembourg' },
  { code: '+212', label: '🇲🇦 +212', country: 'Maroc' },
  { code: '+213', label: '🇩🇿 +213', country: 'Algérie' },
  { code: '+216', label: '🇹🇳 +216', country: 'Tunisie' },
  { code: '+971', label: '🇦🇪 +971', country: 'Émirats' },
  { code: '+966', label: '🇸🇦 +966', country: 'Arabie Saoudite' },
]

export const VEHICLES = [
  {
    id: 'normale',
    label: 'Voiture Normale',
    models: 'Taxi Standard · Berline Confort',
    seats: '1 à 3 passagers',
    image: normalCarImg,
  },
  {
    id: 'luxe',
    label: 'Voiture de Luxe',
    models: 'Taxi Prestige · Mercedes Classe S',
    seats: '1 à 3 passagers',
    image: luxuryCarImg,
  },
  {
    id: 'van',
    label: 'Van',
    models: 'Taxi Van · Mercedes Classe V (7 places)',
    seats: 'Jusqu’à 7 passagers',
    image: vanImg,
  },
]
