<script setup>
import { ref, computed } from 'vue'
import {
  VEHICLES,
  COUNTRY_CODES,
  HERO_IMAGE,
  LOGO_IMAGE,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  LEGAL_INFO,
} from './config/booking'

const defaultPickupDateObj = new Date(
  Math.ceil((Date.now() + 15 * 60 * 1000) / (5 * 60 * 1000)) * (5 * 60 * 1000)
)

function formatIsoDate(dateObj) {
  const y = dateObj.getFullYear()
  const m = String(dateObj.getMonth() + 1).padStart(2, '0')
  const d = String(dateObj.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function formatTimeHm(dateObj) {
  const h = String(dateObj.getHours()).padStart(2, '0')
  const min = String(dateObj.getMinutes()).padStart(2, '0')
  return `${h}:${min}`
}

const todayIso = formatIsoDate(new Date())

const form = ref({
  clientName: '',
  countryCode: '+33',
  clientPhone: '',
  pickupAddress: '',
  dropoffAddress: '',
  pickupDate: formatIsoDate(defaultPickupDateObj),
  pickupTime: formatTimeHm(defaultPickupDateObj),
  vehicleId: 'normale',
})

const clientNameInput = ref(null)
const errorMsg = ref('')
const isSubmitting = ref(false)
const bookingSuccess = ref(false)
const showLegalModal = ref(false)

const selectedVehicle = computed(
  () => VEHICLES.find((v) => v.id === form.value.vehicleId) || VEHICLES[0]
)

const isFormValid = computed(() => {
  return (
    form.value.clientName.trim().length >= 2 &&
    form.value.clientPhone.trim().length >= 5 &&
    form.value.pickupAddress.trim().length >= 3 &&
    form.value.dropoffAddress.trim().length >= 3 &&
    Boolean(form.value.pickupDate) &&
    Boolean(form.value.pickupTime)
  )
})

function goToBookingForm(vehicleId = null) {
  if (vehicleId) {
    form.value.vehicleId = vehicleId
  }
  bookingSuccess.value = false
  document.getElementById('formulaire')?.scrollIntoView({ behavior: 'smooth' })
  setTimeout(() => clientNameInput.value?.focus(), 400)
}

async function submitReservation() {
  if (!isFormValid.value) {
    errorMsg.value =
      'Veuillez renseigner votre nom, votre numéro de téléphone, les adresses ainsi que la date et l’heure.'
    return
  }

  errorMsg.value = ''
  isSubmitting.value = true

  try {
    const res = await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientName: form.value.clientName,
        countryCode: form.value.countryCode,
        clientPhone: form.value.clientPhone,
        pickupAddress: form.value.pickupAddress,
        dropoffAddress: form.value.dropoffAddress,
        pickupDate: form.value.pickupDate,
        pickupTime: form.value.pickupTime,
        vehicleLabel: `${selectedVehicle.value.label} (${selectedVehicle.value.models})`,
      }),
    })

    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      errorMsg.value =
        data.error || `Impossible d’envoyer la demande pour le moment. Appelez-nous au ${PHONE_DISPLAY}.`
      return
    }

    bookingSuccess.value = true
  } catch {
    errorMsg.value = `Erreur réseau lors de l’envoi. Vous pouvez nous appeler directement au ${PHONE_DISPLAY}.`
  } finally {
    isSubmitting.value = false
  }
}

function resetForm() {
  bookingSuccess.value = false
  errorMsg.value = ''
  form.value.pickupAddress = ''
  form.value.dropoffAddress = ''
}
</script>

