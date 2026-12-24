import { ref } from 'vue'
import { readErrorMessage } from '../Lib/messages.js'

/** Loads "Mes demandes de démonstration" with an optional server-side status filter. */
export function useAppointments(api) {
  const items = ref([])
  const state = ref('idle') // idle | loading | ready | error
  const error = ref('')
  const status = ref('')
  let requestId = 0

  async function load() {
    const current = ++requestId
    state.value = 'loading'
    error.value = ''
    try {
      const rows = await api.getAppointments({ status: status.value })
      if (current !== requestId) return
      items.value = rows
      state.value = 'ready'
    } catch (e) {
      if (current !== requestId) return
      error.value = readErrorMessage(e)
      state.value = 'error'
    }
  }

  async function setStatus(value) {
    status.value = value
    await load()
  }

  return { items, state, error, status, load, setStatus }
}
