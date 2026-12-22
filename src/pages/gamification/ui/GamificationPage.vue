<script setup>
import { computed, nextTick, ref } from 'vue'
import { useTimeoutFn } from '@vueuse/core'
import { Avatar, SceneDecor, defaultCharacter, levels, chickVariants } from '../../../entities/avatar'
import { items, slots } from '../../../entities/item'
import { useProgress } from '../../../features/avatar-progress'
import { Icon } from '../../../shared/ui/icon'
import { LmsHeader } from '../../../widgets/lms-header'
import { ProfileNavigation } from '../../../widgets/profile-navigation'
import { AvatarStage } from '../../../widgets/avatar-stage'
import { Wardrobe } from '../../../widgets/wardrobe'

const { state, level, update, purchase, equip } = useProgress()
const wardrobe = ref('shop')
const selectedSlot = ref('head')
const preview = ref(null)
const fittingVersions = ref({})
const demoLevel = ref(null)
const avatarInteraction = ref(null)
let interactionCount = 0
const dialog = ref(null)
const modal = ref(null)
const profileName = 'Алекс Соколов'
const profileAvatarVariants = Object.keys(chickVariants)
const notice = ref('')
const { start: startNoticeTimer, stop: stopNoticeTimer } = useTimeoutFn(() => { notice.value = '' }, 4200, { immediate: false })


const character = defaultCharacter
const outfit = computed(() => state.value.outfit)
const form = computed(() => state.value.baseForm ? 1 : level.value)
const stageLevel = computed(() => demoLevel.value ?? form.value)
const stage = computed(() => levels[stageLevel.value - 1])
const currentLevel = computed(() => levels[level.value - 1])
const nextLevel = computed(() => levels[level.value])
const displayOutfit = computed(() => preview.value
  ? { ...outfit.value, [preview.value.slot]: preview.value.id }
  : outfit.value)
const levelProgress = computed(() => {
  if (!nextLevel.value) return 100
  const current = currentLevel.value.xp
  return (state.value.xp - current) / (nextLevel.value.xp - current) * 100
})
const xpRemaining = computed(() => nextLevel.value ? nextLevel.value.xp - state.value.xp : 0)
const merchandise = computed(() => items.filter(item => {
  if (item.slot !== selectedSlot.value) return false
  return wardrobe.value === 'owned' ? owns(item.id) : item.price != null
}))
const activeSlot = computed(() => slots.find(slot => slot.id === selectedSlot.value))

const owns = id => state.value.collection.includes(id)
const isWorn = item => outfit.value[item.slot] === item.id
const isPreviewing = computed(() => preview.value && !isWorn(preview.value))
const shortage = item => Math.max(0, item.price - state.value.balance)
const money = amount => new Intl.NumberFormat('ru-RU').format(amount)
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' })
const coinForms = { one: 'кодкоин', few: 'кодкоина', many: 'кодкоинов', other: 'кодкоинов' }
const plural = new Intl.PluralRules('ru')
const coins = amount => `${money(amount)} ${coinForms[plural.select(amount)]}`

function announce(message) {
  stopNoticeTimer()
  notice.value = message
  startNoticeTimer()
}

function selectWardrobe(value) {
  wardrobe.value = value
  preview.value = null
  if (value === 'owned' && !merchandise.value.length) {
    const firstOwned = items.find(item => owns(item.id))
    if (firstOwned) selectedSlot.value = firstOwned.slot
  }
}

function selectSlot(value) {
  selectedSlot.value = value
  preview.value = null
}

function selectDemoLevel(value) {
  demoLevel.value = value
}

function selectChickVariant(variant) {
  if (state.value.variant === variant) return
  update(next => { next.variant = variant })
}

function greetAvatar() {
  interactionCount += 1
  avatarInteraction.value = { slot: interactionCount % 2 ? 'back' : 'face', version: interactionCount }
}

async function scrollToGameSection(section) {
  await nextTick()
  document.getElementById(section)?.scrollIntoView({ block: 'start' })
}

async function showFitting() {
  const item = preview.value
  await scrollToGameSection('character-stage')
  if (!item || preview.value !== item) return
  fittingVersions.value[item.slot] = (fittingVersions.value[item.slot] ?? 0) + 1
}

