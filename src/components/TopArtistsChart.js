import React, { useEffect, useState } from 'react'
import CountUp from 'react-countup'
import { topArtists } from '../data/artists'

const natColors = {
  Spanish: '#e85c47',
  French: '#4787e8',
  German: '#9b59e8',
  American: '#47c878',
  Dutch: '#e8c547',
}

const TopArtistsChart = () => {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(t)
  }, [])

  const max = topArtists[0].count

  return (
    <div>
      <ul className='artist-bar-list'>
        {topArtists.map((artist, i) => (
          <li key={artist.name} className='artist-bar-item'>
            <span className='artist-bar-rank'>{i + 1}</span>
            <span className='artist-bar-name'>{artist.name}</span>
            <div className='artist-bar-track'>
              <div
                className='artist-bar-fill'
                style={{
                  width: animate ? `${(artist.count / max) * 100}%` : '0%',
                  backgroundColor: natColors[artist.nat] || '#e8c547',
                  transitionDelay: `${i * 80}ms`,
                }}
              />
            </div>
            <span className='artist-bar-count'>
              {animate && (
                <CountUp start={0} end={artist.count} duration={2} delay={i * 0.08} />
              )}
            </span>
          </li>
        ))}
      </ul>
      <div className='nat-legend' style={{ marginTop: 12 }}>
        {Object.entries(natColors).map(([nat, color]) => (
          <div key={nat} className='legend-item'>
            <span className='legend-dot' style={{ backgroundColor: color }} />
            <span className='legend-label'>{nat}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopArtistsChart