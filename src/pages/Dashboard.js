import React from 'react'
import { useGlobalContext } from '../context'
// import views
import ArtistsView from '../components/ArtistsView'
import TimelineView from '../components/TimelineView'
import NationalityView from '../components/NationalityView'
import OverviewView from '../components/OverviewView'
import DistributionView from '../components/DistributionView'

const Dashboard = () => {
  const { activeView } = useGlobalContext()

  return (
    <div className='dashboard-content'>
      <div className='dashboard-header'>
        <h1 className='dashboard-title'>The Museum of Modern Art Exhibition Archive</h1>
        <p className='dashboard-subtitle'>
          1,728 exhibitions · 11,257 artists & curators · 1929–1989
        </p>
      </div>

      {activeView === 'artists' && <ArtistsView />}
      {activeView === 'timeline' && <TimelineView />}
      {activeView === 'distribution' && <DistributionView />}
      {activeView === 'nationality' && <NationalityView />}
      {activeView === 'overview' && <OverviewView />}
    </div>
  )
}

export default Dashboard