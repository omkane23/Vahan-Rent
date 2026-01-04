import React, { useState } from 'react';
import { ArrowLeft, Star, MapPin, Shield, Calendar, DollarSign, Users, Fuel, Settings, Clock, CheckCircle, AlertCircle, Heart, Share2, MessageCircle, ChevronLeft, ChevronRight, Lock, Zap, Globe } from 'lucide-react';

const CarDetails = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const images = ['🚗', '🚙', '🚕', '🚐'];

  const car = {
    id: 1,
    name: 'Honda City',
    model: '2022',
    type: 'Sedan',
    price: 1200,
    rating: 4.8,
    reviews: 45,
    owner: {
      name: 'Amit Kumar',
      rating: 4.9,
      trips: 156,
      joinedDate: 'Jan 2023',
      verified: true,
      avatar: 'AK'
    },
    location: 'Koregaon Park, Pune, Maharashtra',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    mileage: '17 km/l',
    year: 2022,
    color: 'Pearl White',
    registrationNumber: 'MH12XX1234',
    trips: 28,
    availability: 'Available',
    features: ['GPS Tracking', 'Geo-Fencing', 'Smart Lock', 'Insurance Included'],
    specifications: [
      { label: 'Engine', value: '1.5L i-VTEC' },
      { label: 'Power', value: '121 bhp' },
      { label: 'Torque', value: '145 Nm' },
      { label: 'Boot Space', value: '506 L' }
    ],
    amenities: ['Bluetooth', 'AC', 'Power Steering', 'ABS', 'Airbags', 'USB Charger'],
    blockchainInfo: {
      contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      transactionHash: '0x8f7c5a1b2e3d4f6a8c9e0b1d2a3f4e5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1',
      rating: '4.8 (immutable)',
      totalTrips: 28
    }
  };

  const reviews = [
    { id: 1, user: 'Priya S.', rating: 5, date: '2 days ago', comment: 'Excellent car and owner. Very smooth experience with blockchain payment!', avatar: 'PS' },
    { id: 2, user: 'Rahul M.', rating: 5, date: '1 week ago', comment: 'GPS tracking worked perfectly. Felt very secure throughout the trip.', avatar: 'RM' },
    { id: 3, user: 'Sneha K.', rating: 4, date: '2 weeks ago', comment: 'Great car, well maintained. Smart contract made payment seamless.', avatar: 'SK' }
  ];

  const calculateDays = () => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      return days > 0 ? days : 0;
    }
    return 0;
  };

  const totalPrice = calculateDays() * car.price;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to listings</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
              <div className="relative h-96 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 flex items-center justify-center">
                <span className="text-9xl">{images[selectedImage]}</span>
                
                {/* Navigation Arrows */}
                <button
                  onClick={() => setSelectedImage(prev => (prev - 1 + images.length) % images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setSelectedImage(prev => (prev + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 left-4 px-4 py-2 bg-green-500/80 backdrop-blur-sm rounded-full text-sm font-semibold">
                  Available Now
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4 flex gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg flex items-center justify-center text-3xl transition-all ${
                      selectedImage === idx
                        ? 'bg-cyan-500/20 border-2 border-cyan-500'
                        : 'bg-white/5 border-2 border-transparent hover:border-white/20'
                    }`}
                  >
                    {img}
                  </button>
                ))}
              </div>
            </div>

            {/* Car Info */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{car.name}</h1>
                  <p className="text-gray-400 text-lg">{car.year} • {car.type} • {car.color}</p>
                </div>
                <div className="flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-xl">
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  <span className="text-2xl font-bold">{car.rating}</span>
                  <span className="text-gray-400">({car.reviews})</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-400 mb-6">
                <MapPin className="w-5 h-5" />
                <span>{car.location}</span>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-white/5 rounded-xl text-center">
                  <Settings className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                  <div className="font-semibold mb-1">{car.transmission}</div>
                  <div className="text-xs text-gray-400">Transmission</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl text-center">
                  <Fuel className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                  <div className="font-semibold mb-1">{car.fuel}</div>
                  <div className="text-xs text-gray-400">Fuel Type</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl text-center">
                  <Users className="w-6 h-6 mx-auto mb-2 text-green-400" />
                  <div className="font-semibold mb-1">{car.seats} Seats</div>
                  <div className="text-xs text-gray-400">Capacity</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl text-center">
                  <Zap className="w-6 h-6 mx-auto mb-2 text-orange-400" />
                  <div className="font-semibold mb-1">{car.mileage}</div>
                  <div className="text-xs text-gray-400">Mileage</div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 border-b border-white/10 mb-6">
                {['overview', 'features', 'blockchain', 'reviews'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 font-semibold capitalize transition-all ${
                      activeTab === tab
                        ? 'text-cyan-400 border-b-2 border-cyan-400'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="space-y-4">
                {activeTab === 'overview' && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Specifications</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {car.specifications.map((spec, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <span className="text-gray-400">{spec.label}</span>
                          <span className="font-semibold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'features' && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Blockchain Features</h3>
                    <div className="grid md:grid-cols-2 gap-3 mb-6">
                      {car.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                          <CheckCircle className="w-5 h-5 text-cyan-400" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-xl font-bold mb-4">Amenities</h3>
                    <div className="flex flex-wrap gap-2">
                      {car.amenities.map((amenity, idx) => (
                        <span key={idx} className="px-3 py-2 bg-white/5 rounded-lg text-sm">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'blockchain' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 rounded-xl border border-cyan-500/30">
                      <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-5 h-5 text-cyan-400" />
                        <h3 className="font-bold">Blockchain Verified</h3>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-gray-400 mb-1">Smart Contract</div>
                          <div className="font-mono text-sm bg-black/30 p-2 rounded">
                            {car.blockchainInfo.contractAddress}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400 mb-1">Latest Transaction</div>
                          <div className="font-mono text-xs bg-black/30 p-2 rounded break-all">
                            {car.blockchainInfo.transactionHash}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10">
                          <div>
                            <div className="text-sm text-gray-400">On-Chain Rating</div>
                            <div className="text-xl font-bold text-cyan-400">{car.blockchainInfo.rating}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">Total Trips</div>
                            <div className="text-xl font-bold text-purple-400">{car.blockchainInfo.totalTrips}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {reviews.map(review => (
                      <div key={review.id} className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center font-bold">
                            {review.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="font-bold">{review.user}</div>
                                <div className="text-sm text-gray-400">{review.date}</div>
                              </div>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-300">{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Owner Info */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4">Car Owner</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold">
                  {car.owner.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl font-bold">{car.owner.name}</span>
                    {car.owner.verified && (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      {car.owner.rating} rating
                    </span>
                    <span>•</span>
                    <span>{car.owner.trips} trips</span>
                    <span>•</span>
                    <span>Joined {car.owner.joinedDate}</span>
                  </div>
                </div>
                <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg flex items-center gap-2 transition-all">
                  <MessageCircle className="w-5 h-5" />
                  <span>Contact</span>
                </button>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-cyan-400">₹{car.price}</span>
                  <span className="text-gray-400">/day</span>
                </div>
                <div className="text-sm text-gray-400">Zero commission • Direct booking</div>
              </div>

              {/* Date Selection */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Price Breakdown */}
              {calculateDays() > 0 && (
                <div className="mb-6 p-4 bg-white/5 rounded-xl space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">₹{car.price} × {calculateDays()} days</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Security Deposit</span>
                    <span>₹2,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Insurance</span>
                    <span className="text-green-400">Included</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-cyan-400">₹{totalPrice + 2000}</span>
                  </div>
                </div>
              )}

              {/* Book Button */}
              <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all mb-4">
                Book with Smart Contract
              </button>

              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Lock className="w-5 h-5 text-cyan-400" />
                  <span>Escrow payment via blockchain</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-purple-400" />
                  <span>Insurance & GPS included</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Globe className="w-5 h-5 text-green-400" />
                  <span>Immutable reviews on-chain</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;