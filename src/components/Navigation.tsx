import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navigation: React.FC = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/trade', label: 'Trade' },
    { path: '/music', label: 'Music' },
    { path: '/profile', label: 'Profile' }
  ]

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          TuneTrade
        </Link>
        <ul className="nav-list">
          {navItems.map(({ path, label }) => (
            <li key={path} className="nav-item">
              <Link 
                to={path} 
                className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                // Prefetch on hover for instant navigation
                onMouseEnter={() => {
                  if (location.pathname !== path) {
                    // Prefetch the page component
                    const pageMap: Record<string, () => Promise<any>> = {
                      'Home': () => import('../pages/Home'),
                      'Trade': () => import('../pages/Trade'),
                      'Music': () => import('../pages/Music'),
                      'Profile': () => import('../pages/Profile')
                    }
                    pageMap[label]?.()
                  }
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navigation