/** Motif values accepted by the API, with their French UI labels. */
export const MOTIF_LABELS = Object.freeze({
  bilan: 'Bilan dentaire',
  detartrage: 'Détartrage',
  consultation: 'Consultation',
})

export const STATUS_LABELS = Object.freeze({
  en_attente: 'En attente',
  confirme: 'Confirmé',
  annule: 'Annulé',
})

export const STATUS_FILTERS = Object.freeze([
  { value: '', label: 'Toutes les demandes' },
  { value: 'en_attente', label: 'En attente' },
  { value: 'confirme', label: 'Confirmées' },
  { value: 'annule', label: 'Annulées' },
])