function showAvatarSettings() {
  showModal({ kind: 'avatar-picker', title: 'Какой ты?' })
}

function selectProfileAvatar(variant) {
  update(next => {
    next.variant = variant
    next.portrait = 'character'
  })
  closeModal()
}

async function showModal(content) {
  modal.value = content
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
}

function closeModal() {
  dialog.value?.close()
}

function buy(item) {
  if (!purchase(item.id)) return
  announce(`«${item.name}» куплено и экипировано`)
}

function toggleWear(item) {
  const wasWorn = isWorn(item)
  equip(item)
  if (wasWorn) preview.value = null
  announce(wasWorn ? 'Вещь снята' : `«${item.name}» надета`)
}


const context = { state, outfit, form, profileName, stageLevel, character, displayOutfit, fittingVersions, demoLevel, avatarInteraction, isPreviewing, greetAvatar, level, nextLevel, money, levelProgress, xpRemaining, selectDemoLevel, levels, stage, chickVariants, selectChickVariant, wardrobe, selectWardrobe, selectedSlot, selectSlot, slots, merchandise, activeSlot, preview, owns, isWorn, shortage, coins, toggleWear, buy, showFitting }
</script>

<template>
  <div class="app-shell">
    <LmsHeader :context="context"/>

    <main class="content">
      <nav class="breadcrumbs" aria-label="Путь к странице">
        <a href="https://edu.mipt.ru/member/">Главная</a><span aria-hidden="true">/</span>
        <strong aria-current="page">Профиль</strong>
      </nav>
      <div class="profile-layout">
        <aside class="profile-summary" aria-label="Профиль ученика">
          <div class="profile-portrait">
            <div class="profile-image" aria-hidden="true">
              <SceneDecor v-if="state.portrait === 'character'" :outfit="outfit"/>
              <Avatar v-if="state.portrait === 'character'" :level="form" :outfit="outfit" :variant="state.variant"/>
              <span v-else>АС</span>
            </div>
            <button class="portrait-edit" type="button" aria-label="Выбрать аватар" @click="showAvatarSettings"><Icon name="pen" :size="19"/></button>
          </div>
          <strong>{{ profileName }}</strong>
          <p>Ученик</p>
        </aside>

        <div class="profile-body">
          <ProfileNavigation/>
          <div class="gamification" aria-labelledby="gamification-title">
            <div class="intro mb-5 flex items-start justify-between gap-3">
              <div>
                <h1 id="gamification-title">Геймификация</h1>
                <p>Развивайте аватара и покупайте вещи за кодкоины.</p>
              </div>
              <button class="balance" type="button" aria-label="Баланс и история кодкоинов" @click="showModal({ kind: 'history', title: 'История кодкоинов' })">
                <Icon name="coin" :size="20"/><strong>{{ money(state.balance) }}</strong><span>{{ coinForms[plural.select(state.balance)] }}</span>
              </button>
            </div>

            <div class="dashboard">
              <AvatarStage :context="context"/>
              <Wardrobe :context="context"/>
            </div>

          </div>
        </div>
      </div>
    </main>

    <dialog ref="dialog" class="modal" :class="{ 'avatar-picker-modal': modal?.kind === 'avatar-picker' }" aria-labelledby="dialog-title" @close="!dialog.open && (modal = null)" @click.self="closeModal">
      <div v-if="modal" class="modal-content">
        <div class="modal-top"><h2 id="dialog-title">{{ modal.title }}</h2><button type="button" class="icon-button" aria-label="Закрыть окно" autofocus @click="closeModal"><Icon name="close"/></button></div>

        <template v-if="modal.kind === 'avatar-picker'">
          <p class="avatar-picker-description">Выберите аватар для вашего профиля.</p>
          <div class="avatar-picker-grid" aria-label="Варианты аватара">
            <button v-for="variant in profileAvatarVariants" :key="variant" class="avatar-picker-option" type="button" :aria-label="`Выбрать аватар: ${chickVariants[variant].name}`" :aria-pressed="state.portrait === 'character' && state.variant === variant" @click="selectProfileAvatar(variant)">
              <span class="avatar-picker-portrait" :style="{ backgroundColor: chickVariants[variant].backdrop }">
                <Avatar :level="form" :outfit="outfit" :variant="variant" thumbnail/>
              </span>
              <span class="avatar-picker-name">{{ chickVariants[variant].name }}</span>
              <span v-if="state.portrait === 'character' && state.variant === variant" class="avatar-picker-selected"><Icon name="check" :size="15"/> Выбран</span>
            </button>
          </div>
          <button class="text-button avatar-picker-settings" type="button" @click="modal = { kind: 'settings', title: 'Настройки аватара' }">Настройки аватара</button>
        </template>

        <template v-else-if="modal.kind === 'history'">
          <p class="history-balance"><Icon name="coin" :size="23"/><strong>{{ coins(state.balance) }}</strong> на балансе</p>
          <p v-if="!state.history.length">Здесь появятся покупки и возвраты.</p>
          <ol v-else class="history-list">
            <li v-for="entry in state.history" :key="entry.id"><div><strong>{{ entry.title }}</strong><small>{{ dateFormat.format(entry.date) }}</small></div><span :class="{ debit: entry.points < 0 }">{{ entry.points > 0 ? '+' : '−' }}{{ coins(Math.abs(entry.points)) }}</span></li>
          </ol>
        </template>

        <template v-else-if="modal.kind === 'settings'">
          <fieldset><legend>Изображение в меню</legend>
            <label><input type="radio" name="portrait" :checked="state.portrait === 'character'" @change="update(next => { next.portrait = 'character' })"> Игровой персонаж</label>
            <label><input type="radio" name="portrait" :checked="state.portrait === 'initials'" @change="update(next => { next.portrait = 'initials' })"> Инициалы профиля</label>
          </fieldset>
          <fieldset><legend>Облик на сцене</legend>
            <label><input type="radio" name="form" :checked="!state.baseForm" @change="demoLevel = null; update(next => { next.baseForm = false })"> Текущий уровень</label>
            <label><input type="radio" name="form" :checked="state.baseForm" @change="demoLevel = null; update(next => { next.baseForm = true })"> Базовый облик</label>
          </fieldset>
        </template>

      </div>
    </dialog>
    <div class="toast-region" role="status" aria-live="polite"><Transition name="toast"><span v-if="notice" class="toast"><Icon name="check" :size="19"/> {{ notice }}</span></Transition></div>
  </div>
