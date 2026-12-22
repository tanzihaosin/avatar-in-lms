<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import Accessory from './Accessory.vue'
import Avatar from './Avatar.vue'
import Icon from './Icon.vue'
import SceneDecor from './SceneDecor.vue'
import { characters, defaultCharacter, items, levels, slots } from './catalog'
import { chickVariants } from './chickVariants'
import { useProgress } from './progress'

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
const accountMenu = ref(null)
const mobileMenu = ref(null)
const profileTabs = [
  { id: 'details', label: 'Мои данные', href: 'https://edu.mipt.ru/member/profile/' },
  { id: 'achievements', label: 'Достижения', href: 'https://edu.mipt.ru/member/profile/achievements/' },
  { id: 'certificates', label: 'Сертификаты', href: 'https://edu.mipt.ru/member/profile/certificates/' },
  { id: 'qr', label: 'QR-код', href: 'https://edu.mipt.ru/member/profile/qr-code/' },
  { id: 'services', label: 'Сервисы', href: 'https://edu.mipt.ru/member/profile/services/' },
  { id: 'security', label: 'Безопасность', href: 'https://edu.mipt.ru/member/profile/bezopasnost/' },
  { id: 'gamification', label: 'Геймификация' },
]
const profileName = 'Алекс Соколов'
const notice = ref('')
let noticeTimeout

function closeMenusOutside(event) {
  for (const menu of [accountMenu.value, mobileMenu.value]) {
    if (menu?.open && !menu.contains(event.target)) menu.open = false
  }
}

function closeMenusOnEscape(event) {
  if (event.key !== 'Escape') return
  for (const menu of [accountMenu.value, mobileMenu.value]) {
    if (!menu?.open) continue
    const hadFocus = menu.contains(document.activeElement)
    menu.open = false
    if (hadFocus) menu.querySelector('summary')?.focus()
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', closeMenusOutside)
  document.addEventListener('keydown', closeMenusOnEscape)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', closeMenusOutside)
  document.removeEventListener('keydown', closeMenusOnEscape)
})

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
  clearTimeout(noticeTimeout)
  notice.value = message
  noticeTimeout = setTimeout(() => { notice.value = '' }, 4200)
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
  showModal({ kind: 'settings', title: 'Настройки аватара' })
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

