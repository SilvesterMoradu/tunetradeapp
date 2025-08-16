import React, { memo, useEffect } from 'react'
import { PerformanceMonitor } from '../utils/performance'

const Home: React.FC = memo(() => {
  useEffect(() => {
    PerformanceMonitor.markInteraction('home-page-load')
  }, [])

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Welcome to TuneTrade</h1>
        <p>The modern platform for music trading and discovery</p>
        <div className="hero-actions">
          <button className="btn btn-primary">Start Trading</button>
          <button className="btn btn-secondary">Explore Music</button>
        </div>
      </section>
      
      <section className="features">
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Discover</h3>
            <p>Find new music from artists around the world</p>
          </div>
          <div className="feature-card">
            <h3>Trade</h3>
            <p>Exchange tracks with other music enthusiasts</p>
          </div>
          <div className="feature-card">
            <h3>Connect</h3>
            <p>Build relationships with musicians and fans</p>
          </div>
        </div>
      </section>
    </div>
  )
})

Home.displayName = 'Home'

export default Home