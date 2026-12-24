<script setup>
import { MOTIF_LABELS } from '../lib/constants.js'

const props = defineProps({
  filters: { type: Object, required: true },
  cities: { type: Array, required: true },
})
const emit = defineEmits(['update:filters', 'reset'])

function update(key, value) {
  emit('update:filters', { ...props.filters, [key]: value })
}
</script>

<template>
  <form class="panel filters" aria-labelledby="filters-title" @submit.prevent>
    <h2 id="filters-title" class="visually-hidden">Filtrer les créneaux</h2>
    <div class="grid grid--filters">
      <div class="field">
        <label for="filter-city">Ville</label>
        <select id="filter-city" :value="filters.city" @change="update('city', $event.target.value)">
          <option value="">Toutes les villes</option>
          <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
        </select>
      </div>
      <div class="field">
        <label for="filter-motif">Motif de la visite</label>
        <select id="filter-motif" :value="filters.motif" @change="update('motif', $event.target.value)">
          <option value="">Tous les motifs</option>
          <option v-for="(label, value) in MOTIF_LABELS" :key="value" :value="value">{{ label }}</option>
        </select>
      </div>
      <div class="field">
        <button type="button" class="btn btn--secondary btn--block" @click="emit('reset')">Réinitialiser les filtres</button>
      </div>
    </div>
  </form>
</template>
