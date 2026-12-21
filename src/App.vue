<script setup>
import { computed, nextTick, ref } from 'vue'
import Accessory from './Accessory.vue'
import Avatar from './Avatar.vue'
import Icon from './Icon.vue'
import SceneDecor from './SceneDecor.vue'
import { activityTypes, characters, items, levels, modules, realPrizes, slots } from './catalog'
import { useProgress } from './progress'

const { state, level, update, complete, purchase, equip } = useProgress()
const wardrobe = ref('shop')
const selectedSlot = ref('head')
const preview = ref(null)
const demoLevel = ref(null)
const dialog = ref(null)
const modal = ref(null)
const selectedModule = ref(0)
const profileTabs = [
  { id: 'details', label: 'Мои данные' },
  { id: 'achievements', label: 'Достижения', empty: 'Учебные достижения пока не добавлены.' },
  { id: 'certificates', label: 'Сертификаты', empty: 'Выданных сертификатов пока нет.' },
  { id: 'qr', label: 'QR-код', empty: 'QR-код доступен в подключённом профиле LMS.' },
  { id: 'services', label: 'Сервисы', empty: 'Подключённых сервисов пока нет.' },
  { id: 'security', label: 'Безопасность', empty: 'Настройки безопасности доступны в подключённом профиле LMS.' },
  { id: 'gamification', label: 'Геймификация' },
]
const profileName = 'Алекс Соколов'
const activeTab = ref('gamification')
const page = ref('profile')
const currentTab = computed(() => profileTabs.find(tab => tab.id === activeTab.value))
const answer = ref(null)
const feedback = ref('')
const notice = ref('')
const videoCoverage = new Map()
let noticeTimeout

const character = computed(() => state.value.character)
const outfit = computed(() => state.value.outfits[character.value])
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
  if (wardrobe.value === 'achievements') return Boolean(item.achievement)
  if (item.slot !== selectedSlot.value) return false
  return wardrobe.value === 'owned' ? owns(item.id) : item.price != null
}))
const activeSlot = computed(() => slots.find(slot => slot.id === selectedSlot.value))
const module = computed(() => modules[selectedModule.value])
const completedInModule = computed(() => module.value.activities.filter(activity => isComplete(activity.id)).length)

const owns = id => state.value.collection.includes(id)
const isComplete = id => state.value.completed.includes(id)
const isWorn = item => outfit.value[item.slot] === item.id
const lockedReason = item => {
  if (owns(item.id)) return ''
  if (item.achievement) return item.achievement
  return level.value < item.level ? `Доступно с уровня ${item.level}` : ''
}
const shortage = item => Math.max(0, item.price - state.value.balance)
const money = amount => new Intl.NumberFormat('ru-RU').format(amount)
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' })
const pointForms = { one: 'балл', few: 'балла', many: 'баллов', other: 'баллов' }
const plural = new Intl.PluralRules('ru')
const mediaPath = activity => import.meta.env.BASE_URL + 'lessons/' + activity.id + '.webm'

function announce(message) {
  clearTimeout(noticeTimeout)
  notice.value = message
  noticeTimeout = setTimeout(() => { notice.value = '' }, 4200)
}

