<script setup>
import { computed } from 'vue'
import original from '../model/01-original.json'
import soft from '../model/02-soft.json'
import avatarKit from '../model/avatarkit.json'
const props = defineProps({ level: { type: Number, default: 1 }, outfit: { type: Object, default: () => ({}) }, kit: { type: String, default: 'plume' } })
const stage = computed(() => Math.min(5, Math.max(1, Math.floor(props.level) || 1)))
const path = (folder, name) => `${import.meta.env.BASE_URL}plume/${folder}/${name}.svg`
const studioLayers = computed(() => {
  if (props.kit === 'plume') return []
  const manifest = props.kit === 'avatarkit' ? avatarKit : props.kit === 'soft' ? soft : original
  const level = manifest.levels[stage.value - 1]
  const outfit = props.outfit
  const gear = ['head', 'face', 'chest', 'back', 'neck']
  const looks = props.kit === 'avatarkit' ? { featured: level.featured, ...manifest.looks } : manifest.looks ?? {}
  const baked = Object.keys(looks).find(key => gear.every(slot => (outfit[slot] ?? null) === (looks[key][slot] ?? null)))
  const directory = props.kit === 'avatarkit' ? 'avatarkit' : `birdstudio/${props.kit === 'soft' ? '02-soft' : '01-original'}`
  return manifest.order.flatMap(slot => {
    if (slot === 'avatar') return [baked ? level.looks[baked] : level.avatar, ...(props.kit === 'avatarkit' && !baked && !outfit.head ? [level.tuft] : [])]
    if (baked && gear.includes(slot)) return []
    const defaultBackground = props.kit === 'soft' ? 'peach' : props.kit === 'avatarkit' ? 'sun' : null
    const value = outfit[slot] ?? (slot === 'background' ? defaultBackground : null)
    if (!value || !manifest.slots[slot]?.includes(value)) return []
    if (slot === 'background' && value === 'sun' && props.kit === 'avatarkit') return [level.studio]
    const table = slot === 'background' ? manifest.backgrounds : slot === 'frame' ? manifest.frames : level.items
    return table[value] ? [table[value]] : []
  }).map(file => `${import.meta.env.BASE_URL}${directory}/${file}`)
})
</script>
<template>
  <span class="avatar-svg plume-avatar" aria-hidden="true">
    <template v-if="kit === 'plume'">
      <template v-if="outfit.back === 'cape'"><img :src="path('backgrounds', stage)" alt=""><img :src="path('items', `${stage}-cape`)" alt=""><img :src="path('avatars', stage)" alt=""></template>
      <img v-else :src="path('full', stage)" alt="">
      <img v-if="['bow', 'medal'].includes(outfit.neck)" :src="path('items', `${stage}-${outfit.neck}`)" alt="">
      <img v-if="['crown', 'cap'].includes(outfit.head)" :src="path('items', `${stage}-${outfit.head}`)" alt="">
      <img v-if="outfit.frame === 'ring'" :src="path('items', `${stage}-ring`)" alt="">
    </template>
    <img v-for="layer in studioLayers" v-else :key="layer" :src="layer" alt="">
  </span>
</template>
<style scoped>
.plume-avatar { position: relative; aspect-ratio: 1; overflow: hidden; }
.plume-avatar img { position: absolute; inset: 0; width: 100%; height: 100%; }
</style>
