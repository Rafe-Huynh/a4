import React from 'react'
import TimelineChart from './TimelineChart'

const kpis = [
  { value: '1,728', label: 'Total Exhibitions', sub: '1929 – 1989', accent: true },
  { value: '11,257', label: 'Unique Constituents', sub: 'Artists, curators & institutions' },
  { value: '60', label: 'Years of Programming', sub: 'Six decades of modern art' },
  { value: '34,558', label: 'Exhibition Records', sub: 'Total dataset rows' },
  { value: '90.2%', label: 'Male Artists', sub: 'Of gendered records' },
  { value: '9.8%', label: 'Female Artists', sub: 'Of gendered records' },
  { value: 'American', label: 'Largest Nationality', sub: '14,112 records — 40.8%' },
  { value: '1978', label: 'Peak Year', sub: '53 exhibitions opened' },
]

const OverviewView = () => {
  return (
    <section className='view-section'>
      <div className='kpi-grid-large'>
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`kpi-card ${kpi.accent ? 'kpi-card-accent' : ''}`}>
            <span className='kpi-value'>{kpi.value}</span>
            <span className='kpi-label'>{kpi.label}</span>
            <span className='kpi-sub'>{kpi.sub}</span>
          </div>
        ))}
      </div>

      <div className='chart-card'>
        <h2 className='card-title'>Exhibition Activity · Full Timeline 1929–1989</h2>
        <TimelineChart />
      </div>
    </section>
  )
}

export default OverviewView