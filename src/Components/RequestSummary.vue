<script setup>
import { formatSlot, motifLabel, statusLabel } from '@/Lib/format.js'

defineProps({
  appointment: { type: Object, required: true },
  cabinetName: { type: String, required: true },
})
const emit = defineEmits(['new-request'])
</script>

<template>
  <section class="panel panel--success" aria-labelledby="summary-title" tabindex="-1">
    <h2 id="summary-title" style="margin-top: 0"><span aria-hidden="true">✓ </span>Demande enregistrée</h2>
    <p>Votre demande a été enregistrée. Elle est en attente de confirmation du cabinet.</p>
    <dl class="facts">
      <dt>Référence</dt>
      <dd>{{ appointment.id }}</dd>
      <dt>Statut</dt>
      <dd>{{ statusLabel(appointment.status) }}</dd>
      <dt>Cabinet</dt>
      <dd>{{ cabinetName }}</dd>
      <dt>Créneau</dt>
      <dd>{{ formatSlot(appointment.startsAt).label }} — {{ motifLabel(appointment.motif) }}</dd>
      <dt>Rappel</dt>
      <dd>{{ appointment.reminders ? 'Demandé (simulé, aucun envoi)' : 'Non demandé' }}</dd>
    </dl>
    <button type="button" class="btn btn--secondary" @click="emit('new-request')">Faire une autre demande de démonstration</button>
  </section>
</template>
