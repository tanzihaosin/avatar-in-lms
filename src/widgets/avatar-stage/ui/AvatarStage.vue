<script setup>
import { Avatar } from '../../../entities/avatar'
import { Icon } from '../../../shared/ui/icon'
const { context } = defineProps({ context: { type: Object, required: true } })
const { resetAvatarPurchases, state, stageLevel, character, displayOutfit, isPreviewing, selectStage, unlockedLevel, levels, stage } = context
</script>

<template>
  <section class="avatar-card min-w-0 rounded-[22px] border border-solid border-[var(--line)] bg-white shadow-[0_3px_12px_#22214d06]" aria-label="Облик персонажа">
    <div id="character-stage" class="stage" :data-level="stageLevel" :data-character="character">
      <span class="stage-level"><Icon name="sparkle" :size="15"/> Этап {{ stageLevel }}</span>
      <div class="character-art" role="img" :aria-label="`Аватар: ${stage.name}`"><Avatar :level="stageLevel" :outfit="displayOutfit"/></div>
      <div v-if="isPreviewing" class="stage-preview"><Icon name="eye" :size="15"/> Примерка</div>
    </div>
    <div class="growth-choice">
      <h2>Рост персонажа</h2>
      <p class="growth-hint">Ваш персонаж растёт вместе с вами. Проходите модули и промежуточную аттестацию, чтобы открывать новые облики.</p>
      <div class="growth-choices" role="group" aria-label="Выберите доступный облик персонажа">
        <div v-for="(entry, index) in levels" :key="entry.name" class="growth-option">
          <button type="button" :disabled="index + 1 > unlockedLevel" :aria-label="`${entry.name}. ${index + 1 > unlockedLevel ? entry.requirement : entry.status}`" :aria-pressed="stageLevel === index + 1" :title="index + 1 > unlockedLevel ? entry.requirement : entry.status" @click="selectStage(index + 1)">
            <Avatar :level="index + 1" thumbnail/>
            <span v-if="index + 1 > unlockedLevel" class="growth-lock"><Icon name="lock" :size="14"/></span>
          </button>
          <span>{{ index + 1 }}</span>
        </div>
      </div>
      <div class="growth-description" aria-live="polite"><strong>{{ stage.name }}</strong><span>{{ stage.status }}</span></div>
      <p v-if="unlockedLevel < levels.length" class="growth-next"><Icon name="sparkle" :size="16"/><span><strong>Следующий облик ждёт вас!</strong> {{ levels[unlockedLevel].requirement }}.</span></p>
      <p v-else class="growth-next"><Icon name="sparkle" :size="16"/><span><strong>Поздравляем!</strong> Вы открыли все облики персонажа.</span></p>
    </div>
    <div class="avatar-reset"><button class="text-button" type="button" :disabled="!state.collection.length" @click="resetAvatarPurchases">Сбросить покупки и вернуть кодкоины</button></div>
  </section>
</template>
