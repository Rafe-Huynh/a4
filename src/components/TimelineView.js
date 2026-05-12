import React from 'react'
import SankeyChart from './SankeyChart'
import TopArtistsChart from './TopArtistsChart'

const TimelineView = () => {
  return (
    <section className='view-section'>

      <div className='chart-card'>
        <h2 className='card-title'>Top 10 Artists by Exhibitions</h2>
        <p className='chart-note' style={{ marginBottom: 12, marginTop: -8 }}>
          Artists with the most exhibition appearances across all 60 years
        </p>
        <TopArtistsChart />
      </div>

      <div className='chart-card sankey-card'>
        <h2 className='card-title'>Flow: Nationality → Gender → Exhibition Volume</h2>
        <p className='chart-note' style={{ marginBottom: 12, marginTop: -8 }}>
          How artists from each country break down by gender and how many shows they appeared in.
        </p>
        <div className='sankey-container'>
          <SankeyChart />
        </div>
      </div>

    </section>
  )
}

export default TimelineView