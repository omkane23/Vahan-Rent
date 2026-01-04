import React, { useState } from 'react';
import { Car, MapPin, Calendar, DollarSign, TrendingUp, Clock, Bell, Settings, User, Shield, Star, ChevronRight, Filter, Search, Eye, Edit, Trash2, Plus } from 'lucide-react';

const Dashboard = () => {
  const [userType, setUserType] = useState('renter'); // 'owner' or 'renter'
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const ownerStats = [
    { label: 'Total Earnings', value: '₹45,670', change: '+12%', icon: DollarSign, color: 'from-green-400 to-emerald-600' },
    { label: 'Active Rentals', value: '3', change: '2 pending', icon: Car, color: 'from-blue-400 to-cyan-600' },
    { label: 'Total Bookings', value: '28', change: '+5 this month', icon: Calendar, color: 'from-purple-400 to-pink-600' },
    { label: 'Avg Rating', value: '4.8', change: '156 reviews', icon: Star, color: 'from-orange-400 to-red-600' }
  ];

  const renterStats = [
    { label: 'Total Spent', value: '₹12,340', change: '+8%', icon: DollarSign, color: 'from-green-400 to-emerald-600' },
    { label: 'Active Bookings', value: '1', change: 'ends in 2 days', icon: Car, color: 'from-blue-400 to-cyan-600' },
    { label: 'Total Trips', value: '15', change: '+3 this month', icon: MapPin, color: 'from-purple-400 to-pink-600' },
    { label: 'Your Rating', value: '4.9', change: '28 reviews', icon: Star, color: 'from-orange-400 to-red-600' }
  ];

  const ownerCars = [
    { id: 1, name: 'Honda City', model: '2022', status: 'Rented', price: '₹1,200/day', earnings: '₹8,400', image: '🚗', rating: 4.7, bookings: 12 },
    { id: 2, name: 'Hyundai Creta', model: '2023', status: 'Available', price: '₹1,800/day', earnings: '₹15,200', image: '🚙', rating: 4.9, bookings: 8 },
    { id: 3, name: 'Maruti Swift', model: '2021', status: 'Rented', price: '₹900/day', earnings: '₹6,300', image: '🚗', rating: 4.5, bookings: 15 }
  ];

  const renterBookings = [
    { id: 1, car: 'Honda City', owner: 'Amit Kumar', dates: 'Dec 20-23', status: 'Active', price: '₹3,600', location: 'Mumbai', image: '🚗' },
    { id: 2, car: 'Toyota Innova', owner: 'Priya Sharma', dates: 'Jan 5-7', status: 'Upcoming', price: '₹5,400', location: 'Pune', image: '🚐' },
    { id: 3, car: 'Maruti Swift', owner: 'Rahul Verma', dates: 'Nov 15-18', status: 'Completed', price: '₹2,700', location: 'Delhi', image: '🚗' }
  ];

  const recentActivity = [
    { type: 'booking', text: 'New booking for Honda City', time: '2 hours ago', icon: Calendar },
    { type: 'payment', text: 'Payment received ₹3,600', time: '5 hours ago', icon: DollarSign },
    { type: 'review', text: 'New 5-star review received', time: '1 day ago', icon: Star },
    { type: 'alert', text: 'Car returned successfully', time: '2 days ago', icon: Clock }
  ];

  const stats = userType === 'owner' ? ownerStats : renterStats;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Top Navigation */}
      <nav className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
                  <Car className="w-6 h-6" />
                </div>
                <span className="text-xl font-bold">VahanRent</span>
              </div>
              <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-lg p-1">
                <button
                  onClick={() => setUserType('renter')}
                  className={`px-4 py-2 rounded-md transition-all ${userType === 'renter' ? 'bg-cyan-500 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  Renter
                </button>
                <button
                  onClick={() => setUserType('owner')}
                  className={`px-4 py-2 rounded-md transition-all ${userType === 'owner' ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  Owner
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center font-bold">
                AK
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">Amit</span>
          </h1>
          <p className="text-gray-400">Here's what's happening with your {userType === 'owner' ? 'cars' : 'bookings'} today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-xs text-green-400 font-semibold">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cars/Bookings Section */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{userType === 'owner' ? 'Your Cars' : 'Your Bookings'}</h2>
                {userType === 'owner' && (
                  <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg flex items-center gap-2 hover:shadow-lg transition-all">
                    <Plus className="w-4 h-4" />
                    Add Car
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {userType === 'owner' ? (
                  ownerCars.map((car) => (
                    <div key={car.id} className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className="text-5xl">{car.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-bold">{car.name}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              car.status === 'Rented' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                            }`}>
                              {car.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span>{car.model}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                              {car.rating}
                            </span>
                            <span>•</span>
                            <span>{car.bookings} bookings</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-cyan-400">{car.price}</div>
                          <div className="text-sm text-gray-400">Total: {car.earnings}</div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-all">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg transition-all">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  renterBookings.map((booking) => (
                    <div key={booking.id} className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className="text-5xl">{booking.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-bold">{booking.car}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              booking.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                              booking.status === 'Upcoming' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-gray-500/20 text-gray-400'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {booking.owner}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {booking.location}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-cyan-400">{booking.price}</div>
                          <div className="text-sm text-gray-400">{booking.dates}</div>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 backdrop-blur-sm rounded-2xl border border-cyan-500/30 hover:from-cyan-500/30 hover:to-cyan-600/30 transition-all group">
                <MapPin className="w-8 h-8 mb-3 text-cyan-400 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg mb-1">Track Vehicle</h3>
                <p className="text-sm text-gray-400">Real-time GPS location</p>
              </button>
              <button className="p-6 bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-sm rounded-2xl border border-purple-500/30 hover:from-purple-500/30 hover:to-purple-600/30 transition-all group">
                <Shield className="w-8 h-8 mb-3 text-purple-400 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg mb-1">View Insurance</h3>
                <p className="text-sm text-gray-400">Active coverage details</p>
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-3 pb-4 border-b border-white/5 last:border-0">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm mb-1">{activity.text}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Wallet */}
            <div className="bg-gradient-to-br from-cyan-500/20 to-purple-600/20 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Wallet</h2>
                <DollarSign className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-3xl font-bold mb-2">₹12,450</div>
              <p className="text-sm text-gray-400 mb-4">Available Balance</p>
              <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all">
                Withdraw Funds
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;