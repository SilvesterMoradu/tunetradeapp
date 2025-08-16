import React, { memo, useEffect } from 'react'
import { PerformanceMonitor } from '../utils/performance'

const Music: React.FC = memo(() => {
  useEffect(() => {
    PerformanceMonitor.markInteraction('music-page-load')
  }, [])

  return (
    <div className="page music-page">
      <header className="page-header">
        <h1>Music Library</h1>
        <p>Discover and explore amazing tracks</p>
      </header>
      
      <section className="music-content">
        <div className="music-grid">
          <div className="music-category">
            <h2>Featured Tracks</h2>
            <div className="track-grid">
              <div className="music-card">
                <h3>Electronic Vibes</h3>
                <p>Artist: DJ Sample</p>
                <button className="btn btn-small">Play</button>
              </div>
              <div className="music-card">
                <h3>Acoustic Dreams</h3>
                <p>Artist: Folk Artist</p>
                <button className="btn btn-small">Play</button>
              </div>
            </div>
          </div>
          
          <div className="music-category">
            <h2>New Releases</h2>
            <div className="track-grid">
              <div className="music-card">
                <h3>Jazz Fusion</h3>
                <p>Artist: Jazz Collective</p>
                <button className="btn btn-small">Play</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
})

Music.displayName = 'Music'

export default Music