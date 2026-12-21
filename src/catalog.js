export const levels = [
  { xp: 0, name: 'Маленький птенец', status: 'Зарегистрирован в КБ' },
  { xp: 60, name: 'Подросший птенец', status: 'Допущен к модулю 1' },
  { xp: 180, name: 'Молодая птица', status: 'Допущен к модулю 2' },
  { xp: 360, name: 'Птица с развитым оперением', status: 'Допущен к модулю 3' },
  { xp: 480, name: 'Взрослая птица', status: 'Допущен к модулю 4' },
  { xp: 600, name: 'Птица с расправленными крыльями', status: 'Допущен к итоговой аттестации' },
  { xp: 760, name: 'Легендарная птица', status: 'Успешно прошёл ИТиСИ' },
]

export const characters = {
  owl: 'Совёнок',
  chick: 'Цыплёнок',
  sparrow: 'Воробей',
  penguin: 'Пингвинёнок',
  parrot: 'Попугай',
}

export const slots = [
  { id: 'head', name: 'Головной убор', icon: 'hat' },
  { id: 'face', name: 'Лицо', icon: 'glasses' },
  { id: 'neck', name: 'Шея', icon: 'bow' },
  { id: 'accessory', name: 'Аксессуар', icon: 'headphones' },
  { id: 'background', name: 'Фон', icon: 'landscape' },
  { id: 'frame', name: 'Рамка', icon: 'frame' },
  { id: 'pin', name: 'Значок', icon: 'medal' },
]

export const items = [
  { id: 'baseball-cap', name: 'Кепка', slot: 'head', shade: 'blue', level: 1, price: 45 },
  { id: 'classic-crown', name: 'Корона', slot: 'head', shade: 'gold', level: 4, price: 160 },
  { id: 'ushanka', name: 'Ушанка', slot: 'head', shade: 'peach', level: 2, price: 70 },
  { id: 'glasses', name: 'Очки', slot: 'face', shade: 'blue', level: 1, price: 45 },
  { id: 'monocle', name: 'Монокль', slot: 'face', shade: 'gold', level: 2, price: 70 },
  { id: 'vr', name: 'VR-гарнитура', slot: 'face', shade: 'lilac', level: 4, price: 150 },
  { id: 'visor', name: 'Визор', slot: 'face', shade: 'mint', level: 3, price: 110 },
  { id: 'scarf', name: 'Тёплый шарф', slot: 'neck', shade: 'mint', level: 2, price: 50 },
  { id: 'bow', name: 'Галстук-бабочка', slot: 'neck', shade: 'peach', level: 1, price: 35 },
  { id: 'headphones', name: 'Наушники', slot: 'accessory', shade: 'lilac', level: 3, price: 110 },
  { id: 'backpack', name: 'Рюкзак', slot: 'accessory', shade: 'peach', level: 2, price: 80 },
  { id: 'tablet', name: 'Планшет', slot: 'accessory', shade: 'blue', level: 3, price: 115 },
  { id: 'chip', name: 'Микрочип', slot: 'accessory', shade: 'mint', level: 4, price: 140 },
  { id: 'space', name: 'Космос', slot: 'background', shade: 'lilac', level: 2, price: 90 },
  { id: 'lab', name: 'Лаборатория', slot: 'background', shade: 'mint', level: 3, price: 120 },
  { id: 'forest', name: 'Лес', slot: 'background', shade: 'mint', level: 1, price: 55 },
  { id: 'pixel', name: 'Пиксельный мир', slot: 'background', shade: 'peach', level: 2, price: 85 },
  { id: 'metal-frame', name: 'Металлическая', slot: 'frame', shade: 'blue', level: 1, price: 60 },
  { id: 'neon-frame', name: 'Неоновая', slot: 'frame', shade: 'lilac', level: 3, price: 120 },
  { id: 'gold-frame', name: 'Золотая', slot: 'frame', shade: 'gold', level: 4, price: 160 },
  { id: 'crystal-frame', name: 'Кристаллическая', slot: 'frame', shade: 'mint', level: 5, price: 210 },
  { id: 'ribbon', name: 'Синяя лента', slot: 'pin', shade: 'blue' },
  { id: 'star-pin', name: 'Звёздочка', slot: 'pin', shade: 'gold', level: 1, price: 35 },
  { id: 'wood-medal', name: 'Деревянная медаль', slot: 'neck', shade: 'peach', achievement: 'Успешно пройдите ПА 1' },
  { id: 'bronze-medal', name: 'Бронзовая медаль', slot: 'neck', shade: 'peach', achievement: 'Успешно пройдите ПА 2' },
  { id: 'silver-medal', name: 'Серебряная медаль', slot: 'neck', shade: 'blue', achievement: 'Успешно пройдите ПА 3' },
  { id: 'gold-medal', name: 'Золотая медаль', slot: 'neck', shade: 'gold', achievement: 'Успешно пройдите ПА 4' },
  { id: 'cap', name: 'Академическая шапочка', slot: 'head', shade: 'lilac', achievement: 'Успешно пройдите ИА' },
  { id: 'crown', name: 'Корона будущего', slot: 'head', shade: 'gold', achievement: 'Успешно пройдите ИТиСИ' },
  { id: 'attendance-pin', name: 'Без пропусков', slot: 'pin', shade: 'mint', achievement: 'Подтвердите 100% посещаемости модуля' },
  { id: 'code-pin', name: 'Мастер кода', slot: 'pin', shade: 'lilac', achievement: 'Решите все обязательные и необязательные задачи модуля' },
]

