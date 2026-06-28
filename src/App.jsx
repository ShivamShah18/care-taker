import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Search from './pages/Search'
import CaregiverProfile from './pages/CaregiverProfile'
import Booking from './pages/Booking'
import Dashboard from './pages/Dashboard'
import BecomeCaregiverPage from './pages/BecomeCaregiverPage'
import Community from './pages/Community'
import Messages from './pages/Messages'
import HowItWorks from './pages/HowItWorks'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/caregiver/:id" element={<CaregiverProfile />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/become-caregiver" element={<BecomeCaregiverPage />} />
            <Route path="/community" element={<Community />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
