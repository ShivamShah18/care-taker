import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Search, Bell, MessageSquare, User, Shield, Heart } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isHome ? 'bg-white/95 backdrop-blur-md' : 'bg-white shadow-sm'}`}>
      <div className="section-padding">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Care<span className="text-primary-600">Connect</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/search">Find Caregivers</NavLink>
            <NavLink to="/community">Communities</NavLink>
            <NavLink to="/how-it-works">How It Works</NavLink>
            <NavLink to="/become-caregiver">Become a Caregiver</NavLink>
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-coral-500 rounded-full"></span>
            </button>
            <Link to="/messages" className="p-2 rounded-xl hover:bg-gray-100 transition-colors relative">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
            </Link>
            <div className="w-px h-6 bg-gray-200 mx-2"></div>
            <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors px-3 py-2">
              Log In
            </Link>
            <Link to="/signup" className="btn-primary text-sm !px-5 !py-2.5">
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl animate-slide-up">
          <div className="p-4 space-y-1">
            <MobileNavLink to="/search" onClick={() => setIsOpen(false)}>Find Caregivers</MobileNavLink>
            <MobileNavLink to="/community" onClick={() => setIsOpen(false)}>Communities</MobileNavLink>
            <MobileNavLink to="/how-it-works" onClick={() => setIsOpen(false)}>How It Works</MobileNavLink>
            <MobileNavLink to="/become-caregiver" onClick={() => setIsOpen(false)}>Become a Caregiver</MobileNavLink>
            <MobileNavLink to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</MobileNavLink>
            <MobileNavLink to="/messages" onClick={() => setIsOpen(false)}>Messages</MobileNavLink>
            <div className="pt-3 mt-3 border-t border-gray-100 flex gap-3">
              <Link to="/login" className="flex-1 btn-secondary text-center text-sm" onClick={() => setIsOpen(false)}>Log In</Link>
              <Link to="/signup" className="flex-1 btn-primary text-center text-sm" onClick={() => setIsOpen(false)}>Sign Up</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function NavLink({ to, children }) {
  const location = useLocation()
  const isActive = location.pathname === to
  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
        isActive 
          ? 'bg-primary-50 text-primary-700' 
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
      }`}
    >
      {children}
    </Link>
  )
}

function MobileNavLink({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 font-medium"
    >
      {children}
    </Link>
  )
}
