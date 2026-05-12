import React, { useState } from 'react'
import { yearData } from '../data/artists'
import { useGlobalContext } from '../context'

const TimelineChart = () => {
  const { yearRange } = useGlobalContext()
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const filtered = yearData.filter((d) => d[0] >= yearRange[0] && d[0] <= yearRange[1])
  const maxVal = Math.max(...filtered.map((d) => d[1]))

  const W = 700
  const H = 220
  const PAD = { top: 20, right: 20, bottom: 40, left: 45 }
  const chartW = W - PAD.left - PAD.right
  const chartH = H - PAD.top - PAD.bottom
  const barW = Math.max(2, chartW / filtered.length - 1.5)

  return (
    <svg width='100%' viewBox={`0 0 ${W} ${H}`} className='timeline-svg'>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const y = PAD.top + chartH - t * chartH
        const val = Math.round(t * maxVal)
        return (
          <g key={t}>
            <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} className='grid-line' />
            <text x={PAD.left - 6} y={y + 4} className='axis-label' textAnchor='end'>
              {val}
            </text>
          </g>
        )
      })}

      {/* Bars */}
      {filtered.map((d, i) => {
        const x = PAD.left + (i / filtered.length) * chartW + 0.75
        const barH = (d[1] / maxVal) * chartH
        const y = PAD.top + chartH - barH
        const isHovered = hoveredIndex === i

        return (
          <g
            key={d[0]}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <rect
              x={x}
              y={y}
              width={barW}
              height={barH}
              className={`chart-bar ${isHovered ? 'chart-bar-hover' : ''}`}
            />
            {isHovered && (
              <g>
                <rect x={x - 18} y={y - 32} width={48} height={22} rx='3' className='tooltip-bg' />
                <text x={x + 6} y={y - 17} className='tooltip-text' textAnchor='middle'>
                  {d[0]}: {d[1]}
                </text>
              </g>
            )}
          </g>
        )
      })}

      {/* X axis labels every 10 years */}
      {filtered
        .filter((d) => d[0] % 10 === 0)
        .map((d) => {
          const idx = filtered.findIndex((f) => f[0] === d[0])
          const x = PAD.left + (idx / filtered.length) * chartW + barW / 2
          return (
            <text key={d[0]} x={x} y={H - PAD.bottom + 16} className='axis-label' textAnchor='middle'>
              {d[0]}
            </text>
          )
        })}

      {/* X axis line */}
      <line
        x1={PAD.left}
        y1={PAD.top + chartH}
        x2={W - PAD.right}
        y2={PAD.top + chartH}
        className='axis-line'
      />
    </svg>
  )
}

export default TimelineChart