import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Star, CheckCircle2, Shield, MapPin, Clock, Calendar, MessageSquare, Heart, Share2, Flag, Award, Languages, Utensils, ChevronRight, Play } from 'lucide-react'
import { caregivers, reviews } from '../data/caregivers'

export default function CaregiverProfile() {
  const { id } = useParams()
  const caregiver = caregivers.find(c => c.id === parseInt(id)) || caregivers[0]
  const caregiverReviews = reviews.filter(r => r.caregiverId === caregiver.id)
  const [activeTab, setActiveTab] = useState('about')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="section-padding py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Photo & Quick Actions */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img 
                  src={caregiver.photo} 
                  alt={caregiver.name}
                  className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl object-cover shadow-lg"
                />
                {caregiver.verified && (
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-sage-500 rounded-full flex items-center justify-center border-4 border-white">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">{caregiver.name}</h1>
                    {caregiver.premiumMember && (
                      <span className="badge-premium text-xs">
                        <Star className="w-3 h-3 mr-1" fill="currentColor" /> Premium
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-3">{caregiver.subcategories.join(' · ')}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" /> {caregiver.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> {caregiver.experience} experience
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" /> {caregiver.availability}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
                    <Heart className="w-5 h-5 text-gray-500" />
                  </button>
                  <button className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
                    <Share2 className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-warm-400" fill="currentColor" />
                    <span className="text-xl font-bold text-gray-900">{caregiver.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{caregiver.reviews} reviews</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900">{caregiver.completedJobs}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Jobs completed</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-primary-600">${caregiver.hourlyRate}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Per hour</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-sage-600">{caregiver.responseTime.includes('15') ? '15 min' : caregiver.responseTime.includes('30') ? '30 min' : '1-2 hr'}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Response time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="section-padding py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex border-b border-gray-100">
                {['about', 'reviews', 'availability'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 text-sm font-medium capitalize transition-colors ${
                      activeTab === tab 
                        ? 'text-primary-600 border-b-2 border-primary-600' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              
              <div className="p-6">
                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">About Me</h3>
                      <p className="text-gray-600 leading-relaxed">{caregiver.bio}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Languages</h3>
                      <div className="flex flex-wrap gap-2">
                        {caregiver.languages.map(lang => (
                          <span key={lang} className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-700">{lang}</span>
                        ))}
                      </div>
                    </div>

                    {caregiver.cuisine && (
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Cuisine Specialties</h3>
                        <div className="flex flex-wrap gap-2">
                          {caregiver.cuisine.map(c => (
                            <span key={c} className="px-3 py-1.5 bg-warm-50 text-warm-700 rounded-lg text-sm">{c}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Certifications</h3>
                      <div className="space-y-2">
                        {caregiver.certifications.map(cert => (
                          <div key={cert} className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-primary-500" />
                            <span className="text-sm text-gray-700">{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {/* Rating Summary */}
                    <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-gray-900">{caregiver.rating}</p>
                        <div className="flex gap-0.5 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-warm-400" fill="currentColor" />
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{caregiver.reviews} reviews</p>
                      </div>
                      <div className="flex-1 space-y-1.5">
                        {[5, 4, 3, 2, 1].map(star => (
                          <div key={star} className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 w-3">{star}</span>
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-warm-400 rounded-full"
                                style={{ width: star === 5 ? '85%' : star === 4 ? '12%' : '3%' }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Individual Reviews */}
                    {caregiverReviews.length > 0 ? caregiverReviews.map(review => (
                      <div key={review.id} className="pb-6 border-b border-gray-100 last:border-0">
                        <div className="flex items-center gap-3 mb-3">
                          <img src={review.avatar} alt={review.reviewer} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{review.reviewer}</p>
                            <p className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                          </div>
                          <div className="ml-auto flex gap-0.5">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 text-warm-400" fill="currentColor" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
                      </div>
                    )) : (
                      <p className="text-gray-500 text-sm">No reviews displayed yet for this demo.</p>
                    )}
                  </div>
                )}

                {activeTab === 'availability' && (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600 mb-4">
                      {caregiver.name} is typically available: <strong>{caregiver.availability}</strong>
                    </p>
                    <div className="grid grid-cols-7 gap-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                        <div key={day} className="text-center">
                          <p className="text-xs text-gray-500 mb-2">{day}</p>
                          <div className={`h-8 rounded-lg flex items-center justify-center text-xs font-medium ${
                            i < 5 ? 'bg-sage-100 text-sage-700' : 'bg-gray-100 text-gray-400'
                          }`}>
                            {i < 5 ? '✓' : '—'}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-primary-50 rounded-xl p-4 mt-6">
                      <p className="text-sm text-primary-700 font-medium mb-1">Need a specific time?</p>
                      <p className="text-xs text-primary-600">Book a time slot to send a request. {caregiver.name} will confirm within their response time.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Verification Badge */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary-500" />
                Verification Status
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Identity Verified', status: true },
                  { label: 'Background Check', status: true },
                  { label: 'References Checked', status: true },
                  { label: 'Certifications Verified', status: true },
                  { label: 'Continuous Monitoring', status: true },
                  { label: 'Insurance Coverage', status: caregiver.premiumMember },
                ].map(item => (
                  <div key={item.label} className={`flex items-center gap-2 p-3 rounded-lg ${item.status ? 'bg-sage-50' : 'bg-gray-50'}`}>
                    <CheckCircle2 className={`w-4 h-4 ${item.status ? 'text-sage-500' : 'text-gray-300'}`} />
                    <span className={`text-sm ${item.status ? 'text-sage-700' : 'text-gray-400'}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Widget */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-28">
              <div className="text-center mb-6">
                <p className="text-3xl font-bold text-gray-900">${caregiver.hourlyRate}<span className="text-base font-normal text-gray-500">/hr</span></p>
                <p className="text-sm text-gray-500 mt-1">{caregiver.responseTime}</p>
              </div>

              <Link 
                to={`/booking/${caregiver.id}`}
                className="btn-primary w-full flex items-center justify-center gap-2 mb-3"
              >
                <Calendar className="w-4 h-4" />
                Book Now
              </Link>
              
              <button className="btn-secondary w-full flex items-center justify-center gap-2 mb-4">
                <MessageSquare className="w-4 h-4" />
                Send Message
              </button>

              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Member since</span>
                  <span className="text-gray-700">{new Date(caregiver.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Jobs completed</span>
                  <span className="text-gray-700">{caregiver.completedJobs}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Repeat clients</span>
                  <span className="text-gray-700">87%</span>
                </div>
              </div>

              <button className="flex items-center justify-center gap-1 text-xs text-gray-400 hover:text-gray-600 mt-4 w-full transition-colors">
                <Flag className="w-3 h-3" /> Report this profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
