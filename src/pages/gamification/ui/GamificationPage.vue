<script setup>
import { computed, nextTick, ref } from 'vue'
import { useTimeoutFn } from '@vueuse/core'
import { Avatar, ProfilePortrait, defaultCharacter, levels, chickVariants, variantGroups } from '../../../entities/avatar'
import { getCatalog, getItemAvailability } from '../../../entities/item'
import { useProgress } from '../../../features/avatar-progress'
import { Icon } from '../../../shared/ui/icon'
import { LmsHeader } from '../../../widgets/lms-header'
import { ProfileNavigation } from '../../../widgets/profile-navigation'
import { AvatarStage } from '../../../widgets/avatar-stage'
import { Wardrobe } from '../../../widgets/wardrobe'
import Learning from '../../../widgets/learning/ui/Learning.vue'

const { kit } = defineProps({ kit: { type: String, default: 'plume' } })
const emit = defineEmits(['switch-kit'])
const designOptions = [
  { id: 'plume', name: 'Текущий' },
  { id: 'original', name: 'BirdStudio' },
  { id: 'soft', name: 'Мягкий свет' },
  { id: 'avatarkit', name: 'AvatarKit' },
]
const { items, slots } = getCatalog(kit)
const { state, level, selectedStage, selectStage, update, purchase, equip, resetPurchases, refundablePurchases, refundAmount } = useProgress(kit)
const wardrobe = ref('shop')
const selectedSlot = ref('head')
const preview = ref(null)
const fittingVersions = ref({})
const avatarInteraction = ref(null)
let interactionCount = 0
const dialog = ref(null)
const modal = ref(null)
const profileName = 'Алекс Соколов'
const draftPortrait = ref(5)

const notice = ref('')
const { start: startNoticeTimer, stop: stopNoticeTimer } = useTimeoutFn(() => { notice.value = '' }, 4200, { immediate: false })


const character = defaultCharacter
const outfit = computed(() => state.value.outfit)
const form = selectedStage
const stageLevel = selectedStage
const stage = computed(() => levels[stageLevel.value - 1])
const displayOutfit = computed(() => preview.value
  ? { ...outfit.value, [preview.value.slot]: preview.value.id }
  : outfit.value)
const merchandise = computed(() => items.filter(item => {
  if (item.slot !== selectedSlot.value) return false
  return wardrobe.value === 'owned' ? owns(item.id) : item.price != null
}))
const activeSlot = computed(() => slots.find(slot => slot.id === selectedSlot.value))

const owns = id => state.value.collection.includes(id)
const isWorn = item => outfit.value[item.slot] === item.id
const isPreviewing = computed(() => preview.value && !isWorn(preview.value))
const itemAvailability = item => getItemAvailability(item, level.value, state.value.balance)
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
  draftPortrait.value = state.value.portrait === 'preset' ? state.value.portraitIndex : 5
  showModal({ kind: 'avatar-picker', title: 'Какой ты?' })
}

function movePortrait(event, index) {
  const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }
  if (!(event.key in steps)) return
  event.preventDefault()
  const next = (index + steps[event.key] + 9) % 9
  draftPortrait.value = next
  event.currentTarget.parentElement.querySelectorAll('[role="radio"]')[next]?.focus()
}

function saveProfileAvatar() {
  update(next => {
    next.portraitIndex = draftPortrait.value
    next.portrait = draftPortrait.value === 5 ? 'character' : 'preset'
  })
  closeModal()
  announce('Аватар профиля обновлён')
}

async function showModal(content) {
  modal.value = content
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
}

function closeModal() {
  dialog.value?.close()
}

