import { Link } from 'react-router-dom'
import { Search, Shield, Star, Clock, MapPin, CheckCircle2, ArrowRight, Users, Heart, Sparkles, Baby, ChefHat, PawPrint, Leaf, Car, Accessibility, Quote, Play, TrendingUp } from 'lucide-react'
import { categories, caregivers, testimonials, ethnicCommunities } from '../data/caregivers'

export default function Home() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <TrustBar />
      <CategoriesSection />
      <HowItWorksSection />
      <FeaturedCaregiversSection />
      <CommunitySection />
      <TestimonialsSection />
      <SafetySection />
      <CTASection />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-warm-50 pt-12 pb-20 lg:pt-20 lg:pb-32">
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-100 rounded-full blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-warm-100 rounded-full blur-3xl opacity-30"></div>
      
      <div className="section-padding relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary-100/60 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
              <Shield className="w-4 h-4" />
              All caregivers verified & background checked
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Find Trusted
              <span className="text-gradient from-primary-600 to-primary-400 block">
                Caregivers
              </span>
              In Your Community
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              From babysitters and home cooks to elder care and pet sitters - connect with verified 
              caregivers who match your culture, language, and needs. Pay securely through the app.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-2 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-4">
                <Search className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="What care do you need?" 
                  className="w-full py-3 outline-none text-gray-700 placeholder:text-gray-400"
                />
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 border-t sm:border-t-0 sm:border-l border-gray-100">
                <MapPin className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Your location" 
                  className="w-full py-3 outline-none text-gray-700 placeholder:text-gray-400"
                />
              </div>
              <Link to="/search" className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap">
                <Search className="w-4 h-4" />
                Search
              </Link>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 pt-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-sage-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">15,000+</p>
                  <p className="text-xs text-gray-500">Verified Caregivers</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-warm-100 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-warm-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">4.9/5</p>
                  <p className="text-xs text-gray-500">Average Rating</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">100%</p>
                  <p className="text-xs text-gray-500">Background Checked</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-xl h-48">
                <img src="https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=400&h=300&fit=crop" alt="Caregiver with child" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl h-64">
                <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop" alt="Home cooking" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden shadow-xl h-64">
                <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=400&h=400&fit=crop" alt="Elder care" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl h-48">
                <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop" alt="Pet care" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustBar() {
  return (
    <section className="bg-white border-y border-gray-100 py-6">
      <div className="section-padding">
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-sage-500" />
            <span>ID Verified</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary-500" />
            <span>Background Checked</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-warm-500" />
            <span>Reviewed & Rated</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-500" />
            <span>Ongoing Monitoring</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-coral-500" />
            <span>Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  const iconMap = { Baby, Heart, ChefHat, PawPrint, Sparkles, Accessibility, Leaf, Car }
  
  return (
    <section className="py-20 bg-white">
      <div className="section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Every Type of Care, One Platform
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you need a babysitter for tonight or a daily home cook who specializes 
            in your culture&apos;s cuisine - we have you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Heart
            return (
              <Link 
                key={cat.id} 
                to={`/search?category=${cat.id}`}
                className="card-hover p-6 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${cat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{cat.description}</p>
                <p className="text-xs text-primary-600 font-medium">{cat.count.toLocaleString()} caregivers available</p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  const steps = [
    {
      step: 1,
      title: 'Search & Filter',
      description: 'Browse caregivers by category, location, language, ethnicity, availability, and budget.',
      icon: Search,
      color: 'bg-primary-100 text-primary-600',
    },
    {
      step: 2,
      title: 'Review Profiles',
      description: 'Check verified reviews, certifications, background checks, and video introductions.',
      icon: Users,
      color: 'bg-warm-100 text-warm-600',
    },
    {
      step: 3,
      title: 'Book & Pay Securely',
      description: 'Schedule one-time or recurring services and pay safely through the app.',
      icon: Shield,
      color: 'bg-sage-100 text-sage-600',
    },
    {
      step: 4,
      title: 'Get Care, Leave Reviews',
      description: 'Receive quality care, rate your experience, and build lasting relationships.',
      icon: Star,
      color: 'bg-coral-100 text-coral-600',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="section-padding">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            How CareConnect Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Finding trusted care has never been easier. Our platform connects you with verified 
            caregivers in just a few simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="text-center relative">
              <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center mx-auto mb-6`}>
                <item.icon className="w-7 h-7" />
              </div>
              <div className="absolute -top-2 -right-2 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 lg:-top-4 w-8 h-8 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-400">
                {item.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/how-it-works" className="btn-secondary inline-flex items-center gap-2">
            Learn More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function FeaturedCaregiversSection() {
  const featured = caregivers.slice(0, 4)

  return (
    <section className="py-20 bg-white">
      <div className="section-padding">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Top-Rated Caregivers
            </h2>
            <p className="text-gray-600">Hand-picked professionals loved by their communities</p>
          </div>
          <Link to="/search" className="btn-secondary text-sm inline-flex items-center gap-2 self-start sm:self-auto">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((cg) => (
            <Link key={cg.id} to={`/caregiver/${cg.id}`} className="card-hover overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={cg.photo} 
                  alt={cg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {cg.premiumMember && (
                  <div className="absolute top-3 left-3 badge-premium text-xs">
                    <Star className="w-3 h-3 mr-1" fill="currentColor" /> Premium
                  </div>
                )}
                {cg.verified && (
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-5 h-5 text-sage-500" />
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{cg.name}</h3>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-warm-400" fill="currentColor" />
                    <span className="font-medium">{cg.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-2">{cg.subcategories.join(', ')}</p>
                <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                  <MapPin className="w-3 h-3" />
                  <span>{cg.distance} away</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-primary-600 font-semibold">${cg.hourlyRate}/hr</span>
                  <span className="text-xs text-gray-400">{cg.reviews} reviews</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function CommunitySection() {
  const featured = ethnicCommunities.slice(0, 8)
  
  return (
    <section className="py-20 bg-gradient-to-br from-warm-50 to-primary-50">
      <div className="section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Find Care From Your Community
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with caregivers who speak your language, understand your culture, 
            and can prepare your favorite cuisine.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {featured.map((community) => (
            <Link
              key={community.id}
              to={`/search?ethnicity=${community.id}`}
              className="card-hover p-4 text-center"
            >
              <div className="text-3xl mb-2">{community.flag}</div>
              <p className="text-sm font-medium text-gray-700">{community.name}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/community" className="text-primary-600 font-medium text-sm hover:text-primary-700 inline-flex items-center gap-1">
            See all 16+ communities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Loved by Families & Caregivers
          </h2>
          <p className="text-lg text-gray-600">Real stories from our community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="card p-8 relative">
              <Quote className="w-8 h-8 text-primary-100 absolute top-6 right-6" />
              <div className="flex items-center gap-3 mb-4">
                <img src={t.photo} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warm-400" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SafetySection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-600/20 text-primary-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Your Safety, Our Priority
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Rigorous Verification for Complete Peace of Mind
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Every caregiver on CareConnect goes through our comprehensive verification process. 
              We believe trust shouldn&apos;t be optional - it should be the standard.
            </p>
            <div className="space-y-4">
              {[
                { title: 'Identity Verification', desc: 'Government-issued ID verified through secure systems' },
                { title: 'Criminal Background Check', desc: 'Comprehensive national and county-level checks' },
                { title: 'Reference Verification', desc: 'Professional and personal references contacted and verified' },
                { title: 'Ongoing Monitoring', desc: 'Continuous criminal database monitoring after approval' },
                { title: 'Skills Assessment', desc: 'Category-specific skills and certifications validated' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-600/20 to-sage-600/20 rounded-3xl p-8 border border-gray-700/50">
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-gray-800/50 rounded-xl p-4">
                  <span className="text-sm text-gray-300">Background Check</span>
                  <span className="badge bg-sage-500/20 text-sage-300 text-xs">Passed</span>
                </div>
                <div className="flex items-center justify-between bg-gray-800/50 rounded-xl p-4">
                  <span className="text-sm text-gray-300">Identity Verified</span>
                  <span className="badge bg-sage-500/20 text-sage-300 text-xs">Confirmed</span>
                </div>
                <div className="flex items-center justify-between bg-gray-800/50 rounded-xl p-4">
                  <span className="text-sm text-gray-300">References</span>
                  <span className="badge bg-sage-500/20 text-sage-300 text-xs">3/3 Verified</span>
                </div>
                <div className="flex items-center justify-between bg-gray-800/50 rounded-xl p-4">
                  <span className="text-sm text-gray-300">CPR Certification</span>
                  <span className="badge bg-sage-500/20 text-sage-300 text-xs">Valid</span>
                </div>
                <div className="flex items-center justify-between bg-gray-800/50 rounded-xl p-4">
                  <span className="text-sm text-gray-300">Continuous Monitoring</span>
                  <span className="badge bg-primary-500/20 text-primary-300 text-xs">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
      <div className="section-padding text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Ready to Find Your Perfect Caregiver?
        </h2>
        <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of families who have found trusted, verified caregivers through CareConnect. 
          Or start earning as a caregiver today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/search" className="bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-xl inline-flex items-center justify-center gap-2">
            <Search className="w-5 h-5" />
            Find a Caregiver
          </Link>
          <Link to="/become-caregiver" className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Become a Caregiver
          </Link>
        </div>
      </div>
    </section>
  )
}
