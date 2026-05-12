import React, { useEffect, useState } from 'react'
import CountUp from 'react-countup'
import { nationalityData, topArtists } from '../data/artists'
import TreemapChart from './TreemapChart'
const natColors = {
  Spanish: '#e85c47',
  French: '#4787e8',
  German: '#9b59e8',
  American: '#47c878',
  Dutch: '#e8c547',
}

const NationalityView = () => {
  const [animate, setAnimate] = useState(false)
  const [donutProgress, setDonutProgress] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setAnimate(true), 100)
    const start = Date.now()
    const duration = 2500
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDonutProgress(eased)
      if (progress < 1) requestAnimationFrame(tick)
    }
    const t2 = setTimeout(() => requestAnimationFrame(tick), 100)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const maxNat = nationalityData[0].count
  const maxArtist = topArtists[0].count
  const maleCount = 23268
  const femaleCount = 2527
  const total = maleCount + femaleCount
  const malePct = Math.round((maleCount / total) * 100)
  const femalePct = 100 - malePct

  const r = 80
const cx = 100
const cy = 100
const circ = 2 * Math.PI * r
  const maleDash = (malePct / 100) * circ * donutProgress
  const femaleDash = (femalePct / 100) * circ * donutProgress
  const offset = circ * 0.25

  return (
    <section className='view-section'>
      <div className='nat-layout'>

        {/* LEFT: Two charts stacked */}
        <div className='nat-right-col'>

          {/* Top: Nationalities */}
          <div className='chart-card'>
            <h2 className='card-title'>Top 10 Nationalities</h2>
            <ul className='nat-bar-list'>
              {nationalityData.map((item, i) => (
                <li key={item.name} className='nat-bar-item'>
                  <span className='nat-bar-label'>{item.name}</span>
                  <div className='nat-bar-track'>
                    <div
                      className='nat-bar-fill'
                      style={{
                        width: animate ? `${(item.count / maxNat) * 100}%` : '0%',
                        transitionDelay: `${i * 80}ms`,
                      }}
                    />
                  </div>
                  <span className='nat-bar-count'>
                    {animate && (
                      <CountUp start={0} end={item.count} duration={2} delay={i * 0.08} separator=',' />
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom: Treemap */}
<div className='chart-card' style={{ flex: 1 }}>
  <h2 className='card-title'>Artist Appearances by Nationality & Gender</h2>
  <div style={{ height: 260 }}>
    <TreemapChart />
  </div>
</div>
        </div>

        {/* RIGHT: Donut card — tall, fills full height */}
        <div className='chart-card nat-donut-card'>
          <h2 className='card-title'>Gender Distribution</h2>

          <div className='donut-center'>
            <svg width={200} height={200} className='donut-svg'>
              <circle cx={cx} cy={cy} r={r} fill='none' className='donut-track' strokeWidth={24} />
              <circle
                cx={cx} cy={cy} r={r} fill='none'
                stroke='#4787e8' strokeWidth={24}
                strokeDasharray={`${maleDash} ${circ}`}
                strokeDashoffset={offset}
                strokeLinecap='round'
              />
              <circle
                cx={cx} cy={cy} r={r} fill='none'
                stroke='#e85c47' strokeWidth={24}
                strokeDasharray={`${femaleDash} ${circ}`}
                strokeDashoffset={offset - maleDash}
                strokeLinecap='round'
              />
              <text x={cx} y={cy - 8} className='donut-pct' textAnchor='middle'>
                {Math.round(malePct * donutProgress)}%
              </text>
              <text x={cx} y={cy + 16} className='donut-sub-label' textAnchor='middle'>Male</text>
            </svg>
          </div>

          <div className='gender-stats' style={{ marginTop: 24 }}>
            <div className='gender-stat'>
              <div className='gender-stat-header'>
                <span className='gender-dot' style={{ backgroundColor: '#4787e8' }} />
                <span className='gender-stat-label'>Male</span>
              </div>
              <span className='gender-stat-value'>
                {animate && <CountUp start={0} end={maleCount} duration={2.5} separator=',' />}
              </span>
            </div>
            <div className='gender-stat' style={{ marginTop: 16 }}>
              <div className='gender-stat-header'>
                <span className='gender-dot' style={{ backgroundColor: '#e85c47' }} />
                <span className='gender-stat-label'>Female</span>
              </div>
              <span className='gender-stat-value'>
                {animate && <CountUp start={0} end={femaleCount} duration={2.5} separator=',' />}
              </span>
            </div>
          </div>

          <p className='gender-note' style={{ marginTop: 'auto', paddingTop: 24 }}>
            Female artists are only{' '}
            <strong className='highlight-red'>9.8%</strong> of gendered records.
            8,763 records have no gender listed.
          </p>
        </div>

      </div>
    </section>
  )
}

export default NationalityView