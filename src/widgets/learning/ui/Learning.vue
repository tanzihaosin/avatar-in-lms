<script setup>
import { computed, ref } from 'vue'
import { Icon } from '../../../shared/ui/icon'

const props = defineProps({ completed: { type: Array, default: () => [] } })
const emit = defineEmits(['complete'])
const types = {
  video: { name: 'Видео', icon: 'play', points: 20, button: 'Смотреть' },
  test: { name: 'Тест', icon: 'clipboard', points: 40, button: 'Пройти' },
  assignment: { name: 'Задание', icon: 'pen', points: 30, button: 'Решить' },
}
const modules = [
  { name: 'Основы алгоритмов', topics: ['Что такое алгоритм?', 'Порядок команд'], question: 'Что такое алгоритм?', answers: ['Набор случайных действий', 'Последовательность действий для решения задачи', 'Название языка программирования'], correct: 1, practice: { question: 'Что нужно сделать первым, чтобы включить компьютер?', answers: ['Открыть браузер', 'Нажать кнопку питания', 'Ввести пароль в систему'], correct: 1 } },
  { name: 'Условия', topics: ['Истина и ложь', 'Ветвление'], question: 'Когда выполняется ветка «иначе»?', answers: ['Когда условие ложно', 'Всегда', 'Когда условие истинно'], correct: 0, practice: { question: 'Лампа включается, если темно. Что произойдёт при дневном свете?', answers: ['Лампа останется выключенной', 'Лампа включится', 'Лампа начнёт мигать'], correct: 0 } },
  { name: 'Циклы', topics: ['Зачем нужны циклы?', 'Условие выхода'], question: 'Когда удобно использовать цикл?', answers: ['Когда действие всегда выполняется один раз', 'Когда программа завершилась', 'Когда действие нужно повторить'], correct: 2, practice: { question: 'Робот повторяет команду «шаг» 4 раза. Сколько шагов он сделает?', answers: ['Один', 'Три', 'Четыре'], correct: 2 } },
  { name: 'Функции', topics: ['Из чего состоит функция?', 'Параметры и результат'], question: 'Зачем вызывать функцию повторно?', answers: ['Чтобы снова выполнить тот же блок действий', 'Чтобы стереть программу', 'Чтобы удалить параметры'], correct: 0, practice: { question: 'Функция удваивает переданное число. Что она вернёт для числа 5?', answers: ['5', '10', '25'], correct: 1 } },
].map((module, id) => ({ ...module, id, activities: [
  { type: 'video', title: module.topics[0] },
  { type: 'test', title: 'Проверка знаний' },
  { type: 'video', title: module.topics[1] },
  { type: 'assignment', title: 'Практическое задание' },
].map((activity, index) => ({ ...activity, id: `${id}-${index}` })) }))
const selected = ref(0)
const module = computed(() => modules[selected.value])
const active = ref(null)
const answer = ref(null)
const feedback = ref('')
const dialog = ref(null)
const completedInModule = computed(() => module.value.activities.filter(item => props.completed.includes(item.id)).length)
const question = computed(() => active.value?.type === 'test' ? module.value : module.value.practice)
const lessonPath = id => `${import.meta.env.BASE_URL}lessons/${id}.webm`
function openActivity(activity) {
  active.value = activity
  answer.value = null
  feedback.value = ''
  dialog.value.showModal()
}
function finish() {
  if (!props.completed.includes(active.value.id)) emit('complete', active.value, module.value, types[active.value.type].points)
}
function checkAnswer() {
  if (answer.value !== question.value.correct) { feedback.value = 'Пока неверно. Попробуйте ещё раз.'; return }
  const alreadyCompleted = props.completed.includes(active.value.id)
  finish()
  feedback.value = alreadyCompleted ? 'Задание уже зачтено.' : 'Отличная работа! Кодкоины уже на вашем балансе.'
}
function checkVideo(event) {
  const video = event.currentTarget
  if (!Number.isFinite(video.duration) || !video.duration) return
  let watched = 0
  for (let i = 0; i < video.played.length; i++) watched += video.played.end(i) - video.played.start(i)
  if (watched >= video.duration * .9) finish()
}
</script>

