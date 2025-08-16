import React, { memo, useEffect } from 'react'
import { PerformanceMonitor } from '../utils/performance'

const Trade: React.FC = memo(() => {
  useEffect(() => {
    PerformanceMonitor.markInteraction('trade-page-load')
  }, [])

  return (
    <div className="page trade-page">
      <header className="page-header">
        <h1>Music Trading Hub</h1>
        <p>Exchange your tracks with fellow musicians</p>
      </header>
      
      <section className="trading-interface">
        <div className="trade-grid">
          <div className="trade-section">
            <h2>Available Tracks</h2>
            <div className="track-list">
              <div className="track-item">
                <span>Sample Track 1</span>
                <button className="btn btn-small">Trade</button>
              </div>
              <div className="track-item">
                <span>Sample Track 2</span>
                <button className="btn btn-small">Trade</button>
              </div>
            </div>
          </div>
          
          <div className="trade-section">
            <h2>Your Collection</h2>
            <div className="track-list">
              <div className="track-item">
                <span>Your Track 1</span>
                <button className="btn btn-small">Offer</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
})

Trade.displayName = 'Trade'

export default Trade