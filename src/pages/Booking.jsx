import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, Clock, MapPin, CreditCard, CheckCircle2, ArrowLeft, Shield, Star, Repeat, Info } from 'lucide-react'
import { caregivers } from '../data/caregivers'

export default function Booking() {
  const { id } = useParams()
  const caregiver = caregivers.find(c => c.id === parseInt(id)) || caregivers[0]
  const [step, setStep] = useState(1)
  const [bookingType, setBookingType] = useState('one-time')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [duration, setDuration] = useState(3)
  const [recurringDays, setRecurringDays] = useState([])
  const [notes, setNotes] = useState('')
  const [isBooked, setIsBooked] = useState(false)

  const timeSlots = ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM']
  
  const total = caregiver.hourlyRate * duration
  const serviceFee = Math.round(total * 0.12)
  const grandTotal = total + serviceFee

  if (isBooked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full mx-4 text-center animate-fade-in">
          <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-sage-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            Your booking with {caregiver.name} has been confirmed. You&apos;ll receive a confirmation email shortly.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Date</span>
              <span className="font-medium text-gray-700">{selectedDate || 'Dec 15, 2024'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Time</span>
              <span className="font-medium text-gray-700">{selectedTime || '10:00 AM'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Duration</span>
              <span className="font-medium text-gray-700">{duration} hours</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
              <span className="text-gray-500">Total</span>
              <span className="font-bold text-gray-900">${grandTotal}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/dashboard" className="flex-1 btn-primary text-center text-sm">
              View My Bookings
            </Link>
            <Link to="/messages" className="flex-1 btn-secondary text-center text-sm">
              Message {caregiver.name.split(' ')[0]}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="section-padding">
        <Link to={`/caregiver/${caregiver.id}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to profile
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2">
            {/* Progress */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map(s => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= s ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                  </div>
                  <span className={`text-sm hidden sm:inline ${step >= s ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                    {s === 1 ? 'Schedule' : s === 2 ? 'Details' : 'Payment'}
                  </span>
                  {s < 3 && <div className="w-8 sm:w-16 h-px bg-gray-200"></div>}
                </div>
              ))}
            </div>

            {/* Step 1: Schedule */}
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900">Choose Your Schedule</h2>

                {/* Booking Type */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">Booking Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setBookingType('one-time')}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        bookingType === 'one-time' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Calendar className="w-5 h-5 text-primary-500 mb-2" />
                      <p className="font-medium text-gray-900 text-sm">One-Time</p>
                      <p className="text-xs text-gray-500">Single session</p>
                    </button>
                    <button
                      onClick={() => setBookingType('recurring')}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        bookingType === 'recurring' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Repeat className="w-5 h-5 text-primary-500 mb-2" />
                      <p className="font-medium text-gray-900 text-sm">Recurring</p>
                      <p className="text-xs text-gray-500">Weekly schedule</p>
                    </button>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Select Date</label>
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="input-field"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* Recurring Days */}
                {bookingType === 'recurring' && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">Recurring Days</label>
                    <div className="flex gap-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <button
                          key={day}
                          onClick={() => setRecurringDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day])}
                          className={`w-11 h-11 rounded-xl text-sm font-medium transition-all ${
                            recurringDays.includes(day) ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {day.charAt(0)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Time */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">Start Time</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                          selectedTime === time ? 'bg-primary-600 text-white' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Duration (hours)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="1" 
                      max="8" 
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="flex-1 accent-primary-600"
                    />
                    <span className="text-lg font-bold text-gray-900 w-16 text-center">{duration}h</span>
                  </div>
                </div>

                <button onClick={() => setStep(2)} className="btn-primary w-full">
                  Continue to Details
                </button>
              </div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900">Service Details</h2>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Address</label>
                  <input type="text" placeholder="Enter your address" className="input-field" defaultValue="123 Main St, San Francisco, CA" />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Special Instructions or Notes</label>
                  <textarea 
                    rows={4}
                    placeholder="Any specific requirements, dietary restrictions, pet details, etc."
                    className="input-field resize-none"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Number of people/pets</label>
                  <select className="input-field">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4+</option>
                  </select>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-1">Continue to Payment</button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary-500 bg-primary-50 cursor-pointer">
                    <input type="radio" name="payment" defaultChecked className="text-primary-600" />
                    <CreditCard className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Credit / Debit Card</p>
                      <p className="text-xs text-gray-500">Visa, Mastercard, Amex</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 cursor-pointer">
                    <input type="radio" name="payment" className="text-primary-600" />
                    <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold">P</div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">PayPal</p>
                      <p className="text-xs text-gray-500">Pay with your PayPal account</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 cursor-pointer">
                    <input type="radio" name="payment" className="text-primary-600" />
                    <div className="w-5 h-5 bg-green-600 rounded flex items-center justify-center text-white text-[10px] font-bold">$</div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Apple Pay / Google Pay</p>
                      <p className="text-xs text-gray-500">Quick checkout</p>
                    </div>
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Card Number</label>
                    <input type="text" placeholder="4242 4242 4242 4242" className="input-field" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Name on Card</label>
                    <input type="text" placeholder="John Doe" className="input-field" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Expiry</label>
                    <input type="text" placeholder="MM/YY" className="input-field" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">CVV</label>
                    <input type="text" placeholder="123" className="input-field" />
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-primary-50 p-4 rounded-xl">
                  <Shield className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-primary-700">Secure Payment</p>
                    <p className="text-xs text-primary-600">Your payment is held securely until the service is completed. Full refund if the caregiver cancels.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setIsBooked(true)} className="btn-primary flex-1">
                    Confirm & Pay ${grandTotal}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-28">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                <img src={caregiver.photo} alt={caregiver.name} className="w-14 h-14 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold text-gray-900">{caregiver.name}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Star className="w-3.5 h-3.5 text-warm-400" fill="currentColor" />
                    <span>{caregiver.rating} ({caregiver.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">${caregiver.hourlyRate} x {duration} hours</span>
                  <span className="text-gray-700">${total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1">Service fee <Info className="w-3 h-3" /></span>
                  <span className="text-gray-700">${serviceFee}</span>
                </div>
                <div className="flex justify-between text-sm pt-3 border-t border-gray-100">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-bold text-gray-900 text-lg">${grandTotal}</span>
                </div>
              </div>

              {bookingType === 'recurring' && recurringDays.length > 0 && (
                <div className="bg-warm-50 rounded-xl p-3 text-xs text-warm-700">
                  <p className="font-medium mb-1">Recurring Weekly</p>
                  <p>Every {recurringDays.join(', ')} - ${grandTotal}/session</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
