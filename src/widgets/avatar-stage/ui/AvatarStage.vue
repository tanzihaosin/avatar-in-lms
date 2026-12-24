<script setup>
import { ref } from 'vue'
import { Avatar } from '../../../entities/avatar'
import { Icon } from '../../../shared/ui/icon'
const { context } = defineProps({ context: { type: Object, required: true } })
const { kit, state, resetAvatarPurchases, refundablePurchases, refundAmount, coins, stageLevel, character, displayOutfit, isPreviewing, selectStage, unlockedLevel, levels, stage } = context
const resetDialog = ref(null)
function confirmReset() {
  resetDialog.value.close()
  resetAvatarPurchases()
}
</script>

<template>
  <section class="avatar-card min-w-0 rounded-[22px] border border-solid border-[var(--line)] bg-white shadow-[0_3px_12px_#22214d06]" aria-label="Облик персонажа">
    <div id="character-stage" class="stage" :data-level="stageLevel" :data-character="character">
      <span class="stage-level"><Icon name="sparkle" :size="15"/> Этап {{ stageLevel }}</span>
      <div class="character-art" role="img" :aria-label="`Аватар: ${stage.name}`"><Avatar :kit="kit" :level="stageLevel" :outfit="displayOutfit"/></div>
      <div v-if="isPreviewing" class="stage-preview"><Icon name="eye" :size="15"/> Примерка</div>
    </div>
    <div class="growth-choice">
      <h2>Ваш персонаж растёт вместе с вами</h2><p class="growth-demo-notice">Демонстрация: все облики и вещи по модулям открыты.</p>
      <p class="growth-hint">Проходите модули и промежуточные аттестации, открывайте новые облики и получайте кодкоины за задания.</p>
      <div class="growth-choices" role="radiogroup" aria-label="Выберите облик персонажа">
        <div v-for="(entry, index) in levels" :key="entry.name" class="growth-option">
          <button type="button" role="radio" :disabled="index + 1 > unlockedLevel" :aria-checked="stageLevel === index + 1" :tabindex="stageLevel === index + 1 ? 0 : -1" :aria-label="`${entry.name}. ${!state.learningStatus && index === 0 ? 'Базовый облик, статус обучения пока недоступен' : index + 1 > unlockedLevel ? entry.requirement : entry.status}`" @click="selectStage(index + 1)" @keydown.right.prevent="selectStage(Math.min(unlockedLevel, stageLevel + 1)); $event.currentTarget.parentElement.nextElementSibling?.querySelector('button:not(:disabled)')?.focus()" @keydown.left.prevent="selectStage(Math.max(1, stageLevel - 1)); $event.currentTarget.parentElement.previousElementSibling?.querySelector('button:not(:disabled)')?.focus()">
            <Avatar :kit="kit" :level="index + 1" thumbnail/>
            <span v-if="index + 1 > unlockedLevel" class="growth-lock"><Icon name="lock" :size="14"/></span>
          </button>
          <span class="growth-option-condition">{{ index === 4 ? 'ИТИСИ' : `${index + 1} модуль` }}</span>
        </div>
      </div>
      <div class="growth-description" aria-live="polite"><strong>{{ stage.name }}</strong><span>{{ state.learningStatus ? stage.status : 'Статус обучения пока недоступен' }}</span></div>
      <details v-if="unlockedLevel < levels.length" class="growth-requirements"><summary><span>Как открыть другие облики?</span><Icon class="growth-chevron" name="chevron" :size="18"/></summary><ul><li v-for="(entry, index) in levels.slice(unlockedLevel)" :key="entry.name"><strong>Этап {{ unlockedLevel + index + 1 }} · {{ entry.name }}</strong><span>{{ entry.requirement }}.</span></li></ul></details>
      <div v-if="!state.learningStatus" class="growth-next"><Icon name="sparkle" :size="16"/><div><strong>Новые облики ждут вас</strong><p>Статус обучения пока недоступен. Посмотрите свои модули в учебном кабинете.</p><a href="https://edu.mipt.ru/member/profile/meroprijatija/active/">К моему обучению →</a></div></div>
      <div v-else-if="unlockedLevel < levels.length" class="growth-next"><Icon name="sparkle" :size="16"/><div><strong>Откройте следующий облик</strong><p>{{ levels[unlockedLevel].requirement }}.</p><a href="https://edu.mipt.ru/member/profile/meroprijatija/active/">К моему обучению →</a></div></div>
      <p v-else class="growth-next"><Icon name="sparkle" :size="16"/><span><strong>Поздравляем!</strong> Вы открыли все облики персонажа.</span></p>
    </div>
    <div v-if="refundablePurchases.length" class="avatar-reset"><button class="text-button" type="button" @click="resetDialog.showModal()">Сбросить покупки и вернуть кодкоины</button></div>
    <dialog ref="resetDialog" class="modal" aria-labelledby="reset-title" @click.self="resetDialog.close()">
      <div class="modal-content"><div class="modal-top"><h2 id="reset-title">Сбросить покупки?</h2><button class="icon-button" type="button" aria-label="Закрыть окно" @click="resetDialog.close()"><Icon name="close"/></button></div>
        <p>Из коллекции будут удалены купленные вещи: {{ refundablePurchases.length }}. На баланс вернётся {{ coins(refundAmount) }}. Прогресс обучения сохранится.</p>
        <div class="reset-actions"><button type="button" class="secondary" @click="resetDialog.close()">Отмена</button><button type="button" class="primary" @click="confirmReset">Сбросить и вернуть {{ coins(refundAmount) }}</button></div>
      </div>
    </dialog>
  </section>
</template>
