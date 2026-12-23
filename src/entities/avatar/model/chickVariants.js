export const defaultChickVariant = 'classic'

const classic = {
  name: 'Классический',
  backdrop: '#ffe9d7',
  body: ['#ffe1a2', '#f8ae62', '#e08239', '#a24a22'],
  wing: ['#ffe7ac', '#f9b975', '#cb622e'],
  face: ['#fffef2', '#fbefcf', '#e3c69f', '#b78961'],
  eye: ['#cf9553', '#95502a', '#49281c'],
  frame: ['#d3a47e', '#78492f', '#9a5b39', '#4a2c25'],
  cheeks: '#e99875',
  width: 1,
  eyeHeight: 21,
  crest: 'M160 65C155 50 166 38 175 34C170 43 167 46 170 52C176 37 187 32 200 35C190 40 183 45 179 52C193 43 209 46 217 54C203 51 190 54 183 62Z',
}

const originalVariants = {
  classic,
  peach: {
    ...classic,
    name: 'Любопытный', backdrop: '#ffead2', tilt: -9,
    crest: 'M158 62Q157 48 146 42Q161 39 173 54Q170 37 180 31Q180 45 187 53Q195 44 203 46Q195 52 192 61Z',
  },
  toffee: {
    ...classic,
    name: 'Скорлупка', backdrop: '#e4eee5', width: 1.09,
    body: ['#fff4b9', '#f4d271', '#dea444', '#a57139'],
    face: ['#fff9ce', '#ffeb99', '#e3c16b', '#b89256'],
    crest: 'M161 64Q151 50 158 44Q168 42 174 54Q174 40 182 39Q193 42 187 55Q200 46 205 55L193 64Z',
  },
  spark: {
    ...classic,
    name: 'Лётчик', backdrop: '#dcecf1', tilt: 4, width: .94,
    body: ['#fddca4', '#dc9b61', '#ba714a', '#815343'],
    wing: ['#ffe1a0', '#d59863', '#925c4b'],
    crest: 'M149 66Q142 56 126 52Q145 48 164 55Q148 40 134 38Q158 35 179 52Q169 38 158 31Q183 34 200 58L197 65Z',
  },
  cloud: {
    ...classic,
    name: 'Соня', backdrop: '#ede5f4', tilt: 8, width: 1.07,
    body: ['#eee7f5', '#c8bad4', '#a091b0', '#716480'],
    face: ['#fffaf4', '#f2e9ee', '#d4c6d1', '#ab96a8'],
    wing: ['#f4edf7', '#d6c9e1', '#a596b4'],
    cheeks: '#d39aab',
    crest: 'M160 65Q166 49 184 50Q202 49 210 36Q214 56 193 60Q208 61 216 55Q210 69 191 66Z',
  },
}

const showcase = {
  origami: {
    name: 'Оригами', backdrop: '#e3f1ed',
    body: ['#c9f2d6', '#70c4bb', '#419a9a', '#25676e'],
    wing: ['#ffe8ad', '#eebe74', '#ca8b58'],
  },
  firebird: {
    name: 'Жар-птенец', backdrop: '#ffe2ce',
    body: ['#fff2a0', '#ffae53', '#e05c46', '#a9384e'],
    wing: ['#fff194', '#ff9c45', '#d34d4b'],
  },
  orrery: {
    name: 'Звездочёт', backdrop: '#e8e3f8',
    body: ['#a693e1', '#7366ad', '#444577', '#282e58'],
    wing: ['#b9b9ed', '#8079c0', '#494578'],
  },
  clockwork: {
    name: 'Заводной', backdrop: '#e6ebe9',
    body: ['#ffe8ad', '#ddb36e', '#ae7948', '#76523b'],
    wing: ['#bce2d7', '#83bab0', '#467f81'],
  },
  fern: {
    name: 'Листик', backdrop: '#eaf0d7',
    body: ['#eef3b6', '#c1d575', '#82ae6c', '#4a8067'],
    wing: ['#d8ea95', '#97c475', '#588f6d'],
  },
}

export const variantGroups = [
  { label: 'Вариант птенца', keys: Object.keys(originalVariants) },
  { label: 'Демонстрационная серия', keys: Object.keys(showcase) },
]

export const chickVariants = {
  ...originalVariants,
  ...Object.fromEntries(Object.entries(showcase).map(([key, design]) => [
    key, { ...classic, ...design, showcase: true },
  ])),
}
