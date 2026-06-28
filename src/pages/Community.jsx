import { Link } from 'react-router-dom'
import { Users, Star, MapPin, ArrowRight, Globe, Utensils, Languages } from 'lucide-react'
import { ethnicCommunities, caregivers } from '../data/caregivers'

export default function Community() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-warm-50 to-primary-50 py-16">
        <div className="section-padding text-center">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Care From Your <span className="text-gradient from-warm-600 to-primary-600">Community</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find caregivers who speak your language, understand your traditions, and can prepare 
            your family&apos;s favorite meals. Cultural connection matters.
          </p>
        </div>
      </section>

      {/* All Communities */}
      <section className="py-16">
        <div className="section-padding">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Browse by Community</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ethnicCommunities.map((community) => {
              const communityCaregeivers = caregivers.filter(c => c.ethnicity === community.id)
              return (
                <Link 
                  key={community.id} 
                  to={`/search?ethnicity=${community.id}`}
                  className="card-hover p-6 group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{community.flag}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">{community.name}</h3>
                      <p className="text-xs text-gray-500">{communityCaregeivers.length || 'Many'} caregivers</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2">
                      <Languages className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-500">{community.languages.slice(0, 3).join(', ')}</p>
                    </div>
                    {community.cuisines && (
                      <div className="flex items-start gap-2">
                        <Utensils className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-gray-500">{community.cuisines.slice(0, 3).join(', ')}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center text-primary-600 text-sm font-medium group-hover:gap-2 transition-all">
                    Browse caregivers <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cultural Cooking Feature */}
      <section className="py-16 bg-white">
        <div className="section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Home-Cooked Meals From Every Culture
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Missing the taste of home? Find experienced cooks who specialize in authentic cuisine 
                from your culture. From daily meal prep to special occasion cooking - bring the flavors 
                of your heritage to your table.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  'Authentic recipes passed down through generations',
                  'Fresh ingredients, traditional spices and techniques',
                  'Customized to dietary restrictions and preferences',
                  'Available for daily, weekly, or special occasions',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Star className="w-4 h-4 text-warm-400 flex-shrink-0" fill="currentColor" />
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/search?category=cooking" className="btn-warm inline-flex items-center gap-2">
                <Utensils className="w-4 h-4" />
                Find a Cook
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&h=300&fit=crop" alt="Indian food" className="rounded-2xl shadow-lg" />
              <img src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=300&h=300&fit=crop" alt="Asian food" className="rounded-2xl shadow-lg mt-8" />
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=300&fit=crop" alt="Mediterranean food" className="rounded-2xl shadow-lg" />
              <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=300&fit=crop" alt="Mexican food" className="rounded-2xl shadow-lg mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Language Care */}
      <section className="py-16 bg-gray-50">
        <div className="section-padding text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Care in Your Language</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Communication is key to great care. Find caregivers who speak your family&apos;s preferred 
            language, especially important for elder care and child development.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['English', 'Spanish', 'Hindi', 'Mandarin', 'Tagalog', 'Korean', 'Japanese', 'Farsi', 'Arabic', 'French', 'Portuguese', 'Vietnamese', 'Thai', 'Italian', 'Yoruba', 'Igbo'].map(lang => (
              <Link
                key={lang}
                to={`/search?language=${lang.toLowerCase()}`}
                className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 border border-gray-200 hover:border-primary-200 transition-all"
              >
                {lang}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
