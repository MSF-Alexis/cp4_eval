const normalize = (value) => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').trim().toLowerCase()

/** Distinct city names, sorted, from a list of cabinets. */
export function listCities(cabinets) {
  return [...new Set(cabinets.map((c) => c.city))].sort((a, b) => a.localeCompare(b, 'fr'))
}

/**
 * Keep only available slots matching the filters (AND), grouped by cabinet.
 * Pure function: the result is derived from its inputs, never stored as a copy.
 * @param {Array} slots
 * @param {Array} cabinets
 * @param {{city?:string,motif?:string}} filters
 * @returns {Array<{cabinet:object,slots:object[]}>}
 */
export function groupAvailableSlots(slots, cabinets, filters = {}) {
  const city = normalize(filters.city)
  const motif = filters.motif ?? ''
  const groups = []
  for (const cabinet of cabinets) {
    if (city && normalize(cabinet.city) !== city) continue
    const matching = slots
      .filter((s) => s.cabinetId === cabinet.id && s.available && (!motif || s.motif === motif))
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    if (matching.length) groups.push({ cabinet, slots: matching })
  }
  return groups
}

export const countSlots = (groups) => groups.reduce((total, g) => total + g.slots.length, 0)
