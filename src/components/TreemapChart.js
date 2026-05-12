import React, { useState, useEffect, useRef } from 'react'

const treemapData = [
  { nat: 'American', total: 13769, male: 11779, female: 1785, unknown: 205 },
  { nat: 'French', total: 3753, male: 3625, female: 100, unknown: 28 },
  { nat: 'German', total: 1732, male: 1616, female: 92, unknown: 24 },
  { nat: 'British', total: 1141, male: 1020, female: 83, unknown: 38 },
  { nat: 'Italian', total: 833, male: 796, female: 27, unknown: 10 },
  { nat: 'Spanish', total: 669, male: 658, female: 2, unknown: 9 },
  { nat: 'Mexican', total: 394, male: 372, female: 12, unknown: 10 },
  { nat: 'Dutch', total: 382, male: 372, female: 6, unknown: 4 },
  { nat: 'Swiss', total: 378, male: 333, female: 38, unknown: 7 },
  { nat: 'Russian', total: 352, male: 285, female: 63, unknown: 4 },
  { nat: 'Japanese', total: 317, male: 273, female: 29, unknown: 15 },
]

const NAT_COLORS = [
  '#e8c547', '#4787e8', '#e85c47', '#47c878',
  '#9b59e8', '#e87847', '#47c8c8', '#c847e8',
  '#87e847', '#e84787', '#47e8c8', '#c8e847',
]

// Simple squarified treemap layout
function squarify(data, x, y, w, h) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const result = []

  const layout = (items, x, y, w, h) => {
    if (!items.length) return
    if (items.length === 1) {
      result.push({ ...items[0], x, y, w, h })
      return
    }
    const half = Math.floor(items.length / 2)
    const firstHalf = items.slice(0, half)
    const secondHalf = items.slice(half)
    const firstSum = firstHalf.reduce((s, d) => s + d.value, 0)
    const itemsTotal = items.reduce((s, d) => s + d.value, 0)
    const ratio = firstSum / itemsTotal

    if (w >= h) {
      const splitX = x + w * ratio
      layout(firstHalf, x, y, w * ratio, h)
      layout(secondHalf, splitX, y, w * (1 - ratio), h)
    } else {
      const splitY = y + h * ratio
      layout(firstHalf, x, y, w, h * ratio)
      layout(secondHalf, x, splitY, w, h * (1 - ratio))
    }
  }

  layout(data, x, y, w, h)
  return result
}

const TreemapChart = () => {
  const containerRef = useRef(null)
  const [dims, setDims] = useState({ w: 600, h: 340 })
  const [hovered, setHovered] = useState(null)
  const [tooltip, setTooltip] = useState({ x: 0, y: 0 })
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect
      setDims({ w: width, h: height })
    })
    if (containerRef.current) obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(t)
  }, [])

  const items = treemapData.map((d, i) => ({ ...d, value: d.total, color: NAT_COLORS[i] }))
  const boxes = squarify(items, 0, 0, dims.w, dims.h) || []
  const PAD = 3

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg width={dims.w} height={dims.h}>
        {boxes.map((box, i) => {
          const isHov = hovered === box.nat
          const malePct = box.total > 0 ? box.male / box.total : 0
          const femalePct = box.total > 0 ? box.female / box.total : 0
          const femaleH = animate ? (box.h - PAD * 2) * femalePct : 0
          const maleH = animate ? (box.h - PAD * 2) * malePct : 0
          const showLabel = box.w > 30 && box.h > 18

          return (
            <g
              key={box.nat}
              onMouseEnter={(e) => {
                setHovered(box.nat)
                setTooltip({ x: e.clientX, y: e.clientY })
              }}
              onMouseMove={(e) => setTooltip({ x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'default' }}
            >
              {/* Background */}
              <rect
                x={box.x + PAD}
                y={box.y + PAD}
                width={box.w - PAD * 2}
                height={box.h - PAD * 2}
                fill={box.color}
                opacity={isHov ? 0.25 : 0.12}
                rx={4}
                style={{ transition: 'opacity 0.2s' }}
              />
              {/* Male bar (blue) */}
              <rect
                x={box.x + PAD}
                y={box.y + PAD + femaleH}
                width={box.w - PAD * 2}
                height={maleH}
                fill='#4787e8'
                opacity={0.7}
                rx={2}
                style={{ transition: 'height 1.5s cubic-bezier(0.25,0.46,0.45,0.94), y 1.5s cubic-bezier(0.25,0.46,0.45,0.94)' }}
              />
              {/* Female bar (red) */}
              <rect
                x={box.x + PAD}
                y={box.y + PAD}
                width={box.w - PAD * 2}
                height={femaleH}
                fill='#e85c47'
                opacity={0.85}
                rx={2}
                style={{ transition: 'height 1.5s cubic-bezier(0.25,0.46,0.45,0.94)' }}
              />
              {/* Border */}
              <rect
                x={box.x + PAD}
                y={box.y + PAD}
                width={box.w - PAD * 2}
                height={box.h - PAD * 2}
                fill='none'
                stroke={isHov ? box.color : 'rgba(255,255,255,0.06)'}
                strokeWidth={isHov ? 2 : 1}
                rx={4}
                style={{ transition: 'stroke 0.2s' }}
              />
              {/* Label */}
              {showLabel && (
  <>
    <text
      x={box.x + PAD + 6}
      y={box.y + PAD + 14}
      fill='#e8e6e1'
      fontSize={box.w > 80 ? 12 : box.w > 50 ? 10 : 8}
      fontWeight='700'
      fontFamily='inherit'
    >
      {box.nat}
    </text>
    {box.h > 30 && (
      <text
        x={box.x + PAD + 6}
        y={box.y + PAD + 26}
        fill='rgba(232,230,225,0.6)'
        fontSize={8}
        fontFamily='inherit'
      >
        {box.total.toLocaleString()}
      </text>
    )}
  </>
)}
            </g>
          )
        })}
      </svg>

      {/* Tooltip */}
      {hovered && (() => {
        const box = boxes.find(b => b.nat === hovered)
        if (!box) return null
        return (
          <div className='treemap-tooltip' style={{ left: tooltip.x + 12, top: tooltip.y - 60, position: 'fixed' }}>
            <div className='tt-title'>{box.nat}</div>
            <div className='tt-row'><span className='tt-dot' style={{ background: '#4787e8' }} />Male: <strong>{box.male.toLocaleString()}</strong></div>
            <div className='tt-row'><span className='tt-dot' style={{ background: '#e85c47' }} />Female: <strong>{box.female.toLocaleString()}</strong></div>
            <div className='tt-row' style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 4, marginTop: 4 }}>Total: <strong>{box.total.toLocaleString()}</strong></div>
          </div>
        )
      })()}

      
    </div>
  )
}

export default TreemapChart