<script setup>
import { formatSlot, motifLabel } from '@/Lib/format.js'

defineProps({
  cabinet: { type: Object, required: true },
  slots: { type: Array, required: true },
  selectedSlotId: { type: String, default: '' },
})
const emit = defineEmits(['select', 'continue', 'back'])
</script>

<template>
  <div class="layout-2">
    <section aria-labelledby="cabinet-name">
      <p><button type="button" class="link-btn" @click="emit('back')">‹ Retour aux résultats</button></p>
      <p class="placeholder placeholder--photo">Emplacement de photographie — démonstration</p>
      <h2 id="cabinet-name">{{ cabinet.name }}</h2>
      <p>{{ cabinet.address }}</p>
      <p><span class="badge">{{ cabinet.pmr ? '♿ Accessible PMR' : 'Accès PMR non indiqué' }}</span></p>
      <dl class="facts">
        <dt>Horaires</dt>
        <dd>{{ cabinet.openingHours }}</dd>
        <dt>Praticiens</dt>
        <dd>{{ cabinet.practitioners.join(', ') }}</dd>
      </dl>
      <p class="placeholder">Emplacement de plan — adresse fictive</p>
    </section>

    <form class="panel" aria-labelledby="slot-title" @submit.prevent="emit('continue')">
      <h2 id="slot-title" style="margin-top: 0">Choisir un créneau</h2>
      <p v-if="slots.length === 0" role="status">Aucun créneau disponible pour ce cabinet.</p>
      <fieldset v-else class="slot-fieldset">
        <legend>Créneaux disponibles (novembre 2026)</legend>
        <div v-for="slot in slots" :key="slot.id" class="radio-card" :class="{ 'radio-card--selected': slot.id === selectedSlotId }">
          <input :id="`slot-${slot.id}`" type="radio" name="slot" :value="slot.id" :checked="slot.id === selectedSlotId" @change="emit('select', slot.id)" />
          <label :for="`slot-${slot.id}`">
            {{ formatSlot(slot.startsAt).label }} — {{ motifLabel(slot.motif) }} ({{ slot.durationMinutes }} min)
            <strong v-if="slot.id === selectedSlotId" class="selected-flag"> ✓ Sélectionné</strong>
          </label>
        </div>
      </fieldset>
      <p v-if="!selectedSlotId" id="continue-help" class="small">Sélectionnez un créneau pour continuer.</p>
      <button type="submit" class="btn btn--primary btn--block" :disabled="!selectedSlotId"
        :aria-describedby="selectedSlotId ? undefined : 'continue-help'">Choisir ce créneau</button>
    </form>
  </div>
</template>
