import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, MapPin, Filter, Star, CheckCircle2, Clock, DollarSign, ChevronDown, X, SlidersHorizontal, Grid, List } from 'lucide-react'
import { caregivers, categories, ethnicCommunities } from '../data/caregivers'

export default function Search() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || ''
  const initialEthnicity = searchParams.get('ethnicity') || ''
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedEthnicity, setSelectedEthnicity] = useState(initialEthnicity)
  const [priceRange, setPriceRange] = useState([0, 100])
  const [sortBy, setSortBy] = useState('recommended')
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCaregivers = caregivers.filter(cg => {
    if (selectedCategory && cg.category !== selectedCategory) return false
    if (selectedEthnicity && cg.ethnicity !== selectedEthnicity) return false
    if (cg.hourlyRate < priceRange[0] || cg.hourlyRate > priceRange[1]) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return cg.name.toLowerCase().includes(query) || 
        cg.subcategories.some(s => s.toLowerCase().includes(query)) ||
        cg.bio.toLowerCase().includes(query)
    }
    return true
  })

  const sortedCaregivers = [...filteredCaregivers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'price-low') return a.hourlyRate - b.hourlyRate
    if (sortBy === 'price-high') return b.hourlyRate - a.hourlyRate
    if (sortBy === 'reviews') return b.reviews - a.reviews
    return b.rating * b.reviews - a.rating * a.reviews
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b border-gray-100 sticky top-16 lg:top-20 z-30">
        <div className="section-padding py-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5">
              <SearchIcon className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for caregivers, services, skills..." 
                className="w-full bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5 md:w-64">
              <MapPin className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Location" 
                defaultValue="San Francisco, CA"
                className="w-full bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center gap-2 md:hidden"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="section-padding py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-white overflow-y-auto p-6' : 'hidden'} md:block md:relative md:w-72 md:flex-shrink-0`}>
            {showFilters && (
              <div className="flex items-center justify-between mb-6 md:hidden">
                <h3 className="font-bold text-lg">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
            )}
            
            <div className="space-y-6">
              {/* Category Filter */}
              <FilterSection title="Category">
                <div className="space-y-2">
                  <button 
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!selectedCategory ? 'bg-primary-50 text-primary-700 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}
                  >
                    All Categories
                  </button>
                  {categories.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat.id ? 'bg-primary-50 text-primary-700 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}
                    >
                      {cat.name} <span className="text-xs text-gray-400">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Community Filter */}
              <FilterSection title="Community / Ethnicity">
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  <button 
                    onClick={() => setSelectedEthnicity('')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!selectedEthnicity ? 'bg-primary-50 text-primary-700 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}
                  >
                    All Communities
                  </button>
                  {ethnicCommunities.map(ec => (
                    <button 
                      key={ec.id}
                      onClick={() => setSelectedEthnicity(ec.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedEthnicity === ec.id ? 'bg-primary-50 text-primary-700 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}
                    >
                      {ec.flag} {ec.name}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Price Range */}
              <FilterSection title="Hourly Rate">
                <div className="px-2">
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-primary-600"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}/hr</span>
                  </div>
                </div>
              </FilterSection>

              {/* Availability */}
              <FilterSection title="Availability">
                <div className="space-y-2">
                  {['Weekday Mornings', 'Weekday Afternoons', 'Weekday Evenings', 'Weekends', 'Overnight', 'Live-in'].map(time => (
                    <label key={time} className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                      {time}
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Verification */}
              <FilterSection title="Verification">
                <div className="space-y-2">
                  {['Background Checked', 'ID Verified', 'References Verified', 'Certified'].map(v => (
                    <label key={v} className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                      {v}
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Languages */}
              <FilterSection title="Languages">
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {['English', 'Spanish', 'Hindi', 'Mandarin', 'Tagalog', 'Korean', 'Japanese', 'Farsi', 'Arabic', 'French'].map(lang => (
                    <label key={lang} className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                      {lang}
                    </label>
                  ))}
                </div>
              </FilterSection>
            </div>

            {showFilters && (
              <div className="mt-6 md:hidden">
                <button onClick={() => setShowFilters(false)} className="btn-primary w-full">
                  Show {sortedCaregivers.length} Results
                </button>
              </div>
            )}
          </aside>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">{sortedCaregivers.length}</span> caregivers found
              </p>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                  >
                    <Grid className="w-4 h-4 text-gray-600" />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                  >
                    <List className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rated</option>
                  <option value="reviews">Most Reviews</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedCategory || selectedEthnicity) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full text-sm">
                    {categories.find(c => c.id === selectedCategory)?.name}
                    <button onClick={() => setSelectedCategory('')}><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                {selectedEthnicity && (
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full text-sm">
                    {ethnicCommunities.find(c => c.id === selectedEthnicity)?.name}
                    <button onClick={() => setSelectedEthnicity('')}><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
              </div>
            )}

            {/* Results Grid */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5' : 'space-y-4'}>
              {sortedCaregivers.map((cg) => (
                viewMode === 'grid' ? (
                  <CaregiverCard key={cg.id} caregiver={cg} />
                ) : (
                  <CaregiverListItem key={cg.id} caregiver={cg} />
                )
              ))}
            </div>

            {sortedCaregivers.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <SearchIcon className="w-7 h-7 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">No caregivers found</h3>
                <p className="text-gray-500 text-sm">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterSection({ title, children }) {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between mb-3"
      >
        <h4 className="font-semibold text-sm text-gray-900">{title}</h4>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && children}
    </div>
  )
}

function CaregiverCard({ caregiver: cg }) {
  return (
    <Link to={`/caregiver/${cg.id}`} className="card-hover overflow-hidden group">
      <div className="relative h-44 overflow-hidden">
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
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-sm font-semibold text-primary-700">
          ${cg.hourlyRate}/hr
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-900 flex items-center gap-1.5">
            {cg.name}
            {cg.verified && <CheckCircle2 className="w-4 h-4 text-sage-500" />}
          </h3>
        </div>
        <p className="text-sm text-gray-500 mb-2">{cg.subcategories.slice(0, 2).join(' · ')}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{cg.distance}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{cg.experience}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-warm-400" fill="currentColor" />
            <span className="text-sm font-medium">{cg.rating}</span>
            <span className="text-xs text-gray-400">({cg.reviews})</span>
          </div>
          <div className="flex gap-1">
            {cg.languages.slice(0, 2).map(l => (
              <span key={l} className="text-xs bg-gray-100 px-2 py-0.5 rounded">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}

function CaregiverListItem({ caregiver: cg }) {
  return (
    <Link to={`/caregiver/${cg.id}`} className="card-hover flex overflow-hidden group">
      <div className="w-32 sm:w-48 flex-shrink-0 overflow-hidden">
        <img 
          src={cg.photo} 
          alt={cg.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 flex-1 min-w-0">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-900 flex items-center gap-1.5">
            {cg.name}
            {cg.verified && <CheckCircle2 className="w-4 h-4 text-sage-500" />}
            {cg.premiumMember && <Star className="w-4 h-4 text-warm-400" fill="currentColor" />}
          </h3>
          <span className="text-primary-600 font-semibold">${cg.hourlyRate}/hr</span>
        </div>
        <p className="text-sm text-gray-500 mb-2">{cg.subcategories.join(' · ')}</p>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{cg.bio}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-warm-400" fill="currentColor" />{cg.rating} ({cg.reviews} reviews)</span>
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{cg.distance}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{cg.experience}</span>
        </div>
      </div>
    </Link>
  )
}