function selectCharacter(value) {
  preview.value = null
  if (value !== character.value) update(next => { next.character = value })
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

function openProfile(tab = activeTab.value) {
  page.value = 'profile'
  activeTab.value = tab
}

async function scrollToGameSection(section) {
  openProfile('gamification')
  await nextTick()
  document.getElementById(section)?.scrollIntoView({ block: 'start' })
}

function showAvatarSettings() {
  showModal({ kind: 'settings', title: 'Настройки аватара' })
}

async function showModal(content) {
  answer.value = null
  feedback.value = ''
  modal.value = content
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
}

function closeModal() {
  dialog.value?.close()
}

function buy(item) {
  if (!purchase(item.id)) return
  closeModal()
  selectedSlot.value = item.slot
  wardrobe.value = 'owned'
  announce(`«${item.name}» теперь в ваших вещах`)
}

function toggleWear(item) {
  const wasWorn = isWorn(item)
  equip(item)
  preview.value = null
  announce(wasWorn ? 'Вещь снята' : `«${item.name}» надета`)
}

function finishActivity(activity, courseModule) {
  if (isComplete(activity.id)) return false
  const previous = level.value
  const previousXp = state.value.xp
  complete(activity, courseModule)
  const reward = state.value.xp - previousXp
  announce(`+${reward} опыта и +${reward} баллов`)
  if (level.value > previous) {
    showModal({ kind: 'level', title: `Уровень ${level.value} открыт!`, previous, next: level.value })
    return true
  }
  return false
}

function onVideoTime(event) {
  const content = modal.value
  const video = event.currentTarget
  if (content?.kind !== 'video' || content.activity.id !== video.dataset.activityId) return

  const { activity, module: courseModule } = content
  if (isComplete(activity.id) || !Number.isFinite(video.duration) || video.duration <= 0) return
  const ranges = videoCoverage.get(activity.id) ?? []
  for (let index = 0; index < video.played.length; index++) {
    ranges.push([video.played.start(index), video.played.end(index)])
  }
  const merged = []
  ranges.sort(([start], [otherStart]) => start - otherStart)
  for (const [start, end] of ranges) {
    const last = merged.at(-1)
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else merged.push([start, end])
  }
  videoCoverage.set(activity.id, merged)
  const viewed = merged.reduce((sum, [start, end]) => sum + end - start, 0)
  if (viewed >= video.duration * .9) finishActivity(activity, courseModule)
}

function checkAnswer(content) {
  if (answer.value === null) return
  const correct = content.activity.type === 'test' ? content.module.correct : content.module.practice.correct
  if (answer.value !== correct) {
    feedback.value = 'Пока неверно. Попробуйте ещё раз.'
    return
  }
  if (!finishActivity(content.activity, content.module)) closeModal()
}

function activityDialog(activity) {
  showModal({ kind: activity.type, title: activity.title, activity, module: module.value })
}

function wardrobeFromDialog() {
  closeModal()
  selectWardrobe('shop')
  scrollToGameSection('wardrobe')
}
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <button class="brand" type="button" @click="openProfile('gamification')">
          <span class="brand-emblem"><Icon name="book" :size="21"/></span>Учебный кабинет
        </button>
        <nav class="header-nav" aria-label="Учебный кабинет">
          <button type="button" @click="scrollToGameSection('learning')">Моё обучение</button>
          <button type="button" :aria-current="page === 'events' ? 'page' : undefined" @click="page = 'events'">Мероприятия</button>
        </nav>
        <button class="header-profile" type="button" aria-label="Открыть профиль" @click="openProfile()">
          <span class="profile-image" aria-hidden="true">
            <SceneDecor v-if="state.portrait === 'character'" :outfit="outfit"/>
            <Avatar v-if="state.portrait === 'character'" :character="character" :level="form" :outfit="outfit"/>
            <span v-else>АС</span>
          </span>
          <strong>{{ profileName }}</strong>
        </button>
      </div>
    </header>

    <main class="content">
      <nav class="breadcrumbs" aria-label="Путь к странице">
        <button type="button" @click="openProfile('gamification')">Главная</button><span aria-hidden="true">/</span>
        <strong aria-current="page">{{ page === 'profile' ? 'Профиль' : 'Мероприятия' }}</strong>
      </nav>
      <section v-if="page === 'events'" class="profile-placeholder">
        <h1>Мероприятия</h1>
        <p>Запланированных мероприятий пока нет.</p>
      </section>
      <div v-else class="profile-layout">
        <aside class="profile-summary" aria-label="Профиль ученика">
          <div class="profile-portrait">
            <div class="profile-image" aria-hidden="true">
              <SceneDecor v-if="state.portrait === 'character'" :outfit="outfit"/>
              <Avatar v-if="state.portrait === 'character'" :character="character" :level="form" :outfit="outfit"/>
              <span v-else>АС</span>
            </div>
            <button class="portrait-edit" type="button" aria-label="Настройки аватара" @click="showAvatarSettings"><Icon name="pen" :size="19"/></button>
          </div>
          <strong>{{ profileName }}</strong>
          <p>Ученик</p>
        </aside>

        <div class="profile-body">
          <nav class="profile-tabs" aria-label="Разделы профиля">
            <button v-for="tab in profileTabs" :key="tab.id" type="button" :aria-current="activeTab === tab.id ? 'page' : undefined" @click="openProfile(tab.id)">{{ tab.label }}</button>
          </nav>
          <section v-if="activeTab !== 'gamification'" class="profile-placeholder">
            <h1>{{ currentTab.label }}</h1>
            <dl v-if="activeTab === 'details'" class="profile-details">
              <div><dt>Имя</dt><dd>Алекс</dd></div>
              <div><dt>Фамилия</dt><dd>Соколов</dd></div>
            </dl>
            <p v-else>{{ currentTab.empty }}</p>
          </section>

          <div v-else class="gamification" aria-labelledby="gamification-title">
            <div class="intro">
              <div>
                <h1 id="gamification-title">Геймификация</h1>
                <p>Развивайте аватара и открывайте вещи за учебные баллы.</p>
              </div>
              <button class="balance" type="button" aria-label="Баланс и история баллов" @click="showModal({ kind: 'history', title: 'История баллов' })">
                <Icon name="coin" :size="20"/><strong>{{ money(state.balance) }}</strong><span>{{ pointForms[plural.select(state.balance)] }}</span>
              </button>
            </div>

            <div class="dashboard">
              <section class="avatar-card panel" aria-label="Облик персонажа">
                <div id="character-stage" class="stage" :data-level="stageLevel" :data-character="character">
                  <SceneDecor :outfit="displayOutfit"/>
                  <div class="orbit orbit-outer"></div>
                  <div class="orbit orbit-inner"></div>
                  <div class="orbit orbit-dashed"></div>
                  <span class="stage-level"><Icon name="sparkle" :size="15"/> {{ demoLevel ? 'Демо · ' : '' }}Уровень {{ stageLevel }}</span>
                  <Icon class="star star-one" name="sparkle" :size="37"/>
                  <Icon class="star star-two" name="sparkle" :size="24"/>
                  <Icon class="star star-three" name="sparkle" :size="17"/>
                  <Icon class="star star-four" name="sparkle" :size="23"/>
                  <span class="stage-dot dot-one"></span><span class="stage-dot dot-two"></span><span class="stage-dot dot-three"></span>
                  <div class="character-art" role="img" :aria-label="`${characters[character]}, облик уровня ${stageLevel}${preview ? ', примерка: ' + preview.name : ''}`">
                    <Transition name="character" mode="out-in">
                      <Avatar :key="character" :character="character" :level="stageLevel" :outfit="displayOutfit"/>
                    </Transition>
                  </div>
                  <div v-if="preview" class="stage-preview"><Icon name="eye" :size="15"/> Примерка</div>
                </div>
                <div class="character-switch" role="group" aria-label="Персонаж">
                  <button v-for="(label, value) in characters" :key="value" type="button" :aria-pressed="character === value" @click="selectCharacter(value)">
                    <span class="character-dot" :class="value"></span>{{ label }}
                  </button>
                </div>

                <section class="growth-demo" aria-labelledby="growth-title">
                  <div class="growth-heading">
                    <h2 id="growth-title">Демонстрация роста</h2>
                    <button v-if="demoLevel" class="text-button" type="button" @click="demoLevel = null">К моему облику</button>
                  </div>
                  <div class="growth-levels" role="group" aria-label="Уровень для демонстрации">
                    <button v-for="(entry, index) in levels" :key="entry.xp" type="button" :aria-label="`Уровень ${index + 1}: ${entry.name}`" :aria-pressed="stageLevel === index + 1" @click="demoLevel = index + 1">{{ index + 1 }}</button>
                  </div>
                  <div class="growth-description" aria-live="polite"><strong>{{ stage.name }}</strong><span>{{ stage.status }}</span></div>
                </section>

                <div class="progress-area">
                  <div class="progress-heading"><div><span class="progress-level">Учебный прогресс</span><strong>Уровень {{ level }}</strong></div><span>{{ money(state.xp) }}<template v-if="nextLevel"> / {{ nextLevel.xp }}</template> XP</span></div>
                  <div class="progress-track" role="progressbar" aria-label="Прогресс до следующего уровня" :aria-valuenow="Math.round(levelProgress)">
                    <span :style="{ width: levelProgress + '%' }"></span>
                  </div>
                  <div class="progress-footer">
                    <p>{{ nextLevel ? `До следующего уровня ещё ${xpRemaining} XP` : 'Максимальный уровень' }}</p>
                  </div>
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
                  <button type="button" :aria-pressed="wardrobe === 'achievements'" @click="selectWardrobe('achievements')">Достижения</button>
                  <button type="button" :aria-pressed="wardrobe === 'prizes'" @click="selectWardrobe('prizes')">Призы</button>
                </div>
                <div v-if="wardrobe === 'shop' || wardrobe === 'owned'" class="slot-picker" role="group" aria-label="Слоты кастомизации">
                  <button v-for="slot in slots" :key="slot.id" type="button" :aria-pressed="selectedSlot === slot.id" @click="selectSlot(slot.id)">
                    <Icon :name="slot.icon" :size="16"/>{{ slot.name }}
                    <Icon v-if="outfit[slot.id]" class="slot-equipped" name="check" :size="13"/>
                  </button>
                </div>
                <ul v-if="wardrobe === 'prizes'" class="prize-list">
                  <li v-for="prize in realPrizes" :key="prize.name">
                    <span class="activity-icon"><Icon :name="prize.icon" :size="17"/></span>
                    <div><strong>{{ prize.name }}</strong><p>{{ prize.description }}</p></div>
                  </li>
                </ul>
                <p v-else-if="!merchandise.length" class="wardrobe-empty">В слоте «{{ activeSlot.name }}» пока нет вещей.</p>
                <div v-else class="item-grid" :class="{ 'achievement-grid': wardrobe === 'achievements' }">
                  <button v-for="item in merchandise" :key="item.id" class="item-card" type="button" :aria-pressed="preview?.id === item.id" @click="preview = preview?.id === item.id ? null : item">
                    <span class="item-art" :class="item.shade">
                      <svg viewBox="0 0 100 100" aria-hidden="true"><Accessory :item="item.id"/></svg>
                      <span v-if="lockedReason(item)" class="item-marker" :title="lockedReason(item)"><Icon name="lock" :size="13"/></span>
                      <span v-else-if="owns(item.id)" class="item-marker owned" title="В коллекции"><Icon name="check" :size="13"/></span>
                    </span>
                    <strong>{{ item.name }}</strong>
                    <span v-if="isWorn(item)" class="item-price equipped">Надето</span>
                    <span v-else-if="owns(item.id)" class="item-price">В коллекции</span>
                    <span v-else-if="item.achievement" class="item-price item-condition">{{ item.achievement }}</span>
                    <span v-else class="item-price"><Icon name="coin" :size="16"/>{{ money(item.price) }}</span>
                  </button>
                </div>
                <div v-if="preview" class="preview-actions">
                  <div class="preview-title"><strong>{{ preview.name }}</strong><button type="button" class="icon-button" aria-label="Закрыть примерку" @click="preview = null"><Icon name="close" :size="18"/></button></div>
                  <div class="preview-controls">
                    <span v-if="lockedReason(preview)"><Icon name="lock" :size="15"/> {{ lockedReason(preview) }}</span>
                    <template v-else-if="owns(preview.id)"><button type="button" class="primary small" @click="toggleWear(preview)">{{ isWorn(preview) ? 'Снять' : 'Надеть' }}</button></template>
                    <template v-else-if="shortage(preview)">
                      <span>Не хватает {{ money(shortage(preview)) }} б.</span>
                      <button type="button" class="text-button" @click="scrollToGameSection('learning')">К обучению <Icon name="arrow" :size="16"/></button>
                    </template>
                    <button v-else type="button" class="primary small" @click="showModal({ kind: 'purchase', title: 'Подтвердить покупку', item: preview })">Купить за {{ money(preview.price) }} б.</button>
                  </div>
                  <button class="text-button mobile-preview-link" type="button" @click="scrollToGameSection('character-stage')"><Icon name="eye" :size="16"/> Посмотреть образ</button>
                </div>
                <p v-else-if="wardrobe !== 'prizes' && merchandise.length" class="wardrobe-note"><Icon name="eye" :size="17"/> Выберите вещь, чтобы примерить её.</p>
              </section>
            </div>

            <section class="learning panel" id="learning" aria-labelledby="learning-title">
              <div class="learning-heading">
                <div class="section-title"><span class="heading-icon mint"><Icon name="book" :size="20"/></span><div><h2 id="learning-title">Заработать баллы</h2><p>Выполняйте задания демо-курса «Введение в программирование».</p></div></div>
                <label class="module-select"><span class="sr-only">Модуль курса</span><select v-model="selectedModule"><option v-for="entry in modules" :key="entry.id" :value="entry.id">{{ entry.name }}</option></select></label>
              </div>
              <div class="activity-grid">
                <article v-for="activity in module.activities" :key="activity.id" class="activity-card">
                  <div class="activity-type"><span :class="'activity-icon ' + activity.type"><Icon :name="activityTypes[activity.type].icon" :size="16"/></span>{{ activityTypes[activity.type].name }}</div>
                  <h3>{{ activity.title }}</h3>
                  <div class="activity-footer"><span class="reward"><Icon name="coin" :size="17"/> +{{ activityTypes[activity.type].points }}</span>
                    <button type="button" class="text-button" :class="{ done: isComplete(activity.id) }" @click="activityDialog(activity)">
                      {{ isComplete(activity.id) ? 'Зачтено' : activityTypes[activity.type].button }}<Icon :name="isComplete(activity.id) ? 'check' : 'arrow'" :size="15"/>
                    </button>
                  </div>
                </article>
              </div>
              <div class="module-bonus"><Icon name="gift" :size="17"/><span>Бонус за модуль <strong>+80 XP и +80 баллов</strong></span><span class="module-counter">{{ completedInModule }} / {{ module.activities.length }}</span></div>
            </section>
          </div>
        </div>
      </div>
    </main>

    <dialog ref="dialog" class="modal" :class="{ wide: modal?.kind === 'level' }" aria-labelledby="dialog-title" @close="!dialog.open && (modal = null)" @click.self="closeModal">
      <div v-if="modal" class="modal-content">
        <div class="modal-top"><h2 id="dialog-title">{{ modal.title }}</h2><button type="button" class="icon-button" aria-label="Закрыть окно" autofocus @click="closeModal"><Icon name="close"/></button></div>

        <template v-if="modal.kind === 'purchase'">
          <div class="purchase-item"><div class="item-art" :class="modal.item.shade"><svg viewBox="0 0 100 100" aria-hidden="true"><Accessory :item="modal.item.id"/></svg></div><div><strong>{{ modal.item.name }}</strong><p>Цена {{ money(modal.item.price) }} б. · Остаток {{ money(state.balance - modal.item.price) }} б.</p></div></div>
          <button class="primary" type="button" @click="buy(modal.item)">Подтвердить покупку</button>
        </template>

        <template v-else-if="modal.kind === 'history'">
          <p class="history-balance"><Icon name="coin" :size="23"/><strong>{{ money(state.balance) }} б.</strong> на балансе</p>
          <p v-if="!state.history.length">Здесь появятся начисления за задания и покупки.</p>
          <ol v-else class="history-list">
            <li v-for="entry in state.history" :key="entry.id"><div><strong>{{ entry.title }}</strong><small>{{ dateFormat.format(entry.date) }}</small></div><span :class="{ debit: entry.points < 0 }">{{ entry.points > 0 ? '+' : '−' }}{{ money(Math.abs(entry.points)) }} б.</span></li>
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

        <template v-else-if="modal.kind === 'level'">
          <p>Новый облик — {{ levels[modal.next - 1].name.toLowerCase() }}.</p>
          <div class="level-comparison">
            <div><Avatar :character="character" :level="modal.previous" :outfit="outfit"/><strong>Уровень {{ modal.previous }}</strong></div>
            <Icon name="arrow" :size="23"/>
            <div :data-level="modal.next"><Avatar :character="character" :level="modal.next" :outfit="outfit"/><strong>Уровень {{ modal.next }}</strong></div>
          </div>
          <div class="dialog-buttons"><button type="button" class="secondary" @click="demoLevel = null; update(next => { next.baseForm = true }); closeModal()">Оставить базовый</button><button type="button" class="primary" @click="demoLevel = null; update(next => { next.baseForm = false }); wardrobeFromDialog()">В гардероб</button></div>
        </template>

        <template v-else-if="modal.kind === 'video'">
          <p>{{ isComplete(modal.activity.id) ? 'Просмотр зачтён.' : 'Посмотрите 90% ролика, чтобы получить 20 XP и 20 баллов.' }}</p>
          <video :key="modal.activity.id" class="lesson-video" :data-activity-id="modal.activity.id" :src="mediaPath(modal.activity)" controls playsinline preload="metadata" @timeupdate="onVideoTime" @ended="onVideoTime"></video>
        </template>

        <form v-else @submit.prevent="checkAnswer(modal)">
          <fieldset>
            <legend>{{ modal.kind === 'test' ? modal.module.question : modal.module.practice.question }}</legend>
            <label v-for="(option, index) in (modal.kind === 'test' ? modal.module.answers : modal.module.practice.answers)" :key="option"><input v-model="answer" type="radio" name="answer" :value="index"> {{ option }}</label>
          </fieldset>
          <p v-if="feedback" role="alert" class="answer-feedback">{{ feedback }}</p>
          <button type="submit" class="primary" :disabled="answer === null">Проверить ответ</button>
          <p v-if="isComplete(modal.activity.id)" class="answer-feedback">Награда уже начислена.</p>
        </form>
      </div>
    </dialog>
    <div class="toast-region" role="status" aria-live="polite"><Transition name="toast"><span v-if="notice" class="toast"><Icon name="check" :size="19"/> {{ notice }}</span></Transition></div>
  </div>
</template>
