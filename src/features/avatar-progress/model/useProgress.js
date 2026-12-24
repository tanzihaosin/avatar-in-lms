import { computed, ref } from 'vue'
import { defaultChickVariant } from '../../../entities/avatar'
import { items } from '../../../entities/item'

const startingBalance = 10000
const freshState = () => ({
  balance: startingBalance,
  portrait: 'character',
  selectedStage: 1,
  learningStatus: { module2: false, module3: false, module4: false, itisiSuccess: false },
  variant: defaultChickVariant,
  collection: [],
  completed: [],
  outfit: {},
  history: [],
})

export function useProgress() {
  const state = ref(freshState())
  // These fields are reserved for LMS admission statuses; activity rewards do not grant access.
  const level = computed(() => {
    const status = state.value.learningStatus ?? {}
    if (status.itisiSuccess === true) return 5
    if (status.module4 === true) return 4
    if (status.module3 === true) return 3
    if (status.module2 === true) return 2
    return 1
  })
  const selectedStage = computed(() => {
    const selected = Number.isInteger(state.value.selectedStage) ? state.value.selectedStage : 1
    return Math.min(level.value, Math.max(1, selected))
  })

  function update(change) {
    const next = JSON.parse(JSON.stringify(state.value))
    change(next)
    state.value = next
  }

  function selectStage(stage) {
    if (!Number.isInteger(stage) || stage < 1 || stage > level.value) return false
    update(next => { next.selectedStage = stage })
    return true
  }

  function complete(activity, courseModule, points) {
    if (state.value.completed.includes(activity.id)) return false
    update(next => {
      next.completed.push(activity.id)
      next.balance += points
      next.history.unshift({ id: activity.id, title: activity.title, type: activity.type, points, date: Date.now() })
      if (courseModule.activities.every(entry => next.completed.includes(entry.id))) {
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

  function resetPurchases() {
    const aliases = { 'classic-crown': 'crown', 'neck-medal': 'medal' }
    const purchases = state.value.collection.flatMap(id => {
      const entry = state.value.history.find(record =>
        record.type === 'purchase' && (aliases[record.id] ?? record.id) === id && record.points < 0)
      return entry ? [{ id, entry }] : []
    })
    if (!purchases.length) return 0
    const refunded = purchases.reduce((sum, { entry }) => sum - entry.points, 0)
    update(next => {
      const removed = new Set(purchases.map(({ id }) => id))
      next.collection = next.collection.filter(id => !removed.has(id))
      next.outfit = Object.fromEntries(Object.entries(next.outfit).filter(([, id]) => !removed.has(id)))
      next.balance += refunded
      next.history.unshift(...purchases.map(({ id, entry }) => ({
        id: `refund-${id}`, title: `Возврат · ${entry.title}`, type: 'refund', points: -entry.points, date: Date.now(),
      })))
    })
    return refunded
  }
  function equip(item) {
    if (!state.value.collection.includes(item.id)) return
    update(next => {
      const slots = next.outfit
      if (slots[item.slot] === item.id) delete slots[item.slot]
      else slots[item.slot] = item.id
    })
  }

  return { state, level, selectedStage, selectStage, update, complete, purchase, equip, resetPurchases }
}