function resetAvatarPurchases() {
  const refunded = resetPurchases()
  preview.value = null
  announce(refunded ? `Покупки сброшены. Возвращено ${coins(refunded)}` : 'Покупок для возврата нет')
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


const context = { kit, resetAvatarPurchases, refundablePurchases, refundAmount, state, outfit, form, profileName, stageLevel, character, displayOutfit, fittingVersions, avatarInteraction, isPreviewing, greetAvatar, selectStage, unlockedLevel: level, levels, stage, chickVariants, selectChickVariant, wardrobe, selectWardrobe, selectedSlot, selectSlot, slots, merchandise, activeSlot, preview, owns, isWorn, itemAvailability, money, coins, toggleWear, buy, showFitting }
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

              <Avatar v-if="state.portrait === 'character'" :kit="kit" :level="form" :outfit="outfit" :variant="state.variant"/>
              <ProfilePortrait v-else-if="state.portrait === 'preset'" :index="state.portraitIndex"/><span v-else>АС</span>
            </div>
            <button class="portrait-edit" type="button" aria-label="Выбрать аватар" @click="showAvatarSettings"><Icon name="pen" :size="19"/></button>
          </div>
          <strong>{{ profileName }}</strong>
          <p>Ученик</p>
          <nav class="design-switch" aria-label="Вариант страницы персонажа">
            <span>Вариант дизайна</span>
            <a v-for="option in designOptions" :key="option.id" :href="option.id === 'plume' ? '?' : `?design=${option.id}`" :aria-current="kit === option.id ? 'page' : undefined" @click.prevent="emit('switch-kit', option.id)">{{ option.name }}</a>
          </nav>
        </aside>

        <div class="profile-body">
          <ProfileNavigation/>
          <div class="gamification" aria-labelledby="gamification-title">
            <div class="intro mb-5 flex items-start justify-between gap-3">
              <div>
                <h1 id="gamification-title">Мой персонаж</h1>
                <p>Проходите обучение, открывайте новые облики и собирайте награды.</p>
              </div>
              <button class="balance" type="button" aria-label="Баланс и история кодкоинов" @click="showModal({ kind: 'history', title: 'История кодкоинов' })">
                <Icon name="coin" :size="20"/><strong>{{ money(state.balance) }}</strong><span>{{ coinForms[plural.select(state.balance)] }}</span>
              </button>
            </div>

            <div class="dashboard">
              <AvatarStage :context="context"/>
              <Wardrobe :context="context"/>
            </div>

            <Learning/>

          </div>
        </div>
      </div>
    </main>

    <dialog ref="dialog" class="modal" :class="{ 'avatar-picker-modal': modal?.kind === 'avatar-picker' }" aria-labelledby="dialog-title" @close="!dialog.open && (modal = null)" @click.self="closeModal">
      <div v-if="modal" class="modal-content">
        <div class="modal-top"><h2 id="dialog-title">{{ modal.title }}</h2><button type="button" class="icon-button" aria-label="Закрыть окно" autofocus @click="closeModal"><Icon name="close"/></button></div>

        <template v-if="modal.kind === 'avatar-picker'">
          <p class="avatar-picker-description">Выберите изображение для профиля.</p>
          <div class="avatar-picker-grid" role="radiogroup" aria-label="Изображения профиля">
            <button v-for="index in 9" :key="index" class="avatar-picker-option" type="button" role="radio" :tabindex="draftPortrait === index - 1 ? 0 : -1" :aria-label="index === 6 ? 'Игровой персонаж' : `Аватар ${index}`" :aria-checked="draftPortrait === index - 1" @click="draftPortrait = index - 1" @keydown="movePortrait($event, index - 1)">
              <span class="avatar-picker-portrait"><Avatar v-if="index === 6" :kit="kit" :level="form" :outfit="outfit" thumbnail/><ProfilePortrait v-else :index="index - 1"/></span>
              <span v-if="draftPortrait === index - 1" class="avatar-picker-check"><Icon name="check" :size="15"/></span>
            </button>
          </div>
          <div class="avatar-picker-actions"><button class="primary" type="button" @click="saveProfileAvatar">Сохранить</button></div>
        </template>

        <template v-else-if="modal.kind === 'history'">
          <p class="history-balance"><Icon name="coin" :size="23"/><strong>{{ coins(state.balance) }}</strong> на балансе</p>
          <p v-if="!state.history.length">Здесь появятся покупки и возвраты.</p>
          <ol v-else class="history-list">
            <li v-for="entry in state.history" :key="entry.id"><div><strong>{{ entry.title }}</strong><small>{{ dateFormat.format(entry.date) }}</small></div><span :class="{ debit: entry.points < 0 }">{{ entry.points > 0 ? '+' : '−' }}{{ coins(Math.abs(entry.points)) }}</span></li>
          </ol>
        </template>



      </div>
    </dialog>
    <div class="toast-region" role="status" aria-live="polite"><Transition name="toast"><span v-if="notice" class="toast"><Icon name="check" :size="19"/> {{ notice }}</span></Transition></div>
  </div>
</template>

<style scoped>
.avatar-picker-modal { width: min(740px, calc(100% - 24px)); }
.avatar-picker-modal .modal-content { padding: 24px 30px; }
.avatar-picker-modal .modal-top { position: relative; justify-content: center; margin-bottom: 8px; }
.avatar-picker-modal .modal-top .icon-button { position: absolute; right: 0; top: 0; width: 40px; height: 40px; }
.avatar-picker-description { text-align: center; }
.avatar-picker-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px 28px; max-width: 680px; margin: 22px auto 12px; }
.avatar-picker-option { position: relative; min-width: 0; padding: 4px; border: 0; border-radius: 50%; background: transparent; }
.avatar-picker-portrait { display: grid; place-items: center; width: 100%; aspect-ratio: 1; overflow: hidden; border: 3px solid transparent; border-radius: 50%; transition: border-color .2s, transform .2s; }
.avatar-picker-option:hover .avatar-picker-portrait { transform: translateY(-3px); }
.avatar-picker-option[aria-checked='true'] .avatar-picker-portrait { border-color: var(--accent); }
.avatar-picker-portrait :deep(.avatar-svg) { width: 100%; }
.avatar-picker-check { position: absolute; right: 8%; bottom: 8%; display: grid; place-items: center; width: 27px; height: 27px; border: 2px solid #fff; border-radius: 50%; background: var(--accent); color: #fff; }
.avatar-picker-actions { display: flex; justify-content: center; margin-top: 16px; }
.avatar-picker-actions button { min-height: 44px; min-width: 130px; }
@media (max-width: 520px) { .avatar-picker-modal .modal-content { padding: 20px 14px; } .avatar-picker-grid { gap: 8px; margin-top: 18px; } .avatar-picker-option { padding: 2px; } .avatar-picker-check { width: 23px; height: 23px; } }
@media (prefers-reduced-motion: reduce) { .avatar-picker-portrait { transition: none; } }
</style>