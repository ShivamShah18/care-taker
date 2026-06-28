import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Upload, Shield, DollarSign, Clock, Star, Users, ArrowRight, Camera, Award } from 'lucide-react'
import { categories } from '../data/caregivers'

export default function BecomeCaregiverPage() {
  const [step, setStep] = useState(0) // 0 = landing, 1-5 = registration steps

  if (step === 0) return <BecomeCaregiversLanding onStart={() => setStep(1)} />
  return <RegistrationFlow step={step} setStep={setStep} />
}

function BecomeCaregiversLanding({ onStart }) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-sage-50 via-white to-primary-50 py-20">
        <div className="section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                Turn Your Skills Into
                <span className="text-gradient from-sage-600 to-primary-600 block">
                  A Rewarding Career
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Join 15,000+ caregivers earning $25-$75/hour on CareConnect. Set your own schedule, 
                choose your clients, and build meaningful connections in your community.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={onStart} className="btn-primary flex items-center gap-2">
                  Apply Now <ArrowRight className="w-4 h-4" />
                </button>
                <Link to="/how-it-works" className="btn-secondary">Learn More</Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=500&fit=crop" 
                alt="Caregiver" 
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="section-padding">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Caregivers Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: DollarSign, title: 'Earn More', desc: 'Set your own rates and keep 85% of every booking. Average caregivers earn $3,200/month.', color: 'bg-sage-100 text-sage-600' },
              { icon: Clock, title: 'Flexible Schedule', desc: 'Choose when you work. Accept jobs that fit your life. No minimum hours required.', color: 'bg-primary-100 text-primary-600' },
              { icon: Shield, title: 'Protected & Supported', desc: 'Insurance coverage, secure payments, and 24/7 support. You are never alone.', color: 'bg-warm-100 text-warm-600' },
              { icon: Users, title: 'Build Your Client Base', desc: 'Get matched with families who need exactly what you offer. 87% become repeat clients.', color: 'bg-coral-100 text-coral-600' },
              { icon: Star, title: 'Grow Your Reputation', desc: 'Collect reviews, earn badges, and become a top-rated caregiver in your area.', color: 'bg-purple-100 text-purple-600' },
              { icon: Award, title: 'Professional Development', desc: 'Access free training, certifications, and resources to advance your career.', color: 'bg-sky-100 text-sky-600' },
            ].map((benefit, i) => (
              <div key={i} className="card p-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${benefit.color}`}>
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900">
        <div className="section-padding text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            The application takes about 10 minutes. Once approved, you can start accepting jobs immediately.
          </p>
          <button onClick={onStart} className="btn-primary text-lg px-8 py-4">
            Start Your Application
          </button>
        </div>
      </section>
    </div>
  )
}

function RegistrationFlow({ step, setStep }) {
  const totalSteps = 5

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Step {step} of {totalSteps}</span>
            <span className="text-sm text-gray-500">{Math.round((step / totalSteps) * 100)}% complete</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {step === 1 && (
          <FormStep title="Personal Information" subtitle="Tell us about yourself">
            <div className="space-y-4">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-gray-400" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white">
                    <Upload className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">First Name</label>
                  <input type="text" className="input-field" placeholder="First name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Last Name</label>
                  <input type="text" className="input-field" placeholder="Last name" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                <input type="email" className="input-field" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Phone</label>
                <input type="tel" className="input-field" placeholder="(555) 123-4567" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">City / Location</label>
                <input type="text" className="input-field" placeholder="San Francisco, CA" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Languages Spoken</label>
                <input type="text" className="input-field" placeholder="English, Spanish, Hindi..." />
              </div>
            </div>
            <button onClick={() => setStep(2)} className="btn-primary w-full mt-6">Continue</button>
          </FormStep>
        )}

        {step === 2 && (
          <FormStep title="Services & Expertise" subtitle="What services do you offer?">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">Select Categories (choose all that apply)</label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map(cat => (
                    <label key={cat.id} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-primary-50 transition-colors">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                      <span className="text-sm text-gray-700">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Years of Experience</label>
                <select className="input-field">
                  <option>Less than 1 year</option>
                  <option>1-3 years</option>
                  <option>3-5 years</option>
                  <option>5-10 years</option>
                  <option>10+ years</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Your Hourly Rate ($)</label>
                <input type="number" className="input-field" placeholder="35" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Tell families about yourself</label>
                <textarea rows={4} className="input-field resize-none" placeholder="Describe your experience, approach, and what makes you special..." />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep(3)} className="btn-primary flex-1">Continue</button>
            </div>
          </FormStep>
        )}

        {step === 3 && (
          <FormStep title="Verification" subtitle="Help us verify your identity">
            <div className="space-y-6">
              <div className="bg-primary-50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-primary-700">Why we verify</p>
                    <p className="text-xs text-primary-600">Every caregiver is verified to ensure safety for all families. This includes identity verification, background checks, and reference verification.</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Government-Issued ID</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary-300 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload your driver&apos;s license or passport</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Background Check Consent</label>
                <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
                  <input type="checkbox" className="mt-0.5 rounded border-gray-300 text-primary-600" />
                  <span className="text-sm text-gray-600">I authorize CareConnect to perform a comprehensive background check, including criminal history, sex offender registry, and reference verification.</span>
                </label>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">References (minimum 2)</label>
                <div className="space-y-3">
                  <input type="text" className="input-field" placeholder="Reference 1: Name, Phone, Relationship" />
                  <input type="text" className="input-field" placeholder="Reference 2: Name, Phone, Relationship" />
                  <input type="text" className="input-field" placeholder="Reference 3 (optional)" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(2)} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep(4)} className="btn-primary flex-1">Continue</button>
            </div>
          </FormStep>
        )}

        {step === 4 && (
          <FormStep title="Availability" subtitle="When are you available to work?">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">Available Days</label>
                <div className="flex gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <button
                      key={day}
                      className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-sm font-medium text-gray-600 hover:border-primary-500 hover:bg-primary-50 transition-all focus:border-primary-500 focus:bg-primary-50"
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Earliest Start</label>
                  <select className="input-field">
                    <option>6:00 AM</option>
                    <option>7:00 AM</option>
                    <option>8:00 AM</option>
                    <option>9:00 AM</option>
                    <option>10:00 AM</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Latest End</label>
                  <select className="input-field">
                    <option>5:00 PM</option>
                    <option>6:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                    <option>10:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Travel Radius</label>
                <select className="input-field">
                  <option>Up to 5 miles</option>
                  <option>Up to 10 miles</option>
                  <option>Up to 15 miles</option>
                  <option>Up to 25 miles</option>
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600" />
                  <span className="text-sm text-gray-700">Available for overnight/live-in positions</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(3)} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep(5)} className="btn-primary flex-1">Continue</button>
            </div>
          </FormStep>
        )}

        {step === 5 && (
          <FormStep title="All Done!" subtitle="Your application is ready to submit">
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-sage-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Application Complete!</h3>
              <p className="text-gray-600 mb-6">
                We&apos;ll review your application within 24-48 hours. Once approved, you can start accepting bookings immediately.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-6">
                <p className="text-sm text-gray-600 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sage-500" /> Personal information complete</p>
                <p className="text-sm text-gray-600 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sage-500" /> Services & expertise defined</p>
                <p className="text-sm text-gray-600 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sage-500" /> Verification documents uploaded</p>
                <p className="text-sm text-gray-600 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sage-500" /> Availability set</p>
              </div>
              <Link to="/dashboard" className="btn-primary inline-flex items-center gap-2">
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FormStep>
        )}
      </div>
    </div>
  )
}

function FormStep({ title, subtitle, children }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}
