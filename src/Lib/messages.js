import { ApiError } from '../services/api.js'

/** User-facing message for a failed read. Never exposes raw server output. */
export function readErrorMessage(error) {
  if (error instanceof ApiError && error.isNetwork) return error.message
  return 'Impossible de charger les données. Réessayez.'
}
