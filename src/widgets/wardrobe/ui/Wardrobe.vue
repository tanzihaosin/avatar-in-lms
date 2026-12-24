<script setup>
import { Avatar, SceneDecor, Accessory } from '../../../entities/avatar'
import { Icon } from '../../../shared/ui/icon'
const assetBase = import.meta.env.BASE_URL
const { context } = defineProps({ context: { type: Object, required: true } })
const { kit, state, outfit, stageLevel, displayOutfit, wardrobe, selectWardrobe, selectedSlot, selectSlot, slots, merchandise, activeSlot, preview, owns, isWorn, itemAvailability, money, coins, toggleWear, buy, showFitting } = context
</script>

<template>
              <section class="wardrobe min-w-0 rounded-[22px] border border-solid border-[var(--line)] bg-white shadow-[0_3px_12px_#22214d06]" id="wardrobe" aria-labelledby="wardrobe-title">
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
                      <img v-if="kit === 'plume'" :src="`${assetBase}plume/thumbnails/${item.id}.svg`" alt=""><Avatar v-else class="item-studio-preview" :kit="kit" :level="stageLevel" :outfit="{ [item.slot]: item.id }" thumbnail/>
                      <span v-if="owns(item.id)" class="item-marker owned" title="В коллекции"><Icon name="check" :size="13"/></span><span v-else-if="!itemAvailability(item).available" class="item-marker locked" title="Условия покупки"><Icon name="lock" :size="13"/></span>
                    </span>
                    <strong>{{ item.name }}</strong>
                    <span v-if="isWorn(item)" class="item-price equipped">Надето</span>
                    <span v-else-if="owns(item.id)" class="item-price">В коллекции</span>
                    <span v-else class="item-price"><Icon name="coin" :size="16"/>{{ money(item.price) }}</span><span v-if="!owns(item.id) && !itemAvailability(item).available" class="item-requirements"><span v-for="reason in itemAvailability(item).reasons" :key="reason.type">{{ reason.text }}</span></span>
                  </button>
                </div>
                <div v-if="preview" class="preview-actions">
                  <div class="preview-avatar" aria-hidden="true"><Avatar :kit="kit" :level="stageLevel" :outfit="displayOutfit" :variant="state.variant"/></div>
                  <div class="preview-content">
                  <div class="preview-title"><strong>{{ preview.name }}</strong><button type="button" class="icon-button" aria-label="Закрыть примерку" @click="preview = null"><Icon name="close" :size="18"/></button></div>
                  <div class="preview-controls">
                    <button v-if="owns(preview.id)" type="button" class="primary small" @click="toggleWear(preview)">{{ isWorn(preview) ? 'Снять' : 'Надеть' }}</button>
                    <div v-else-if="!itemAvailability(preview).available" class="preview-locked">
                      <span v-for="reason in itemAvailability(preview).reasons" :key="reason.type">{{ reason.text }}</span>
                      <button type="button" class="primary small" disabled>Купить за {{ coins(preview.price) }}</button>
                    </div>
                    <button v-else type="button" class="primary small" @click="buy(preview)">Купить и надеть за {{ coins(preview.price) }}</button>
                  </div>
                  <button class="text-button mobile-preview-link" type="button" @click="showFitting"><Icon name="eye" :size="16"/> Посмотреть образ</button>
                  </div>
                </div>
                <p v-else-if="merchandise.length" class="wardrobe-note"><Icon name="eye" :size="17"/> Выберите вещь, чтобы примерить её.</p>
              </section>
</template>
