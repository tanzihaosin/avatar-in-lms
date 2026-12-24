import { computed, ref } from 'vue'
import { defaultChickVariant } from '../../../entities/avatar'
import { getCatalog, getItemAvailability } from '../../../entities/item'

const startingBalance = 10000
const freshState = kit => ({
  balance: startingBalance,
  portrait: 'character',
  portraitIndex: 5,
  selectedStage: 1,
  // DEMO ONLY: replace with verified LMS admission and ITISI results during integration.
  learningStatus: { module2: true, module3: true, module4: true, itisiSuccess: true },
  variant: defaultChickVariant,
  collection: kit === 'avatarkit' ? ['sun', 'glasses'] : kit === 'soft' ? ['peach'] : [],

  outfit: kit === 'avatarkit' ? { background: 'sun', face: 'glasses' } : kit === 'soft' ? { background: 'peach' } : {},
  history: [],
})

export function useProgress(kit = 'plume') {
  const { items } = getCatalog(kit)
  const state = ref(freshState(kit))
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

  function purchase(id) {
    const item = items.find(entry => entry.id === id)
    if (item?.price == null || state.value.collection.includes(id) || !getItemAvailability(item, level.value, state.value.balance).available) return false

    update(next => {
      next.balance -= item.price
      next.collection.push(id)
      next.outfit[item.slot] = id
      next.history.unshift({ id, title: item.name, type: 'purchase', points: -item.price, date: Date.now() })
    })
    return true
  }

  const refundablePurchases = computed(() => {
    const aliases = { 'classic-crown': 'crown', 'neck-medal': 'medal' }
    return state.value.collection.flatMap(id => {
      const entry = state.value.history.find(record =>
        record.type === 'purchase' && (aliases[record.id] ?? record.id) === id && record.points < 0)
      return entry ? [{ id, entry }] : []
    })
  })
  const refundAmount = computed(() => refundablePurchases.value.reduce((sum, { entry }) => sum - entry.points, 0))

  function resetPurchases() {
    const purchases = refundablePurchases.value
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

  return { state, level, selectedStage, selectStage, update, purchase, equip, resetPurchases, refundablePurchases, refundAmount }
}
