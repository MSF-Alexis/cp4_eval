<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { formatSlot, motifLabel } from '@/Lib/format.js'
import { validatePatient } from '@/Lib/validation.js'

const props = defineProps({
  selection: { type: Object, required: true },
  submitting: { type: Boolean, default: false },
  serverErrors: { type: Object, default: () => ({}) },
  submitError: { type: String, default: '' },
})
const emit = defineEmits(['submit', 'back'])

const FIELDS = [
  { key: 'firstName', label: 'Prénom', type: 'text', autocomplete: 'given-name', help: 'Entre 2 et 80 caractères.' },
  { key: 'lastName', label: 'Nom', type: 'text', autocomplete: 'family-name', help: 'Entre 2 et 80 caractères.' },
  { key: 'email', label: 'E-mail', type: 'email', autocomplete: 'email', help: 'Exemple : camille.test@example.test' },
  { key: 'phone', label: 'Téléphone', type: 'tel', autocomplete: 'tel', help: 'Exemple : 06 00 00 00 00 ou +33 6 00 00 00 00' },
]
const LABELS = { ...Object.fromEntries(FIELDS.map((f) => [f.key, f.label])), privacyAcknowledged: 'Information de confidentialité', slotId: 'Créneau' }

const form = reactive({ firstName: '', lastName: '', email: '', phone: '', privacyAcknowledged: false, reminders: false })
const localErrors = ref({})
const summary = ref(null)

const errors = computed(() => ({ ...props.serverErrors, ...localErrors.value }))
const errorList = computed(() =>
  Object.keys(LABELS)
    .filter((key) => errors.value[key])
    .map((key) => ({ key, label: LABELS[key], message: errors.value[key] })),
)
const slotInfo = computed(() => formatSlot(props.selection.slot.startsAt))

async function focusSummary() {
  await nextTick()
  summary.value?.focus()
}

function focusField(key) {
  document.getElementById(`field-${key}`)?.focus()
}

function describedBy(key, hasHelp) {
  return [hasHelp ? `help-${key}` : null, errors.value[key] ? `error-${key}` : null].filter(Boolean).join(' ') || undefined
}

async function onSubmit() {
  if (props.submitting) return
  const result = validatePatient(form)
  localErrors.value = result.errors
  if (!result.valid) {
    await focusSummary()
    return
  }
  emit('submit', { patient: result.values, privacyAcknowledged: true, reminders: form.reminders })
}

watch(
  () => props.serverErrors,
  (value) => {
    if (Object.keys(value).length > 0) focusSummary()
  },
)
</script>

<template>
  <div class="layout-form">
    <form novalidate aria-labelledby="form-title" @submit.prevent="onSubmit">
      <h2 id="form-title" class="visually-hidden">Formulaire de demande</h2>

      <div class="panel panel--info">
        <strong>Votre créneau de démonstration</strong><br />
        {{ selection.cabinet.name }}<br />
        {{ slotInfo.label }} — {{ motifLabel(selection.slot.motif) }}
        <p><button type="button" class="link-btn" @click="emit('back')">Modifier le créneau</button></p>
      </div>

      <div v-if="errorList.length" ref="summary" class="panel panel--error" role="alert" tabindex="-1">
        <p><strong>{{ errorList.length }} champ(s) à corriger</strong></p>
        <ul>
          <li v-for="item in errorList" :key="item.key">
            <a :href="`#field-${item.key}`" @click.prevent="focusField(item.key)">{{ item.label }}</a> : {{ item.message
            }}
          </li>
        </ul>
      </div>

      <p class="small">Tous les champs sont obligatoires, sauf l’option de rappel. Utilisez uniquement des données de
        test.</p>

      <div v-for="f in FIELDS" :key="f.key" class="field" :class="{ 'field--error': errors[f.key] }">
        <label :for="`field-${f.key}`">{{ f.label }}</label>
        <input :id="`field-${f.key}`" v-model="form[f.key]" :type="f.type" :autocomplete="f.autocomplete"
          aria-required="true" :aria-invalid="errors[f.key] ? 'true' : undefined"
          :aria-describedby="describedBy(f.key, true)" />
        <p :id="`help-${f.key}`" class="help">{{ f.help }}</p>
        <p v-if="errors[f.key]" :id="`error-${f.key}`" class="error-msg"><span aria-hidden="true">⚠ </span>{{
          errors[f.key] }}</p>
      </div>

      <div class="field" :class="{ 'field--error': errors.privacyAcknowledged }">
        <div class="check">
          <input id="field-privacyAcknowledged" v-model="form.privacyAcknowledged" type="checkbox" aria-required="true"
            :aria-invalid="errors.privacyAcknowledged ? 'true' : undefined"
            aria-describedby="help-privacy error-privacyAcknowledged" />
          <label for="field-privacyAcknowledged">J’ai lu l’information de confidentialité ci-dessous.</label>
        </div>
        <p id="help-privacy" class="help">
          Prototype pédagogique : vos saisies servent uniquement à envoyer cette demande de test à l’API locale. Elles
          ne sont pas conservées par l’application. Cette case atteste la lecture, elle ne constitue pas un consentement
          juridique. N’indiquez aucune donnée réelle.
        </p>
        <p v-if="errors.privacyAcknowledged" id="error-privacyAcknowledged" class="error-msg"><span aria-hidden="true">⚠
          </span>{{ errors.privacyAcknowledged }}</p>
      </div>

      <div class="field">
        <div class="check">
          <input id="field-reminders" v-model="form.reminders" type="checkbox" aria-describedby="help-reminders" />
          <label for="field-reminders">Recevoir un rappel (facultatif)</label>
        </div>
        <p id="help-reminders" class="help">Rappel simulé : aucun SMS ni e-mail n’est envoyé.</p>
      </div>

      <p v-if="submitError" class="panel panel--error" role="alert">{{ submitError }}</p>

      <button type="submit" class="btn btn--primary btn--block" :disabled="submitting"
        :aria-busy="submitting ? 'true' : undefined">
        {{ submitting ? 'Envoi en cours…' : 'Envoyer la demande' }}
      </button>
    </form>

    <aside class="panel panel--info" aria-labelledby="aside-title">
      <h2 id="aside-title" style="margin-top: 0">Information</h2>
      <p>Votre demande sera « en attente de confirmation du cabinet ». Ce n’est pas un rendez-vous médical confirmé.</p>
    </aside>
  </div>
</template>
