import React, { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { sankey, sankeyLinkHorizontal } from 'd3-sankey'

const SANKEY_DATA = {
  nodes: [
    // Nationalities (0-5)
    { id: 0, name: 'American', col: 0 },
    { id: 1, name: 'French', col: 0 },
    { id: 2, name: 'German', col: 0 },
    { id: 3, name: 'British', col: 0 },
    { id: 4, name: 'Italian', col: 0 },
    { id: 5, name: 'Spanish', col: 0 },
    // Gender (6-8)
    { id: 6, name: 'Male', col: 1 },
    { id: 7, name: 'Female', col: 1 },
    { id: 8, name: 'Unknown', col: 1 },
    // Exhibition brackets (9-11)
    { id: 9, name: '1–2 shows', col: 2 },
    { id: 10, name: '3–10 shows', col: 2 },
    { id: 11, name: '10+ shows', col: 2 },
  ],
  links: [
    // Nationality → Gender
    { source: 0, target: 6, value: 1959 }, // American → Male
    { source: 0, target: 7, value: 429 },  // American → Female
    { source: 0, target: 8, value: 77 },   // American → Unknown
    { source: 1, target: 6, value: 352 },  // French → Male
    { source: 1, target: 7, value: 26 },   // French → Female
    { source: 1, target: 8, value: 19 },   // French → Unknown
    { source: 2, target: 6, value: 273 },  // German → Male
    { source: 2, target: 7, value: 20 },   // German → Female
    { source: 2, target: 8, value: 19 },   // German → Unknown
    { source: 3, target: 6, value: 269 },  // British → Male
    { source: 3, target: 7, value: 28 },   // British → Female
    { source: 3, target: 8, value: 15 },   // British → Unknown
    { source: 4, target: 6, value: 224 },  // Italian → Male
    { source: 4, target: 7, value: 10 },   // Italian → Female
    { source: 4, target: 8, value: 6 },    // Italian → Unknown
    { source: 5, target: 6, value: 220 },  // Spanish → Male
    { source: 5, target: 7, value: 8 },    // Spanish → Female
    { source: 5, target: 8, value: 9 },    // Spanish → Unknown
    // Gender → Exhibition bracket
    { source: 6, target: 9, value: 1770 },  // Male → 1-2
    { source: 6, target: 10, value: 1039 }, // Male → 3-10
    { source: 6, target: 11, value: 405 },  // Male → 10+
    { source: 7, target: 9, value: 345 },   // Female → 1-2
    { source: 7, target: 10, value: 166 },  // Female → 3-10
    { source: 7, target: 11, value: 47 },   // Female → 10+
    { source: 8, target: 9, value: 100 },   // Unknown → 1-2
    { source: 8, target: 10, value: 35 },   // Unknown → 3-10
    { source: 8, target: 11, value: 17 },   // Unknown → 10+
  ],
}

const NODE_COLORS = {
  // Nationalities — gold shades
  'American': '#e8c547',
  'French': '#d4a832',
  'German': '#c49020',
  'British': '#b07810',
  'Italian': '#a06808',
  'Spanish': '#905800',
  // Gender
  'Male': '#4787e8',
  'Female': '#e85c47',
  'Unknown': '#8a8898',
  // Brackets
  '1–2 shows': '#2a5a2a',
  '3–10 shows': '#47c878',
  '10+ shows': '#a0ffb0',
}

const SankeyChart = () => {
  const svgRef = useRef(null)
  const containerRef = useRef(null)
  const [dims, setDims] = useState({ w: 700, h: 380 })
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect
      setDims({ w: Math.max(width, 400), h: Math.max(height, 300) })
    })
    if (containerRef.current) obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!svgRef.current) return

    const { w, h } = dims
    const PAD = { top: 10, right: 120, bottom: 10, left: 120 }

    // Deep clone data for d3-sankey (it mutates)
    const data = {
      nodes: SANKEY_DATA.nodes.map(d => ({ ...d })),
      links: SANKEY_DATA.links.map(d => ({ ...d })),
    }

    const sankeyGen = sankey()
      .nodeId(d => d.id)
      .nodeWidth(18)
      .nodePadding(12)
      .extent([[PAD.left, PAD.top], [w - PAD.right, h - PAD.bottom]])

    const { nodes, links } = sankeyGen(data)

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()
    svg.attr('width', w).attr('height', h)

    // Links
    const linkG = svg.append('g')
    linkG.selectAll('path')
      .data(links)
      .join('path')
      .attr('d', sankeyLinkHorizontal())
      .attr('fill', 'none')
      .attr('stroke', d => NODE_COLORS[d.source.name] || '#888')
      .attr('stroke-width', d => Math.max(1, d.width))
      .attr('opacity', d =>
        hovered === null ? 0.3 :
        (d.source.name === hovered || d.target.name === hovered) ? 0.75 : 0.05
      )
      .style('transition', 'opacity 0.2s')

    // Nodes
    const nodeG = svg.append('g')
    const nodeEnter = nodeG.selectAll('g')
      .data(nodes)
      .join('g')
      .style('cursor', 'default')
      .on('mouseenter', (e, d) => setHovered(d.name))
      .on('mouseleave', () => setHovered(null))

    nodeEnter.append('rect')
      .attr('x', d => d.x0)
      .attr('y', d => d.y0)
      .attr('width', d => d.x1 - d.x0)
      .attr('height', d => Math.max(1, d.y1 - d.y0))
      .attr('fill', d => NODE_COLORS[d.name] || '#888')
      .attr('rx', 3)
      .attr('opacity', d =>
        hovered === null ? 0.9 :
        d.name === hovered ? 1 : 0.4
      )

    // Labels — left side (nationalities)
    nodeEnter.filter(d => d.col === 0)
      .append('text')
      .attr('x', d => d.x0 - 8)
      .attr('y', d => (d.y0 + d.y1) / 2)
      .attr('dy', '0.35em')
      .attr('text-anchor', 'end')
      .attr('fill', '#e8e6e1')
      .attr('font-size', 12)
      .attr('font-family', 'inherit')
      .text(d => d.name)

    // Labels — right side (brackets)
    nodeEnter.filter(d => d.col === 2)
      .append('text')
      .attr('x', d => d.x1 + 8)
      .attr('y', d => (d.y0 + d.y1) / 2)
      .attr('dy', '0.35em')
      .attr('text-anchor', 'start')
      .attr('fill', '#e8e6e1')
      .attr('font-size', 12)
      .attr('font-family', 'inherit')
      .text(d => `${d.name} (${d.value.toLocaleString()})`)

    // Labels — middle (gender)
    nodeEnter.filter(d => d.col === 1)
      .append('text')
      .attr('x', d => (d.x0 + d.x1) / 2)
      .attr('y', d => d.y0 - 6)
      .attr('text-anchor', 'middle')
      .attr('fill', d => NODE_COLORS[d.name] || '#888')
      .attr('font-size', 11)
      .attr('font-weight', '700')
      .attr('font-family', 'inherit')
      .text(d => d.name)

  }, [dims, hovered])

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg ref={svgRef} style={{ display: 'block', width: '100%', height: '100%' }} />
      
    </div>
  )
}

export default SankeyChart