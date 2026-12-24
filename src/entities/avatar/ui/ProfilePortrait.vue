<script setup>
import { computed } from 'vue'
const props = defineProps({ index: { type: Number, required: true } })
const positions = [
  ['5.84%', '8.55%'], ['50.7%', '8.55%'], ['95.44%', '8.55%'],
  ['5.84%', '47.3%'], ['50.7%', '47.3%'], ['95.44%', '47.3%'],
  ['5.84%', '85.9%'], ['50.7%', '85.9%'], ['95.44%', '85.9%'],
]
const style = computed(() => ({ backgroundImage: `url('${import.meta.env.BASE_URL}profile-portraits/reference.png')`, backgroundPosition: (positions[props.index] ?? positions[0]).join(' ') }))
</script>
<template><span class="profile-preset" :style="style" aria-hidden="true"></span></template>
<style scoped>
.profile-preset { display: block; width: 100%; height: 100%; aspect-ratio: 1; border-radius: 50%; background-size: 374% 386.5%; background-repeat: no-repeat; }
</style>
