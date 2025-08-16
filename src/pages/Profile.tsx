import React, { memo, useEffect } from 'react'
import { PerformanceMonitor } from '../utils/performance'

const Profile: React.FC = memo(() => {
  useEffect(() => {
    PerformanceMonitor.markInteraction('profile-page-load')
  }, [])

  return (
    <div className="page profile-page">
      <header className="page-header">
        <h1>Your Profile</h1>
        <p>Manage your music trading profile</p>
      </header>
      
      <section className="profile-content">
        <div className="profile-grid">
          <div className="profile-info">
            <h2>Profile Information</h2>
            <div className="info-card">
              <p><strong>Username:</strong> MusicLover2024</p>
              <p><strong>Member Since:</strong> January 2024</p>
              <p><strong>Trades Completed:</strong> 15</p>
              <p><strong>Rating:</strong> ⭐⭐⭐⭐⭐</p>
            </div>
          </div>
          
          <div className="profile-stats">
            <h2>Trading Stats</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>15</h3>
                <p>Successful Trades</p>
              </div>
              <div className="stat-card">
                <h3>42</h3>
                <p>Tracks Shared</p>
              </div>
              <div className="stat-card">
                <h3>8</h3>
                <p>Genres Explored</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
})

Profile.displayName = 'Profile'

export default Profile