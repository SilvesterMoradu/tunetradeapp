import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingSpinner from './components/LoadingSpinner'
import Navigation from './components/Navigation'

// Lazy load components for code splitting
const Home = lazy(() => import('./pages/Home'))
const Trade = lazy(() => import('./pages/Trade'))
const Music = lazy(() => import('./pages/Music'))
const Profile = lazy(() => import('./pages/Profile'))

function App() {
  return (
    <div className="app">
      <Navigation />
      <main className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/trade" element={<Trade />} />
              <Route path="/music" element={<Music />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}

export default App