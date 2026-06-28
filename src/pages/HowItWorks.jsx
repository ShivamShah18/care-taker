import { Link } from 'react-router-dom'
import { Search, Users, Shield, Star, Calendar, CreditCard, MessageSquare, CheckCircle2, ArrowRight, Heart } from 'lucide-react'

export default function HowItWorks() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="section-padding text-center">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            How CareConnect Works
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We make finding trusted, verified care simple and safe. Here&apos;s everything you need to know.
          </p>
        </div>
      </section>

      {/* For Families */}
      <section className="py-16 bg-white">
        <div className="section-padding">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">For Families</h2>
          <p className="text-gray-600 mb-10">Finding the right caregiver in 4 easy steps</p>
          
          <div className="space-y-8">
            {[
              {
                step: 1,
                icon: Search,
                title: 'Search & Filter',
                desc: 'Browse caregivers by category (childcare, cooking, elder care, etc.), location, language, cultural background, availability, and price range. Our smart matching algorithm shows the most relevant results first.',
                color: 'bg-primary-100 text-primary-600',
              },
              {
                step: 2,
                icon: Users,
                title: 'Review Profiles & Connect',
                desc: 'Each caregiver has a detailed profile with verified reviews, certifications, background check status, and sometimes video introductions. Message them directly to discuss your needs before booking.',
                color: 'bg-warm-100 text-warm-600',
              },
              {
                step: 3,
                icon: Calendar,
                title: 'Book & Schedule',
                desc: 'Book one-time sessions or set up recurring schedules. Choose your preferred time slots and duration. The caregiver confirms within their stated response time.',
                color: 'bg-sage-100 text-sage-600',
              },
              {
                step: 4,
                icon: CreditCard,
                title: 'Pay Securely & Review',
                desc: 'Payment is held securely through the app until the service is completed. After each session, rate your experience and help other families find great caregivers.',
                color: 'bg-coral-100 text-coral-600',
              },
            ].map(item => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-gray-400">STEP {item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Caregivers */}
      <section className="py-16 bg-gray-50">
        <div className="section-padding">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">For Caregivers</h2>
          <p className="text-gray-600 mb-10">Start earning in 3 steps</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: 1, title: 'Apply & Get Verified', desc: 'Complete our application, submit your documents for verification, and pass our background check. The process typically takes 24-48 hours.' },
              { step: 2, title: 'Set Up Your Profile', desc: 'Create a compelling profile showcasing your skills, experience, and availability. Set your own hourly rate and service area.' },
              { step: 3, title: 'Start Accepting Jobs', desc: 'Receive booking requests from families. Accept the ones that fit your schedule and start building your client base.' },
            ].map(item => (
              <div key={item.step} className="card p-6 text-center">
                <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-16 bg-white">
        <div className="section-padding">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Trust & Safety</h2>
            <p className="text-gray-600">Every caregiver is thoroughly vetted before joining</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Identity Verification', desc: 'Government-issued ID verified through secure systems' },
              { title: 'Criminal Background Check', desc: 'National and county-level criminal records search' },
              { title: 'Sex Offender Registry', desc: 'Checked against national sex offender databases' },
              { title: 'Reference Verification', desc: 'Professional and personal references contacted' },
              { title: 'Continuous Monitoring', desc: 'Ongoing criminal database monitoring after approval' },
              { title: 'Skills Validation', desc: 'Certifications and qualifications verified' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-sage-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-sage-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="section-padding">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: 'How much does it cost to use CareConnect?', a: 'Creating an account and browsing caregivers is free. When you book, a 12% service fee is added to cover platform costs, secure payments, and insurance.' },
              { q: 'How do I know caregivers are safe?', a: 'Every caregiver completes our comprehensive verification: identity check, criminal background check, reference verification, and ongoing monitoring. Look for the verified badge on profiles.' },
              { q: 'Can I book recurring services?', a: 'Yes! You can set up weekly recurring bookings for meal prep, childcare, pet care, or any service. Recurring clients often get priority scheduling.' },
              { q: 'What if I need to cancel?', a: 'You can cancel up to 24 hours before the scheduled service for a full refund. Cancellations within 24 hours may incur a 50% fee.' },
              { q: 'How do payments work?', a: 'Payment is held securely when you book. The caregiver is paid after the service is completed and you confirm satisfaction. If there are any issues, our support team mediates.' },
              { q: 'Can I find caregivers who speak my language?', a: 'Absolutely! You can filter by language, cultural background, and cuisine specialties. We have caregivers from 16+ cultural communities.' },
            ].map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-gray-100 group">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-medium text-gray-900">
                  {faq.q}
                  <span className="text-primary-500 group-open:rotate-45 transition-transform text-xl">+</span>
                </summary>
                <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600">
        <div className="section-padding text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-primary-100 mb-8">Join thousands of families and caregivers on CareConnect</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/search" className="bg-white text-primary-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition-all inline-flex items-center justify-center gap-2">
              Find a Caregiver
            </Link>
            <Link to="/become-caregiver" className="border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2">
              Become a Caregiver
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
