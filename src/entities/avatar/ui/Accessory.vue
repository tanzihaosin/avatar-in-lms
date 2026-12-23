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
  <g :data-item="item">
    <defs>
      <linearGradient :id="id + '-blue'" x2=".2" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#8baaff"/><stop offset=".55" stop-color="#486beb"/><stop offset="1" stop-color="#303eae"/></linearGradient>
      <linearGradient :id="id + '-mint'" x2=".15" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#85dfcf"/><stop offset=".45" stop-color="#39a99c"/><stop offset="1" stop-color="#217a76"/></linearGradient>
      <linearGradient :id="id + '-purple'" x2=".25" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#8d85bd"/><stop offset=".5" stop-color="#534b83"/><stop offset="1" stop-color="#2e284f"/></linearGradient>
      <linearGradient :id="id + '-gold'" x2=".3" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff1a0"/><stop offset=".43" stop-color="#ffd169"/><stop offset="1" stop-color="#dd8a37"/></linearGradient>
    </defs>
    <g v-if="item === 'ushanka'" stroke-linejoin="round">
      <path d="M12 57Q9 22 40 18Q71 12 84 35Q90 47 87 64L81 86Q74 91 69 78L68 65H29L26 80Q22 90 15 85Z" :fill="fill('blue')" stroke="#384362" stroke-width="2"/>
      <path d="M13 54Q19 47 27 51L26 74L22 83Q15 87 14 76ZM72 52Q83 46 88 54L84 77Q80 89 75 80Z" fill="#cbbfb5" stroke="#7f7477" stroke-width="2"/>
      <path d="M18 46Q21 38 32 39Q51 42 70 38Q81 37 82 48L80 60Q46 69 20 60Z" fill="#eadfd2" stroke="#887d7e" stroke-width="2"/>
      <path d="m26 48 3-3m4 12 4-4m8-6 3-3m8 10 4-4m9-4 4-3" stroke="#b8aaa5" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'neck-medal'">
      <path d="M9 25Q17 26 23 24L50 57L77 24Q84 26 91 25L55 67H45Z" :fill="fill('blue')" stroke="#394d84" stroke-width="2"/>
      <path d="m17 27 33 37 34-37" fill="none" stroke="#cddcfe" stroke-width="2"/>
      <circle cx="50" cy="66" r="4" fill="none" stroke="#b27e36" stroke-width="3"/>
      <circle cx="50" cy="81" r="14" :fill="fill('gold')" stroke="#9f7038" stroke-width="2"/>
      <circle cx="50" cy="81" r="10" fill="none" stroke="#ffebaf"/>
      <path d="m50 73 2.5 5 6 .8-4.4 4.3 1 6-5.1-3-5.1 3 1-6-4.4-4.3 6-.8Z" fill="#b27832"/>
    </g>
    <g v-else-if="item === 'parachute'">
      <path d="M4 38 43 85M23 35l21 50m33-50L56 85m40-47L57 85" fill="none" stroke="#506680" stroke-width="1.3"/>
      <path d="M3 40Q7 7 50 6Q91 6 97 40Q85 32 76 40Q65 32 52 40Q38 32 25 40Q14 33 3 40Z" :fill="fill('mint')" stroke="#336e70" stroke-width="1.6"/>
      <path d="M3 39Q13 13 39 8Q24 18 25 39Q13 33 3 39ZM51 7Q72 13 76 39Q64 32 52 39Z" fill="#ffd08d"/>
      <path d="M25 39Q24 21 40 9m11-2 1 30m24 1Q73 17 58 9" fill="none" stroke="#518d86" stroke-width=".9"/>
      <rect x="40" y="80" width="20" height="13" rx="4" fill="#c58d58" stroke="#805d44" stroke-width="1.4"/>
    </g>
    <g v-else-if="item === 'lab'">
      <rect width="100" height="100" :rx="worn ? 0 : 14" fill="#cee4e5"/>
      <path d="M0 21h100M0 45h100M0 68h100M21 0v21m31 0v24m27 0v23" stroke="#b8d4d7" fill="none"/>
      <rect x="64" y="15" width="27" height="21" rx="2" fill="#589197"/>
      <path d="m67 29 5-1 3-7 4 11 4-6h5" stroke="#b3f4dc" stroke-width="1.5" fill="none"/>
      <path d="M0 55h34v3H0zm0 26h100v6H0z" fill="#708e97"/>
      <path d="M10 32h7v10l7 9q1 4-3 4H6q-4 0-2-4l6-9Z" fill="#ecfaff" stroke="#6f9ba4" stroke-width="1.3"/>
      <path d="m8 47 11-1 4 7H5Z" fill="#70b6ae"/>
      <path d="M76 58h5v12l5 9H71l5-9Z" fill="#ae9acb" stroke="#7b7695"/>
      <path d="M86 62h6v17h-6Z" fill="#94c7cf" stroke="#6e98a0"/>
      <path d="M0 87h100v13H0Z" fill="#b5cace"/>
    </g>
    <g v-else-if="item === 'pixel-world'" shape-rendering="crispEdges">
      <rect width="100" height="100" :rx="worn ? 0 : 14" fill="#a4d7e4"/>
      <path d="M12 14h10v4h4v10H12v-4H8v-7h4Z" fill="#ffdb90"/>
      <path d="M55 18h8v-5h12v4h8v5H55ZM2 38h9v-5h12v4h8v4H2Z" fill="#ecf6e8"/>
      <path d="M0 61h12V50h10V40h9v10h9v9h13v8h10V54h11V43h12v12h9v8h5v37H0Z" fill="#86bda8"/>
      <path d="M0 73h15v-6h18v9h30v-6h17v-9h20v39H0Z" fill="#497e64"/>
      <path d="M0 80h15v-6h18v9h30v-6h17v-9h20v32H0Z" fill="#986e55"/>
      <path d="M3 84h7v4H3zm21-4h5v5h-5zm45 4h7v4h-7zm15-9h8v4h-8z" fill="#c89265"/>
    </g>
    <g v-else-if="item === 'ribbon'">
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
    <g v-else-if="item === 'cap'">
      <path d="M24 45h52v25c-10 12-42 12-52 0Z" :fill="fill('purple')"/>
      <path d="m3 41 47-21 47 21v5L50 67 3 46Z" fill="#383152"/>
      <path d="m3 41 47-21 47 21-47 22Z" :fill="fill('purple')" stroke="#655b8a" stroke-linejoin="round" stroke-width="1.5"/>
      <path d="m51 41 29 13v20" fill="none" stroke="#efad4b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="50" cy="41" r="4" fill="#ffd877"/>
      <path d="M77 69h6l4 16c-4 4-10 4-14 0Z" :fill="fill('gold')"/>
    </g>
    <g v-else-if="item === 'classic-crown'">
      <path d="m14 40 19 15 17-28 17 28 19-15-9 38H23Z" :fill="fill('gold')" stroke="#ca8936" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="m20 48 14 13 16-24 16 24 14-13M24 72h52" fill="none" stroke="#fff0a8" stroke-width="3" stroke-linecap="round"/>
      <rect x="22" y="74" width="56" height="10" rx="5" :fill="fill('gold')" stroke="#ca8936" stroke-width="2"/>
      <circle v-for="(x, index) in [14, 50, 86]" :key="x" :cx="x" :cy="index === 1 ? 27 : 40" r="5" :fill="fill('gold')" stroke="#ce903b" stroke-width="1.5"/>
      <path d="m50 52 7 10-7 9-7-9Z" fill="#8ae5e3" stroke="#499d9b" stroke-width="1.5"/>
    </g>
    <g v-else-if="item === 'baseball-cap'">
      <path d="M11 59c0-23 14-37 37-37s36 14 38 37Z" :fill="fill('blue')" stroke="#3a53a4" stroke-width="2"/>
      <path d="M48 22c-8 8-10 22-10 36m18-34c7 8 8 20 9 34" fill="none" stroke="#b3c8ff" stroke-opacity=".65" stroke-width="2"/>
      <path d="M12 57c15 3 39-6 61-6 13 0 23 5 23 13-18 12-58 12-84 1Z" fill="#344b9a" stroke="#293b75" stroke-width="2"/>
      <path d="M48 60c18-4 35-3 42 2" fill="none" stroke="#a2baff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="39" r="6" fill="#e7efff"/>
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
    <g v-else-if="item === 'beret'">
      <path d="M10 58C8 44 23 30 50 27C74 25 93 37 94 48C95 61 74 72 48 72C29 72 13 67 10 58Z" fill="#a73d64" stroke="#76304c" stroke-width="2"/>
      <path d="M16 53C22 39 46 32 66 34C78 36 87 40 89 45C75 58 33 63 16 53Z" fill="#e489a5"/>
      <path d="M52 32l5-11m-26 45c14 2 34 0 50-5" fill="none" stroke="#7e2c4e" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'sun-hat'">
      <ellipse cx="50" cy="57" rx="46" ry="14" fill="#eab764" stroke="#ad743f" stroke-width="2"/>
      <path d="M22 52c2-24 9-31 28-31s25 7 28 31q-27 14-56 0Z" :fill="fill('gold')" stroke="#b68045" stroke-width="2"/>
      <path d="M23 48q26 12 54 0l1 5q-27 14-56 0Z" :fill="fill('mint')" stroke="#3a9b82" stroke-width="1.5"/>
      <path d="M29 35q20-12 42 0m-41 6q20-8 40 0M12 60q11 6 26 5m25 0q15-1 25-5" stroke="#fff0b1" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="68" cy="52" r="4.5" fill="#fff4ce"/><circle cx="68" cy="52" r="1.4" fill="#e98a5c"/>
    </g>
    <g v-else-if="item === 'sailor-collar'">
      <path d="M8 36Q27 42 50 42T92 36L85 61L56 73L50 65L44 73L15 61Z" :fill="fill('blue')" stroke="#3c4f9a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M14 44l6 13 22 10m44-23-6 13-22 10" fill="none" stroke="#e8eeff" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M46 59q4-4 8 0l2 8-6 7-6-7z" fill="#ef8e79" stroke="#a25356" stroke-width="1.8"/>
    </g>
    <g v-else-if="item === 'leaf-pin'">
      <path d="M21 75C17 48 38 22 76 17C88 50 67 83 36 82Z" :fill="fill('mint')" stroke="#266d61" stroke-width="4"/>
      <path d="M20 87 67 31m-27 32-3-16m13 6 16-3" fill="none" stroke="#e0f5c5" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="74" cy="25" r="4" fill="#fff0ad"/>
    </g>
    <g v-else-if="item === 'bandana'">
      <path d="M12 35Q51 47 88 35L80 51Q71 64 51 79Q29 65 20 51Z" :fill="fill('blue')" stroke="#3e4caa" stroke-width="2" stroke-linejoin="round"/>
      <path d="M18 42q31 12 64 0M32 57l5 4m10 5 4 4 4-4m10-5 5-4" fill="none" stroke="#d9e4ff" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g v-else-if="item === 'cape'">
      <path d="M29 12Q50 20 71 12Q76 43 96 85Q85 81 73 91Q63 86 49 94Q37 87 26 91Q16 82 4 85Q25 43 29 12Z" fill="#a63354" stroke="#772543" stroke-width="2" stroke-linejoin="round"/>
      <path d="M29 18Q44 26 50 23Q40 53 42 89L28 85Q22 79 11 81Q27 45 29 18Z" fill="#e47583"/>
      <path d="M66 22Q73 62 87 81M35 29Q29 59 21 74" fill="none" stroke="#f7a4a4" stroke-width="2" stroke-linecap="round"/>
      <path d="M29 12q21 11 42 0" fill="none" stroke="#ffd083" stroke-width="4" stroke-linecap="round"/>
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
    <g v-else-if="item === 'night-sky'">
      <defs>
        <linearGradient :id="id + '-polar-sky'" x2=".18" y2="1">
          <stop stop-color="#171748"/><stop offset=".7" stop-color="#284c7c"/><stop offset="1" stop-color="#7c96c3"/>
        </linearGradient>
        <linearGradient :id="id + '-aurora'" x2=".1" y2="1">
          <stop stop-color="#ce81fa" stop-opacity=".08"/><stop offset=".55" stop-color="#72ebf4" stop-opacity=".38"/><stop offset=".92" stop-color="#9dffcf"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" :rx="worn ? 0 : 14" :fill="fill('polar-sky')"/>
      <circle cx="78" cy="32" r="8" fill="#fdf1ce"/>
      <path d="M77 24a8 8 0 1 0 7 13 8 8 0 0 1-7-13Z" fill="#cbd0e9"/>
      <path d="M11 33h.1m5-8h.1m13 15h.1m16-20h.1m47 7h.1m-8 21h.1m10 10h.1M9 57h.1" stroke="#fff1df" stroke-width="1.25" stroke-linecap="round"/>
      <g class="aurora-ribbon">
        <path d="M0 24C23 5 37 38 57 26C77 14 85 17 100 21V40C83 31 75 41 57 46C36 56 22 27 0 47Z" :fill="fill('aurora')"/>
        <path d="M0 47C22 27 36 56 57 46C75 41 83 31 100 40" fill="none" stroke="#b9ffdf" stroke-opacity=".72" stroke-width="1.4"/>
        <path d="M0 31C20 10 37 46 58 32C75 21 86 22 100 27" fill="none" stroke="#a1f6f9" stroke-opacity=".45" stroke-width="2"/>
      </g>
      <path d="m0 74 20-22 14 15 13-9 12 11 16-18 25 25v24H0Z" fill="#536a99"/>
      <path d="m10 63 10-11 8 9-7-1-3 3-4-2zm55 0 10-12 12 12-8-4-5 3-5-1z" fill="#d9e5f6"/>
      <path d="M0 79q23-10 48 0t52-4v25H0Z" fill="#92a5c9"/>
      <path d="M0 87q28-5 57 1t43-3v15H0Z" fill="#c3d6ea"/>
    </g>
    <g v-else-if="item === 'space'">
      <defs>
        <linearGradient :id="id + '-space-sky'" x2=".2" y2="1">
          <stop stop-color="#211637"/><stop offset=".52" stop-color="#41205c"/><stop offset="1" stop-color="#9e5279"/>
        </linearGradient>
        <radialGradient :id="id + '-planet'" cx=".3" cy=".3" r=".75">
          <stop stop-color="#ffe2a0"/><stop offset=".53" stop-color="#ee9b88"/><stop offset="1" stop-color="#9c4e8a"/>
        </radialGradient>
      </defs>
      <rect width="100" height="100" :rx="worn ? 0 : 14" :fill="fill('space-sky')"/>
      <path d="M0 35C29 46 58 2 100 28M0 43C26 47 57 12 100 33" fill="none" stroke="#c9a1ed" stroke-opacity=".22" stroke-width="7"/>
      <path class="space-stars" d="M15 26v5m-2.5-2.5h5m72 27v6m-3-3h6M12 62v5m-2.5-2.5h5M37 19h.1m10 11h.1m39 1h.1m6 10h.1m-68 9h.1m7 6h.1m48 12h.1m-45 6h.1m7-16h.1" fill="none" stroke="#fff1d7" stroke-linecap="round" stroke-width="1.25"/>
      <path class="shooting-star" d="M66 20l-11 8" stroke="#fff3ca" stroke-width="1.4" stroke-linecap="round"/>
      <g class="space-planet">
        <circle cx="73" cy="40" r="13" :fill="fill('planet')"/>
        <path d="M62 35q12-4 21-2m-23 8q9-4 25-3m-21 9q11-2 21-3" fill="none" stroke="#ffe0a9" stroke-opacity=".55" stroke-width="1.5"/>
        <ellipse cx="73" cy="40" rx="22" ry="4.7" fill="none" stroke="#f8d3c1" stroke-width="1.25" transform="rotate(-25 73 40)"/>
      </g>
      <path d="M0 84l13-9 10 4 15-3 16 8 15-7 16 3 15-8v28H0Z" fill="#5c326c"/>
      <path d="M0 91l22-5 18 3 21-5 14 4 25-4v16H0Z" fill="#3d265a"/>
    </g>
    <g v-else-if="item === 'forest'">
      <defs>
        <linearGradient :id="id + '-forest-sky'" x2=".05" y2="1">
          <stop stop-color="#173d43"/><stop offset=".62" stop-color="#58a996"/><stop offset="1" stop-color="#d2d594"/>
        </linearGradient>
        <radialGradient :id="id + '-firefly'">
          <stop stop-color="#fffbd1"/><stop offset=".31" stop-color="#effa97"/><stop offset="1" stop-color="#caf47b" stop-opacity="0"/>
        </radialGradient>
        <path :id="id + '-pine'" d="M0 0 6 13H3l6 9H5l7 10H1v7h-2v-7h-11l7-10h-4l6-9h-3Z"/>
      </defs>
      <rect width="100" height="100" :rx="worn ? 0 : 14" :fill="fill('forest-sky')"/>
      <circle cx="50" cy="32" r="13" fill="#fff1a8" opacity=".76"/>
      <path d="M0 53q22-11 45 0t55-2v31H0Z" fill="#6ab2a0"/>
      <g fill="#408580">
        <use :href="'#' + id + '-pine'" transform="translate(22 28) scale(.94)"/>
        <use :href="'#' + id + '-pine'" transform="translate(34 38) scale(.72)"/>
        <use :href="'#' + id + '-pine'" transform="translate(72 37) scale(.82)"/>
        <use :href="'#' + id + '-pine'" transform="translate(84 27) scale(1.02)"/>
      </g>
      <g fill="#205b58">
        <use :href="'#' + id + '-pine'" transform="translate(2 29) scale(1.35)"/>
        <use :href="'#' + id + '-pine'" transform="translate(14 48) scale(.94)"/>
        <use :href="'#' + id + '-pine'" transform="translate(95 27) scale(1.43)"/>
      </g>
      <path d="M0 80C28 63 47 81 54 78C72 68 94 71 100 75v25H0Z" fill="#32766a"/>
      <path d="M41 100q-8-9 10-15l9-4c1 6-11 8 10 19Z" fill="#adbc82"/>
      <circle v-for="([cx, cy], index) in [[11,56],[18,43],[27,69],[37,53],[63,46],[75,66],[86,54],[91,43]]" :key="cx"
        class="forest-firefly" :style="{ '--drift-delay': -index * .7 + 's' }" :cx="cx" :cy="cy" r="3.7" :fill="fill('firefly')"/>
    </g>
    <g v-else-if="frames[item]" fill="none">
      <rect v-if="item === 'neon-frame'" :x="worn ? 2.7 : 14" :y="worn ? 2.8 : 14" :width="worn ? 94.6 : 72" :height="worn ? 94.4 : 72" rx="4" stroke="#cf73ff" :stroke-width="worn ? 4.3 : 10" opacity=".25"/>
      <rect :x="worn ? 1.1 : 13" :y="worn ? 1.5 : 13" :width="worn ? 97.8 : 74" :height="worn ? 97 : 74" :rx="worn ? 3 : 10" :stroke="frames[item][0]" :stroke-width="worn ? 1.9 : 7"/>
      <rect :x="worn ? 1.8 : 13" :y="worn ? 2.4 : 13" :width="worn ? 96.4 : 74" :height="worn ? 95.2 : 74" :rx="worn ? 2.5 : 10" :stroke="frames[item][2]" :stroke-width="worn ? .95 : 4.5"/>
      <rect :x="worn ? 2.25 : 15" :y="worn ? 2.95 : 15" :width="worn ? 95.5 : 70" :height="worn ? 94.1 : 70" :rx="worn ? 2.2 : 8" :stroke="frames[item][1]" :stroke-width="worn ? .45 : 1.5"/>
      <g v-if="item === 'metal-frame' || item === 'gold-frame'" :transform="worn ? undefined : 'translate(10 10) scale(.8)'">
        <g v-for="angle in [0,90,180,270]" :key="angle" :transform="`rotate(${angle} 50 50)`">
          <g v-if="item === 'metal-frame'">
            <circle cx="3" cy="3.3" :r="worn ? 1.35 : 2.7" fill="#ced8e5" stroke="#596578" stroke-width=".55"/>
            <path d="m2.4 3.8 1.2-1" stroke="#647284" stroke-width=".5"/>
          </g>
          <path v-else d="M2 10V3h7M3 7q3-4 7-3Q8 7 5 6Z" fill="#ffe3a3" stroke="#ab793b" stroke-width=".55"/>
        </g>
      </g>
      <path v-if="item === 'crystal-frame'" :d="worn ? 'm5 2 2 3-2 3-2-3Zm90 0 2 3-2 3-2-3ZM5 92l2 3-2 3-2-3Zm90 0 2 3-2 3-2-3Z' : 'm15 9 5 6-5 6-5-6Zm70 0 5 6-5 6-5-6ZM15 79l5 6-5 6-5-6Zm70 0 5 6-5 6-5-6Z'" fill="#d4f7ff" stroke="#58a4bd" :stroke-width="worn ? .45 : 1.5"/>
    </g>
  </g>
</template>
