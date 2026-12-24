<script setup>
import { STATUS_FILTERS } from '@/Lib/constants.js'
import { formatSlot, motifLabel, statusLabel } from '@/Lib/format.js'
import StatusMessage from '@/Components/StatusMessage.vue'

defineProps({
  items: { type: Array, required: true },
  state: { type: String, required: true },
  error: { type: String, default: '' },
  status: { type: String, default: '' },
  cabinetNames: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['change-status', 'retry'])
</script>

<template>
  <section id="mes-demandes" class="panel" aria-labelledby="requests-title">
    <h2 id="requests-title" style="margin-top: 0">Mes demandes de démonstration</h2>
    <div class="field">
      <label for="status-filter">Filtrer par statut</label>
      <select id="status-filter" :value="status" @change="emit('change-status', $event.target.value)">
        <option v-for="f in STATUS_FILTERS" :key="f.value" :value="f.value">{{ f.label }}</option>
      </select>
    </div>

    <StatusMessage v-if="state === 'loading'" kind="loading" message="Chargement des demandes…" />
    <StatusMessage v-else-if="state === 'error'" kind="error" :message="error" action-label="Réessayer" @action="emit('retry')" />
    <template v-else-if="state === 'ready'">
      <StatusMessage v-if="items.length === 0" kind="empty" message="Aucune demande pour ce filtre." />
      <template v-else>
        <p role="status">{{ items.length }} demande(s)</p>
        <ul class="request-list">
          <li v-for="item in items" :key="item.id" class="panel card">
            <h3>{{ item.id }}</h3>
            <p>{{ cabinetNames[item.cabinetId] ?? 'Cabinet inconnu' }} — {{ formatSlot(item.startsAt).label }}</p>
            <p>{{ motifLabel(item.motif) }}</p>
            <p><span class="badge badge--status">Statut : {{ statusLabel(item.status) }}</span></p>
          </li>
        </ul>
      </template>
    </template>
  </section>
</template>
