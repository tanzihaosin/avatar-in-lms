<script setup>
import Accessory from './Accessory.vue'

const props = defineProps({
  outfit: { type: Object, required: true },
  animateOutfit: Boolean,
  fittingVersions: { type: Object, default: () => ({}) },
})

const fittingKey = slot => `${props.outfit[slot]}-${props.fittingVersions[slot] ?? 0}`
</script>

<template>
  <Transition name="fitting" :css="animateOutfit">
    <svg v-if="outfit.background" :key="fittingKey('background')" class="scene-background" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Accessory :item="outfit.background" worn/>
    </svg>
  </Transition>
  <Transition name="fitting" :css="animateOutfit">
    <svg v-if="outfit.frame" :key="fittingKey('frame')" class="scene-frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <Accessory :item="outfit.frame" worn/>
    </svg>
  </Transition>
</template>