</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-inner">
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
              <SceneDecor v-if="state.portrait === 'character'" :outfit="outfit"/>
              <Avatar v-if="state.portrait === 'character'" :level="form" :outfit="outfit" :variant="state.variant"/>
              <span v-else>АС</span>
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
            <button class="portrait-edit" type="button" aria-label="Настройки аватара" @click="showAvatarSettings"><Icon name="pen" :size="19"/></button>
          </div>
          <strong>{{ profileName }}</strong>
          <p>Ученик</p>
        </aside>

        <div class="profile-body">
          <nav class="profile-tabs" aria-label="Разделы профиля">
            <template v-for="tab in profileTabs" :key="tab.id">
              <a v-if="tab.href" :href="tab.href">{{ tab.label }}</a>
              <span v-else aria-current="page">{{ tab.label }}</span>
            </template>
          </nav>
          <div class="gamification" aria-labelledby="gamification-title">
            <div class="intro">
              <div>
                <h1 id="gamification-title">Геймификация</h1>
                <p>Развивайте аватара и покупайте вещи за кодкоины.</p>
              </div>
              <button class="balance" type="button" aria-label="Баланс и история кодкоинов" @click="showModal({ kind: 'history', title: 'История кодкоинов' })">
                <Icon name="coin" :size="20"/><strong>{{ money(state.balance) }}</strong><span>{{ coinForms[plural.select(state.balance)] }}</span>
              </button>
            </div>

            <div class="dashboard">
              <section class="avatar-card panel" aria-label="Облик персонажа">
                <div id="character-stage" class="stage" :data-level="stageLevel" :data-character="character">
                  <SceneDecor :outfit="displayOutfit" :fitting-versions="fittingVersions" animate-outfit/>
                  <span class="stage-level"><Icon name="sparkle" :size="15"/> {{ demoLevel !== null ? 'Демо · ' : '' }}Уровень {{ stageLevel }}</span>
                  <button class="character-art" type="button" :aria-label="`Поприветствовать аватара: ${characters[character]}, уровень ${stageLevel}`" @click="greetAvatar">
                    <Avatar :level="stageLevel" :outfit="displayOutfit" :variant="state.variant" :fitting-versions="fittingVersions" :interaction="avatarInteraction" animate-outfit/>
                    <span class="avatar-action-label">Нажмите на меня ✨</span>
                  </button>
                  <div v-if="isPreviewing" class="stage-preview"><Icon name="eye" :size="15"/> Примерка</div>
                </div>
                <div class="character-switch" role="group" aria-label="Персонаж">
                  <button v-for="(label, value) in characters" :key="value" type="button" :aria-pressed="character === value" :disabled="character !== value" :title="character !== value ? 'Временно недоступен' : undefined">
                    <Icon v-if="character !== value" name="lock" :size="12"/>
                    <span v-else class="character-dot" :class="value"></span>{{ label }}
                  </button>
                </div>

                <div class="progress-area">
                  <div class="progress-heading"><div><span class="progress-level">Учебный прогресс</span><strong>Уровень {{ level }}</strong></div><span>{{ money(state.xp) }}<template v-if="nextLevel"> / {{ nextLevel.xp }}</template> XP</span></div>
                  <div class="progress-track" role="progressbar" aria-label="Прогресс до следующего уровня" :aria-valuenow="Math.round(levelProgress)" aria-valuemin="0" aria-valuemax="100">
                    <span :style="{ width: levelProgress + '%' }"></span>
                  </div>
                  <div class="progress-footer"><p>{{ nextLevel ? `До следующего уровня ещё ${xpRemaining} XP` : 'Максимальный уровень' }}</p></div>
                  <p class="progress-hint">С ростом учебного опыта меняется облик вашего персонажа.</p>
                </div>

                <details class="growth-demo" @toggle="!$event.target.open && demoLevel !== null && selectDemoLevel(null)">
                  <summary>Посмотреть стадии роста</summary>
                  <div class="growth-heading">
                    <h2>Демонстрация роста</h2>
                    <button v-if="demoLevel !== null" class="text-button" type="button" @click="selectDemoLevel(null)">К моему облику</button>
                  </div>
                  <p class="growth-hint">Выберите уровень для просмотра. Ваш прогресс при этом не изменится.</p>
                  <div class="growth-levels" role="group" aria-label="Уровень для демонстрации">
                    <button v-for="(entry, index) in levels" :key="entry.xp" type="button" :aria-label="`Уровень ${index + 1}: ${entry.name}`" :aria-pressed="stageLevel === index + 1" @click="selectDemoLevel(index + 1)">{{ index + 1 }}</button>
                  </div>
                  <div class="growth-description" aria-live="polite"><strong>{{ stage.name }}</strong><span>{{ stage.status }}</span></div>
                </details>
                <div class="variant-section">
                  <fieldset class="chick-variants">
                    <legend>Вариант птенца</legend>
                    <div class="chick-variant-grid">
                      <button v-for="(design, variant) in chickVariants" :key="variant" type="button" :aria-pressed="state.variant === variant" @click="selectChickVariant(variant)">
                        <span class="chick-variant-art" :style="{ backgroundColor: design.backdrop }">
                          <Avatar :variant="variant" :level="stageLevel" thumbnail/>
                        </span>
                        <span>{{ design.name }}</span>
                      </button>
                    </div>
                  </fieldset>
                </div>
              </section>

              <section class="wardrobe panel" id="wardrobe" aria-labelledby="wardrobe-title">
                <div class="section-title">
                  <span class="heading-icon"><Icon name="gift" :size="20"/></span>
                  <div><h2 id="wardrobe-title">Гардероб</h2><p>Примерьте вещи и соберите свой образ.</p></div>
                </div>
                <div class="wardrobe-tabs" role="group" aria-label="Разделы гардероба">
                  <button type="button" :aria-pressed="wardrobe === 'shop'" @click="selectWardrobe('shop')">Магазин</button>
                  <button type="button" :aria-pressed="wardrobe === 'owned'" @click="selectWardrobe('owned')">Мои вещи <span>{{ state.collection.length }}</span></button>
                </div>
                <div class="slot-picker" role="group" aria-label="Слоты кастомизации">
                  <button v-for="slot in slots" :key="slot.id" type="button" :aria-pressed="selectedSlot === slot.id" @click="selectSlot(slot.id)">
                    <Icon :name="slot.icon" :size="16"/>{{ slot.name }}
                    <Icon v-if="outfit[slot.id]" class="slot-equipped" name="check" :size="13"/>
                  </button>
                </div>
                <p v-if="!merchandise.length" class="wardrobe-empty">В слоте «{{ activeSlot.name }}» пока нет вещей.</p>
                <div v-else class="item-grid">
                  <button v-for="item in merchandise" :key="item.id" class="item-card" type="button" :aria-pressed="preview?.id === item.id" @click="preview = preview?.id === item.id ? null : item">
                    <span class="item-art" :class="item.shade">
                      <svg viewBox="0 0 100 100" aria-hidden="true"><Accessory :item="item.id"/></svg>
                      <span v-if="owns(item.id)" class="item-marker owned" title="В коллекции"><Icon name="check" :size="13"/></span>
                    </span>
                    <strong>{{ item.name }}</strong>
                    <span v-if="isWorn(item)" class="item-price equipped">Надето</span>
                    <span v-else-if="owns(item.id)" class="item-price">В коллекции</span>
                    <span v-else class="item-price"><Icon name="coin" :size="16"/>{{ money(item.price) }}</span>
                  </button>
                </div>
                <div v-if="preview" class="preview-actions">
                  <div class="preview-avatar" aria-hidden="true"><SceneDecor :outfit="displayOutfit"/><Avatar :level="stageLevel" :outfit="displayOutfit" :variant="state.variant"/></div>
                  <div class="preview-content">
                  <div class="preview-title"><strong>{{ preview.name }}</strong><button type="button" class="icon-button" aria-label="Закрыть примерку" @click="preview = null"><Icon name="close" :size="18"/></button></div>
                  <div class="preview-controls">
                    <button v-if="owns(preview.id)" type="button" class="primary small" @click="toggleWear(preview)">{{ isWorn(preview) ? 'Снять' : 'Надеть' }}</button>
                    <template v-else-if="shortage(preview)">
                      <span>Не хватает {{ coins(shortage(preview)) }}</span>
                    </template>
                    <button v-else type="button" class="primary small" @click="buy(preview)">Купить и надеть за {{ coins(preview.price) }}</button>
                  </div>
                  <button class="text-button mobile-preview-link" type="button" @click="showFitting"><Icon name="eye" :size="16"/> Посмотреть образ</button>
                  </div>
                </div>
                <p v-else-if="merchandise.length" class="wardrobe-note"><Icon name="eye" :size="17"/> Выберите вещь, чтобы примерить её.</p>
              </section>
            </div>

          </div>
        </div>
      </div>
    </main>

    <dialog ref="dialog" class="modal" aria-labelledby="dialog-title" @close="!dialog.open && (modal = null)" @click.self="closeModal">
      <div v-if="modal" class="modal-content">
        <div class="modal-top"><h2 id="dialog-title">{{ modal.title }}</h2><button type="button" class="icon-button" aria-label="Закрыть окно" autofocus @click="closeModal"><Icon name="close"/></button></div>

        <template v-if="modal.kind === 'history'">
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
