interface TowerSpec {
  x: number
  width: number
  eaves: number
  base: number
  roof: number
  windows?: number[]
  litWindow?: number
}

const VIEW_WIDTH = 420
const VIEW_HEIGHT = 620
const VIEW_TOP = 40

const DISTANT_TOWERS: TowerSpec[] = [
  { x: 176, width: 20, eaves: 232, base: 480, roof: 78 },
  { x: 250, width: 22, eaves: 186, base: 480, roof: 92 },
  { x: 312, width: 20, eaves: 318, base: 480, roof: 74 },
  { x: 120, width: 18, eaves: 352, base: 480, roof: 66 },
]

const TOWERS: TowerSpec[] = [
  { x: 210, width: 54, eaves: 206, base: 490, roof: 138, windows: [242, 300, 358], litWindow: 1 },
  { x: 148, width: 36, eaves: 322, base: 495, roof: 96, windows: [352, 404] },
  { x: 280, width: 36, eaves: 286, base: 495, roof: 106, windows: [318, 372, 426] },
  { x: 96, width: 26, eaves: 396, base: 525, roof: 72, windows: [424] },
  { x: 336, width: 28, eaves: 376, base: 530, roof: 80, windows: [404, 452] },
  { x: 40, width: 18, eaves: 414, base: 505, roof: 58, windows: [438] },
]

const WALLS = [
  { from: 96, to: 148, top: 440, base: 520 },
  { from: 148, to: 210, top: 412, base: 490 },
  { from: 210, to: 280, top: 404, base: 490 },
  { from: 280, to: 336, top: 434, base: 520 },
]

const CRAG =
  'M0 620L12 566L20 520L28 492L52 492L58 516L64 556L70 572L76 548L80 518L112 510L128 486L166 478L256 476L300 482L318 514L352 518L364 546L372 560L386 592L420 620Z'

const CRAG_FACETS =
  'M40 492L36 530L44 566M96 514L104 548L94 588M140 484L150 524L138 560L148 600M206 477L214 516L200 556L212 596M262 477L254 520L270 566M302 484L312 530L300 574M338 517L334 556L346 592'

const BRIDGE = 'M46 462H86V500Q84 474 67 474Q50 474 48 496H46Z'

function wallPath({ from, to, top, base }: (typeof WALLS)[number]) {
  const merlon = 5
  const depth = 5
  const count = Math.floor((to - from) / (merlon * 2))
  let path = `M${from} ${base}V${top}`
  for (let i = 0; i < count; i++) {
    path += `h${merlon}v${depth}h${merlon}v${-depth}`
  }
  return `${path}H${to}V${base}Z`
}

function roofPath({ x, width, eaves, roof }: TowerSpec) {
  const half = width / 2 + 4
  const apex = eaves - roof
  const bend = eaves - roof * 0.3
  return [
    `M${x - half} ${eaves}`,
    `Q${x - half * 0.45} ${bend} ${x} ${apex}`,
    `Q${x + half * 0.45} ${bend} ${x + half} ${eaves}Z`,
  ].join('')
}

function windowPath(x: number, y: number, width: number, height: number) {
  const half = width / 2
  return `M${x - half} ${y + height}V${y}Q${x - half} ${y - half} ${x} ${y - width}Q${x + half} ${y - half} ${x + half} ${y}V${y + height}Z`
}

function Tower({ tower }: { tower: TowerSpec }) {
  const { x, width, eaves, base, roof, windows = [], litWindow } = tower
  const opening = Math.max(4, width * 0.17)

  return (
    <>
      <rect x={x - width / 2} y={eaves} width={width} height={base - eaves} />
      <path d={roofPath(tower)} />
      <path d={`M${x} ${eaves - roof}v${-roof * 0.09}`} />
      {windows.map((y, i) =>
        i === litWindow ? (
          <path key={y} d={windowPath(x, y, 13, 22)} fill="var(--accent)" stroke="none" />
        ) : (
          <path key={y} d={windowPath(x, y, opening, opening * 2)} />
        ),
      )}
    </>
  )
}

export function Castle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 ${VIEW_TOP} ${VIEW_WIDTH} ${VIEW_HEIGHT - VIEW_TOP}`}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="castle-mist" gradientUnits="userSpaceOnUse" x1="0" y1="490" x2="0" y2="615">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="castle-fade" maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_WIDTH} height={VIEW_HEIGHT}>
          <rect width={VIEW_WIDTH} height={VIEW_HEIGHT} fill="url(#castle-mist)" />
        </mask>
      </defs>

      <circle cx="256" cy="196" r="148" fill="var(--mantine-color-dark-6)" />

      <g mask="url(#castle-fade)">
        <g fill="var(--mantine-color-dark-7)" stroke="var(--mantine-color-dark-4)" strokeWidth={1}>
          {DISTANT_TOWERS.map((tower) => (
            <Tower key={tower.x} tower={tower} />
          ))}
        </g>

        <g fill="var(--mantine-color-dark-9)" stroke="var(--mantine-color-dark-2)" strokeWidth={1.25}>
          <path d={BRIDGE} />
          {WALLS.map((wall) => (
            <path key={wall.from} d={wallPath(wall)} />
          ))}
          {TOWERS.map((tower) => (
            <Tower key={tower.x} tower={tower} />
          ))}
          <path d={windowPath(210, 448, 22, 34)} />
          <path d={CRAG} />
        </g>

        <path d={CRAG_FACETS} fill="none" stroke="var(--mantine-color-dark-4)" strokeWidth={1} />
      </g>
    </svg>
  )
}
