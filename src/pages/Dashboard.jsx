import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, DollarSign, Star, MessageSquare, Bell, Settings, User, TrendingUp, CheckCircle2, XCircle, AlertCircle, MapPin, ChevronRight } from 'lucide-react'
import { caregivers } from '../data/caregivers'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [userType, setUserType] = useState('client') // client or caregiver

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="section-padding py-8">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Sarah</h1>
            <p className="text-gray-500 text-sm">Here&apos;s what&apos;s happening with your care services</p>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => setUserType('client')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${userType === 'client' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
            >
              Client View
            </button>
            <button 
              onClick={() => setUserType('caregiver')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${userType === 'caregiver' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
            >
              Caregiver View
            </button>
          </div>
        </div>

        {userType === 'client' ? <ClientDashboard /> : <CaregiverDashboard />}
      </div>
    </div>
  )
}

function ClientDashboard() {
  const upcomingBookings = [
    { id: 1, caregiver: caregivers[0], date: 'Dec 18, 2024', time: '10:00 AM - 1:00 PM', status: 'confirmed', service: 'Meal Preparation' },
    { id: 2, caregiver: caregivers[1], date: 'Dec 19, 2024', time: '3:00 PM - 7:00 PM', status: 'confirmed', service: 'After-School Care' },
    { id: 3, caregiver: caregivers[3], date: 'Dec 20, 2024', time: '12:00 PM - 1:00 PM', status: 'pending', service: 'Dog Walking' },
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Calendar} label="Upcoming Bookings" value="3" color="bg-primary-100 text-primary-600" />
        <StatCard icon={CheckCircle2} label="Completed Sessions" value="47" color="bg-sage-100 text-sage-600" />
        <StatCard icon={Star} label="Favorite Caregivers" value="5" color="bg-warm-100 text-warm-600" />
        <StatCard icon={DollarSign} label="This Month" value="$420" color="bg-coral-100 text-coral-600" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Bookings */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-900">Upcoming Bookings</h2>
            <Link to="/search" className="text-sm text-primary-600 font-medium hover:text-primary-700">Book New</Link>
          </div>
          <div className="space-y-4">
            {upcomingBookings.map(booking => (
              <div key={booking.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <img src={booking.caregiver.photo} alt={booking.caregiver.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{booking.caregiver.name}</p>
                  <p className="text-xs text-gray-500">{booking.service}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{booking.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{booking.time}</span>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  booking.status === 'confirmed' ? 'bg-sage-100 text-sage-700' : 'bg-warm-100 text-warm-700'
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link to="/search" className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <span className="text-sm text-gray-700">Find a Caregiver</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
              <Link to="/messages" className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <span className="text-sm text-gray-700">Messages (2 new)</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
              <Link to="#" className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <span className="text-sm text-gray-700">Payment History</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
              <Link to="#" className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <span className="text-sm text-gray-700">Leave a Review</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-2">Refer a Friend</h3>
            <p className="text-sm text-primary-100 mb-4">Earn $25 for every friend who books their first session.</p>
            <button className="bg-white text-primary-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors w-full">
              Share Referral Link
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CaregiverDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="This Week" value="$840" color="bg-sage-100 text-sage-600" trend="+12%" />
        <StatCard icon={Calendar} label="Upcoming Jobs" value="8" color="bg-primary-100 text-primary-600" />
        <StatCard icon={Star} label="Your Rating" value="4.92" color="bg-warm-100 text-warm-600" />
        <StatCard icon={TrendingUp} label="Profile Views" value="156" color="bg-coral-100 text-coral-600" trend="+8%" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Incoming Requests */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-6">New Requests</h2>
          <div className="space-y-4">
            {[
              { name: 'Amanda P.', service: 'Weekly Meal Prep (Indian)', schedule: 'Mon & Wed, 4-6 PM', budget: '$35/hr' },
              { name: 'Tom H.', service: 'Dog Walking', schedule: 'Daily, 12 PM', budget: '$25/hr' },
              { name: 'Lisa R.', service: 'After-School Babysitting', schedule: 'Mon-Fri, 3-6 PM', budget: '$28/hr' },
            ].map((req, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-sm font-bold text-primary-600">
                  {req.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{req.name}</p>
                  <p className="text-xs text-gray-500">{req.service}</p>
                  <p className="text-xs text-gray-400">{req.schedule} · {req.budget}</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-sage-500 text-white text-xs rounded-lg font-medium hover:bg-sage-600">Accept</button>
                  <button className="px-3 py-1.5 bg-gray-200 text-gray-700 text-xs rounded-lg font-medium hover:bg-gray-300">Decline</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Earnings */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Earnings Summary</h3>
          <div className="space-y-4">
            <div className="text-center p-4 bg-sage-50 rounded-xl">
              <p className="text-3xl font-bold text-sage-700">$3,240</p>
              <p className="text-sm text-sage-600">This month</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Completed jobs</span>
                <span className="font-medium text-gray-700">24</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Repeat clients</span>
                <span className="font-medium text-gray-700">87%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Avg. per job</span>
                <span className="font-medium text-gray-700">$135</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Pending payout</span>
                <span className="font-medium text-primary-600">$420</span>
              </div>
            </div>
            <button className="btn-primary w-full text-sm">Request Payout</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color, trend }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className="text-xs font-medium text-sage-600 bg-sage-50 px-2 py-0.5 rounded-full">{trend}</span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  )
}
