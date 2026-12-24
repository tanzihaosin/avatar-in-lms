<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { GamificationPage } from '../pages/gamification'

const designs = ['plume', 'original', 'soft', 'avatarkit']
function getDesign() {
  const requested = new URL(window.location.href).searchParams.get('design')
  return designs.includes(requested) ? requested : 'plume'
}
const design = ref(getDesign())
function selectDesign(value) {
  if (!designs.includes(value) || value === design.value) return
  const url = new URL(window.location.href)
  if (value === 'plume') url.searchParams.delete('design')
  else url.searchParams.set('design', value)
  window.history.pushState({}, '', url)
  design.value = value
}
function restoreDesign() { design.value = getDesign() }
onMounted(() => window.addEventListener('popstate', restoreDesign))
onUnmounted(() => window.removeEventListener('popstate', restoreDesign))
</script>
<template>
  <KeepAlive><GamificationPage :key="design" :kit="design" @switch-kit="selectDesign"/></KeepAlive>
</template>
