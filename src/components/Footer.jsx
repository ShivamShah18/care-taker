import { Link } from 'react-router-dom'
import { Heart, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-white">
                Care<span className="text-primary-400">Connect</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting families with trusted, verified caregivers in their community. 
              From childcare to cooking, elder care to pet sitting - find the perfect match.
            </p>
            <div className="flex gap-3">
              <SocialIcon icon={Facebook} />
              <SocialIcon icon={Twitter} />
              <SocialIcon icon={Instagram} />
              <SocialIcon icon={Linkedin} />
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <FooterLink to="/search?category=childcare">Child Care</FooterLink>
              <FooterLink to="/search?category=eldercare">Elder Care</FooterLink>
              <FooterLink to="/search?category=cooking">Home Cooking</FooterLink>
              <FooterLink to="/search?category=petcare">Pet Care</FooterLink>
              <FooterLink to="/search?category=housekeeping">Housekeeping</FooterLink>
              <FooterLink to="/search?category=specialneeds">Special Needs</FooterLink>
              <FooterLink to="/search?category=wellness">Wellness</FooterLink>
              <FooterLink to="/search?category=errands">Errands & Transport</FooterLink>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <FooterLink to="/how-it-works">How It Works</FooterLink>
              <FooterLink to="/become-caregiver">Become a Caregiver</FooterLink>
              <FooterLink to="/community">Communities</FooterLink>
              <FooterLink to="#">Trust & Safety</FooterLink>
              <FooterLink to="#">About Us</FooterLink>
              <FooterLink to="#">Careers</FooterLink>
              <FooterLink to="#">Blog</FooterLink>
              <FooterLink to="#">Press</FooterLink>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-400" />
                <span>support@careconnect.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-400" />
                <span>1-800-CARE-NOW</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-2">Subscribe to our newsletter</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-3 py-2 bg-gray-800 rounded-l-lg text-sm border border-gray-700 focus:border-primary-500 outline-none"
                />
                <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-r-lg hover:bg-primary-700 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; 2024 CareConnect. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="hover:text-white transition-colors">
        {children}
      </Link>
    </li>
  )
}

function SocialIcon({ icon: Icon }) {
  return (
    <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
      <Icon className="w-4 h-4" />
    </a>
  )
}
