import heroImg from '../assets/images/hero-paris.jpg'
import logoTaxiImg from '../assets/images/logo-taxi.png'
import normalCarImg from '../assets/images/fleet-normale.jpg'
import luxuryCarImg from '../assets/images/fleet-luxe.jpg'
import vanImg from '../assets/images/fleet-van.jpg'

// Numéro d'appel téléphonique direct (affichage français + lien international universel)
export const PHONE_DISPLAY = '01 59 17 61 61'
export const PHONE_TEL_URL = 'tel:+33159176161'

// Numéro WhatsApp utilisé pour la réception des réservations du formulaire (+33 7 80 94 19 64)
export const WHATSAPP_NUMBER = '33780941964'

// Informations légales (obligatoires en France pour la conformité Google Ads)
export const LEGAL_INFO = {
  companyName: 'Taxi Paris & Banlieue',
  domain: 'https://www.taxi2paris.fr',
  contactPhone: '01 59 17 61 61',
  host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA',
}

export const HERO_IMAGE = heroImg
export const LOGO_IMAGE = logoTaxiImg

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

function formatDateFr(isoDate) {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-')
  return y && m && d ? `${d}/${m}/${y}` : isoDate
}

export function buildWhatsAppUrl({
  clientName,
  clientPhone,
  pickupAddress,
  dropoffAddress,
  pickupDate,
  pickupTime,
  vehicleId,
}) {
  const vehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[0]

  const message = [
    'Bonjour, je souhaite réserver un Taxi (Paris / Banlieue) :',
    '',
    `Nom du client : ${(clientName || '').trim()}`,
    `Téléphone du client : ${(clientPhone || '').trim()}`,
    `Type de véhicule : ${vehicle.label} (${vehicle.models})`,
    `Adresse de récupération : ${(pickupAddress || '').trim()}`,
    `Adresse de destination : ${(dropoffAddress || '').trim()}`,
    `Date et heure de récupération : ${formatDateFr(pickupDate)} à ${pickupTime || ''}`,
  ].join('\n')

  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`
}
