import { computed, ref } from 'vue'
import { defaultCharacter, levels, chickVariants, defaultChickVariant } from '../../../entities/avatar'
import { items } from '../../../entities/item'
import { localProgressStorage } from '../api/localProgressStorage'

const startingBalance = items.reduce((total, item) => total + (item.price ?? 0), 0)
const freshState = () => ({
  version: 5,
  xp: 0,
  balance: startingBalance,
  portrait: 'character',
  baseForm: false,
  variant: defaultChickVariant,
  collection: [],
  completed: [],
  outfit: {},
  history: [],
})

export function useProgress(storage = localProgressStorage) {
  const initial = freshState()
  try {
    const saved = storage.load()
    if (saved) {
      const { outfits, character, ...progress } = saved
      Object.assign(initial, progress)
      if (!Array.isArray(initial.completed)) initial.completed = []
      if (saved.version !== 5) {
        const aliases = { 'classic-crown': 'crown', 'neck-medal': 'medal' }
        const valid = new Set(items.map(item => item.id))
        const retired = new Set(initial.collection.filter(id => !valid.has(aliases[id] ?? id)))
        const refunds = initial.history.filter(entry => entry.type === 'purchase' && retired.has(entry.id))
        initial.balance -= refunds.reduce((sum, entry) => sum + entry.points, 0)
        initial.history.unshift(...refunds.map(entry => ({ id: `refund-${entry.id}`, title: `Возврат · ${entry.title}`, type: 'refund', points: -entry.points, date: Date.now() })))
        initial.collection = [...new Set(initial.collection.map(id => aliases[id] ?? id).filter(id => valid.has(id)))]
        const previousOutfit = saved.outfit ?? outfits?.[character] ?? outfits?.[defaultCharacter] ?? {}
        initial.outfit = Object.fromEntries(Object.entries(previousOutfit).map(([slot, id]) => [slot, aliases[id] ?? id]).filter(([slot, id]) => items.some(item => item.id === id && item.slot === slot)))
        initial.variant = defaultChickVariant
        initial.version = 5
        storage.save(initial)
      }
    }
  } catch {
    // A fresh session still works when storage is unavailable.
  }
  const state = ref(initial)
  const level = computed(() => levels.findLastIndex(entry => entry.xp <= state.value.xp) + 1)

  function update(change) {
    const next = JSON.parse(JSON.stringify(state.value))
    change(next)
    try {
      storage.save(next)
    } catch {
      // Keep the current session usable when storage is unavailable.
    }
    state.value = next
  }

  function complete(activity, courseModule, points) {
    if (state.value.completed.includes(activity.id)) return false
    update(next => {
      next.completed.push(activity.id)
      next.xp += points
      next.balance += points
      next.history.unshift({ id: activity.id, title: activity.title, type: activity.type, points, date: Date.now() })
      if (courseModule.activities.every(entry => next.completed.includes(entry.id))) {
        next.xp += 80
        next.balance += 80
        next.history.unshift({ id: `module-${courseModule.id}`, title: `Бонус · ${courseModule.name}`, type: 'module', points: 80, date: Date.now() })
      }
    })
    return true
  }
  function purchase(id) {
    const item = items.find(entry => entry.id === id)
    if (item?.price == null || state.value.collection.includes(id) || state.value.balance < item.price) return false

    update(next => {
      next.balance -= item.price
      next.collection.push(id)
      next.outfit[item.slot] = id
      next.history.unshift({ id, title: item.name, type: 'purchase', points: -item.price, date: Date.now() })
    })
    return true
  }

  function equip(item) {
    if (!state.value.collection.includes(item.id)) return
    update(next => {
      const slots = next.outfit
      if (slots[item.slot] === item.id) delete slots[item.slot]
      else slots[item.slot] = item.id
    })
  }

  return { state, level, update, complete, purchase, equip }
}
