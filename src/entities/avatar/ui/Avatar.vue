<script setup>
import { computed } from 'vue'
const props = defineProps({ level: { type: Number, default: 1 }, outfit: { type: Object, default: () => ({}) } })
const stage = computed(() => Math.min(5, Math.max(1, Math.floor(props.level) || 1)))
const path = (folder, name) => `${import.meta.env.BASE_URL}plume/${folder}/${name}.svg`
</script>
<template>
  <span class="avatar-svg plume-avatar" aria-hidden="true">
    <template v-if="outfit.back === 'cape'">
      <img :src="path('backgrounds', stage)" alt="">
      <img :src="path('items', `${stage}-cape`)" alt="">
      <img :src="path('avatars', stage)" alt="">
    </template>
    <img v-else :src="path('full', stage)" alt="">
    <img v-if="['bow', 'medal'].includes(outfit.neck)" :src="path('items', `${stage}-${outfit.neck}`)" alt="">
    <img v-if="['crown', 'cap'].includes(outfit.head)" :src="path('items', `${stage}-${outfit.head}`)" alt="">
    <img v-if="outfit.frame === 'ring'" :src="path('items', `${stage}-ring`)" alt="">
  </span>
</template>
<style scoped>
.plume-avatar { position: relative; aspect-ratio: 1; overflow: hidden; }
.plume-avatar img { position: absolute; inset: 0; width: 100%; height: 100%; }
</style>
