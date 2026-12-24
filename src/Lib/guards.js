import { MOTIF_LABELS, STATUS_LABELS } from '@/Lib/constants.js'

/** @typedef {{id:string,name:string,city:string,address:string,pmr:boolean,practitioners:string[],openingHours:string}} Cabinet */
/** @typedef {{id:string,cabinetId:string,startsAt:string,durationMinutes:number,motif:string,available:boolean}} Slot */
/** @typedef {{id:string,cabinetId:string,slotId:string,startsAt:string,motif:string,status:string,createdAt:string,reminders:boolean}} Appointment */

const isString = (v) => typeof v === 'string' && v.length > 0
const isIsoDate = (v) => isString(v) && !Number.isNaN(Date.parse(v))

export const isRecord = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

/** Runtime check of the minimal Cabinet structure (JavaScript types are not enforced at runtime). */
export function isCabinet(v) {
  return (
    isRecord(v) &&
    isString(v.id) &&
    isString(v.name) &&
    isString(v.city) &&
    isString(v.address) &&
    typeof v.pmr === 'boolean' &&
    Array.isArray(v.practitioners) &&
    v.practitioners.every((p) => typeof p === 'string') &&
    typeof v.openingHours === 'string'
  )
}

export function isSlot(v) {
  return (
    isRecord(v) &&
    isString(v.id) &&
    isString(v.cabinetId) &&
    isIsoDate(v.startsAt) &&
    Number.isFinite(v.durationMinutes) &&
    Object.hasOwn(MOTIF_LABELS, v.motif) &&
    typeof v.available === 'boolean'
  )
}

export function isAppointment(v) {
  return (
    isRecord(v) &&
    isString(v.id) &&
    isString(v.cabinetId) &&
    isString(v.slotId) &&
    isIsoDate(v.startsAt) &&
    Object.hasOwn(MOTIF_LABELS, v.motif) &&
    Object.hasOwn(STATUS_LABELS, v.status) &&
    isIsoDate(v.createdAt) &&
    typeof v.reminders === 'boolean'
  )
}

export const isListOf = (guard) => (v) => Array.isArray(v) && v.every(guard)