export const realPrizes = [
  { name: 'Встречи с командой', description: 'С преподавателями, методистами, кураторами и менеджерами', icon: 'people' },
  { name: 'Сувениры', description: 'Памятные предметы программы', icon: 'gift' },
]

export const activityTypes = {
  video: { name: 'Видео', icon: 'play', points: 20, button: 'Смотреть' },
  test: { name: 'Тест', icon: 'clipboard', points: 40, button: 'Пройти' },
  assignment: { name: 'Задание', icon: 'pen', points: 30, button: 'Открыть' },
  module: { name: 'Бонус модуля', icon: 'gift', points: 80 },
}

export const modules = [
  { name: 'Основы алгоритмов', topics: ['Что такое алгоритм?', 'Порядок команд'], question: 'Что такое алгоритм?', answers: ['Набор случайных действий', 'Последовательность действий для решения задачи', 'Название языка программирования'], correct: 1 },
  { name: 'Условия', topics: ['Истина и ложь', 'Ветвление'], question: 'Когда выполняется ветка «иначе»?', answers: ['Когда условие ложно', 'Всегда', 'Когда условие истинно'], correct: 0 },
  { name: 'Циклы', topics: ['Зачем нужны циклы?', 'Условие выхода'], question: 'Когда удобно использовать цикл?', answers: ['Когда действие всегда выполняется один раз', 'Когда программа завершилась', 'Когда действие нужно повторить'], correct: 2 },
  { name: 'Функции', topics: ['Из чего состоит функция?', 'Параметры и результат'], question: 'Зачем вызывать функцию повторно?', answers: ['Чтобы снова выполнить тот же блок действий', 'Чтобы стереть программу', 'Чтобы удалить параметры'], correct: 0 },
].map((module, index) => ({
  ...module,
  practice: [
    { question: 'Что нужно сделать первым, чтобы включить компьютер?', answers: ['Открыть браузер', 'Нажать кнопку питания', 'Ввести пароль в систему'], correct: 1 },
    { question: 'Лампа включается, если темно. Что произойдёт при дневном свете?', answers: ['Лампа останется выключенной', 'Лампа включится', 'Лампа начнёт мигать'], correct: 0 },
    { question: 'Робот повторяет команду «шаг» 4 раза. Сколько шагов он сделает?', answers: ['Один', 'Три', 'Четыре'], correct: 2 },
    { question: 'Функция удваивает переданное число. Что она вернёт для числа 5?', answers: ['5', '10', '25'], correct: 1 },
  ][index],
  id: index,
  activities: [
    { type: 'video', title: module.topics[0], clip: 0 },
    { type: 'test', title: 'Проверка знаний' },
    { type: 'video', title: module.topics[1], clip: 1 },
    { type: 'assignment', title: 'Практическое задание' },
  ].map((activity, position) => ({ ...activity, id: `${index}-${position}` })),
}))
