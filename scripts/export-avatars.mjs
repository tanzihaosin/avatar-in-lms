import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve, sep } from 'node:path'
import { createServer } from 'vite'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { chickVariants } from '../src/entities/avatar/model/chickVariants.js'
import { items } from '../src/entities/item/model/catalog.js'
import { levels } from '../src/entities/avatar/model/catalog.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = process.env.AVATAR_EXPORT_DIR
  ? pathToFileURL(resolve(process.env.AVATAR_EXPORT_DIR) + sep)
  : new URL('../public/avatar-kit/', import.meta.url)
const viewBox = '0 0 360 320'
const xmlns = 'http://www.w3.org/2000/svg'
const server = await createServer({ root, server: { middlewareMode: true, watch: null, ws: false } })

async function saveSvg(path, prefix, render) {
  const app = createSSRApp({ render })
  app.config.idPrefix = prefix
  const markup = (await renderToString(app))
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\bviewbox=/g, 'viewBox=')
    .replace(/<(\w+)([^<>]*)><\/\1>/g, '<$1$2/>')
  let depth = 0
  const lines = markup.replace(/>\s*</g, '>\n<').split('\n').map(tag => {
    if (tag.startsWith('</')) depth--
    const line = '  '.repeat(depth) + tag
    if (!tag.startsWith('</') && !tag.endsWith('/>') && !tag.includes('</')) depth++
    return line
  })

  const destination = new URL(path, output)
  await mkdir(new URL('./', destination), { recursive: true })
  await writeFile(destination, `${lines.join('\n')}\n`)
}

try {
  const { default: Avatar } = await server.ssrLoadModule('/src/entities/avatar/ui/Avatar.vue')
  const { default: Accessory } = await server.ssrLoadModule('/src/entities/avatar/ui/Accessory.vue')

  for (const [index] of levels.entries()) {
    const level = index + 1
    for (const variant of Object.keys(chickVariants)) {
      await saveSvg(`avatars/${variant}/level-${level}.svg`, `${variant}-${level}`, () => h(Avatar, { level, variant }))
    }

    for (const item of items) {
      const path = `layers/level-${level}/${item.slot}/${item.id}.svg`
      const prefix = `${item.id}-${level}`
      if (item.slot === 'background' || item.slot === 'frame') {
        await saveSvg(path, prefix, () => h('svg', { xmlns, viewBox, fill: 'none', 'data-layer': item.slot }, [
          h('g', { transform: 'scale(3.6 3.2)' }, [h(Accessory, { item: item.id, worn: true })]),
        ]))
      } else {
        await saveSvg(path, prefix, () => h(Avatar, { level, layerOnly: true, outfit: { [item.slot]: item.id } }))
      }
    }
  }
  console.log(`Exported ${levels.length * Object.keys(chickVariants).length} avatars and ${levels.length * items.length} layers to ${fileURLToPath(output)}.`)
} finally {
  await server.close()
}
