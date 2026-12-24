<script setup>
import { Avatar, SceneDecor, variantGroups, characters } from '../../../entities/avatar'
import { Icon } from '../../../shared/ui/icon'
const { context } = defineProps({ context: { type: Object, required: true } })
const { state, stageLevel, character, displayOutfit, fittingVersions, demoLevel, avatarInteraction, isPreviewing, greetAvatar, selectDemoLevel, levels, stage, chickVariants, selectChickVariant } = context
</script>

<template>
              <section class="avatar-card min-w-0 rounded-[22px] border border-solid border-[var(--line)] bg-white shadow-[0_3px_12px_#22214d06]" aria-label="Облик персонажа">
                <div id="character-stage" class="stage" :data-level="stageLevel" :data-character="character">
                  <span class="stage-level"><Icon name="sparkle" :size="15"/> {{ demoLevel !== null ? 'Демо · ' : '' }}Уровень {{ stageLevel }}</span>
                  <div class="character-art" role="img" :aria-label="`Аватар, уровень ${stageLevel}`">
                    <Avatar :level="stageLevel" :outfit="displayOutfit" :variant="state.variant" :fitting-versions="fittingVersions" :interaction="avatarInteraction" animate-outfit/></div>
                  <div v-if="isPreviewing" class="stage-preview"><Icon name="eye" :size="15"/> Примерка</div>
                </div><details class="growth-demo" @toggle="!$event.target.open && demoLevel !== null && selectDemoLevel(null)">
                  <summary>Посмотреть стадии роста</summary>
                  <div class="growth-heading">
                    <h2>Демонстрация роста</h2>
                    <button v-if="demoLevel !== null" class="text-button" type="button" @click="selectDemoLevel(null)">К моему облику</button>
                  </div>
                  <p class="growth-hint">Стадия роста зависит от допуска к учебным модулям. Выберите уровень для просмотра — ваш сохранённый облик при этом не изменится.</p>
                  <div class="growth-levels" role="group" aria-label="Уровень для демонстрации">
                    <button v-for="(entry, index) in levels" :key="entry.xp" type="button" :aria-label="`Уровень ${index + 1}: ${entry.name}`" :aria-pressed="stageLevel === index + 1" @click="selectDemoLevel(index + 1)">{{ index + 1 }}</button>
                  </div>
                  <div class="growth-description" aria-live="polite"><strong>{{ stage.name }}</strong><span>{{ stage.status }}</span></div>
                </details>
              </section>
</template>
