<script setup>
import { ref } from 'vue'
import { Icon } from '../../../shared/ui/icon'
const moduleNumber = ref(1)
const attendance = ref('online')
</script>

<template>
  <section id="learning" class="learning" aria-labelledby="learning-title">
    <div class="section-title"><span class="heading-icon mint"><Icon name="coin" :size="22"/></span><div><h2 id="learning-title">Знания приносят награды</h2><p>Учитесь и получайте кодкоины для своего персонажа.</p></div></div>
    <div class="learning-next"><span class="reward-icon"><Icon name="book" :size="19"/></span><div><strong>Продолжайте обучение</strong><p>За занятия, задачи и аттестации предусмотрены награды. Доступные задания и суммы появятся после загрузки данных курса.</p><a href="https://edu.mipt.ru/member/profile/meroprijatija/active/">К моему обучению <Icon name="arrow" :size="16"/></a></div></div>
    <details class="reward-details"><summary><span>Как начисляются кодкоины?</span><Icon class="reward-chevron" name="chevron" :size="18"/></summary>
      <div class="rewards-heading"><div><h3>Награды за обучение</h3><p>Выберите модуль и формат занятий, чтобы посмотреть условия.</p></div><label class="module-select"><span>Модуль</span><select v-model.number="moduleNumber"><option v-for="number in 4" :key="number" :value="number">Модуль {{ number }}</option></select></label></div>
      <fieldset class="format-picker"><legend>Формат занятий</legend><label><input v-model="attendance" type="radio" value="online" name="attendance-format"> Онлайн</label><label><input v-model="attendance" type="radio" value="in-person" name="attendance-format"> Очно</label></fieldset>
      <div class="reward-grid">
        <article class="reward-card"><div class="reward-card-heading"><span class="reward-icon"><Icon name="book" :size="18"/></span><div><span class="reward-kicker">Модуль {{ moduleNumber }}</span><h4>{{ attendance === 'online' ? 'Просмотр занятий' : 'Посещение занятий' }}</h4></div></div>
          <template v-if="attendance === 'online'"><p>Кодкоины начисляются за просмотр занятий онлайн или в записи.</p></template>
          <template v-else><p>Награда за посещения распределяется поровну между занятиями модуля.</p></template>
          <p>За дополнительные занятия предусмотрена половина соответствующего начисления. Общая награда за занятия ограничена.</p>
        </article>
        <article class="reward-card"><div class="reward-card-heading"><span class="reward-icon"><Icon name="pen" :size="18"/></span><div><span class="reward-kicker">Модуль {{ moduleNumber }}</span><h4>Решение задач</h4></div></div><p>За обязательные и необязательные задачи предусмотрены отдельные награды. Каждая распределяется поровну между задачами своей категории и имеет общий лимит.</p></article>
        <article class="reward-card"><div class="reward-card-heading"><span class="reward-icon"><Icon name="clipboard" :size="18"/></span><div><span class="reward-kicker">Модуль {{ moduleNumber }}</span><h4>Промежуточная аттестация {{ moduleNumber }}</h4></div></div><p>Размер награды зависит от прохождения и срока. За успешное прохождение до первого дедлайна предусмотрена полная награда; за прохождение по базовому условию — треть полной награды.</p></article>
      </div>
      <div class="final-rewards"><h3>Награды за завершение обучения</h3><div class="reward-grid final-grid">
        <article class="reward-card"><div class="reward-card-heading"><span class="reward-icon"><Icon name="medal" :size="18"/></span><h4>Итоговая аттестация</h4></div><p>За успешное прохождение до первого дедлайна предусмотрена полная награда; за прохождение по базовому условию — треть полной награды.</p></article>
        <article class="reward-card"><div class="reward-card-heading"><span class="reward-icon"><Icon name="sparkle" :size="18"/></span><h4>ИТИСИ</h4></div><p>Кодкоины начисляются за успешное прохождение ИТИСИ.</p></article>
      </div></div>
      <p class="reward-note">Размеры наград и условия начисления уточняются для вашего курса.</p>
    </details>
  </section>
</template>

<style scoped>
.learning { margin-top: 20px; padding: 20px; border: 1px solid var(--line); border-radius: 22px; background: #fff; box-shadow: 0 3px 12px #22214d06; }
.learning-next { display: flex; align-items: flex-start; gap: 12px; margin-top: 18px; padding: 16px; border-radius: 12px; background: #f5f1ff; color: #36304e; font-size: 14px; }
.learning-next p { margin-top: 4px; color: #5e5570; font-size: 13px; line-height: 1.5; }
.learning-next a { display: inline-flex; align-items: center; gap: 5px; min-height: 40px; color: var(--accent-dark); font-size: 13px; font-weight: 800; }
.reward-details { margin-top: 12px; }
.reward-details summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; color: var(--accent-dark); font-size: 13px; font-weight: 800; list-style: none; cursor: pointer; }
.reward-details summary::-webkit-details-marker { display: none; }
.reward-chevron { transform: rotate(90deg); transition: transform .2s; }
.reward-details[open] .reward-chevron { transform: rotate(-90deg); }
.rewards-heading { display: flex; justify-content: space-between; align-items: end; gap: 16px; margin-top: 10px; }
h3 { color: #302a48; font-size: 16px; font-weight: 800; }
.rewards-heading p { margin-top: 4px; color: var(--muted); font-size: 13px; line-height: 1.45; }
.module-select { display: grid; gap: 4px; min-width: 150px; color: var(--muted); font-size: 12px; font-weight: 750; }
.module-select select { width: 100%; min-height: 42px; padding: 8px 12px; border: 1px solid #dfd8ef; border-radius: 9px; background: #faf9fd; color: #302a48; font-weight: 750; }
.format-picker { display: flex; flex-wrap: wrap; gap: 6px; margin: 16px 0; padding: 0; border: 0; }
.format-picker legend { margin-bottom: 5px; padding: 0; color: #514965; font-size: 12px; }
.format-picker label { display: flex; align-items: center; gap: 7px; min-height: 40px; padding: 8px 12px; border: 1px solid #e5dff2; border-radius: 9px; background: #faf9fd; font-size: 13px; font-weight: 700; }
.format-picker label:has(input:checked) { border-color: #ad98ed; background: #f0ebff; color: var(--accent-dark); }
.reward-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.reward-card { padding: 15px; border: 1px solid var(--line); border-radius: 12px; background: #fff; }
.reward-card-heading { display: flex; align-items: center; gap: 9px; margin-bottom: 11px; }
.reward-icon { display: grid; flex: none; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #e9e1ff; color: var(--accent); }
.reward-kicker { color: var(--muted); font-size: 11px; font-weight: 800; }
h4 { margin: 0; color: #302a48; font-size: 14px; line-height: 1.3; }
.reward-card p { margin: 0; color: #554f67; font-size: 13px; line-height: 1.5; }
.reward-card p + p { margin-top: 8px; }
.final-rewards { margin-top: 20px; }
.final-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 10px; }
.reward-note { margin-top: 15px; color: var(--muted); font-size: 12px; line-height: 1.45; }
@media (max-width: 800px) { .reward-grid { grid-template-columns: 1fr; } }
@media (max-width: 520px) { .learning { padding: 16px; } .rewards-heading { align-items: stretch; flex-direction: column; } .module-select { width: 100%; } }
@media (prefers-reduced-motion: reduce) { .reward-chevron { transition: none; } }
</style>