<template>
  <div class="min-h-screen bg-[#0B0D11] pb-20 text-white sm:pb-0 selection:bg-[#F7BE27] selection:text-[#0B0D11]">
    <!-- Header Taxi Paris & Banlieue -->
    <header class="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D11]/90 backdrop-blur-xl">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#" class="flex items-center gap-3">
          <img
            :src="LOGO_IMAGE"
            alt="Logo Taxi Paris & Banlieue"
            class="h-10 w-10 rounded-xl border border-[#F7BE27]/40 object-cover shadow-[0_0_18px_rgba(247,190,39,0.25)]"
          />
          <div class="flex flex-col leading-none">
            <span class="text-base font-extrabold tracking-tight text-white sm:text-lg">
              TAXI <span class="text-[#F7BE27]">Paris</span>
            </span>
            <span class="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Paris &amp; Banlieue 24/7
            </span>
          </div>
        </a>

        <!-- Mobile quick phone badge -->
        <a
          :href="PHONE_TEL_URL"
          class="inline-flex items-center gap-1.5 rounded-full border border-[#F7BE27]/35 bg-[#F7BE27]/10 px-3 py-1.5 text-xs font-bold text-[#F7BE27] sm:hidden"
        >
          <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
          <span>{{ PHONE_DISPLAY }}</span>
        </a>

        <!-- Desktop navigation -->
        <nav class="hidden items-center gap-3 sm:flex">
          <a
            href="#flotte"
            class="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-[#F7BE27] transition-colors"
          >
            Véhicules
          </a>
          <a
            :href="PHONE_TEL_URL"
            class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white hover:border-[#F7BE27]/60 hover:bg-white/10 transition-all"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 text-[#F7BE27]">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>Appelez maintenant · {{ PHONE_DISPLAY }}</span>
          </a>
          <a
            href="#formulaire"
            @click.prevent="goToBookingForm()"
            class="rounded-xl bg-[#F7BE27] px-4 py-2.5 text-xs font-extrabold text-[#0B0D11] shadow-[0_6px_20px_rgba(247,190,39,0.28)] hover:bg-[#ffd04d] transition-all"
          >
            Réservez maintenant
          </a>
        </nav>
      </div>
    </header>

    <!-- Hero + Formulaire de réservation Taxi -->
    <section id="reservation" class="relative overflow-hidden py-12 sm:py-20">
      <div class="pointer-events-none absolute inset-0">
        <img
          :src="HERO_IMAGE"
          alt="Taxi à Paris et Banlieue"
          class="h-full w-full object-cover opacity-35"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-[#0B0D11] via-[#0B0D11]/85 to-[#0B0D11]/70"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-[#0B0D11]/50 via-transparent to-[#0B0D11]"></div>
        <div class="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#F7BE27]/10 blur-[110px]"></div>
      </div>

      <div class="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
        <!-- Présentation + Double CTA -->
        <div class="lg:col-span-6">
          <div class="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <span class="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
            Disponible 24h/24 &amp; 7j/7 · Paris, Banlieue &amp; Aéroports
          </div>

          <h1 class="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
            Votre <span class="text-[#F7BE27]">Taxi à Paris &amp; Banlieue</span> en quelques minutes.
          </h1>

          <p class="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
            Déplacements rapides dans tout Paris et toute l’Île-de-France (92, 93, 94, 77, 78, 91, 95) grâce aux couloirs réservés aux taxis.
            Transferts toutes gares et aéroports CDG / Orly.
          </p>

          <!-- Les 2 CTAs principaux -->
          <div class="mt-7 flex flex-wrap gap-3.5">
            <a
              :href="PHONE_TEL_URL"
              class="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.08] px-6 py-3.5 text-sm font-bold text-white shadow-lg backdrop-blur-md transition-all hover:border-[#F7BE27] hover:bg-white/[0.14]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 text-[#F7BE27]">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Appelez maintenant · {{ PHONE_DISPLAY }}</span>
            </a>

            <a
              href="#formulaire"
              @click.prevent="goToBookingForm()"
              class="inline-flex items-center justify-center rounded-xl bg-[#F7BE27] px-6 py-3.5 text-sm font-extrabold text-[#0B0D11] shadow-[0_10px_28px_rgba(247,190,39,0.3)] transition-all hover:bg-[#ffd04d] hover:-translate-y-0.5"
            >
              Réservez maintenant
            </a>
          </div>

          <!-- Points de réassurance Taxi Officiel -->
          <div class="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-slate-300">
            <span class="inline-flex items-center gap-1.5">
              <span class="text-[#F7BE27]">✓</span> Taxis officiels licenciés
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="text-[#F7BE27]">✓</span> Couloirs de bus prioritaires
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="text-[#F7BE27]">✓</span> CB &amp; Espèces acceptées à bord
            </span>
          </div>
        </div>

        <!-- Formulaire avec envoi direct automatique sans redirection -->
        <div id="formulaire" class="lg:col-span-6">
          <div class="overflow-hidden rounded-2xl border border-white/10 bg-white text-[#0B0D11] shadow-[0_25px_70px_rgba(0,0,0,0.55)]">
            <div class="h-1.5 w-full bg-gradient-to-r from-[#F7BE27] via-[#ffd666] to-[#F7BE27]"></div>

            <!-- Écran de confirmation après envoi automatique -->
            <div v-if="bookingSuccess" class="p-8 text-center">
              <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="h-7 w-7">
                  <polyline points="20 6 9 17 4 12" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <h3 class="mt-4 text-2xl font-extrabold text-[#0B0D11]">
                Demande envoyée avec succès !
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">
                Votre réservation pour <strong>{{ form.clientName }}</strong> a bien été transmise à notre centrale.
                Un chauffeur vous recontacte très rapidement au <strong>{{ form.countryCode }} {{ form.clientPhone }}</strong>.
              </p>
              <button
                type="button"
                @click="resetForm"
                class="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0B0D11] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Nouvelle réservation
              </button>
            </div>

            <!-- Formulaire de saisie -->
            <form v-else @submit.prevent="submitReservation" class="p-6 sm:p-8">
              <div>
                <h2 class="text-2xl font-extrabold tracking-tight text-[#0B0D11]">
                  Réservez maintenant
                </h2>
                <p class="mt-1 text-xs text-slate-500">
                  Paris, toute Banlieue, Gares SNCF &amp; Aéroports CDG / Orly
                </p>
              </div>

              <!-- Choix de la gamme -->
              <div class="mt-5">
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Catégorie de véhicule
                </label>
                <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <button
                    v-for="v in VEHICLES"
                    :key="v.id"
                    type="button"
                    @click="form.vehicleId = v.id"
                    class="relative rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all cursor-pointer"
                    :class="
                      form.vehicleId === v.id
                        ? 'border-[#0B0D11] bg-[#0B0D11] text-white shadow-md ring-2 ring-[#F7BE27]'
                        : 'border-slate-200 bg-slate-50/80 text-[#0B0D11] hover:border-slate-400 hover:bg-white'
                    "
                  >
                    <span class="block">{{ v.label }}</span>
                    <span
                      class="mt-0.5 block text-[11px] font-medium"
                      :class="form.vehicleId === v.id ? 'text-[#F7BE27]' : 'text-slate-500'"
                    >
                      {{ v.id === 'van' ? 'Jusqu’à 7 places' : '1 à 3 places' }}
                    </span>
                  </button>
                </div>
              </div>

              <!-- Champs demandés -->
              <div class="mt-5 space-y-4">
                <!-- Nom du client -->
                <div>
                  <label for="clientName" class="mb-1.5 block text-xs font-bold text-slate-800">
                    Nom du client <span class="text-red-500">*</span>
                  </label>
                  <div class="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-3 transition-all focus-within:border-[#0B0D11] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F7BE27]/50">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 shrink-0 text-slate-400">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <input
                      id="clientName"
                      ref="clientNameInput"
                      v-model="form.clientName"
                      type="text"
                      required
                      autocomplete="name"
                      placeholder="Ex. Karim Benali"
                      class="w-full bg-transparent text-sm text-[#0B0D11] placeholder-slate-400 outline-none"
                    />
                  </div>
                </div>

                <!-- Téléphone du client avec choix d'indicatif pays -->
                <div>
                  <label for="clientPhone" class="mb-1.5 block text-xs font-bold text-slate-800">
                    Téléphone du client <span class="text-red-500">*</span>
                  </label>
                  <div class="flex items-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50/50 transition-all focus-within:border-[#0B0D11] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F7BE27]/50">
                    <select
                      v-model="form.countryCode"
                      aria-label="Indicatif pays"
                      class="border-r border-slate-300 bg-slate-100/90 py-3 pl-3 pr-2 text-sm font-semibold text-[#0B0D11] outline-none cursor-pointer"
                    >
                      <option v-for="c in COUNTRY_CODES" :key="c.code" :value="c.code">
                        {{ c.label }}
                      </option>
                    </select>
                    <input
                      id="clientPhone"
                      v-model="form.clientPhone"
                      type="tel"
                      required
                      autocomplete="tel-national"
                      placeholder="6 12 34 56 78"
                      class="w-full bg-transparent px-3.5 py-3 text-sm text-[#0B0D11] placeholder-slate-400 outline-none"
                    />
                  </div>
                </div>

                <!-- Adresse de récupération -->
                <div>
                  <label for="pickupAddress" class="mb-1.5 block text-xs font-bold text-slate-800">
                    Adresse de récupération <span class="text-red-500">*</span>
                  </label>
                  <div class="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-3 transition-all focus-within:border-[#0B0D11] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F7BE27]/50">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"></span>
                    <input
                      id="pickupAddress"
                      v-model="form.pickupAddress"
                      type="text"
                      required
                      placeholder="Ex. Gare du Nord, Boulogne, Créteil, CDG..."
                      class="w-full bg-transparent text-sm text-[#0B0D11] placeholder-slate-400 outline-none"
                    />
                  </div>
                </div>

                <!-- Adresse de destination -->
                <div>
                  <label for="dropoffAddress" class="mb-1.5 block text-xs font-bold text-slate-800">
                    Adresse de destination <span class="text-red-500">*</span>
                  </label>
                  <div class="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-3 transition-all focus-within:border-[#0B0D11] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F7BE27]/50">
                    <span class="h-2.5 w-2.5 shrink-0 rounded-sm bg-[#F7BE27] ring-4 ring-[#F7BE27]/30"></span>
                    <input
                      id="dropoffAddress"
                      v-model="form.dropoffAddress"
                      type="text"
                      required
                      placeholder="Ex. Paris Centre, Versailles, La Défense, Orly..."
                      class="w-full bg-transparent text-sm text-[#0B0D11] placeholder-slate-400 outline-none"
                    />
                  </div>
                </div>

                <!-- Date et Heure de récupération -->
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label for="pickupDate" class="mb-1.5 block text-xs font-bold text-slate-800">
                      Date de récupération <span class="text-red-500">*</span>
                    </label>
                    <div class="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-3 transition-all focus-within:border-[#0B0D11] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F7BE27]/50">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 shrink-0 text-slate-400">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <input
                        id="pickupDate"
                        v-model="form.pickupDate"
                        :min="todayIso"
                        type="date"
                        required
                        class="w-full bg-transparent text-sm text-[#0B0D11] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label for="pickupTime" class="mb-1.5 block text-xs font-bold text-slate-800">
                      Heure de récupération <span class="text-red-500">*</span>
                    </label>
                    <div class="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-3 transition-all focus-within:border-[#0B0D11] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#F7BE27]/50">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 shrink-0 text-slate-400">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <input
                        id="pickupTime"
                        v-model="form.pickupTime"
                        type="time"
                        required
                        class="w-full bg-transparent text-sm text-[#0B0D11] outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <p v-if="errorMsg" class="mt-3 text-xs font-semibold text-red-600">
                {{ errorMsg }}
              </p>

              <!-- Bouton d'envoi direct -->
              <button
                type="submit"
                :disabled="isSubmitting"
                class="mt-6 flex w-full items-center justify-center rounded-xl bg-[#F7BE27] px-5 py-4 text-sm font-extrabold uppercase tracking-wider text-[#0B0D11] shadow-[0_10px_25px_rgba(247,190,39,0.3)] transition-all hover:bg-[#ffd04d] hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {{ isSubmitting ? 'Envoi en cours...' : 'Réservez' }}
              </button>

              <p class="mt-3 text-center text-[11px] text-slate-400">
                Service disponible 24h/24 &amp; 7j/7 · Confirmation immédiate.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Grille des 3 catégories de Taxis -->
    <section id="flotte" class="bg-[#F8F9FB] py-16 text-[#0B0D11] sm:py-20">
      <div class="mx-auto max-w-6xl px-5">
        <div class="mb-12 text-center">
          <span class="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-amber-800">
            Flotte Taxi · Paris &amp; Banlieue
          </span>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Nos 3 types de Taxis
          </h2>
          <p class="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Véhicules climatisés, confortables et entretenus pour tous vos trajets individuels ou en groupe.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-7 md:grid-cols-3">
          <article
            v-for="vehicle in VEHICLES"
            :key="vehicle.id"
            class="group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            :class="form.vehicleId === vehicle.id ? 'border-[#F7BE27] ring-2 ring-[#F7BE27]/50 shadow-md' : 'border-slate-200/90'"
          >
            <div class="relative aspect-[16/10] overflow-hidden bg-[#0B0D11]">
              <img
                :src="vehicle.image"
                :alt="vehicle.label"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div class="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 class="text-xl font-extrabold text-[#0B0D11]">{{ vehicle.label }}</h3>
                <p class="mt-1 text-xs font-semibold text-slate-600">{{ vehicle.models }}</p>
                <p class="mt-2 text-xs text-slate-500">{{ vehicle.seats }}</p>
              </div>

              <button
                type="button"
                @click="goToBookingForm(vehicle.id)"
                class="mt-6 w-full rounded-xl px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer"
                :class="
                  form.vehicleId === vehicle.id
                    ? 'bg-[#F7BE27] text-[#0B0D11] shadow-sm'
                    : 'bg-[#0B0D11] text-white hover:bg-[#F7BE27] hover:text-[#0B0D11]'
                "
              >
                {{ form.vehicleId === vehicle.id ? '✓ Véhicule sélectionné' : 'Réservez maintenant' }}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Footer + Mentions Légales & Confidentialité -->
    <footer class="border-t border-white/10 bg-[#0B0D11] py-8 text-xs text-slate-400">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <div class="flex items-center gap-3 text-center sm:text-left">
          <img
            :src="LOGO_IMAGE"
            alt="Logo Taxi Paris"
            class="hidden h-9 w-9 rounded-lg border border-white/15 object-cover sm:block"
          />
          <div>
            <p class="font-semibold text-slate-300">
              {{ LEGAL_INFO.companyName }} — Service 24h/24 Paris, Île-de-France, Gares &amp; Aéroports
            </p>
            <button
              type="button"
              @click="showLegalModal = !showLegalModal"
              class="mt-1 text-[11px] text-slate-400 underline hover:text-white cursor-pointer"
            >
              Mentions légales &amp; Politique de confidentialité
            </button>
          </div>
        </div>

        <div class="flex items-center gap-6 font-bold text-white">
          <a :href="PHONE_TEL_URL" class="text-white hover:text-[#F7BE27] transition-colors">
            Appelez maintenant : {{ PHONE_DISPLAY }}
          </a>
          <a href="#formulaire" @click.prevent="goToBookingForm()" class="text-[#F7BE27] hover:underline">
            Réservez maintenant
          </a>
        </div>
      </div>

      <!-- Bloc Mentions Légales & RGPD dépliable -->
      <div v-if="showLegalModal" class="mx-auto mt-6 max-w-6xl px-5">
        <div class="rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left text-xs leading-relaxed text-slate-300">
          <p class="font-bold text-white">Mentions légales &amp; Confidentialité (RGPD)</p>
          <p class="mt-2">
            <strong>Éditeur du site :</strong> {{ LEGAL_INFO.companyName }} ({{ LEGAL_INFO.domain }}) — Téléphone : {{ LEGAL_INFO.contactPhone }}.
          </p>
          <p class="mt-1">
            <strong>Hébergement :</strong> {{ LEGAL_INFO.host }}.
          </p>
          <p class="mt-1">
            <strong>Protection des données :</strong> Ce site n’utilise aucun cookie publicitaire tiers et ne conserve aucune donnée personnelle en base de données. Les informations saisies dans le formulaire (nom, téléphone, date/heure et adresses) sont transmises de manière sécurisée uniquement à notre centrale de réservation pour traiter votre course.
          </p>
        </div>
      </div>
    </footer>

    <!-- Barre fixe mobile -->
    <div class="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 border-t border-white/10 bg-[#0B0D11]/95 p-3 backdrop-blur-xl sm:hidden">
      <a
        :href="PHONE_TEL_URL"
        class="flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 py-3 text-xs font-bold text-white active:bg-white/20"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 text-[#F7BE27]">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>{{ PHONE_DISPLAY }}</span>
      </a>
      <a
        href="#formulaire"
        @click.prevent="goToBookingForm()"
        class="flex items-center justify-center rounded-xl bg-[#F7BE27] py-3 text-xs font-extrabold text-[#0B0D11] shadow-md active:bg-[#ffd04d]"
      >
        Réservez maintenant
      </a>
    </div>
  </div>
</template>
