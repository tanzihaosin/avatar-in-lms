<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, required: true },
  stage: { type: Number, required: true },
  headY: { type: Number, required: true },
  paint: { type: Function, required: true },
})

// Keep the wing roots in place while the flight feathers grow and unfold.
const wingPose = computed(() => {
  const spread = [0, 6, 16, 32, 78][props.stage]
  const length = .62 + props.stage * .19
  return `translate(127 175) rotate(${spread}) scale(${length})`
})
const stars = [[151,203], [169,218], [185,206], [204,223], [187,242], [167,237], [151,203]]
</script>

<template>
  <g data-layer="showcase">
    <g class="avatar-chest-motion" data-layer="body">
      <template v-if="variant === 'origami'">
        <path d="M110 155 176 129 242 158 228 228 182 267 129 235Z" :fill="paint('body')"/>
        <path d="m110 155 72 112-53-32Z" fill="#459895"/>
        <path d="m110 155 82 39-10 73Z" fill="#a6ddc6"/>
        <path d="m242 158-50 36-10 73 46-39Z" fill="#62b6ac"/>
        <path v-for="i in stage" :key="i" :d="`M${138+i*7} ${183+i*5}l28 13 12-9`" stroke="#e3f6d9" stroke-width="1.4"/>
      </template>
      <template v-else-if="variant === 'clockwork'">
        <rect x="118" y="142" width="124" height="122" rx="43" :fill="paint('body')" stroke="#805c43" stroke-width="2"/>
        <circle cx="180" cy="218" r="32" fill="#485f63" stroke="#f4d69b" stroke-width="5"/>
        <g transform="translate(180 218)">
          <g :transform="`rotate(${stage*18})`" fill="#eac080">
            <rect v-for="n in 8" :key="n" x="-4" y="-25" width="8" height="11" rx="2" :transform="`rotate(${n*45})`"/>
            <circle r="19"/><circle r="10" fill="#526e70"/><circle r="4" fill="#ecc994"/>
          </g>
        </g>
        <circle v-for="n in stage+1" :key="n" :cx="158+n*7" cy="255" r="2" fill="#886048"/>
      </template>
      <template v-else>
        <path d="M126 145Q174 114 224 142C256 176 253 233 214 258Q178 280 143 255C110 232 104 177 126 145Z" :fill="paint('body')"/>
        <g v-if="variant === 'orrery'" fill="#ffe3a2">
          <polyline :points="stars.slice(0,stage+3).map(p=>p.join(',')).join(' ')" fill="none" stroke="#dfc7eb" stroke-width="1.6"/>
          <circle v-for="([x,y], i) in stars.slice(0,stage+3)" :key="i" :cx="x" :cy="y" :r="i%2 ? 2.3 : 3.4"/>
          <path d="m201 182 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
        </g>
        <g v-if="variant === 'firebird'" fill="#ffe79c">
          <path d="M180 255Q151 240 157 216Q164 227 172 227Q166 207 182 190Q178 213 190 220Q198 215 201 202Q215 236 180 255Z"/>
          <path d="M180 248Q167 238 175 222Q177 229 182 231L189 222Q194 239 180 248Z" fill="#fff7d2"/>
        </g>
        <g v-if="variant === 'fern'" stroke="#548263" stroke-linecap="round">
          <path d="M177 252q11-27 3-63" stroke-width="2"/>
          <g v-for="i in stage+2" :key="i" :transform="`translate(${180+2*Math.sin(i)} ${250-i*7})`">
            <path :transform="i%2 ? '' : 'scale(-1 1)'" d="M0 0q-14 1-20-14Q-5-15 0 0Z" fill="#eceda6" stroke-width=".9"/>
          </g>
        </g>
      </template>
    </g>

    <g data-layer="wings">
      <g v-for="mirror in [false,true]" :key="String(mirror)" :transform="mirror ? 'translate(360 0) scale(-1 1)' : undefined">
        <g :transform="wingPose"><g class="avatar-wing-motion">
          <template v-if="variant === 'origami'">
            <path d="M3-5-38 14-53 63-9 40 9 4Z" fill="#e4ac6c"/><path d="m3-5-56 68 15-49Z" fill="#ffe4a8"/><path d="m3-5-12 45-44 23Z" fill="#c98758"/>
          </template>
          <template v-else-if="variant === 'firebird'">
            <path d="M4-5Q-19-9-26 12Q-29 27-49 28Q-42 40-29 34Q-33 47-46 53Q-33 60-20 47Q-24 60-31 67Q-5 63 3 34Q13 8 4-5Z" :fill="paint('feather')"/>
            <path d="M0 3Q-7 24-22 35Q-12 34-6 29Q-11 47-21 54Q0 42 3 24Z" fill="#ffe590"/>
          </template>
          <template v-else-if="variant === 'clockwork'">
            <path d="M3-2Q-8-13-21 1L-38 41Q-36 52-26 47L-3 22Q11 5 3-2Z" :fill="paint('feather')" stroke="#486e70" stroke-width="2"/>
            <path d="m-10 10-17 28m23-25-12 20" stroke="#c4e0ce" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="-4" cy="3" r="6" fill="#ebc487" stroke="#756044"/>
          </template>
          <template v-else-if="variant === 'fern'">
            <path d="M6-3Q-27-8-39 54Q-1 49 8 11Z" :fill="paint('feather')" stroke="#598c60"/>
            <path d="M2 4-34 48m17-22-1-12m-6 23 14-5" stroke="#e4edac" stroke-width="1.7"/>
          </template>
          <template v-else>
            <path d="M4-5Q-17-12-26 14L-44 52Q-33 56-22 44L-27 58Q-5 51 5 21Q11 5 4-5Z" :fill="paint('feather')"/>
            <path d="m-9 7 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#ffe8aa"/>
          </template>
        </g></g>
      </g>
    </g>

    <g :transform="`translate(0 ${headY})`" data-layer="face">
      <template v-if="variant === 'origami'">
        <path d="M105 131 127 78 182 56 228 73 248 128 215 160 155 166Z" fill="#bce9d0"/>
        <path d="m105 131 22-53 55-22-34 67Z" fill="#e6f3cb"/><path d="m148 123 34-67 46 17-30 51Z" fill="#ceeace"/>
        <path d="m148 123 50 1 17 36-60 6Z" fill="#a6dbc6"/><path d="m228 73 20 55-33 32-17-36Z" fill="#86c9b5"/>
        <path d="m149 73 4-34 30 18-19 14Z" fill="#75bbaa"/><path d="m153 39 11 32 19-14Z" fill="#a6daca"/>
        <path d="m166 133 29-2-13 17Z" fill="#cb8954"/><path d="m166 133 14-7 15 5Z" fill="#f6be74"/>
      </template>
      <template v-else-if="variant === 'clockwork'">
        <g fill="none" stroke="#956841" stroke-width="5"><path d="m185 70 6-19"/><ellipse cx="186" cy="44" rx="8" ry="6"/><ellipse cx="202" cy="48" rx="8" ry="6"/></g>
        <rect x="106" y="70" width="148" height="96" rx="34" :fill="paint('body')" stroke="#855d43" stroke-width="2"/>
        <rect x="115" y="83" width="131" height="65" rx="26" fill="#9bc9bf" stroke="#527f7d" stroke-width="2"/>
        <path d="M126 102q6-13 19-13m77 55 10-4" stroke="#deedda" stroke-width="3" stroke-linecap="round"/>
        <path d="m169 138 11-8 14 8-13 10Z" fill="#c7844d" stroke="#8c6043"/>
        <circle cx="121" cy="153" r="3" fill="#805d47"/><circle cx="238" cy="152" r="3" fill="#805d47"/>
      </template>
      <template v-else-if="variant === 'orrery'">
        <ellipse cx="180" cy="108" rx="87" ry="28" transform="rotate(-16 180 108)" stroke="#d4a65f" stroke-width="3.2"/>
        <path d="M111 128Q106 75 153 61Q183 52 214 66Q246 82 250 126Q245 161 210 169Q171 183 137 160Q121 153 111 128Z" :fill="paint('body')"/>
        <path d="M142 77Q165 53 197 64Q178 65 173 77Q164 91 142 77Z" fill="#c4b4e8"/>
        <path d="M98 131Q112 148 180 133Q238 119 262 94" stroke="#f2cb83" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="254" cy="102" r="7" fill="#f4d3a0"/><circle cx="256" cy="100" r="2" fill="#fff3ce"/>
        <path d="m170 142 11-7 12 5-12 9Z" fill="#fac785"/>
      </template>
      <template v-else-if="variant === 'firebird'">
        <path d="M113 143Q101 123 118 99Q112 105 105 105Q112 81 139 68Q158 57 157 37Q168 43 168 58Q190 43 185 26Q209 41 197 62Q211 59 222 45Q225 65 216 74Q250 82 247 111L254 106Q253 140 226 158Q203 173 180 177Q142 170 113 143Z" :fill="paint('body')"/>
        <path d="M121 103Q146 78 165 78Q172 74 180 60Q181 80 173 92Q154 100 150 120Q140 109 121 103Z" fill="#ffdc79"/>
        <path d="M236 103Q216 85 195 84Q205 92 210 110Z" fill="#ffcd67"/>
        <path d="M166 137Q178 126 194 135Q190 144 178 149Z" fill="#92514a"/><path d="M167 135q14-9 26 0l-16 4Z" fill="#ffca72"/>
      </template>
      <template v-else>
        <path d="M111 129Q105 83 149 65Q183 49 218 72Q247 87 249 130L239 144 240 151 225 150Q214 166 190 170L180 175Q146 172 132 155L119 155 120 146Z" :fill="paint('body')"/>
        <path d="M180 66Q143 63 133 35Q164 34 180 66Z" fill="#8eb673"/><path d="M174 70Q174 39 211 30Q208 59 174 70Z" fill="#5d9972"/>
        <path d="m175 66 29-29m-30 26-33-23" stroke="#d9e5a2" stroke-width="1.8"/>
        <path d="M166 137Q178 127 192 135Q182 150 177 147Z" fill="#cb9459"/>
        <g fill="#f2cf95"><ellipse cx="129" cy="137" rx="7" ry="4"/><ellipse cx="231" cy="137" rx="7" ry="4"/></g>
      </template>
      <g v-for="x in [149,211]" :key="x" :transform="`translate(${x} 114)`" data-layer="eye">
        <circle v-if="variant === 'clockwork'" r="17" fill="#f3d59a" stroke="#815e46" stroke-width="2"/>
        <ellipse rx="11" ry="13" :fill="variant === 'orrery' ? '#fff1d5' : '#fff6e4'"/>
        <ellipse cx="1" cy="1" rx="8.3" ry="10" fill="#39323e"/>
        <circle cx="-1.5" cy="-3.2" r="3" fill="white"/>
      </g>
    </g>
  </g>
</template>
