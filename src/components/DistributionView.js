import React from 'react'
import BubbleChart from './BubbleChart'



const DistributionView = () => {
  return (
    <section className='view-section'>

      <div className='chart-card' style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <h2 className='card-title'>Exhibition Size Distribution</h2>
        
        <div style={{ flex: 1, minHeight: 480 }}>
          <BubbleChart />
        </div>
      </div>
    </section>
  )
}

export default DistributionView