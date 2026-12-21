import { computed, ref } from 'vue'
import { activityTypes, characters, items, levels } from './catalog'

const key = 'student-avatar:v1'
const freshState = () => ({
  xp: 0,
  balance: 0,
  character: 'owl',
  portrait: 'character',
  baseForm: false,
  collection: ['ribbon'],
  outfits: Object.fromEntries(Object.keys(characters).map(character => [character, {}])),
  completed: [],
  history: [],
})

export function useProgress() {
  const initial = freshState()
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved) Object.assign(initial, saved, { outfits: { ...initial.outfits, ...saved.outfits } })
  } catch {
    // A fresh session still works when storage is unavailable.
  }
  for (const outfit of Object.values(initial.outfits)) {
    if (outfit.head === 'headphones') {
      outfit.accessory ??= outfit.head
      delete outfit.head
    }
  }
  const state = ref(initial)
  const level = computed(() => levels.findLastIndex(entry => entry.xp <= state.value.xp) + 1)

  function update(change) {
    const next = JSON.parse(JSON.stringify(state.value))
    change(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // Keep the current session usable when storage is unavailable.
    }
    state.value = next
  }

  function credit(next, id, title, type) {
    const { points } = activityTypes[type]
    next.xp += points
    next.balance += points
    next.history.unshift({ id, title, type, points, date: Date.now() })
  }

  function complete(activity, module) {
    if (state.value.completed.includes(activity.id)) return
    update(next => {
      next.completed.push(activity.id)
      credit(next, activity.id, activity.title, activity.type)
      if (module.activities.every(entry => next.completed.includes(entry.id))) {
        credit(next, `module-${module.id}`, module.name, 'module')
      }
    })
  }

  function purchase(id) {
    const item = items.find(entry => entry.id === id)
    if (item?.price == null || state.value.collection.includes(id) || level.value < item.level || state.value.balance < item.price) return false

    update(next => {
      next.balance -= item.price
      next.collection.push(id)
      next.history.unshift({ id, title: item.name, type: 'purchase', points: -item.price, date: Date.now() })
    })
    return true
  }

  function equip(item) {
    if (!state.value.collection.includes(item.id)) return
    update(next => {
      const slots = next.outfits[next.character]
      if (slots[item.slot] === item.id) delete slots[item.slot]
      else slots[item.slot] = item.id
    })
  }

  return { state, level, update, complete, purchase, equip }
}
