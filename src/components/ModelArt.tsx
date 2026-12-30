import type { ArchiveItem } from '../data/site'

const quiet = 'rgb(255 255 255 / 0.22)'
const green = '#34d399'
const cyan = '#22d3ee'

/** Three small trees. One route from root to leaf lights up in each, like a forest voting. */
function Forest() {
  const tree = (x: number, route: number[]) => {
    const nodes = [[0, 22], [-22, 62], [22, 62], [-33, 102], [-11, 102], [11, 102], [33, 102]]
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
    return (
      <g key={x} transform={`translate(${x} 0)`}>
        {edges.map(([a, b]) => <path key={b} d={`M${nodes[a]}L${nodes[b]}`} stroke={quiet} />)}
        <path className="path" pathLength={1} d={`M${route.map((i) => nodes[i]).join('L')}`} stroke={green} strokeWidth={2.5} />
        {nodes.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={route.includes(i) ? 5 : 4} fill={route.includes(i) ? green : '#18181b'} stroke={route.includes(i) ? green : quiet} />)}
      </g>
    )
  }
  return <>{tree(60, [0, 1, 4])}{tree(150, [0, 2, 5])}{tree(240, [0, 1, 3])}</>
}

/** Two groups of messages and the line that separates them. */
function Classes() {
  const spam = [[36, 34], [58, 58], [78, 28], [92, 66], [112, 40], [48, 86], [128, 22], [74, 92], [30, 62]]
  const ham = [[178, 98], [200, 70], [222, 102], [236, 58], [256, 84], [208, 44], [270, 50], [160, 112], [262, 112]]
  return (
    <>
      {spam.map(([x, y]) => <rect key={x} x={x - 4} y={y - 4} width={8} height={8} rx={2} fill={cyan} />)}
      {ham.map(([x, y]) => <circle key={x} cx={x} cy={y} r={4.5} fill={green} />)}
      <path d="M176 8C150 44 158 70 118 122" stroke={quiet} strokeWidth={2} />
      <path className="path" pathLength={1} d="M176 8C150 44 158 70 118 122" stroke="#fff" strokeWidth={2.5} />
    </>
  )
}

/** Sale prices with a fitted line. */
function Fit() {
  const homes = [[30, 104], [52, 92], [70, 100], [92, 78], [110, 88], [134, 66], [150, 74], [176, 56], [196, 60], [214, 38], [240, 44], [264, 24]]
  return (
    <>
      <path d="M18 8V120H284" stroke={quiet} />
      {homes.map(([x, y]) => <path key={x} d={`M${x} ${y}V${111 - x * 0.325}`} stroke="rgb(34 211 238 / 0.35)" />)}
      {homes.map(([x, y]) => <circle key={x} cx={x} cy={y} r={4.5} fill={cyan} />)}
      <path d="M22 104L280 20" stroke={quiet} strokeWidth={2} />
      <path className="path" pathLength={1} d="M22 104L280 20" stroke={green} strokeWidth={2.5} />
    </>
  )
}

const drawings = { forest: Forest, classes: Classes, fit: Fit }

export function ModelArt({ art }: { art: ArchiveItem['art'] }) {
  const Drawing = drawings[art]
  return <svg aria-hidden viewBox="0 0 300 130" fill="none" strokeLinecap="round" className="art w-full"><Drawing /></svg>
}
