import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, Clock, DollarSign, Shield, CheckCircle, AlertCircle, CreditCard, Wallet, Lock, Zap, Users, Fuel, Settings, Info } from 'lucide-react';

const Booking = () => {
  const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Confirmation
  const [bookingDetails, setBookingDetails] = useState({
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    pickupLocation: '',
    dropLocation: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('crypto');
  const [loading, setLoading] = useState(false);

  const car = {
    id: 1,
    name: 'Honda City',
    model: '2022',
    type: 'Sedan',
    price: 1200,
    owner: 'Amit Kumar',
    location: 'Koregaon Park, Pune',
    image: '🚗',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
  };

  const calculateDays = () => {
    if (bookingDetails.startDate && bookingDetails.endDate) {
      const start = new Date(bookingDetails.startDate);
      const end = new Date(bookingDetails.endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      return days > 0 ? days : 0;
    }
    return 0;
  };

  const rentalCost = calculateDays() * car.price;
  const securityDeposit = 2000;
  const insurance = 0; // Included
  const totalCost = rentalCost + securityDeposit;

  const handleBooking = async () => {
    setLoading(true);
    // Simulate blockchain transaction
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to car details</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`flex items-center gap-3 ${step >= s ? 'opacity-100' : 'opacity-40'}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                    step >= s
                      ? 'bg-gradient-to-br from-cyan-500 to-purple-600 shadow-lg shadow-cyan-500/50'
                      : 'bg-white/10'
                  }`}>
                    {step > s ? <CheckCircle className="w-6 h-6" /> : s}
                  </div>
                  <span className="font-semibold hidden md:block">
                    {s === 1 ? 'Booking Details' : s === 2 ? 'Payment' : 'Confirmation'}
                  </span>
                </div>
                {s < 3 && (
                  <div className={`w-16 h-1 rounded transition-all ${
                    step > s ? 'bg-gradient-to-r from-cyan-500 to-purple-600' : 'bg-white/10'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Booking Details */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                  <h2 className="text-2xl font-bold mb-6">Rental Period</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Start Date</label>
                      <input
                        type="date"
                        value={bookingDetails.startDate}
                        onChange={(e) => setBookingDetails({...bookingDetails, startDate: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Start Time</label>
                      <input
                        type="time"
                        value={bookingDetails.startTime}
                        onChange={(e) => setBookingDetails({...bookingDetails, startTime: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">End Date</label>
                      <input
                        type="date"
                        value={bookingDetails.endDate}
                        onChange={(e) => setBookingDetails({...bookingDetails, endDate: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">End Time</label>
                      <input
                        type="time"
                        value={bookingDetails.endTime}
                        onChange={(e) => setBookingDetails({...bookingDetails, endTime: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                  </div>

                  {calculateDays() > 0 && (
                    <div className="mt-4 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                      <div className="flex items-center gap-2 text-cyan-400">
                        <Info className="w-5 h-5" />
                        <span className="font-semibold">Total rental period: {calculateDays()} days</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                  <h2 className="text-2xl font-bold mb-6">Pickup & Drop Location</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Pickup Location</label>
                      <input
                        type="text"
                        placeholder="Enter pickup address"
                        value={bookingDetails.pickupLocation}
                        onChange={(e) => setBookingDetails({...bookingDetails, pickupLocation: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Drop Location</label>
                      <input
                        type="text"
                        placeholder="Enter drop address"
                        value={bookingDetails.dropLocation}
                        onChange={(e) => setBookingDetails({...bookingDetails, dropLocation: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!bookingDetails.startDate || !bookingDetails.endDate || calculateDays() === 0}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                  <h2 className="text-2xl font-bold mb-6">Select Payment Method</h2>
                  
                  <div className="space-y-3">
                    <button
                      onClick={() => setPaymentMethod('crypto')}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === 'crypto'
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <Wallet className="w-6 h-6" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold">Crypto Wallet</div>
                          <div className="text-sm text-gray-400">Pay with MetaMask or WalletConnect</div>
                        </div>
                        {paymentMethod === 'crypto' && <CheckCircle className="w-6 h-6 text-cyan-400" />}
                      </div>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                          <Zap className="w-6 h-6" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold">UPI Payment</div>
                          <div className="text-sm text-gray-400">Google Pay, PhonePe, Paytm</div>
                        </div>
                        {paymentMethod === 'upi' && <CheckCircle className="w-6 h-6 text-cyan-400" />}
                      </div>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === 'card'
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                          <CreditCard className="w-6 h-6" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-bold">Credit/Debit Card</div>
                          <div className="text-sm text-gray-400">Visa, Mastercard, RuPay</div>
                        </div>
                        {paymentMethod === 'card' && <CheckCircle className="w-6 h-6 text-cyan-400" />}
                      </div>
                    </button>
                  </div>
                </div>

                {/* Smart Contract Info */}
                <div className="bg-gradient-to-br from-cyan-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl border border-cyan-500/30 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Lock className="w-6 h-6 text-cyan-400" />
                    <h3 className="text-xl font-bold">Secured by Smart Contract</h3>
                  </div>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span>Payment held in blockchain escrow until rental completion</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span>Security deposit auto-refunded if no issues</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span>Transparent, immutable transaction records</span>
                    </li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-all"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleBooking}
                    disabled={loading}
                    className="flex-1 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : (
                      `Pay ₹${totalCost.toLocaleString()}`
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center py-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl font-bold mb-3">Booking Confirmed!</h2>
                  <p className="text-gray-400 mb-6">Your rental has been successfully booked via smart contract</p>
                  
                  <div className="inline-block p-4 bg-black/30 rounded-xl mb-6">
                    <div className="text-sm text-gray-400 mb-1">Transaction Hash</div>
                    <div className="font-mono text-sm text-cyan-400">0x8f7c5a1b2e3d4f6a8c9e0b1d2a3f4e5c6d7e8f9a</div>
                  </div>

                  <div className="flex gap-3 max-w-md mx-auto">
                    <button className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all">
                      View Booking
                    </button>
                    <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all">
                      Go to Dashboard
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-6">Booking Summary</h3>

              {/* Car Info */}
              <div className="mb-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{car.image}</div>
                  <div>
                    <div className="font-bold text-lg">{car.name}</div>
                    <div className="text-sm text-gray-400">{car.model} • {car.type}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Settings className="w-4 h-4" />
                    {car.transmission}
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="w-4 h-4" />
                    {car.fuel}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {car.seats}
                  </div>
                </div>
              </div>

              {/* Dates */}
              {bookingDetails.startDate && bookingDetails.endDate && (
                <div className="mb-6 pb-6 border-b border-white/10 space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                    <div>
                      <div className="text-sm text-gray-400">Pickup</div>
                      <div className="font-semibold">{bookingDetails.startDate} {bookingDetails.startTime}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-purple-400" />
                    <div>
                      <div className="text-sm text-gray-400">Return</div>
                      <div className="font-semibold">{bookingDetails.endDate} {bookingDetails.endTime}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Rental ({calculateDays()} days × ₹{car.price})</span>
                  <span className="font-semibold">₹{rentalCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Security Deposit</span>
                  <span className="font-semibold">₹{securityDeposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Insurance</span>
                  <span className="text-green-400 font-semibold">Included</span>
                </div>
                <div className="pt-3 border-t border-white/10 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-cyan-400">₹{totalCost.toLocaleString()}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span>GPS Tracking Enabled</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-purple-400" />
                  <span>Smart Contract Protected</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Zero Commission</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;