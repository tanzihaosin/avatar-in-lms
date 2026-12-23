<script setup>
import { computed, ref, useId, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import ShowcaseBird from './ShowcaseBird.vue'
import Accessory from './Accessory.vue'
import { chickVariants, defaultChickVariant } from '../model/chickVariants'

const props = defineProps({
  level: { type: Number, default: 1 },
  outfit: { type: Object, default: () => ({}) },
  variant: { type: String, default: defaultChickVariant },
  layerOnly: Boolean,
  thumbnail: Boolean,
  animateOutfit: Boolean,
  fittingVersions: { type: Object, default: () => ({}) },
  interaction: { type: Object, default: null },
})

const id = useId()
const paint = name => `url(#${id}-${name})`
const fittingKey = slot => `${props.outfit[slot]}-${props.fittingVersions[slot] ?? 0}`
const reaction = ref(null)
const reducedMotion = usePreferredReducedMotion()
const reactionSlots = ['face', 'back', 'chest']
const reactionEnd = { face: 'avatar-face-nod', back: 'avatar-wing-flap', chest: 'avatar-proud-chest' }

watch(reactionSlots.map(slot => () => props.outfit[slot] && fittingKey(slot)), (next, previous, onCleanup) => {
  if (!props.animateOutfit) return
  reaction.value = null
  const index = next.findIndex((key, position) => key && key !== previous[position])
  if (index === -1 || reducedMotion.value === 'reduce') return

  // Let the old pose settle before replaying the same named animation.
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => { reaction.value = reactionSlots[index] })
  })
  onCleanup(() => cancelAnimationFrame(frame))
})

watch(() => props.interaction?.version, (version, previous, onCleanup) => {
  if (!version || reducedMotion.value === 'reduce') return
  reaction.value = null
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => { reaction.value = props.interaction.slot })
  })
  onCleanup(() => cancelAnimationFrame(frame))
})

function finishReaction(event) {
  if (event.animationName === reactionEnd[reaction.value]) reaction.value = null
}

const design = computed(() => Object.hasOwn(chickVariants, props.variant) ? chickVariants[props.variant] : chickVariants[defaultChickVariant])
const forms = [
  { scale: .84, headY: 25, body: 'M122 154C126 123 233 123 238 157C257 193 244 247 216 262C194 273 166 273 144 262C115 247 104 193 122 154Z', rows: 0 },
  { scale: .86, headY: 18, body: 'M124 160C131 133 230 133 237 161C250 186 243 235 219 257C196 275 164 275 141 257C117 235 110 186 124 160Z', rows: 2 },
  { scale: .90, headY: 8, body: 'M122 155C131 125 227 125 239 155C254 192 246 232 222 256C200 276 160 276 138 256C114 232 107 192 122 155Z', rows: 4 },
  { scale: .94, headY: 1, body: 'M126 146C137 118 223 118 234 146C251 174 254 225 226 252C202 277 158 277 134 252C106 225 109 174 126 146Z', rows: 5 },
  { scale: .97, headY: -4, body: 'M124 142C139 113 220 113 236 142C251 166 254 225 226 252C202 277 158 277 134 252C106 225 109 166 124 142Z', rows: 5 },
]
const formIndex = computed(() => Math.min(forms.length - 1, Math.max(0, props.level - 1)))
const form = computed(() => forms[formIndex.value])
const thumbnailBounds = ['64 84 232 232', '54 64 252 252', '41 46 278 278', '23 23 314 314', '16 14 328 328']
const viewBox = computed(() => props.thumbnail && props.outfit.back === 'parachute' ? '32 4 296 296' : props.thumbnail ? thumbnailBounds[formIndex.value] : '0 0 360 320')
const flying = computed(() => formIndex.value === forms.length - 1)
const growth = computed(() => `translate(180 278) scale(${form.value.scale}) translate(-180 -278)`)
const bodyWidth = computed(() => `translate(180 0) scale(${design.value.width} 1) translate(-180 0)`)

