import { computed, ref } from 'vue'
import { countSlots, groupAvailableSlots, listCities } from '../Lib/filters.js'
import { readErrorMessage } from '../Lib/messages.js'

/** Loads cabinets and available slots over HTTP; results and counters are computed, not copied. */
export function useSlotsSearch(api) {
  const cabinets = ref([])
  const slots = ref([])
  const state = ref('idle') // idle | loading | ready | error
  const error = ref('')
  const filters = ref({ city: '', motif: '' })
  let requestId = 0

  const results = computed(() => groupAvailableSlots(slots.value, cabinets.value, filters.value))
  const slotCount = computed(() => countSlots(results.value))
  const cities = computed(() => listCities(cabinets.value))

  async function load() {
    const current = ++requestId
    state.value = 'loading'
    error.value = ''
    try {
      const [loadedCabinets, loadedSlots] = await Promise.all([api.getCabinets(), api.getSlots({ available: true })])
      if (current !== requestId) return
      cabinets.value = loadedCabinets
      slots.value = loadedSlots
      state.value = 'ready'
    } catch (e) {
      if (current !== requestId) return
      error.value = readErrorMessage(e)
      state.value = 'error'
    }
  }

  function resetFilters() {
    filters.value = { city: '', motif: '' }
  }

  return { cabinets, slots, state, error, filters, results, slotCount, cities, load, resetFilters }
}
