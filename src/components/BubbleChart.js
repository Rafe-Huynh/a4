import React, { useEffect, useRef, useState, useMemo } from 'react'
import * as d3 from 'd3'
import exhibitionsRaw from '../data/exhibitions.json'

const DECADE_COLORS = {
  1920: '#a78bfa',
  1930: '#e85c47',
  1940: '#e8c547',
  1950: '#4787e8',
  1960: '#47c878',
  1970: '#e87847',
  1980: '#c847e8',
}

const DECADES = [1930, 1940, 1950, 1960, 1970, 1980]

const BubbleChart = () => {
  const svgRef = useRef(null)
  const containerRef = useRef(null)
  const simRef = useRef(null)
  const [dims, setDims] = useState({ w: 900, h: 500 })
  const [tooltip, setTooltip] = useState(null)
  const [activeDecade, setActiveDecade] = useState(null)

  // Filter and scale data
  const data = useMemo(() => {
    const filtered = activeDecade
      ? exhibitionsRaw.filter(d => d.decade === activeDecade)
      : exhibitionsRaw
    return filtered.map(d => ({ ...d }))
  }, [activeDecade])

  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect
      setDims({ w: width, h: Math.max(height, 400) })
    })
    if (containerRef.current) obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!svgRef.current || !data.length) return

    const { w, h } = dims

    // Radius scale
    const maxCount = d3.max(data, d => d.count)
    const rScale = d3.scaleSqrt()
      .domain([1, maxCount])
      .range([3, 38])

    const svg = d3.select(svgRef.current)
    svg.attr('width', w).attr('height', h)

    // Stop previous simulation
    if (simRef.current) simRef.current.stop()

    // Clone data for simulation (d3-force mutates)
    const nodes = data.map(d => ({
      ...d,
      r: rScale(d.count),
      x: Math.random() * w,
      y: Math.random() * h,
    }))

    // Decade cluster centers
    const decadeCenters = {}
    if (activeDecade) {
      DECADES.forEach(dec => {
        decadeCenters[dec] = { x: w / 2, y: h / 2 }
      })
    } else {
      const cols = 3
      const decs = DECADES
      decs.forEach((dec, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        decadeCenters[dec] = {
          x: (w / cols) * col + w / cols / 2,
          y: (h / 2) * row + h / 4,
        }
      })
    }

    // Draw bubbles
    svg.selectAll('*').remove()

    // Decade labels (background)
    if (!activeDecade) {
      const cols = 3
      DECADES.forEach((dec, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        const cx = (w / cols) * col + w / cols / 2
        const cy = (h / 2) * row + h / 4
        svg.append('text')
          .attr('x', cx)
          .attr('y', cy)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'middle')
          .attr('fill', DECADE_COLORS[dec] || '#888')
          .attr('font-size', 28)
          .attr('font-weight', '800')
          .attr('font-family', 'inherit')
          .attr('opacity', 0.08)
          .text(`${dec}s`)
      })
    }

    const bubbleG = svg.append('g')

    const circles = bubbleG.selectAll('circle')
      .data(nodes, d => d.id)
      .join('circle')
      .attr('r', d => d.r)
      .attr('fill', d => DECADE_COLORS[d.decade] || '#888')
      .attr('fill-opacity', 0.75)
      .attr('stroke', d => DECADE_COLORS[d.decade] || '#888')
      .attr('stroke-width', 1)
      .attr('stroke-opacity', 0.4)
      .style('cursor', d => d.url ? 'pointer' : 'default')
      .on('mouseenter', function (event, d) {
        d3.select(this)
          .attr('fill-opacity', 1)
          .attr('stroke-width', 2)
          .attr('stroke-opacity', 1)
        setTooltip({
          x: event.clientX,
          y: event.clientY,
          data: d,
        })
      })
      .on('mousemove', function (event) {
        setTooltip(prev => prev ? { ...prev, x: event.clientX, y: event.clientY } : null)
      })
      .on('mouseleave', function (event, d) {
        d3.select(this)
          .attr('fill-opacity', 0.75)
          .attr('stroke-width', 1)
          .attr('stroke-opacity', 0.4)
        setTooltip(null)
      })
      .on('click', function (event, d) {
        if (d.url) window.open(d.url, '_blank', 'noopener,noreferrer')
      })

    // Labels for big bubbles
    const labels = bubbleG.selectAll('text.bubble-label')
      .data(nodes.filter(d => d.r > 18), d => d.id)
      .join('text')
      .attr('class', 'bubble-label')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .attr('fill', '#fff')
      .attr('font-size', d => Math.min(d.r / 3, 11))
      .attr('font-weight', '600')
      .attr('font-family', 'inherit')
      .attr('pointer-events', 'none')
      .text(d => d.count)

    // Force simulation
    const simulation = d3.forceSimulation(nodes)
      .force('charge', d3.forceManyBody().strength(5))
      .force('collide', d3.forceCollide(d => d.r + 1.5).strength(0.8).iterations(3))
      .force('x', d3.forceX(d => decadeCenters[d.decade]?.x || w / 2).strength(0.08))
      .force('y', d3.forceY(d => decadeCenters[d.decade]?.y || h / 2).strength(0.08))
      .alphaDecay(0.02)
      .on('tick', () => {
        circles
          .attr('cx', d => Math.max(d.r, Math.min(w - d.r, d.x)))
          .attr('cy', d => Math.max(d.r, Math.min(h - d.r, d.y)))
        labels
          .attr('x', d => Math.max(d.r, Math.min(w - d.r, d.x)))
          .attr('y', d => Math.max(d.r, Math.min(h - d.r, d.y)))
      })

    simRef.current = simulation

    return () => simulation.stop()
  }, [data, dims])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 12 }}>

      {/* Decade filter buttons */}
      <div className='bubble-filters'>
        <button
          className={`bubble-filter-btn ${activeDecade === null ? 'active' : ''}`}
          onClick={() => setActiveDecade(null)}
        >
          All Decades
        </button>
        {DECADES.map(dec => (
          <button
            key={dec}
            className={`bubble-filter-btn ${activeDecade === dec ? 'active' : ''}`}
            style={{
              '--btn-color': DECADE_COLORS[dec],
            }}
            onClick={() => setActiveDecade(activeDecade === dec ? null : dec)}
          >
            {dec}s
          </button>
        ))}
      </div>

      {/* Chart */}
      <div ref={containerRef} className='bubble-container'>
        <svg ref={svgRef} style={{ display: 'block', width: '100%', height: '100%' }} />
      </div>

      {/* Legend */}
      <div className='bubble-legend'>
        {DECADES.map(dec => (
          <div key={dec} className='legend-item'>
            <span className='legend-dot' style={{ backgroundColor: DECADE_COLORS[dec] }} />
            <span className='legend-label'>{dec}s</span>
          </div>
        ))}
        <span className='legend-label' style={{ marginLeft: 12, opacity: 0.4 }}>
          · bubble size = number of artists in exhibition
        </span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className='treemap-tooltip'
          style={{ position: 'fixed', left: tooltip.x + 14, top: tooltip.y - 100, pointerEvents: 'none' }}
        >
          <div className='tt-title' style={{ color: DECADE_COLORS[tooltip.data.decade] }}>
            {tooltip.data.title}
          </div>
          <div className='tt-row'>Year: <strong style={{ marginLeft: 'auto' }}>{tooltip.data.year}</strong></div>
          <div className='tt-row'>Artists: <strong style={{ marginLeft: 'auto' }}>{tooltip.data.count}</strong></div>
          <div className='tt-row'>Decade: <strong style={{ marginLeft: 'auto' }}>{tooltip.data.decade}s</strong></div>
          {tooltip.data.url && (
            <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: 11, color: '#e8c547' }}>
              🔗 Click open ↗
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default BubbleChart