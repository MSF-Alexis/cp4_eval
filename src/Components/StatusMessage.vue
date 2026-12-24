<script setup>
defineProps({
  kind: { type: String, required: true, validator: (v) => ['loading', 'error', 'empty'].includes(v) },
  message: { type: String, required: true },
  actionLabel: { type: String, default: '' },
})
const emit = defineEmits(['action'])
</script>

<template>
  <div :class="['panel', `panel--${kind}`]" :role="kind === 'error' ? 'alert' : 'status'">
    <p class="status-text">
      <span aria-hidden="true">{{ kind === 'loading' ? '⏳' : kind === 'error' ? '⚠' : 'ℹ' }}</span>
      {{ message }}
    </p>
    <button v-if="actionLabel" type="button" class="btn btn--secondary" @click="emit('action')">{{ actionLabel }}</button>
  </div>
</template>