<template>
  <section id="learning" class="learning" aria-labelledby="learning-title">
    <div class="learning-heading">
      <div class="section-title"><span class="heading-icon mint"><Icon name="coin" :size="22"/></span><div><h2 id="learning-title">Учитесь и получайте кодкоины</h2><p>Смотрите уроки, проверяйте знания и собирайте награды для своего персонажа.</p></div></div>
      <label class="module-select"><span class="sr-only">Модуль курса</span><select v-model.number="selected"><option v-for="entry in modules" :key="entry.id" :value="entry.id">{{ entry.name }}</option></select></label>
    </div>
    <div class="learning-progress"><div><strong>{{ module.name }}</strong><span>{{ completedInModule === module.activities.length ? 'Все задания выполнены' : 'Выполнено заданий: ' + completedInModule + ' из ' + module.activities.length }}</span></div><span class="progress-count">{{ completedInModule }} / {{ module.activities.length }}</span><div class="progress-track" role="progressbar" :aria-valuenow="completedInModule" :aria-valuemax="module.activities.length" aria-valuemin="0" aria-label="Выполнение заданий модуля"><span :style="{ width: `${completedInModule / module.activities.length * 100}%` }"></span></div></div>
    <div class="activity-grid">
      <article v-for="activity in module.activities" :key="activity.id" class="activity-card">
        <div class="activity-type"><span class="activity-icon"><Icon :name="types[activity.type].icon" :size="17"/></span>{{ types[activity.type].name }}</div>
        <h3>{{ activity.title }}</h3>
        <div class="activity-footer"><span class="reward"><Icon name="coin" :size="17"/> +{{ types[activity.type].points }}</span><button type="button" class="text-button" @click="openActivity(activity)">{{ completed.includes(activity.id) ? 'Зачтено' : types[activity.type].button }} <Icon :name="completed.includes(activity.id) ? 'check' : 'arrow'" :size="15"/></button></div>
      </article>
    </div>
    <div class="module-bonus"><span class="bonus-icon"><Icon name="gift" :size="20"/></span><span><strong>{{ completedInModule === module.activities.length ? 'Бонус получен!' : 'Ещё больше наград' }}</strong><small>{{ completedInModule === module.activities.length ? 'Вы выполнили все задания модуля.' : 'Выполните все задания модуля и получите дополнительные кодкоины.' }}</small></span><span class="bonus-amount"><Icon name="coin" :size="18"/> +80</span></div>
    <dialog ref="dialog" class="modal" aria-labelledby="activity-dialog-title" @close="active = null" @click.self="dialog.close()">
      <div v-if="active" class="modal-content">
        <div class="modal-top"><h2 id="activity-dialog-title">{{ active.title }}</h2><button type="button" class="icon-button" aria-label="Закрыть окно" @click="dialog.close()"><Icon name="close"/></button></div>
        <template v-if="active.type === 'video'">
          <p>{{ completed.includes(active.id) ? 'Просмотр зачтён.' : 'Посмотрите не менее 90% урока и получите 20 кодкоинов.' }}</p>
          <video :src="lessonPath(active.id)" controls playsinline preload="metadata" @timeupdate="checkVideo" @ended="checkVideo"/>
        </template>
        <form v-else @submit.prevent="checkAnswer">
          <fieldset><legend>{{ question.question }}</legend><label v-for="(option, index) in question.answers" :key="option"><input v-model="answer" type="radio" name="answer" :value="index"> {{ option }}</label></fieldset>
          <p v-if="feedback" role="status" class="activity-feedback">{{ feedback }}</p>
          <p v-else-if="completed.includes(active.id)" class="activity-feedback">Награда уже начислена.</p>
          <button type="submit" class="primary" :disabled="answer === null">Проверить ответ</button>
        </form>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.learning { margin-top: 20px; padding: 20px; border: 1px solid var(--line); border-radius: 22px; background: white; box-shadow: 0 3px 12px #22214d06; }
.learning-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.module-select select { max-width: 100%; padding: 9px 30px 9px 10px; border: 1px solid var(--line); border-radius: 9px; background: #faf9fd; color: inherit; font-size: 12px; font-weight: 700; }
.learning-progress { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin-top: 20px; padding: 13px 15px; border: 1px solid #ede8f8; border-radius: 12px; background: #faf9fd; }
.learning-progress > div:first-child { display: grid; gap: 3px; font-size: 13px; }
.learning-progress > div:first-child span { color: var(--muted); font-size: 11px; }
.progress-count { color: var(--accent); font-size: 12px; font-weight: 800; }
.progress-track { grid-column: 1 / -1; height: 6px; overflow: hidden; border-radius: 99px; background: #e9e5f3; }
.progress-track span { display: block; height: 100%; border-radius: inherit; background: var(--accent); transition: width .25s; }
.activity-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 18px; }
.activity-card { display: flex; flex-direction: column; min-height: 145px; padding: 13px; border: 1px solid var(--line); border-radius: 12px; }
.activity-type { display: flex; align-items: center; gap: 7px; color: var(--muted); font-size: 11px; font-weight: 800; }
.activity-icon { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; color: var(--accent); background: #f0eaff; }
.activity-card h3 { margin: 10px 0; font-size: 13px; line-height: 1.35; }
.activity-footer { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-top: auto; }
.activity-footer button { display: inline-flex; align-items: center; gap: 2px; font-size: 11px; }
.reward { display: inline-flex; align-items: center; gap: 4px; color: #926111; font-size: 12px; font-weight: 800; }
.module-bonus { display: flex; align-items: center; gap: 8px; margin-top: 14px; padding: 11px 13px; border-radius: 10px; background: #f5f1ff; color: #59457e; font-size: 12px; }
.bonus-icon { display: grid; flex: none; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #e8dfff; color: var(--accent); }
.module-bonus > span:nth-child(2) { display: grid; gap: 2px; }
.module-bonus small { color: #716486; font-size: 11px; line-height: 1.4; }
.bonus-amount { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; color: #926111; font-weight: 800; white-space: nowrap; }
video { display: block; width: 100%; margin-top: 15px; border-radius: 10px; }
.activity-feedback { margin: 10px 0; }
@media (max-width: 900px) { .activity-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .learning-heading { align-items: stretch; flex-direction: column; } .module-select select { width: 100%; } .activity-grid { gap: 8px; } .activity-card { padding: 10px; } }
@media (prefers-reduced-motion: reduce) { .progress-track span { transition: none; } }
</style>
