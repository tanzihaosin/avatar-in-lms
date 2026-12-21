<script setup>
import { computed, useId } from 'vue'
import Accessory from './Accessory.vue'
import chick from './avatars/chick.svg?raw'
import owl from './avatars/owl.svg?raw'
import parrot from './avatars/parrot.svg?raw'
import penguin from './avatars/penguin.svg?raw'
import sparrow from './avatars/sparrow.svg?raw'

const props = defineProps({
  character: { type: String, default: 'owl' },
  level: { type: Number, default: 1 },
  outfit: { type: Object, default: () => ({}) },
})

const id = useId()
const paint = name => 'url(#' + id + '-' + name + ')'
const birds = { chick, owl, parrot, penguin, sparrow }
const bird = computed(() => Object.hasOwn(birds, props.character) ? props.character : 'owl')
const layer = part => '#' + id + '-' + bird.value + '-' + part

// Each avatar instance needs its own gradients, clip paths and layer references.
const artwork = computed(() => birds[bird.value]
  .replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g, '')
  .replace(/<\/?defs>/g, '')
  .replace(/\bid="([^"]+)"/g, (_, name) => 'id="' + id + '-' + name + '"')
  .replace(/url\(#([^)]+)\)/g, (_, name) => paint(name)))

const stages = [
  { scale: .66, angle: -5, feathers: .5 },
  { scale: .75, angle: 0, feathers: .6 },
  { scale: .83, angle: 8, feathers: .73 },
  { scale: .91, angle: 16, feathers: .85 },
  { scale: .98, angle: 25, feathers: 1 },
  { scale: 1.02, angle: 48, feathers: 1 },
  { scale: 1.045, angle: 59, feathers: 1 },
]
const stage = computed(() => stages[props.level - 1] ?? stages[0])
const wingAngle = computed(() => stage.value.angle * (bird.value === 'penguin' ? .65 : 1))
const wingSpread = computed(() => props.level >= 6 && bird.value !== 'penguin' ? 1.12 : 1)
const isChick = computed(() => bird.value === 'chick')
const shellVisible = computed(() => isChick.value && props.level < 4)

// Garment positions use the same coordinates as the body. The growth layer scales them together.
const fittings = {
  owl: {
    crown: 'translate(125 -15) scale(1.1)',
    cap: 'translate(119 -1) scale(1.22 1.11)',
    headphones: 'translate(85 39) scale(1.9 1.68)',
    scarf: 'translate(88 143) scale(1.79 1.09)',
    pin: 'translate(116 216) scale(.42)',
  },
  chick: {
    crown: 'translate(129 -14) scale(1.02)',
    cap: 'translate(123 -5) scale(1.14 1.12)',
    headphones: 'translate(91 38) scale(1.78 1.68)',
    scarf: 'translate(95 144) scale(1.62 .94)',
    pin: 'translate(121 211) scale(.42)',
  },
  sparrow: {
    scarf: 'translate(88 146) scale(1.79 1.05)',
    pin: 'translate(117 216) scale(.42)',
  },
  penguin: {
    headphones: 'translate(92 38) scale(1.76 1.68)',
    scarf: 'translate(93 144) scale(1.69 .97)',
    pin: 'translate(122 217) scale(.42)',
  },
  parrot: {
    scarf: 'translate(90 147) scale(1.75 1.04)',
    pin: 'translate(120 213) scale(.42)',
  },
}
const fitting = computed(() => ({ ...fittings.owl, ...fittings[bird.value] }))
const placements = {
  'baseball-cap': 'translate(115 16) scale(1.3 1.05)',
  'classic-crown': 'translate(127 -8) scale(1.06)',
  ushanka: 'translate(105 0) scale(1.5 1.28)',
  backpack: 'translate(208 154) scale(.76 1.04)',
  tablet: 'translate(203 193) rotate(-12) scale(.76)',
  chip: 'translate(203 212) scale(.46)',
}
const headFit = computed(() => fitting.value[props.outfit.head] ?? placements[props.outfit.head])
const accessoryFit = computed(() => fitting.value[props.outfit.accessory] ?? placements[props.outfit.accessory])
</script>

<template>
  <svg class="avatar-svg" viewBox="0 0 360 320" fill="none" aria-hidden="true">
    <defs class="avatar-artwork" :style="{ '--plumage-opacity': stage.feathers }" v-html="artwork"></defs>
    <defs>
      <radialGradient :id="id + '-shadow'"><stop stop-color="#5c4791" stop-opacity=".33"/><stop offset="1" stop-color="#58439e" stop-opacity="0"/></radialGradient>
      <radialGradient :id="id + '-halo'"><stop offset=".35" stop-color="#fff1b6" stop-opacity=".8"/><stop offset="1" stop-color="#ffe594" stop-opacity="0"/></radialGradient>
    </defs>

    <g class="avatar-halo" :opacity="level === 7 ? 1 : 0">
      <ellipse cx="180" cy="155" rx="159" ry="148" :fill="paint('halo')"/>
      <path v-for="angle in [0, 40, 80, 120, 160, 200, 240, 280, 320]" :key="angle"
        d="M180 24v15m0-20v-2" :transform="'rotate(' + angle + ' 180 155)'"
        stroke="#fff8d0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <ellipse cx="180" cy="281" :rx="111 * stage.scale" ry="22" :fill="paint('shadow')"/>

    <g class="avatar-growth" :style="{ transform: 'scale(' + stage.scale + ')' }">
      <path v-if="bird === 'sparrow'" class="avatar-feathers" :opacity="level >= 3 ? 1 : .45"
        d="M218 215q28 5 52 31 14 16 9 21-12 8-40-13Z" fill="#a8775d" stroke="#936144" stroke-width="1.5" stroke-linejoin="round"/>
      <g v-if="bird === 'parrot'" class="avatar-feathers" :opacity="level >= 3 ? 1 : .6" fill="#589496" stroke="#46774a" stroke-width="1.5">
        <path d="M232 225q20 24 27 44c4 11-1 14-9 7l-33-39Z"/>
        <path d="M128 225q-20 24-27 44c-4 11 1 14 9 7l33-39Z"/>
      </g>
      <use v-if="!isChick" :href="layer('feet')"/>
      <use :href="layer('body')"/>
      <g class="avatar-wing" :style="{ transform: 'rotate(' + wingAngle + 'deg) scale(' + wingSpread + ')' }">
        <use :href="layer('wing-left')"/>
      </g>
      <g class="avatar-wing avatar-wing-right" :style="{ transform: 'rotate(' + -wingAngle + 'deg) scale(' + wingSpread + ')' }">
        <use :href="layer('wing-right')"/>
      </g>
      <use :href="layer('head')"/>

      <g :transform="accessoryFit">
        <Transition name="dress">
          <Accessory v-if="outfit.accessory" :key="outfit.accessory" :item="outfit.accessory" class="worn-item" worn/>
        </Transition>
      </g>
      <g :transform="headFit">
        <Transition name="dress">
          <Accessory v-if="outfit.head" :key="outfit.head" :item="outfit.head" class="worn-item" worn/>
        </Transition>
      </g>

      <use :href="layer('eyes')"/>
      <g v-if="isChick && !outfit.face" fill="none" stroke="#8a5c45" stroke-width="3" stroke-linecap="round">
        <circle cx="149" cy="132" r="26"/>
        <circle cx="211" cy="132" r="26"/>
        <path d="M175 131q5-5 10 0m-62-2-15-4m129 4 15-4"/>
      </g>
      <g transform="translate(108 60) scale(1.44)">
        <Transition name="dress">
          <Accessory v-if="outfit.face" :key="outfit.face" :item="outfit.face" class="worn-item" worn/>
        </Transition>
      </g>
      <use :href="layer('beak')"/>
      <use v-if="isChick" class="avatar-feathers" :opacity="shellVisible ? 1 : 0" :href="layer('eggshell')"/>
      <use v-if="isChick" :href="layer('feet')"/>

      <g :transform="outfit.neck === 'scarf' ? fitting.scarf : 'translate(127 153) scale(1.06)'">
        <Transition name="dress">
          <Accessory v-if="outfit.neck" :key="outfit.neck" :item="outfit.neck" class="worn-item" worn/>
        </Transition>
      </g>
      <g :transform="fitting.pin">
        <Transition name="dress">
          <Accessory v-if="outfit.pin" :key="outfit.pin" :item="outfit.pin" class="worn-item" worn/>
        </Transition>
      </g>
    </g>
  </svg>
</template>