</template>

<style scoped>
.avatar-picker-modal { width: min(720px, calc(100% - 24px)); }
.avatar-picker-modal .modal-content { padding: 24px 28px; }
.avatar-picker-modal .modal-top { position: relative; justify-content: center; margin-bottom: 8px; }
.avatar-picker-modal .modal-top .icon-button { position: absolute; right: 0; top: 0; }
.avatar-picker-description { text-align: center; }
.avatar-picker-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; max-width: 500px; margin: 24px auto 12px; }
.avatar-picker-option { display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 0; padding: 8px; border: 0; border-radius: 18px; background: transparent; }
.avatar-picker-option:hover { background: #f8f5ff; }
.avatar-picker-portrait { display: grid; place-items: center; width: 100%; max-width: 210px; aspect-ratio: 1; overflow: hidden; border: 3px solid transparent; border-radius: 50%; transition: border-color .2s, transform .2s; }
.avatar-picker-option:hover .avatar-picker-portrait { transform: translateY(-3px); }
.avatar-picker-option[aria-pressed='true'] .avatar-picker-portrait { border-color: var(--accent); }
.avatar-picker-portrait :deep(.avatar-svg) { width: 90%; }
.avatar-picker-name { font-size: 14px; font-weight: 800; }
.avatar-picker-selected { display: flex; align-items: center; gap: 3px; color: var(--accent); font-size: 12px; font-weight: 800; }
.avatar-picker-settings { display: flex; margin: 16px auto 0; }
@media (max-width: 520px) {
  .avatar-picker-modal .modal-content { padding: 20px 14px; }
  .avatar-picker-grid { gap: 8px; margin-top: 18px; }
  .avatar-picker-option { padding: 4px; }
}
@media (prefers-reduced-motion: reduce) {
  .avatar-picker-portrait { transition: none; }
}
</style>
