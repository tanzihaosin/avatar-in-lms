<script setup>
import Accessory from './Accessory.vue'

defineProps({ outfit: { type: Object, required: true } })
</script>

<template>
  <svg v-if="outfit.background" class="scene-background" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <Accessory :item="outfit.background" worn/>
  </svg>
  <svg v-if="outfit.frame" class="scene-frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <Accessory :item="outfit.frame" worn/>
  </svg>
</template>
