<script setup>
import { formatSlot, motifLabel } from '@/Lib/format.js'

defineProps({
  cabinet: { type: Object, required: true },
  slots: { type: Array, required: true },
})
const emit = defineEmits(['open'])
</script>

<template>
  <article class="panel card">
    <h3>{{ cabinet.name }}</h3>
    <p class="muted">{{ cabinet.address }}</p>
    <p>
      <span class="badge">{{ cabinet.pmr ? '♿ Accessible PMR' : 'Accès PMR non indiqué' }}</span>
    </p>
    <p><strong>Prochains créneaux ({{ slots.length }})</strong></p>
    <ul class="slot-list">
      <li v-for="slot in slots" :key="slot.id">{{ formatSlot(slot.startsAt).label }} — {{ motifLabel(slot.motif) }}</li>
    </ul>
    <button type="button" class="btn btn--primary" @click="emit('open', cabinet.id)">
      Voir le cabinet et choisir un créneau<span class="visually-hidden"> : {{ cabinet.name }}</span>
    </button>
  </article>
</template>
