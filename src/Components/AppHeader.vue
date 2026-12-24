<script setup>
defineProps({
  current: { type: String, required: true },
})
const emit = defineEmits(['navigate'])
const items = [
  { view: 'search', label: 'Rechercher' },
  { view: 'request', label: 'Mes demandes' },
]
</script>

<template>
  <header class="site-header">
    <div class="site-header__inner">
      <button type="button" class="brand" @click="emit('navigate', 'search')">
        <span class="brand__mark" aria-hidden="true">C</span>ChapeauDent
      </button>
      <nav class="nav" aria-label="Navigation principale">
        <ul>
          <li v-for="item in items" :key="item.view">
            <button
              type="button"
              class="nav__link"
              :aria-current="current === item.view ? 'page' : undefined"
              @click="emit('navigate', item.view)"
            >
              {{ item.label }}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
