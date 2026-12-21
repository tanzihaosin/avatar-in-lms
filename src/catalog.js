export const levels = [
  { xp: 0, name: 'Маленький птенец', status: 'Зарегистрирован в КБ' },
  { xp: 180, name: 'Подросший птенец', status: 'Допущен к модулю 2' },
  { xp: 360, name: 'Молодая птица', status: 'Допущен к модулю 3' },
  { xp: 480, name: 'Взрослая птица', status: 'Допущен к модулю 4' },
  { xp: 600, name: 'Птица с расправленными крыльями', status: 'Допущен к итоговой аттестации' },
]

export const defaultCharacter = 'chick'

export const characters = {
  chick: 'Цыплёнок',
  owl: 'Совёнок',
  sparrow: 'Воробей',
  penguin: 'Пингвинёнок',
  parrot: 'Попугай',
}

export const slots = [
  { id: 'head', name: 'Головной убор', icon: 'hat' },
  { id: 'face', name: 'Лицо', icon: 'glasses' },
  { id: 'neck', name: 'Шея', icon: 'bow' },
  { id: 'background', name: 'Фон', icon: 'landscape' },
  { id: 'frame', name: 'Рамка', icon: 'frame' },
  { id: 'chest', name: 'Грудь', icon: 'medal' },
  { id: 'back', name: 'Одеяние сзади', icon: 'cape' },
]

export const items = [
  { id: 'baseball-cap', name: 'Кепка', slot: 'head', shade: 'blue', price: 45 },
  { id: 'beret', name: 'Малиновый берет', slot: 'head', shade: 'peach', price: 65 },
  { id: 'classic-crown', name: 'Корона', slot: 'head', shade: 'gold', price: 160 },
  { id: 'sun-hat', name: 'Соломенная панама', slot: 'head', shade: 'gold', price: 75 },
  { id: 'glasses', name: 'Очки', slot: 'face', shade: 'blue', price: 45 },
  { id: 'monocle', name: 'Монокль', slot: 'face', shade: 'gold', price: 70 },
  { id: 'vr', name: 'VR-гарнитура', slot: 'face', shade: 'lilac', price: 150 },
  { id: 'visor', name: 'Визор', slot: 'face', shade: 'mint', price: 110 },
  { id: 'scarf', name: 'Тёплый шарф', slot: 'neck', shade: 'mint', price: 50 },
  { id: 'bow', name: 'Галстук-бабочка', slot: 'neck', shade: 'peach', price: 35 },
  { id: 'bandana', name: 'Бандана путешественника', slot: 'neck', shade: 'blue', price: 55 },
  { id: 'sailor-collar', name: 'Морской воротник', slot: 'neck', shade: 'blue', price: 85 },
  { id: 'cape', name: 'Плащ героя', slot: 'back', shade: 'peach', price: 100 },
  { id: 'space', name: 'Планета с кольцами', slot: 'background', shade: 'lilac', price: 90 },
  { id: 'forest', name: 'Лес светлячков', slot: 'background', shade: 'mint', price: 55 },
  { id: 'metal-frame', name: 'Металлическая', slot: 'frame', shade: 'blue', price: 60 },
  { id: 'neon-frame', name: 'Неоновая', slot: 'frame', shade: 'lilac', price: 120 },
  { id: 'gold-frame', name: 'Золотая', slot: 'frame', shade: 'gold', price: 160 },
  { id: 'crystal-frame', name: 'Кристаллическая', slot: 'frame', shade: 'mint', price: 210 },
  { id: 'night-sky', name: 'Северное сияние', slot: 'background', shade: 'mint', price: 145 },
  { id: 'ribbon', name: 'Синяя лента', slot: 'chest', shade: 'blue' },
  { id: 'star-pin', name: 'Звёздочка', slot: 'chest', shade: 'gold', price: 35 },
  { id: 'leaf-pin', name: 'Брошь «Листок»', slot: 'chest', shade: 'mint', price: 65 },
  { id: 'wood-medal', name: 'Деревянная медаль', slot: 'chest', shade: 'peach', price: 95 },
  { id: 'bronze-medal', name: 'Бронзовая медаль', slot: 'chest', shade: 'peach', price: 95 },
  { id: 'silver-medal', name: 'Серебряная медаль', slot: 'chest', shade: 'blue', price: 95 },
  { id: 'gold-medal', name: 'Золотая медаль', slot: 'chest', shade: 'gold', price: 95 },
  { id: 'cap', name: 'Академическая шапочка', slot: 'head', shade: 'lilac', price: 95 },
  { id: 'attendance-pin', name: 'Без пропусков', slot: 'chest', shade: 'mint', price: 95 },
  { id: 'code-pin', name: 'Мастер кода', slot: 'chest', shade: 'lilac', price: 95 },
]
