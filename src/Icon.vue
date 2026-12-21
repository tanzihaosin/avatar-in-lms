<script setup>
defineProps({ name: String, size: { type: Number, default: 20 } })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g v-if="name === 'book'"><path d="M12 7v14M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v14h-4a6 6 0 0 0-5 3 6 6 0 0 0-5-3H3Z"/></g>
    <g v-else-if="name === 'avatar'"><path d="m4 4 5 2a10 10 0 0 1 6 0l5-2-1 6a8 8 0 1 1-14 0Z"/><path d="M9 12h.01m6 0h.01m-4 3 1 1 1-1" stroke-width="2.2"/></g>
    <g v-else-if="name === 'history'"><path d="M4 12a8 8 0 1 1 2 5.3M4 5v7h6m2-4v4l3 2"/></g>
    <g v-else-if="name === 'settings'"><circle cx="12" cy="12" r="3"/><path d="m8 4 2-1 1 2h2l1-2 2 1v2l2 2 2-.2 1 2-1.5 1.7V13L21 15l-1 2-2-.2-2 2v2l-2 1-1-2h-2l-1 2-2-1v-2l-2-2-2 .2-1-2 1.5-2v-1.5L3 9.8l1-2 2 .2 2-2z" transform="translate(.6 .4) scale(.95)"/></g>
    <path v-else-if="name === 'sparkle'" d="M12 2c0 6.5 3.5 10 10 10-6.5 0-10 3.5-10 10 0-6.5-3.5-10-10-10 6.5 0 10-3.5 10-10Z"/>
    <path v-else-if="name === 'arrow'" d="M4 12h15m-6-6 6 6-6 6"/>
    <path v-else-if="name === 'hat'" d="M3 15v-2a8 8 0 0 1 16 0v2m-16 0h16l3 3H4a1 1 0 0 1-1-1zM11 5v10"/>
    <g v-else-if="name === 'glasses'"><circle cx="6.5" cy="13" r="4"/><circle cx="17.5" cy="13" r="4"/><path d="M10.5 12q1.5-2 3 0M2.5 12l1-5m18 5-1-5"/></g>
    <path v-else-if="name === 'bow'" d="m10 10-7-4v12l7-4m4-4 7-4v12l-7-4zm-4 0h4v4h-4z"/>
    <g v-else-if="name === 'headphones'"><path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="13" width="5" height="7" rx="2"/><rect x="16" y="13" width="5" height="7" rx="2"/></g>
    <g v-else-if="name === 'landscape'"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 6-6 5 5 3-3 4 4M15 8h.01"/></g>
    <g v-else-if="name === 'frame'"><rect x="3" y="3" width="18" height="18" rx="3"/><rect x="7" y="7" width="10" height="10" rx="1"/></g>
    <g v-else-if="name === 'medal'"><circle cx="12" cy="15" r="5"/><path d="m9 11-3-7h4l2 5 2-5h4l-3 7m-4 4 1 1 2-2"/></g>
    <g v-else-if="name === 'people'"><circle cx="9" cy="8" r="3"/><path d="M3 19v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-14a3 3 0 0 1 0 6m1 2a4 4 0 0 1 3 4v2"/></g>
    <path v-else-if="name === 'chevron'" d="m9 6 6 6-6 6"/>
    <path v-else-if="name === 'play'" d="m8 5 12 7-12 7z"/>
    <g v-else-if="name === 'clipboard'"><path d="M8 5H5v16h14V5h-3M9 13l2 2 4-4"/><rect x="8" y="3" width="8" height="4" rx="1"/></g>
    <path v-else-if="name === 'pen'" d="m4 16-1 5 5-1L20 8a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0Zm10-10 4 4"/>
    <g v-else-if="name === 'lock'"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></g>
    <path v-else-if="name === 'check'" d="m5 12 5 5L20 7"/>
    <path v-else-if="name === 'close'" d="m6 6 12 12M18 6 6 18"/>
    <g v-else-if="name === 'gift'"><path d="M3 9h18v4H3zm2 4v8h14v-8M12 9v12m0-12c-11 0-6-10 0 0 6-10 11 0 0 0Z"/></g>
    <path v-else-if="name === 'bolt'" d="m13 2-9 12h7l-1 8 10-12h-7z"/>
    <g v-else-if="name === 'eye'"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></g>
    <g v-else-if="name === 'coin'" stroke-width="1.6"><circle cx="12" cy="12" r="9.5" fill="#FFDB7B" stroke="#E5A339"/><path fill="#F1A63C" stroke="#B97624" d="m12 6.6 1.5 3.3 3.6.5-2.6 2.5.6 3.6-3.1-1.7-3.1 1.7.6-3.6-2.6-2.5 3.6-.5z"/></g>
  </svg>
</template>
