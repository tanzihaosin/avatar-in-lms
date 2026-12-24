<script setup>
const profileTabs = [
  { id: 'details', label: 'Мои данные', href: 'https://edu.mipt.ru/member/profile/' },
  { id: 'achievements', label: 'Достижения', href: 'https://edu.mipt.ru/member/profile/achievements/' },
  { id: 'certificates', label: 'Сертификаты', href: 'https://edu.mipt.ru/member/profile/certificates/' },
  { id: 'qr', label: 'QR-код', href: 'https://edu.mipt.ru/member/profile/qr-code/' },
  { id: 'services', label: 'Сервисы', href: 'https://edu.mipt.ru/member/profile/services/' },
  { id: 'security', label: 'Безопасность', href: 'https://edu.mipt.ru/member/profile/bezopasnost/' },
  { id: 'gamification', label: 'Мой персонаж' },
]
</script>

<template>
          <nav class="profile-tabs mb-6 flex flex-wrap gap-x-[17px] gap-y-0.5 border-x-0 border-t-0 border-b border-solid border-[var(--line)]" aria-label="Разделы профиля">
            <template v-for="tab in profileTabs" :key="tab.id">
              <a v-if="tab.href" :href="tab.href" class="-mb-px whitespace-nowrap border-x-0 border-t-0 border-b-2 border-solid border-transparent px-0.5 pt-2.5 pb-3 text-[14px] font-[750] text-inherit no-underline">{{ tab.label }}</a>
              <span v-else aria-current="page" class="-mb-px whitespace-nowrap border-x-0 border-t-0 border-b-2 border-solid border-transparent px-0.5 pt-2.5 pb-3 text-[14px] font-[750]">{{ tab.label }}</span>
            </template>
          </nav>
</template>
