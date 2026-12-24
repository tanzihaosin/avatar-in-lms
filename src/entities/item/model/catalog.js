export const slots = [
  { id: 'head', name: 'Головной убор', icon: 'hat' },
  { id: 'neck', name: 'Шея', icon: 'bow' },
  { id: 'back', name: 'Плащ', icon: 'cape' },
  { id: 'frame', name: 'Рамка', icon: 'frame' },
]
export const items = [
  { id: 'crown', name: 'Корона', slot: 'head', shade: 'gold', price: 3200 },
  { id: 'cap', name: 'Академическая шапочка', slot: 'head', shade: 'lilac', price: 1900 },
  { id: 'bow', name: 'Галстук-бабочка', slot: 'neck', shade: 'peach', price: 700 },
  { id: 'medal', name: 'Медаль', slot: 'neck', shade: 'gold', price: 1600, minStage: 2 },
  { id: 'cape', name: 'Плащ героя', slot: 'back', shade: 'peach', price: 2000, minStage: 3 },
  { id: 'ring', name: 'Рамка', slot: 'frame', shade: 'gold', price: 3200, minStage: 4 },
]

// Purchases require the relevant module admission and sufficient coins.
const formatCoins = amount => {
  const forms = { one: 'кодкоин', few: 'кодкоина', many: 'кодкоинов', other: 'кодкоинов' }
  return `${new Intl.NumberFormat('ru-RU').format(amount)} ${forms[new Intl.PluralRules('ru').select(amount)]}`
}
export function getItemAvailability(item, stage, balance) {
  const reasons = []
  if (item.minStage && stage < item.minStage) {
    reasons.push({ type: 'stage', text: item.minStage === 5
      ? 'Доступ откроется после успешного прохождения ИТИСИ'
      : `Доступ откроется при допуске к ${item.minStage}-му модулю` })
  }
  if (balance < item.price) {
    reasons.push({ type: 'price', text: `Для покупки не хватает ${formatCoins(item.price - balance)}` })
  }
  return { available: reasons.length === 0, reasons }
}