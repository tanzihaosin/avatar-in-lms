<script setup>
import { Avatar, SceneDecor, characters } from '../../../entities/avatar'
import { Icon } from '../../../shared/ui/icon'
const { context } = defineProps({ context: { type: Object, required: true } })
const { state, stageLevel, character, displayOutfit, fittingVersions, demoLevel, avatarInteraction, isPreviewing, greetAvatar, level, nextLevel, money, levelProgress, xpRemaining, selectDemoLevel, levels, stage, chickVariants, selectChickVariant } = context
</script>

<template>
              <section class="avatar-card min-w-0 rounded-[22px] border border-solid border-[var(--line)] bg-white shadow-[0_3px_12px_#22214d06]" aria-label="Облик персонажа">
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
</template>
