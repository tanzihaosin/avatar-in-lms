<script setup>
import { ref } from 'vue'
import { onClickOutside, useEventListener } from '@vueuse/core'
import { Avatar, ProfilePortrait } from '../../../entities/avatar'
const { context } = defineProps({ context: { type: Object, required: true } })
const { kit, state, outfit, form, profileName } = context
const accountMenu = ref(null)
const mobileMenu = ref(null)
onClickOutside(accountMenu, () => { if (accountMenu.value) accountMenu.value.open = false })
onClickOutside(mobileMenu, () => { if (mobileMenu.value) mobileMenu.value.open = false })

function closeMenusOnEscape(event) {
  if (event.key !== 'Escape') return
  for (const menu of [accountMenu.value, mobileMenu.value]) {
    if (!menu?.open) continue
    const hadFocus = menu.contains(document.activeElement)
    menu.open = false
    if (hadFocus) menu.querySelector('summary')?.focus()
  }
}

useEventListener('keydown', closeMenusOnEscape)

</script>

<template>
    <header class="border-x-0 border-t-0 border-b border-solid border-[var(--line)]">
      <div class="topbar-inner mx-auto flex min-h-[68px] max-w-[1440px] items-center gap-[30px] px-[36px] py-2">
        <a class="brand" href="https://edu.mipt.ru/member/" aria-label="На главную страницу личного кабинета">
          <img class="brand-desktop" src="https://edu.mipt.ru/member/vhod/_ipx/_/logo/mipt.svg" alt="МФТИ — Московский физико-технический институт">
          <img class="brand-mobile" src="https://edu.mipt.ru/member/nuxt/_ipx/_/icons/crito_cub.png" alt="ЦРИТО">
        </a>
        <nav class="header-nav" aria-label="Основная навигация">
          <a href="https://edu.mipt.ru/member/profile/meroprijatija/active/">Моё обучение</a>
          <a href="https://edu.mipt.ru/member/">Мероприятия</a>
        </nav>
        <details ref="accountMenu" class="account-menu">
          <summary class="header-profile" aria-label="Меню профиля пользователя">
            <span class="profile-image" aria-hidden="true">

              <Avatar v-if="state.portrait === 'character'" :kit="kit" :level="form" :outfit="outfit" :variant="state.variant"/>
              <ProfilePortrait v-else-if="state.portrait === 'preset'" :index="state.portraitIndex"/><span v-else>АС</span>
            </span>
            <span>{{ profileName }}</span>
          </summary>
          <div class="account-dropdown">
            <a href="https://edu.mipt.ru/member/profile/">Профиль</a>
            <a href="https://edu.mipt.ru/member/profile/qr-code/">QR-код</a>
            <a href="https://edu.mipt.ru/member/vihod/">Выход</a>
          </div>
        </details>
        <details ref="mobileMenu" class="mobile-navigation">
          <summary aria-label="Открыть мобильное меню навигации"><span aria-hidden="true">☰</span></summary>
          <nav aria-label="Мобильная навигация">
            <a href="https://edu.mipt.ru/member/profile/meroprijatija/active/">Моё обучение</a>
            <a href="https://edu.mipt.ru/member/">Мероприятия</a>
          </nav>
        </details>
      </div>
    </header>
</template>
