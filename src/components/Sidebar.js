import React from 'react'
import { useGlobalContext } from '../context'
 
const navItems = [
  
  { id: 'timeline', label: 'Exhibitions', icon: '🖼️' },
  { id: 'distribution', label: 'Distribution', icon: '📊' },
  { id: 'nationality', label: 'Nationalities', icon: '🌏' },
  { id: 'artists', label: 'Artists & Curators', icon: '👨‍🎨' },
  { id: 'overview', label: 'Overview', icon: '📌' },
]
 
const Sidebar = () => {
  const { activeView, setActiveView } = useGlobalContext()
 
  return (
    <aside className='sidebar'>
      <div className='sidebar-logo'>
        
        <div className='sidebar-logo-text'>MoMA</div>
      </div>
 
      <p className='sidebar-section-label'>Navigation</p>
 
      <ul className='sidebar-nav'>
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className={`sidebar-nav-btn ${activeView === item.id ? 'active' : ''}`}
              onClick={() => setActiveView(item.id)}
            >
              <span className='sidebar-nav-icon'>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
 
      <div className='sidebar-stats'>
        <p className='sidebar-section-label'>Quick Stats</p>
        <ul className='sidebar-stat-list'>
          <li className='sidebar-stat-item'>
            <span className='stat-key'>Exhibitions</span>
            <span className='stat-val'>1,728</span>
          </li>
          <li className='sidebar-stat-item'>
            <span className='stat-key'>Artists</span>
            <span className='stat-val'>11,257</span>
          </li>
          <li className='sidebar-stat-item'>
            <span className='stat-key'>Span</span>
            <span className='stat-val'>1929–1989</span>
          </li>
        </ul>
      </div>
    </aside>
  )
}
 
export default Sidebar