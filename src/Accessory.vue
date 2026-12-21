<script setup>
import { useId } from 'vue'

defineProps({ item: String, worn: Boolean })
const id = useId()
const fill = name => `url(#${id}-${name})`
const medalColors = {
  'wood-medal': ['#ad7952', '#e7bc86'],
  'bronze-medal': ['#be7248', '#ffbb83'],
  'silver-medal': ['#929db7', '#eff4ff'],
  'gold-medal': ['#cf8d31', '#fff0a5'],
}
const pinColors = {
  'star-pin': ['#b67c22', '#fff0ad'],
  'attendance-pin': ['#237d71', '#b5efce'],
  'code-pin': ['#644aa4', '#e5d8ff'],
}
const frames = {
  'metal-frame': ['#546680', '#d9e8ff', '#859ab5'],
  'neon-frame': ['#332256', '#f68bff', '#a76aff'],
  'gold-frame': ['#966223', '#fff0a6', '#db9d44'],
  'crystal-frame': ['#276b88', '#e5feff', '#7ed9f2'],
}
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-blue'" x2=".2" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#8baaff"/><stop offset=".55" stop-color="#486beb"/><stop offset="1" stop-color="#303eae"/></linearGradient>
      <linearGradient :id="id + '-mint'" x2=".15" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#85dfcf"/><stop offset=".45" stop-color="#39a99c"/><stop offset="1" stop-color="#217a76"/></linearGradient>
      <linearGradient :id="id + '-purple'" x2=".25" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#8d85bd"/><stop offset=".5" stop-color="#534b83"/><stop offset="1" stop-color="#2e284f"/></linearGradient>
      <linearGradient :id="id + '-gold'" x2=".3" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff1a0"/><stop offset=".43" stop-color="#ffd169"/><stop offset="1" stop-color="#dd8a37"/></linearGradient>
    </defs>
    <g v-if="item === 'ribbon'">
      <path d="M33 48 15 84l19-5 10 15 10-38m9-7 22 34-20-4-9 15-11-39" :fill="fill('blue')" stroke="#4054b1" stroke-width="2"/>
      <path d="m50 8 8 5 10 1 5 8 8 6-1 10 2 10-7 7-5 9-10 1-10 5-9-5-10-1-5-8-8-7 2-10-1-10 8-7 5-8 10-1Z" :fill="fill('blue')" stroke="#5f7fe1" stroke-width="2"/>
      <circle cx="50" cy="39" r="22" fill="#b5c7ff" stroke="#e0e9ff" stroke-width="2"/>
      <path d="m50 24 4.6 9.2 10.2 1.5-7.4 7.2 1.7 10.1-9.1-4.8-9.1 4.8 1.7-10.1-7.4-7.2 10.2-1.5z" fill="#fff8dd"/>
    </g>
    <g v-else-if="item === 'scarf' && worn">
      <path d="m66 48 15-3 8 30-17 4Zm-8 3 12 11-8 20-17-5Z" :fill="fill('mint')" stroke="#278980" stroke-width="1.5"/>
      <path d="m46 75 17 5m9-3 16-4m-39 4-2 5m8-4-1 5m7-4-1 6m16-9 1 5m4-7 1 6m4-7 1 5" stroke="#247b72" fill="none" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M10 32C24 40 72 41 86 31l3 8c2 18-19 25-40 25-22 0-43-7-42-24Z" :fill="fill('mint')" stroke="#288c83" stroke-width="1.5"/>
      <path d="M11 40c13 10 58 13 74 1M14 47c15 10 55 11 70 0M22 55c15 7 43 8 57-1" fill="none" stroke="#b5eadc" stroke-opacity=".53" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M65 48c7-3 12 2 12 8s-6 9-12 8l-6-5c0-5 1-8 6-11Z" :fill="fill('mint')" stroke="#287c75" stroke-width="1.5"/>
    </g>
    <g v-else-if="item === 'scarf'">
      <path d="M57 51 78 45l12 39-23 7zm-6 2 14 18-15 24-23-10z" :fill="fill('mint')" stroke="#278980" stroke-width="2"/>
      <path d="m31 83 23 9m12-5 23-7M36 85l-3 8m9-5-3 8m9-5-3 8m27-14 2 8m5-11 3 8m4-10 3 8" fill="none" stroke="#277f77" stroke-linecap="round" stroke-width="2"/>
      <ellipse cx="48" cy="38" rx="40" ry="23" :fill="fill('mint')" stroke="#429f94" stroke-width="2"/>
      <ellipse cx="48" cy="33" rx="29" ry="13" fill="#236761"/>
      <path d="M9 38c13 15 58 19 77-1 0 16-15 27-38 27C24 64 9 54 9 38Z" :fill="fill('mint')"/>
      <path d="M16 46c14 14 50 15 66-2M24 55c13 7 32 9 50 0" fill="none" stroke="#a5e3d3" stroke-opacity=".42" stroke-width="2"/>
    </g>
    <g v-else-if="item === 'headphones' && worn">
      <path d="M8 56V48C8 27 25 9 50 9s42 18 42 39v8" fill="none" stroke="#383352" stroke-width="8"/>
      <path d="M8 51v-3C8 27 25 9 50 9s42 18 42 39v3" fill="none" stroke="#a094ca" stroke-width="4.5"/>
      <path d="M24 20C38 9 61 9 76 20" fill="none" stroke="#dad3f6" stroke-linecap="round" stroke-width="1.6"/>
      <g v-for="x in [0, 81]" :key="x" :transform="'translate(' + x + ' 0)'">
        <rect x="2" y="44" width="15" height="29" rx="7.5" :fill="fill('purple')" stroke="#3d345c" stroke-width="1.4"/>
        <rect :x="x === 0 ? 4 : 10" y="49" width="5" height="19" rx="2.5" fill="#c6b9f3"/>
      </g>
    </g>
    <g v-else-if="item === 'headphones'">
      <path d="M14 61V48a36 36 0 0 1 72 0v13" fill="none" stroke="#343252" stroke-width="11"/>
      <path d="M15 56v-8a35 35 0 0 1 70 0v8" fill="none" stroke="#9289bf" stroke-width="5"/>
      <path d="M23 29a32 32 0 0 1 54 0" fill="none" stroke="#cdc5f2" stroke-linecap="round" stroke-width="3"/>
      <rect x="9" y="50" width="26" height="35" rx="11" :fill="fill('purple')" stroke="#3d345c" stroke-width="2"/>
      <rect x="65" y="50" width="26" height="35" rx="11" :fill="fill('purple')" stroke="#3d345c" stroke-width="2"/>
      <rect x="12" y="55" width="13" height="24" rx="6" fill="#bfb3f2"/>
      <rect x="75" y="55" width="13" height="24" rx="6" fill="#bfb3f2"/>
      <path d="M18 61v12m63-12v12" stroke="#f1ebff" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'cap'">
      <path d="M24 45h52v25c-10 12-42 12-52 0Z" :fill="fill('purple')"/>
      <path d="m3 41 47-21 47 21v5L50 67 3 46Z" fill="#383152"/>
      <path d="m3 41 47-21 47 21-47 22Z" :fill="fill('purple')" stroke="#655b8a" stroke-linejoin="round" stroke-width="1.5"/>
      <path d="m51 41 29 13v20" fill="none" stroke="#efad4b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="50" cy="41" r="4" fill="#ffd877"/>
      <path d="M77 69h6l4 16c-4 4-10 4-14 0Z" :fill="fill('gold')"/>
    </g>
    <g v-else-if="item === 'crown' || item === 'classic-crown'">
      <path d="m14 40 19 15 17-28 17 28 19-15-9 38H23Z" :fill="fill('gold')" stroke="#ca8936" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="m20 48 14 13 16-24 16 24 14-13M24 72h52" fill="none" stroke="#fff0a8" stroke-width="3" stroke-linecap="round"/>
      <rect x="22" y="74" width="56" height="10" rx="5" :fill="fill('gold')" stroke="#ca8936" stroke-width="2"/>
      <circle v-for="(x, index) in [14, 50, 86]" :key="x" :cx="x" :cy="index === 1 ? 27 : 40" r="5" :fill="fill('gold')" stroke="#ce903b" stroke-width="1.5"/>
      <path v-if="item === 'crown'" d="m50 52 7 10-7 9-7-9Z" fill="#8ae5e3" stroke="#499d9b" stroke-width="1.5"/>
      <circle v-else cx="50" cy="64" r="4" fill="#bd6c44"/>
    </g>
    <g v-else-if="item === 'baseball-cap'">
      <path d="M11 59c0-23 14-37 37-37s36 14 38 37Z" :fill="fill('blue')" stroke="#3a53a4" stroke-width="2"/>
      <path d="M48 22c-8 8-10 22-10 36m18-34c7 8 8 20 9 34" fill="none" stroke="#b3c8ff" stroke-opacity=".65" stroke-width="2"/>
      <path d="M12 57c15 3 39-6 61-6 13 0 23 5 23 13-18 12-58 12-84 1Z" fill="#344b9a" stroke="#293b75" stroke-width="2"/>
      <path d="M48 60c18-4 35-3 42 2" fill="none" stroke="#a2baff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="39" r="6" fill="#e7efff"/>
    </g>
    <g v-else-if="item === 'ushanka'">
      <path d="M15 53c0-26 14-37 35-37s35 11 35 37v22l-17 9-8-25H40l-8 25-17-9Z" fill="#a35f4d" stroke="#754339" stroke-width="2"/>
      <path d="M29 25h42l7 14-3 20H25l-3-20Z" fill="#f2ce9c" stroke="#bf8d65" stroke-width="2" stroke-linejoin="round"/>
      <path d="m14 55 14 5 4 24-13 2-9-12zm72 0-14 5-4 24 13 2 9-12z" fill="#dcaa81" stroke="#96634b" stroke-width="2"/>
      <path d="M36 35h28m-32 7h36" fill="none" stroke="#fff0d0" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'glasses'" stroke="#374d76" stroke-width="4" stroke-linecap="round">
      <rect x="10" y="34" width="37" height="32" rx="12" fill="#bce5ff" fill-opacity=".24"/>
      <rect x="53" y="34" width="37" height="32" rx="12" fill="#bce5ff" fill-opacity=".24"/>
      <path d="M47 46q3-3 6 0M10 43l-7-3m87 3 7-3" fill="none"/>
      <path d="m16 45 6-5m38 5 6-5" stroke="#fff" stroke-width="2.5"/>
    </g>
    <g v-else-if="item === 'monocle'">
      <g :transform="worn ? '' : 'translate(-19 0)'">
        <circle cx="71" cy="50" r="17" fill="#fff5be" fill-opacity=".19" stroke="#a76a27" stroke-width="5"/>
        <circle cx="71" cy="50" r="16" fill="none" stroke="#ffe5a2" stroke-width="2"/>
        <path d="M86 58q0 26-21 27" fill="none" stroke="#b37b30" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 3"/>
        <path d="m61 45 6-6" stroke="#fff7d5" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    </g>
    <g v-else-if="item === 'vr'">
      <path d="M4 45h92v13H4Z" fill="#50486a"/>
      <rect x="9" y="33" width="82" height="34" rx="12" fill="#dedaf8" stroke="#484062" stroke-width="3"/>
      <rect x="16" y="40" width="68" height="20" rx="7" :fill="fill('purple')"/>
      <path d="M29 47h42" stroke="#cba9ff" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'visor'">
      <path d="M5 36h90l-6 24-13 6H24l-13-6Z" fill="#286b77" fill-opacity=".82" stroke="#276479" stroke-width="3" stroke-linejoin="round"/>
      <path d="M11 40h78l-4 15-11 6H26l-11-6Z" fill="#9eebdc" fill-opacity=".6"/>
      <path d="M22 45h27m8 0h8" stroke="#e4fff4" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'bow'">
      <path d="M43 46 19 36q-8-3-8 7v15q0 10 8 7l24-10m14-9 24-10q8-3 8 7v15q0 10-8 7L57 55" fill="#d86879" stroke="#993f55" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="m24 46 18 4m16 1 18-5" stroke="#ffafba" stroke-width="2" stroke-linecap="round"/>
      <rect x="42" y="42" width="16" height="17" rx="5" fill="#f58e9a" stroke="#993f55" stroke-width="2.5"/>
    </g>
    <g v-else-if="item === 'backpack'">
      <path d="M41 24v-5a9 9 0 0 1 18 0v5M24 38c-12 16-12 29 0 41m52-41c12 16 12 29 0 41" fill="none" stroke="#7d426c" stroke-width="5" stroke-linecap="round"/>
      <rect x="20" y="22" width="60" height="62" rx="19" fill="#c57292" stroke="#864c73" stroke-width="2.5"/>
      <rect x="29" y="52" width="42" height="24" rx="8" fill="#f5aabc" stroke="#a35378" stroke-width="2"/>
      <path d="M33 43q17-13 34 0m-29 17h24" fill="none" stroke="#ffe1d9" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'tablet'">
      <rect x="12" y="17" width="76" height="66" rx="10" fill="#3b4b73" stroke="#253758" stroke-width="3"/>
      <rect x="19" y="24" width="62" height="51" rx="5" fill="#a8d7f3"/>
      <path d="M25 63h50V32L45 63Z" fill="#76afdc"/>
      <path d="m36 49 7 7 16-16" fill="none" stroke="#f5fbff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g v-else-if="item === 'chip'">
      <path d="M35 25V13m15 12V13m15 12V13M35 87V75m15 12V75m15 12V75M25 35H13m12 15H13m12 15H13m74-30H75m12 15H75m12 15H75" stroke="#aa7b3d" stroke-width="5" stroke-linecap="round"/>
      <rect x="24" y="24" width="52" height="52" rx="11" :fill="fill('mint')" stroke="#22675f" stroke-width="3"/>
      <rect x="35" y="35" width="30" height="30" rx="6" fill="#266258" stroke="#bef4d2" stroke-width="2"/>
      <path d="m42 54 6-8 5 6 5-5" fill="none" stroke="#a8eacd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g v-else-if="medalColors[item]" :transform="worn ? 'translate(0 19) scale(1 .8)' : null">
      <path d="m18 11 18 1 20 35H39Zm64 0-18 1-20 35h17Z" fill="#637bd0" stroke="#405cac" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="50" cy="61" r="24" :fill="medalColors[item][0]"/>
      <circle cx="50" cy="61" r="19" :fill="medalColors[item][1]"/>
      <path d="m50 49 4 8 9 1-6 6 2 9-9-5-9 5 2-9-6-6 9-1Z" :fill="medalColors[item][0]"/>
    </g>
    <g v-else-if="pinColors[item]">
      <path d="m50 11 29 11 8 27-10 29-27 11-27-11-10-29 8-27Z" :fill="pinColors[item][0]"/>
      <circle cx="50" cy="50" r="28" :fill="pinColors[item][1]"/>
      <path v-if="item === 'star-pin'" d="m50 29 6 13 15 2-11 10 3 14-13-7-13 7 3-14-11-10 15-2Z" :fill="pinColors[item][0]"/>
      <path v-else :d="item === 'attendance-pin' ? 'm35 50 10 10 20-21' : 'm42 39-12 11 12 11m16-22 12 11-12 11m-4-28-8 34'" :stroke="pinColors[item][0]" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g v-else-if="item === 'space'">
      <rect width="100" height="100" :rx="worn ? 0 : 14" fill="#211940"/>
      <path d="M0 76 28 50l24-3 48-28v37L68 76 27 93 0 92Z" fill="#7050a0" opacity=".44"/>
      <circle cx="75" cy="37" r="12" fill="#c495e8"/>
      <ellipse cx="75" cy="37" rx="18" ry="4" fill="none" stroke="#f8d7f2" stroke-width="1.5" transform="rotate(-24 75 37)"/>
      <path d="M20 29h5m-2.5-2.5v5M36 61h4m-2-2v4M85 68h5m-2.5-2.5v5M51 20h.1M13 67h.1M66 73h.1" stroke="#ffecd0" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'lab'">
      <rect width="100" height="100" :rx="worn ? 0 : 14" fill="#d9eee8"/>
      <path d="M0 67h100v22H0Z" fill="#9ac8c6"/>
      <rect x="20" y="27" width="60" height="31" rx="5" fill="#4c788e"/>
      <path d="M27 49h12l6-12 8 12 6-6h13" fill="none" stroke="#b9ffd7" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M16 68v-8l-5-9v-3h12v3l-5 9v8m64 0v-8l-5-9v-3h12v3l-5 9v8" fill="#78d3b5" stroke="#397e7d" stroke-width="1.5"/>
    </g>
    <g v-else-if="item === 'forest'">
      <rect width="100" height="100" :rx="worn ? 0 : 14" fill="#cdebd3"/>
      <circle cx="67" cy="34" r="10" fill="#fff3ae"/>
      <path d="M0 63 22 47 33 58 55 41 76 61 100 46v29H0Z" fill="#9ccbb4"/>
      <path d="M9 72 24 41l15 31zm20 5 13-27 13 27zm33-8 17-34 16 34zM0 78q49-19 100-4v12H0Z" fill="#467f6e"/>
    </g>
    <g v-else-if="item === 'pixel'">
      <rect width="100" height="100" :rx="worn ? 0 : 14" fill="#bbdcff"/>
      <path d="M13 32h8v-6h20v6h7v6H13zm42 4h7v-5h6v-4h12v9h8v4H55z" fill="#fff0f8"/>
      <path d="M0 65h14v-8h16v8h13v8h15v-9h15v-7h14v8h13v22H0Z" fill="#a587d4"/>
      <path d="M0 78h24v-6h18v6h28v-6h13v-5h17v23H0Z" fill="#6354a9"/>
      <path d="M61 47h7v7h-7zM73 47h7v7h-7z" fill="#ffe489"/>
    </g>
    <g v-else-if="frames[item]" fill="none">
      <rect :x="worn ? 1.1 : 13" :y="worn ? 1.5 : 13" :width="worn ? 97.8 : 74" :height="worn ? 97 : 74" :rx="worn ? 3 : 10" :stroke="frames[item][0]" :stroke-width="worn ? 1.9 : 7"/>
      <rect :x="worn ? 1.8 : 13" :y="worn ? 2.4 : 13" :width="worn ? 96.4 : 74" :height="worn ? 95.2 : 74" :rx="worn ? 2.5 : 10" :stroke="frames[item][2]" :stroke-width="worn ? .95 : 4.5"/>
      <rect :x="worn ? 2.25 : 15" :y="worn ? 2.95 : 15" :width="worn ? 95.5 : 70" :height="worn ? 94.1 : 70" :rx="worn ? 2.2 : 8" :stroke="frames[item][1]" :stroke-width="worn ? .45 : 1.5"/>
      <path v-if="item === 'crystal-frame'" :d="worn ? 'm5 2 2 3-2 3-2-3Zm90 0 2 3-2 3-2-3ZM5 92l2 3-2 3-2-3Zm90 0 2 3-2 3-2-3Z' : 'm15 9 5 6-5 6-5-6Zm70 0 5 6-5 6-5-6ZM15 79l5 6-5 6-5-6Zm70 0 5 6-5 6-5-6Z'" fill="#d4f7ff" stroke="#58a4bd" :stroke-width="worn ? .45 : 1.5"/>
    </g>
  </g>
</template>
