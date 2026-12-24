<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import AppHeader from '@/Components/AppHeader.vue'
import AppointmentsList from '@/Components/AppointmentsList.vue'
import CabinetCard from '@/Components/CabinetCard.vue'
import CabinetDetail from '@/Components/CabinetDetail.vue'
import PatientForm from '@/Components/PatientForm.vue'
import RequestSummary from '@/Components/RequestSummary.vue'
import SearchFilters from '@/Components/SearchFilters.vue'
import StatusMessage from '@/Components/StatusMessage.vue'
import { useAppointments } from '@/Composables/useAppointments.js'
import { useSlotsSearch } from '@/Composables/useSlotsSearch.js'
import { ApiError, createApiClient, DEFAULT_BASE_URL } from '@/Services/api.js'

const api = createApiClient({ baseUrl: import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL })
const search = useSlotsSearch(api)
const appointments = useAppointments(api)

const view = ref('search') // search | cabinet | request
const selectedCabinetId = ref('')
const selectedSlotId = ref('')
const notice = ref('')
const submitting = ref(false)
const submitError = ref('')
const fieldErrors = ref({})
const created = ref(null)
const headingRef = ref(null)

const selectedCabinet = computed(() => search.cabinets.value.find((c) => c.id === selectedCabinetId.value) ?? null)
const cabinetSlots = computed(() =>
  search.slots.value.filter((s) => s.cabinetId === selectedCabinetId.value && s.available).sort((a, b) => a.startsAt.localeCompare(b.startsAt)),
)
// Derived from the loaded slots: a slot that disappears after a reload is no longer selected.
const selection = computed(() => {
  const slot = cabinetSlots.value.find((s) => s.id === selectedSlotId.value)
  return selectedCabinet.value && slot ? { cabinet: selectedCabinet.value, slot } : null
})
const cabinetNames = computed(() => Object.fromEntries(search.cabinets.value.map((c) => [c.id, c.name])))
const createdCabinetName = computed(() => (created.value ? (cabinetNames.value[created.value.cabinetId] ?? 'Cabinet inconnu') : ''))

const TITLES = { search: 'Rechercher un créneau', cabinet: 'Cabinet et créneau', request: 'Votre demande' }
const title = computed(() => TITLES[view.value])

watch(view, async () => {
  await nextTick()
  headingRef.value?.focus()
})

function goTo(next) {
  notice.value = ''
  view.value = next
}

function openCabinet(id) {
  selectedCabinetId.value = id
  if (selection.value === null) selectedSlotId.value = ''
  goTo('cabinet')
}

function selectSlot(id) {
  selectedSlotId.value = id
  created.value = null
}

function continueToForm() {
  if (selection.value) goTo('request')
}

function resetFiltersAndReload() {
  search.resetFilters()
  if (search.slots.value.length === 0 || search.state.value === 'error') search.load()
}

function newRequest() {
  created.value = null
  selectedSlotId.value = ''
  goTo('search')
}

async function handleSubmit(payload) {
  if (submitting.value || !selection.value) return
  submitting.value = true
  submitError.value = ''
  fieldErrors.value = {}
  try {
    created.value = await api.createAppointment({ slotId: selection.value.slot.id, ...payload })
    selectedSlotId.value = ''
    await Promise.allSettled([appointments.load(), search.load()])
  } catch (error) {
    if (error instanceof ApiError && (error.status === 409 || error.status === 404)) {
      notice.value =
        error.status === 409
          ? 'Ce créneau vient d’être réservé. Choisissez un autre horaire.'
          : 'Ce créneau est introuvable. Choisissez un autre horaire.'
      selectedSlotId.value = ''
      await search.load()
      view.value = cabinetSlots.value.length > 0 ? 'cabinet' : 'search'
    } else if (error instanceof ApiError && error.status === 422) {
      fieldErrors.value = error.fieldErrors ?? {}
      submitError.value = error.message
    } else if (error instanceof ApiError) {
      submitError.value = `${error.message} Vos saisies sont conservées : vous pouvez réessayer.`
    } else {
      submitError.value = 'Une erreur inattendue est survenue. Vos saisies sont conservées : vous pouvez réessayer.'
    }
  } finally {
    submitting.value = false
  }
}

search.load()
appointments.load()
</script>

<template>
  <a class="skip-link" href="#contenu">Aller au contenu principal</a>
  <AppHeader :current="view === 'cabinet' ? 'search' : view" @navigate="goTo" />
  <div class="demo-notice">
    <div class="container">
      <p>Prototype pédagogique ChapeauDent — données fictives, aucun rendez-vous médical réel. N’utilisez aucune donnée
        personnelle ou médicale réelle.</p>
    </div>
  </div>

  <main id="contenu">
    <div class="container">
      <h1 ref="headingRef" tabindex="-1">{{ title }}</h1>
      <p v-if="notice" class="panel panel--error" role="alert">{{ notice }}</p>

      <template v-if="view === 'search'">
        <SearchFilters v-model:filters="search.filters.value" :cities="search.cities.value"
          @reset="resetFiltersAndReload" />
        <StatusMessage v-if="search.state.value === 'loading' || search.state.value === 'idle'" kind="loading"
          message="Chargement des créneaux…" />
        <StatusMessage v-else-if="search.state.value === 'error'" kind="error" :message="search.error.value"
          action-label="Réessayer" @action="search.load" />
        <template v-else>
          <p role="status" class="count">{{ search.slotCount.value }} créneau(x) disponible(s) dans {{
            search.results.value.length }} cabinet(s)</p>
          <StatusMessage v-if="search.results.value.length === 0" kind="empty"
            message="Aucun créneau ne correspond à votre recherche." action-label="Réinitialiser les filtres"
            @action="resetFiltersAndReload" />
          <div v-else class="grid grid--cards">
            <CabinetCard v-for="group in search.results.value" :key="group.cabinet.id" :cabinet="group.cabinet"
              :slots="group.slots" @open="openCabinet" />
          </div>
        </template>
      </template>

      <template v-else-if="view === 'cabinet'">
        <CabinetDetail v-if="selectedCabinet" :cabinet="selectedCabinet" :slots="cabinetSlots"
          :selected-slot-id="selection ? selection.slot.id : ''" @select="selectSlot" @continue="continueToForm"
          @back="goTo('search')" />
        <StatusMessage v-else kind="empty" message="Aucun cabinet sélectionné." action-label="Revenir à la recherche"
          @action="goTo('search')" />
      </template>

      <template v-else>
        <RequestSummary v-if="created" :appointment="created" :cabinet-name="createdCabinetName"
          @new-request="newRequest" />
        <PatientForm v-else-if="selection" :selection="selection" :submitting="submitting" :server-errors="fieldErrors"
          :submit-error="submitError" @submit="handleSubmit" @back="goTo('cabinet')" />
        <StatusMessage v-else kind="empty"
          message="Aucun créneau valide n’est sélectionné. Choisissez un cabinet et un créneau avant d’envoyer une demande."
          action-label="Revenir à la sélection" @action="goTo('search')" />
        <AppointmentsList :items="appointments.items.value" :state="appointments.state.value"
          :error="appointments.error.value" :status="appointments.status.value" :cabinet-names="cabinetNames"
          @change-status="appointments.setStatus" @retry="appointments.load" />
      </template>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p class="small">Projet de formation fictif. Aucun traceur, aucun cookie, aucun stockage des coordonnées. API
        locale
        de démonstration en HTTP : HTTPS et protections serveur sont indispensables en production.</p>
    </div>
  </footer>
</template>