const headPose = computed(() => {
  const lift = `translate(0 ${form.value.headY})`
  return design.value.tilt ? `${lift} rotate(${design.value.tilt} 180 157)` : lift
})
const featherRows = [
  [147, 167, 188, 207],
  [133, 152, 173, 194, 214, 229],
  [130, 149, 170, 191, 213, 230],
  [141, 160, 181, 202, 219],
  [152, 171, 192, 209],
]
const hatOffset = computed(() => ({ clockwork: 11, origami: 3, firebird: -3 }[props.variant] ?? 0))
const chestFit = computed(() => `translate(191 ${200 + form.value.headY * .54}) scale(.42)`)
const headwear = {
  ushanka: 'translate(105 -6) scale(1.50 1.06)',
  'baseball-cap': 'translate(102 -3) scale(1.5 1.02)',
  beret: 'translate(107 -3) scale(1.45 1.04)',
  cap: 'translate(110 8) scale(1.42 .92)',
  'classic-crown': 'translate(116 -15) scale(1.28 1.04)',
  'sun-hat': 'translate(94 1) scale(1.72 1.04)',
}
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" class="avatar-svg" :viewBox="viewBox" fill="none" aria-hidden="true" :data-form="formIndex + 1" :data-variant="variant" :data-reaction="reaction" @animationend="finishReaction">
    <defs v-if="!layerOnly">
      <radialGradient :id="id + '-shadow'">
        <stop stop-color="#752f29" stop-opacity=".42"/><stop offset=".56" stop-color="#9e4932" stop-opacity=".22"/><stop offset="1" stop-color="#a75037" stop-opacity="0"/>
      </radialGradient>
      <radialGradient :id="id + '-body'" cx=".33" cy=".22" r=".81">
        <stop v-for="(offset, index) in [0, .38, .76, 1]" :key="offset" :offset="offset" :stop-color="design.body[index]"/>
      </radialGradient>
      <radialGradient :id="id + '-head'" cx=".35" cy=".24" r=".78">
        <stop v-for="(offset, index) in [0, .52, .84, 1]" :key="offset" :offset="offset" :stop-color="design.face[index]"/>
      </radialGradient>
      <linearGradient :id="id + '-feather'" x2=".72" y2="1">
        <stop v-for="(offset, index) in [0, .48, 1]" :key="offset" :offset="offset" :stop-color="design.wing[index]"/>
      </linearGradient>
      <linearGradient :id="id + '-ivory'" x2=".7" y2="1">
        <stop :stop-color="design.face[0]"/><stop offset="1" :stop-color="design.face[2]"/>
      </linearGradient>
      <radialGradient :id="id + '-eye'" cx=".36" cy=".34" r=".64">
        <stop v-for="(offset, index) in [0, .62, 1]" :key="offset" :offset="offset" :stop-color="design.eye[index]"/>
      </radialGradient>
      <linearGradient :id="id + '-beak'" x2=".36" y2="1">
        <stop stop-color="#ffd68a"/><stop offset=".48" stop-color="#ec8c36"/><stop offset="1" stop-color="#ad4a22"/>
      </linearGradient>
      <linearGradient :id="id + '-lens'" x2=".28" y2="1">
        <stop v-for="(offset, index) in [0, .45, .73, 1]" :key="offset" :offset="offset" :stop-color="design.frame[index]"/>
      </linearGradient>
      <clipPath :id="id + '-body-clip'"><path :d="form.body"/></clipPath>
    </defs>

    <ellipse v-if="!layerOnly" data-layer="shadow" cx="180" cy="279" :rx="118 * form.scale" ry="15" :fill="paint('shadow')"/>
    <g class="avatar-growth" :transform="growth">
      <Transition name="fitting" :css="animateOutfit">
        <g v-if="outfit.back" :key="fittingKey('back')" data-layer="back" :transform="outfit.back === 'parachute' ? `translate(48 ${form.headY + 1}) scale(2.64 2.23)` : 'translate(77 115) scale(2.06 1.66)'">
          <Accessory :item="outfit.back" worn/>
        </g>
      </Transition>

      <g v-if="!layerOnly" data-layer="feet" :fill="paint('beak')" stroke="#a7552e" stroke-width="1.25" stroke-linejoin="round">
        <path d="M152 245Q162 246 166 254L164 269Q178 270 179 275Q176 279 163 275Q164 280 159 280L151 275L142 278Q133 276 142 272L152 268Z"/>
        <path d="M194 254Q199 247 207 246L209 269Q225 273 221 277Q217 279 210 275L203 280Q198 281 198 275Q185 280 183 275Q184 271 196 269Z"/>
      </g>

      <ShowcaseBird v-if="!layerOnly && design.showcase" :variant="variant" :stage="formIndex" :head-y="form.headY" :paint="paint"/>
      <g v-if="!layerOnly && !design.showcase" data-layer="body" :transform="bodyWidth">
        <g class="avatar-chest-motion">
          <path :d="form.body" :fill="paint('body')" :stroke="design.body[2]" stroke-width="1.1"/>
          <path v-if="variant === 'peach'" d="M159 216q3 7 8 8q4-2 5-7m7 0q3 6 7 7q4-1 6-8m-25 13q3 6 7 7q4-1 6-6" stroke="#ffe8b3" stroke-width="1.7" stroke-linecap="round"/>
          <g v-if="form.rows" data-layer="plumage" :clip-path="paint('body-clip')" opacity=".61">
            <g v-for="(row, rowIndex) in featherRows.slice(0, form.rows)" :key="rowIndex">
              <path v-for="x in row" :key="x" :transform="`translate(${x} ${161 + rowIndex * 17}) rotate(${(x - 180) / 4.8})`"
                d="M-9 3C-9-4-4-8 0-8S9-3 9 4C9 13 4 21 0 25C-5 21-9 11-9 3Z" :fill="paint('feather')" stroke="#b95e32" stroke-opacity=".46" stroke-width=".75"/>
            </g>
          </g>
        </g>
      </g>

      <g v-if="!layerOnly && variant === 'toffee'" data-layer="shell" :clip-path="paint('body-clip')" :transform="bodyWidth">
        <g :transform="`translate(0 ${formIndex * 5})`">
          <path d="M109 202L127 214L140 197L155 212L173 198L191 215L209 199L227 212L252 195V277H109Z" :fill="paint('ivory')" stroke="#b69976" stroke-width="1.4"/>
          <path d="M140 198l7 23-8 10 8 9m61-40-7 19 5 8" stroke="#ac967e" opacity=".7" stroke-linecap="round"/>
          <g fill="#af9473" opacity=".5"><ellipse cx="154" cy="242" rx="2.1" ry="1.5"/><circle cx="160" cy="245" r="1"/><ellipse cx="210" cy="232" rx="2" ry="1.2"/></g>
        </g>
      </g>
      <g v-if="!layerOnly && variant === 'peach' && !flying" data-layer="curious-wings" :transform="`translate(0 ${-formIndex * 5})`">
        <g class="avatar-wing-motion" :fill="paint('feather')" stroke="#ba713d" stroke-width="1.15" stroke-linejoin="round">
          <path d="M131 185C113 183 102 199 105 214Q107 229 122 241Q124 235 122 229L129 235Q136 210 139 197Z"/>
          <path d="M224 195Q243 188 252 176Q261 157 266 160Q271 166 262 182Q276 167 279 172Q281 179 268 194Q279 187 280 193Q272 212 249 220Q230 224 223 210Z"/>
          <path d="M110 208Q113 220 119 226M244 205Q256 200 265 188M240 202Q248 196 253 189" fill="none" stroke-opacity=".55" stroke-linecap="round"/>
        </g>
      </g>
      <g v-if="!layerOnly && !design.showcase && (variant !== 'peach' || flying) && (formIndex > 0 || reaction === 'back')" data-layer="wings" :data-starter-wings="formIndex === 0 ? '' : undefined">
        <g v-for="side in [1, -1]" :key="side" :transform="side === 1 ? undefined : 'translate(360 0) scale(-1 1)'">
          <g v-if="flying" class="avatar-wing-motion">
            <path d="M124 143C98 130 71 139 49 164C38 177 29 190 24 202C39 199 49 194 58 185C47 206 40 224 43 233C62 229 73 211 79 201C70 225 70 241 74 248C96 239 106 213 118 196C133 182 141 155 124 143Z" :fill="paint('feather')" stroke="#c6763b" stroke-width="1.5"/>
            <path v-for="(angle, index) in [40, 25, 9, -9]" :key="angle" :transform="`translate(${91 + index * 9} ${153 + index * 6}) rotate(${angle})`"
              d="M-13 7Q-15-8 0-11Q14-10 14 6C13 23 6 49-2 60C-9 53-13 27-13 7Z" :fill="paint('feather')" stroke="#bd713d" stroke-width="1"/>
            <path d="M55 171C69 148 93 135 117 140C128 142 135 151 133 163C124 171 118 173 113 171Q107 181 99 176Q90 185 84 178Q72 186 69 177Q59 181 55 171Z" :fill="paint('ivory')"/>
          </g>
          <g v-else class="avatar-wing-motion">
            <g :transform="formIndex < 2 ? 'translate(38 32) scale(.76)' : undefined">
              <path d="M125 151C97 151 92 181 105 204C112 219 127 229 136 228C141 223 137 214 133 207C148 198 143 161 125 151Z" :fill="paint('feather')" stroke="#c47b49" stroke-width="1.2"/>
              <path d="M103 173Q101 201 122 218M113 170Q107 193 132 217M125 171Q119 196 137 205" stroke="#bb733f" stroke-opacity=".64" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M105 161C111 148 130 149 137 163C145 174 144 183 140 185Q135 188 131 181Q126 188 121 181Q115 187 112 177Q105 180 102 172Z" :fill="paint('ivory')"/>
            </g>
          </g>
        </g>
      </g>

      <g v-if="!layerOnly || outfit.face || outfit.neck" :data-reacting-head="animateOutfit ? '' : undefined" :transform="headPose">
        <g v-if="!layerOnly && !design.showcase" data-layer="face">
          <path d="M111 133C111 91 138 54 179 56C219 54 245 88 249 130C252 146 246 155 241 161L235 158L230 167L225 164L219 173L214 168L207 178L201 174L194 181L188 177L181 182L174 176L166 181L160 175L153 178L148 171L142 175L137 168L130 170L126 163L120 164C112 157 109 147 111 133Z" :fill="paint('head')" stroke="#c69d77" stroke-width="1.1"/>
          <path v-if="formIndex === 0 && variant === 'classic'" data-layer="crest" d="M174 63Q176 56 182 53L180 62Q184 56 189 57L186 64Z" :fill="paint('ivory')"/>
          <path v-else data-layer="crest" :d="design.crest" :fill="paint('ivory')" :transform="formIndex === 0 && variant !== 'peach' ? 'translate(180 63) scale(.58) translate(-180 -63)' : undefined"/>
          <g v-if="formIndex >= 3" data-layer="ruff" :fill="paint('ivory')" opacity=".85">
            <path v-for="(x, index) in [124, 137, 151, 165, 180, 195, 209, 223, 235]" :key="x"
              :transform="`translate(${x} ${149 + (4 - Math.abs(index - 4)) * 3}) rotate(${(x - 180) / -3})`" d="M-7-4Q0-10 7-4C8 3 3 13 0 15C-4 13-8 4-7-4Z"/>
          </g>
          <g v-if="variant === 'cloud' || variant === 'spark'" data-layer="cheek-marks" :fill="design.cheeks">
            <template v-for="x in [131, 229]" :key="x">
              <g :transform="`translate(${x} 146)`">
                <ellipse v-if="variant === 'peach'" rx="13" ry="6" opacity=".65"/>
                <path v-else-if="variant === 'spark'" d="M0-7Q2-1 8 0Q2 2 0 7Q-2 2-8 0Q-2-1 0-7Z" opacity=".7"/>
                <g v-else opacity=".75"><circle cx="-6" cy="-1" r="2.5"/><circle cx="0" cy="3" r="2"/><circle cx="6" cy="-2" r="2.2"/></g>
              </g>
            </template>
          </g>
          <g v-for="(x, index) in [148, 211]" :key="x" data-layer="eye" :transform="`translate(${x} ${index ? 113 : 115})`">
            <g v-if="variant === 'cloud'" stroke-linecap="round">
              <path d="M-18 1Q-3 14 16-2" stroke="#67516b" stroke-width="3.5"/>
              <path d="M-15 4l-4 2m8-1-2 4" stroke="#67516b" stroke-width="1.5"/>
            </g>
            <template v-else>
            <ellipse rx="23" ry="24" fill="#bc936b" opacity=".26"/>
            <ellipse cx="1" cy="-1" rx="18" :ry="design.eyeHeight" fill="#fff9e6" stroke="#ddc09a" stroke-width="1"/>
            <ellipse :cx="index ? -3 : 5" cy="2" rx="13" ry="16" :fill="paint('eye')"/>
            <ellipse :cx="index ? -2 : 6" cy="3" rx="8" ry="11" fill="#291b18"/>
            <circle :cx="index ? -6 : 2" cy="-4" r="4" fill="#fffdf2"/>
            <circle :cx="index ? 2 : 10" cy="9" r="1.75" fill="#ffe6b8"/>
            </template>
          </g>
          <Transition name="fitting" :css="animateOutfit">
                        <g v-if="!outfit.face && variant === 'spark'" data-layer="goggles">
              <path d="M109 109l14 2m49 0q8-6 15 0m51-2 13-3" stroke="#604235" stroke-width="8"/>
              <g v-for="x in [148, 212]" :key="x">
                <rect :x="x-25" y="91" width="50" height="42" rx="15" fill="#a8e1eb" fill-opacity=".19" stroke="#674837" stroke-width="5"/>
                <path :d="`M${x-17} 102q2-5 10-5`" stroke="#fff" stroke-opacity=".83" stroke-width="2.5" stroke-linecap="round"/>
              </g>
            </g>
            <g v-else-if="!outfit.face && (variant === 'classic' || variant === 'peach')" data-layer="glasses">
              <path d="M171 112Q180 105 188 111M123 113L111 108M237 110L247 105" :stroke="paint('lens')" stroke-width="3.7" stroke-linecap="round"/>
              <circle cx="148" cy="112" r="25" :stroke="paint('lens')" stroke-width="3.1"/>
              <circle cx="212" cy="110" r="25" :stroke="paint('lens')" stroke-width="3.1"/>
              <path d="M130 104Q133 97 140 96M195 101Q198 96 204 94" stroke="#fffaf0" stroke-opacity=".73" stroke-width="2.6" stroke-linecap="round"/>
            </g>
          </Transition>
          <g data-layer="beak">
            <path d="M167 135Q180 124 193 134Q188 143 179 146Q171 143 167 135Z" :fill="paint('beak')" stroke="#ba6735" stroke-width="1"/>
            <path d="M172 135Q179 131 184 132" stroke="#ffecc2" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        </g>
        <Transition name="fitting" :css="animateOutfit">
          <g v-if="outfit.face" :key="fittingKey('face')" data-layer="facewear" transform="translate(102 36) scale(1.56 1.51)">
            <Accessory :item="outfit.face" worn/>
          </g>
        </Transition>
        <Transition name="fitting" :css="animateOutfit">
          <g v-if="outfit.neck" :key="fittingKey('neck')" data-layer="neck" :transform="outfit.neck === 'scarf' ? 'translate(101 131) scale(1.59 1.08)' : outfit.neck === 'neck-medal' ? 'translate(125 139) scale(1.10 .88)' : 'translate(123 120) scale(1.14)'">
            <Accessory :item="outfit.neck" worn/>
          </g>
        </Transition>
      </g>

      <Transition name="fitting" :css="animateOutfit">
        <g v-if="outfit.chest" :key="fittingKey('chest')" data-layer="chest" :transform="chestFit">
          <Accessory :item="outfit.chest" worn/>
        </g>
      </Transition>
      <Transition name="fitting" :css="animateOutfit">
        <g v-if="outfit.head" :key="fittingKey('head')" data-layer="headwear" :transform="`${headPose} translate(0 ${hatOffset}) ${headwear[outfit.head]}`">
          <Accessory :item="outfit.head" worn/>
        </g>
      </Transition>
    </g>
  </svg>
</template>
