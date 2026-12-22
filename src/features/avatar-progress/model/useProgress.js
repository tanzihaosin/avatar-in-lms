import { computed, ref } from 'vue'
import { defaultCharacter, levels, chickVariants, defaultChickVariant } from '../../../entities/avatar'
import { items } from '../../../entities/item'
import { localProgressStorage } from '../api/localProgressStorage'

const startingBalance = items.reduce((total, item) => total + (item.price ?? 0), 0)
const newWardrobe = new Set(['sun-hat', 'sailor-collar', 'leaf-pin'])
const freshState = () => ({
  version: 4,
  xp: 0,
  balance: startingBalance,
  portrait: 'character',
  baseForm: false,
  variant: defaultChickVariant,
  collection: ['ribbon'],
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
      if (!Object.hasOwn(chickVariants, initial.variant)) initial.variant = defaultChickVariant
      if (saved.version !== 2 && saved.version !== 3 && saved.version !== 4) {
        const previous = outfits?.[character] ?? outfits?.[defaultCharacter] ?? {}
        initial.balance += startingBalance
        initial.outfit = Object.fromEntries(items
          .filter(item => initial.collection.includes(item.id) && Object.values(previous).includes(item.id))
          .map(item => [item.slot, item.id]))
      }
      if (saved.version !== 3 && saved.version !== 4) {
        const retired = new Set(initial.collection.filter(id => !items.some(item => item.id === id)))
        const refunds = initial.history.filter(entry => entry.type === 'purchase' && retired.has(entry.id))
        initial.balance -= refunds.reduce((total, entry) => total + entry.points, 0)
        initial.history.unshift(...refunds.map(entry => ({
          id: `refund-${entry.id}`, title: `Возврат · ${entry.title}`, type: 'refund', points: -entry.points, date: Date.now(),
        })))
        initial.collection = initial.collection.filter(id => !retired.has(id))
        initial.outfit = Object.fromEntries(Object.entries(initial.outfit).filter(([, id]) => !retired.has(id)))
      }
      if (saved.version !== 4) {
        initial.version = 4
        if (saved.version === 2 || saved.version === 3) {
          initial.balance += items.filter(item => newWardrobe.has(item.id)).reduce((total, item) => total + item.price, 0)
        }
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

  return { state, level, update, purchase, equip }
}
