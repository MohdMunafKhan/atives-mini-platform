import { Routes, Route, Navigate } from 'react-router-dom'
import SiteNavbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import HomeFeed from './components/home/HomeFeed'
import JobsBoard from './components/jobs/JobsBoard'
import ExploreGrid from './components/explore/ExploreGrid'
import ProfilePage from './components/profile/ProfilePage'
import Onboarding from './components/onboarding/Onboarding'

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <SiteNavbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomeFeed />} />
          <Route path="/jobs" element={<JobsBoard />} />
          <Route path="/explore" element={<ExploreGrid />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
