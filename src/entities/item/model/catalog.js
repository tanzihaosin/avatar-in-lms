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
const studioSlots = [
  { id: 'head', name: 'Головной убор', icon: 'hat' },
  { id: 'face', name: 'Лицо', icon: 'glasses' },
  { id: 'neck', name: 'Шея', icon: 'bow' },
  { id: 'chest', name: 'Грудь', icon: 'medal' },
  { id: 'back', name: 'За спиной', icon: 'cape' },
  { id: 'background', name: 'Фон', icon: 'landscape' },
  { id: 'frame', name: 'Рамка', icon: 'frame' },
]
const studioItems = [
  { id: 'crown', name: 'Корона', slot: 'head', shade: 'gold', price: 3200 },
  { id: 'cap', name: 'Кепка', slot: 'head', shade: 'mint', price: 1900 },
  { id: 'glasses', name: 'Очки', slot: 'face', shade: 'peach', price: 1400 },
  { id: 'monocle', name: 'Монокль', slot: 'face', shade: 'gold', price: 1800 },
  { id: 'scarf', name: 'Шарф', slot: 'neck', shade: 'mint', price: 1200 },
  { id: 'bow', name: 'Бабочка', slot: 'neck', shade: 'peach', price: 700 },
  { id: 'medal', name: 'Медаль', slot: 'chest', shade: 'gold', price: 1600, minStage: 2 },
  { id: 'star', name: 'Звезда', slot: 'chest', shade: 'gold', price: 1200 },
  { id: 'cape', name: 'Плащ', slot: 'back', shade: 'peach', price: 2000, minStage: 3 },
  { id: 'guitar', name: 'Гитара', slot: 'back', shade: 'peach', price: 2200 },
  { id: 'space', name: 'Космос', slot: 'background', shade: 'lilac', price: 1500 },
  { id: 'lab', name: 'Лаборатория', slot: 'background', shade: 'blue', price: 1500 },
  { id: 'forest', name: 'Лес', slot: 'background', shade: 'mint', price: 1500 },
  { id: 'pixel', name: 'Пиксельный мир', slot: 'background', shade: 'mint', price: 1500 },
  { id: 'metal', name: 'Металлическая рамка', slot: 'frame', shade: 'blue', price: 1800 },
  { id: 'gold', name: 'Золотая рамка', slot: 'frame', shade: 'gold', price: 3200 },
  { id: 'crystal', name: 'Кристальная рамка', slot: 'frame', shade: 'lilac', price: 3200, minStage: 4 },
]
const studioBackground = { id: 'sun', name: 'Студия', slot: 'background', shade: 'gold', price: 0 }
const peachBackground = { id: 'peach', name: 'Персиковая студия', slot: 'background', shade: 'peach', price: 0 }
export function getCatalog(kit) {
  if (kit === 'plume') return { slots, items }
  if (kit === 'avatarkit') return { slots: studioSlots, items: [...studioItems, studioBackground, peachBackground] }
  return { slots: studioSlots, items: kit === 'soft' ? [...studioItems, peachBackground] : studioItems }
}
