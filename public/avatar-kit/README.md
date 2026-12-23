# SVG-набор птенца

У каждого из десяти вариантов пять отдельных файлов. Все аватары и слои используют `viewBox="0 0 360 320"`. Фон аватаров, одежды и рамок прозрачный. Файлы из папки `background` заполняют холст. Графика состоит из векторных форм и градиентов.

## Аватары по уровням

| Вариант | 1. Начальный | 2. Растущий | 3. Развивающийся | 4. Продвинутый | 5. Максимальный |
| --- | --- | --- | --- | --- | --- |
| Классический | [level-1.svg](avatars/classic/level-1.svg) | [level-2.svg](avatars/classic/level-2.svg) | [level-3.svg](avatars/classic/level-3.svg) | [level-4.svg](avatars/classic/level-4.svg) | [level-5.svg](avatars/classic/level-5.svg) |
| Любопытный | [level-1.svg](avatars/peach/level-1.svg) | [level-2.svg](avatars/peach/level-2.svg) | [level-3.svg](avatars/peach/level-3.svg) | [level-4.svg](avatars/peach/level-4.svg) | [level-5.svg](avatars/peach/level-5.svg) |
| Скорлупка | [level-1.svg](avatars/toffee/level-1.svg) | [level-2.svg](avatars/toffee/level-2.svg) | [level-3.svg](avatars/toffee/level-3.svg) | [level-4.svg](avatars/toffee/level-4.svg) | [level-5.svg](avatars/toffee/level-5.svg) |
| Лётчик | [level-1.svg](avatars/spark/level-1.svg) | [level-2.svg](avatars/spark/level-2.svg) | [level-3.svg](avatars/spark/level-3.svg) | [level-4.svg](avatars/spark/level-4.svg) | [level-5.svg](avatars/spark/level-5.svg) |
| Соня | [level-1.svg](avatars/cloud/level-1.svg) | [level-2.svg](avatars/cloud/level-2.svg) | [level-3.svg](avatars/cloud/level-3.svg) | [level-4.svg](avatars/cloud/level-4.svg) | [level-5.svg](avatars/cloud/level-5.svg) |

## Демонстрационная серия

| Вариант | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Оригами | [level-1.svg](avatars/origami/level-1.svg) | [level-2.svg](avatars/origami/level-2.svg) | [level-3.svg](avatars/origami/level-3.svg) | [level-4.svg](avatars/origami/level-4.svg) | [level-5.svg](avatars/origami/level-5.svg) |
| Жар-птенец | [level-1.svg](avatars/firebird/level-1.svg) | [level-2.svg](avatars/firebird/level-2.svg) | [level-3.svg](avatars/firebird/level-3.svg) | [level-4.svg](avatars/firebird/level-4.svg) | [level-5.svg](avatars/firebird/level-5.svg) |
| Звездочёт | [level-1.svg](avatars/orrery/level-1.svg) | [level-2.svg](avatars/orrery/level-2.svg) | [level-3.svg](avatars/orrery/level-3.svg) | [level-4.svg](avatars/orrery/level-4.svg) | [level-5.svg](avatars/orrery/level-5.svg) |
| Заводной | [level-1.svg](avatars/clockwork/level-1.svg) | [level-2.svg](avatars/clockwork/level-2.svg) | [level-3.svg](avatars/clockwork/level-3.svg) | [level-4.svg](avatars/clockwork/level-4.svg) | [level-5.svg](avatars/clockwork/level-5.svg) |
| Листик | [level-1.svg](avatars/fern/level-1.svg) | [level-2.svg](avatars/fern/level-2.svg) | [level-3.svg](avatars/fern/level-3.svg) | [level-4.svg](avatars/fern/level-4.svg) | [level-5.svg](avatars/fern/level-5.svg) |

У классического аватара есть отдельные SVG-группы для тела и оперения, крыльев, лап, лица, глаз, очков, клюва, хохолка и отметин. Они обозначены атрибутом `data-layer`.

## Файлы одежды и аксессуаров

В каждой папке `layers/level-1/` … `layers/level-5/` лежит один и тот же набор из 35 файлов. Положение и масштаб каждого элемента уже рассчитаны для его уровня. В приложении головные уборы и лицевые аксессуары учитывают наклон и форму головы каждого варианта. Отдельные SVG-слои экспортированы с посадкой классического птенца. Например, [соломенная панама для уровня 3](layers/level-3/head/sun-hat.svg) подходит любому птенцу третьего уровня.

| Папка слота | Файлы в каждой папке уровня |
| --- | --- |
| `background` | `space.svg`, `forest.svg`, `night-sky.svg`, `lab.svg`, `pixel-world.svg` |
| `back` | `cape.svg`, `parachute.svg` |
| `face` | `glasses.svg`, `monocle.svg`, `vr.svg`, `visor.svg` |
| `neck` | `scarf.svg`, `bow.svg`, `bandana.svg`, `sailor-collar.svg`, `neck-medal.svg` |
| `chest` | `ribbon.svg`, `star-pin.svg`, `leaf-pin.svg`, `wood-medal.svg`, `bronze-medal.svg`, `silver-medal.svg`, `gold-medal.svg`, `attendance-pin.svg`, `code-pin.svg` |
| `head` | `baseball-cap.svg`, `beret.svg`, `classic-crown.svg`, `sun-hat.svg`, `cap.svg`, `ushanka.svg` |
| `frame` | `metal-frame.svg`, `neon-frame.svg`, `gold-frame.svg`, `crystal-frame.svg` |

## Порядок наложения снизу вверх

1. Фон (`background`).
2. Плащ или парашют (`back`).
3. Аватар нужного варианта и уровня (`avatars`).
4. Предмет для лица (`face`). Для замены встроенных круглых очков скройте группу `data-layer="glasses"` в SVG аватара.
5. Шарф, воротник или другой предмет на шею (`neck`).
6. Украшение на груди (`chest`).
7. Головной убор (`head`).
8. Рамка (`frame`).

Совмещайте файлы по углам общего холста. В приложении фон анимируется стилями сцены. SVG-файлы фонов содержат статичную векторную графику.
