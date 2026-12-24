import { isAppointment, isCabinet, isListOf, isRecord, isSlot } from '@/Lib/guards.js'

export const DEFAULT_BASE_URL = 'http://127.0.0.1:4010'

const DEFAULT_MESSAGES = Object.freeze({
  network: 'Le service est injoignable. Vérifiez votre connexion puis réessayez.',
  invalid: 'Le service a renvoyé une réponse inattendue. Réessayez plus tard.',
  server: 'Le service est momentanément indisponible. Réessayez.',
  client: 'La demande n’a pas pu être traitée.',
})

/** Error carrying the HTTP status, an API code and optional per-field messages. */
export class ApiError extends Error {
  constructor({ status = 0, code = 'UNKNOWN', message = DEFAULT_MESSAGES.client, fieldErrors = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
  }

  /** True when no HTTP response was received at all (server stopped, offline). */
  get isNetwork() {
    return this.code === 'NETWORK_ERROR'
  }
}

const cleanFieldErrors = (value) =>
  isRecord(value) ? Object.fromEntries(Object.entries(value).filter(([, v]) => typeof v === 'string')) : null

/**
 * Create the only HTTP client of the application.
 * @param {{baseUrl?:string,fetchImpl?:typeof fetch}} [options] fetchImpl is injectable for tests.
 */
export function createApiClient({ baseUrl = DEFAULT_BASE_URL, fetchImpl = (...args) => globalThis.fetch(...args) } = {}) {
  /**
   * Send one request and return the parsed JSON body.
   * It never reports a success for a 4xx/5xx response (fetch does not reject on those),
   * and rejects with ApiError when the network fails or the body is not valid JSON.
   * @param {string} path
   * @param {{method?:string,query?:object,body?:object,expectedStatus?:number}} [options]
   */
  async function request(path, { method = 'GET', query = {}, body, expectedStatus = 200 } = {}) {
    const url = new URL(path, baseUrl)
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value))
    }
    const headers = { Accept: 'application/json' }
    if (body !== undefined) headers['Content-Type'] = 'application/json'

    let response
    try {
      response = await fetchImpl(url.toString(), { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })
    } catch {
      throw new ApiError({ code: 'NETWORK_ERROR', message: DEFAULT_MESSAGES.network })
    }

    let payload
    try {
      payload = await response.json()
    } catch {
      payload = undefined
    }

    if (!response.ok) {
      const fallback = response.status >= 500 ? DEFAULT_MESSAGES.server : DEFAULT_MESSAGES.client
      const message = isRecord(payload) && typeof payload.message === 'string' && payload.message.length <= 200 ? payload.message : fallback
      throw new ApiError({
        status: response.status,
        code: isRecord(payload) && typeof payload.code === 'string' ? payload.code : 'HTTP_ERROR',
        message,
        fieldErrors: isRecord(payload) ? cleanFieldErrors(payload.fieldErrors) : null,
      })
    }
    if (response.status !== expectedStatus || payload === undefined) {
      throw new ApiError({ status: response.status, code: 'INVALID_RESPONSE', message: DEFAULT_MESSAGES.invalid })
    }
    return payload
  }

  function ensure(payload, guard) {
    if (!guard(payload)) throw new ApiError({ code: 'INVALID_RESPONSE', message: DEFAULT_MESSAGES.invalid })
    return payload
  }

  return {
    async getCabinets() {
      return ensure(await request('/cabinets'), isListOf(isCabinet))
    },
    async getSlots({ city, motif, available } = {}) {
      return ensure(await request('/creneaux', { query: { city, motif, available } }), isListOf(isSlot))
    },
    async getAppointments({ status } = {}) {
      return ensure(await request('/rendez-vous', { query: { status } }), isListOf(isAppointment))
    },
    /**
     * Create an appointment request. Success is only reported for an HTTP 201 whose body
     * has the expected shape; patient data travels in the JSON body, never in the URL.
     * @param {{slotId:string,patient:object,privacyAcknowledged:boolean,reminders:boolean}} input
     * @returns {Promise<object>} the created appointment (status "en_attente")
     */
    async createAppointment({ slotId, patient, privacyAcknowledged, reminders }) {
      const created = await request('/rendez-vous', {
        method: 'POST',
        body: { slotId, patient, privacyAcknowledged, reminders: Boolean(reminders) },
        expectedStatus: 201,
      })
      return ensure(created, isAppointment)
    },
  }
}
