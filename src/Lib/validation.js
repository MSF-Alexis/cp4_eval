const NAME_PATTERN = /^[\p{L}][\p{L}'’ -]*$/u
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^(?:0\d{9}|\+33\d{9})$/

export const MESSAGES = Object.freeze({
  firstName: 'Prénom : entre 2 et 80 caractères (lettres, espaces, apostrophes, traits d’union).',
  lastName: 'Nom : entre 2 et 80 caractères (lettres, espaces, apostrophes, traits d’union).',
  email: 'Indiquez une adresse e-mail valide, par exemple camille.test@example.test.',
  phone: 'Indiquez un téléphone français : 0 suivi de 9 chiffres, ou +33 suivi de 9 chiffres.',
  privacyAcknowledged: 'Cochez la case pour confirmer la lecture de l’information de démonstration.',
})

/** Remove spaces, dots, parentheses and hyphens from a phone number. */
export const normalizePhone = (raw) => String(raw ?? '').replace(/[\s.()-]/g, '')

function validName(value) {
  const v = String(value ?? '').trim()
  return v.length >= 2 && v.length <= 80 && NAME_PATTERN.test(v)
}

/**
 * Validate the patient form. Returns normalized values and one message per invalid field.
 * @param {{firstName:string,lastName:string,email:string,phone:string,privacyAcknowledged:boolean}} input
 * @returns {{valid:boolean,errors:Record<string,string>,values:object}}
 */
export function validatePatient(input) {
  const values = {
    firstName: String(input?.firstName ?? '').trim(),
    lastName: String(input?.lastName ?? '').trim(),
    email: String(input?.email ?? '').trim(),
    phone: normalizePhone(input?.phone),
  }
  const errors = {}
  if (!validName(values.firstName)) errors.firstName = MESSAGES.firstName
  if (!validName(values.lastName)) errors.lastName = MESSAGES.lastName
  if (values.email.length < 5 || values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) errors.email = MESSAGES.email
  if (!PHONE_PATTERN.test(values.phone)) errors.phone = MESSAGES.phone
  if (input?.privacyAcknowledged !== true) errors.privacyAcknowledged = MESSAGES.privacyAcknowledged
  return { valid: Object.keys(errors).length === 0, errors, values }
}
