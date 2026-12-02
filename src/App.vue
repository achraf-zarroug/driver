<script setup>
import { ref } from 'vue'
import {
  VEHICLES,
  HERO_IMAGE,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  buildWhatsAppUrl,
} from './config/booking'

const form = ref({
  clientName: '',
  pickupAddress: '',
  dropoffAddress: '',
  vehicleId: 'normale',
})

const clientNameInput = ref(null)
const errorMsg = ref('')

function goToBookingForm(vehicleId = null) {
  if (vehicleId) {
    form.value.vehicleId = vehicleId
  }
  document.getElementById('formulaire')?.scrollIntoView({ behavior: 'smooth' })
  setTimeout(() => clientNameInput.value?.focus(), 400)
}

function submitWhatsApp() {
  if (!form.value.clientName.trim() || !form.value.pickupAddress.trim() || !form.value.dropoffAddress.trim()) {
    errorMsg.value = 'Veuillez renseigner votre nom, l’adresse de récupération et la destination.'
    return
  }
  errorMsg.value = ''
  const url = buildWhatsAppUrl(form.value)
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="min-h-screen bg-[#0B0D11] pb-20 text-white sm:pb-0 selection:bg-[#F7BE27] selection:text-[#0B0D11]">
    <!-- Header Taxi Paris & Banlieue -->
    <header class="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D11]/90 backdrop-blur-xl">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#" class="flex items-center gap-2.5 group">
          <span class="inline-flex items-center gap-1.5 rounded-md bg-[#F7BE27] px-2.5 py-1 text-xs font-extrabold tracking-widest text-[#0B0D11] shadow-[0_0_18px_rgba(247,190,39,0.35)]">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
            TAXI
          </span>
          <span class="text-base font-extrabold tracking-tight text-white sm:text-lg">
            Paris &amp; Banlieue
          </span>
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
      <!-- Image de fond + Halo lumineux ambré -->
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

        <!-- Formulaire essentiel (envoi via WhatsApp uniquement) -->
        <div id="formulaire" class="lg:col-span-6">
          <form
            @submit.prevent="submitWhatsApp"
            class="overflow-hidden rounded-2xl border border-white/10 bg-white text-[#0B0D11] shadow-[0_25px_70px_rgba(0,0,0,0.55)]"
          >
            <!-- Bandeau supérieur jaune taxi -->
            <div class="h-1.5 w-full bg-gradient-to-r from-[#F7BE27] via-[#ffd666] to-[#F7BE27]"></div>

            <div class="p-6 sm:p-8">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-2xl font-extrabold tracking-tight text-[#0B0D11]">
                  Réservez maintenant
                </h2>
                <span class="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  Direct WhatsApp
                </span>
              </div>
              <p class="mt-1 text-xs text-slate-500">
                Paris, toute Banlieue, Gares SNCF &amp; Aéroports CDG / Orly
              </p>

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

              <!-- Champs demandés avec icônes claires -->
              <div class="mt-5 space-y-4">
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
                      placeholder="Ex. Karim Benali"
                      class="w-full bg-transparent text-sm text-[#0B0D11] placeholder-slate-400 outline-none"
                    />
                  </div>
                </div>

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
              </div>

              <p v-if="errorMsg" class="mt-3 text-xs font-semibold text-red-600">
                {{ errorMsg }}
              </p>

              <!-- Envoi WhatsApp (uniquement pour le formulaire) -->
              <button
                type="submit"
                class="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1EA952] px-5 py-4 text-sm font-extrabold text-white shadow-[0_10px_25px_rgba(30,169,82,0.28)] transition-all hover:bg-[#178B43] hover:-translate-y-0.5 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5">
                  <path
                    d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
                  />
                </svg>
                <span>Envoyer la réservation sur WhatsApp</span>
              </button>
            </div>
          </form>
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
              <span class="absolute left-3 top-3 rounded-full bg-[#0B0D11]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                {{ vehicle.seats.split('·')[0].trim() }}
              </span>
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

    <!-- Footer -->
    <footer class="border-t border-white/10 bg-[#0B0D11] py-8 text-center text-xs text-slate-400">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p>Taxi Paris &amp; Banlieue 24/7 — Tout Paris, Île-de-France, Gares &amp; Aéroports CDG / Orly</p>
        <div class="flex items-center gap-6 font-bold text-white">
          <a :href="PHONE_TEL_URL" class="text-white hover:text-[#F7BE27] transition-colors">
            Appelez maintenant : {{ PHONE_DISPLAY }}
          </a>
          <a href="#formulaire" @click.prevent="goToBookingForm()" class="text-[#F7BE27] hover:underline">
            Réservez maintenant
          </a>
        </div>
      </div>
    </footer>

    <!-- Barre fixe mobile (Appel téléphonique direct + Réservation) -->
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
