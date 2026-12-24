import { MOTIF_LABELS, STATUS_LABELS } from './constants.js'

const TIME_ZONE = 'Europe/Paris'
const dateFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TIME_ZONE })
const timeFormat = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE })

/**
 * Format an ISO date for display only. The ISO string is never rebuilt from the displayed text.
 * @param {string} iso
 * @returns {{date:string,time:string,label:string}}
 */
export function formatSlot(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return { date: 'Date inconnue', time: '', label: 'Date inconnue' }
  const date = dateFormat.format(d)
  const time = timeFormat.format(d)
  return { date, time, label: `${date} à ${time}` }
}

export const motifLabel = (motif) => MOTIF_LABELS[motif] ?? 'Motif inconnu'
export const statusLabel = (status) => STATUS_LABELS[status] ?? 'Statut inconnu'
