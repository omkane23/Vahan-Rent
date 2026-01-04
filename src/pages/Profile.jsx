import React, { useState } from 'react';
import { User, Wallet, Star, Car, MapPin, Calendar, TrendingUp, DollarSign, Shield, CheckCircle, Edit, Copy, ExternalLink, ArrowUpRight, ArrowDownLeft, Clock, Award, Target, Zap, Settings, Bell, LogOut } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [copied, setCopied] = useState(false);

  const user = {
    name: 'Amit Kumar',
    email: 'amit.kumar@email.com',
    phone: '+91 98765 43210',
    avatar: 'AK',
    verified: true,
    memberSince: 'Jan 2023',
    rating: 4.9,
    totalReviews: 156,
    totalTrips: 45,
    totalEarnings: 125670,
    walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    balance: 12450,
    kycStatus: 'Verified',
    documents: {
      license: 'Verified ✓',
      aadhar: 'Verified ✓',
      pan: 'Verified ✓'
    }
  };

  const stats = [
    { label: 'Total Trips', value: '45', icon: Car, color: 'from-blue-500 to-cyan-600', change: '+8 this month' },
    { label: 'Total Earnings', value: '₹1,25,670', icon: DollarSign, color: 'from-green-500 to-emerald-600', change: '+12% vs last month' },
    { label: 'Average Rating', value: '4.9', icon: Star, color: 'from-yellow-500 to-orange-600', change: '156 reviews' },
    { label: 'Success Rate', value: '98%', icon: Target, color: 'from-purple-500 to-pink-600', change: '2 disputes resolved' }
  ];

  const recentTransactions = [
    { id: 1, type: 'credit', amount: 3600, description: 'Rental payment - Honda City', date: '2 hours ago', status: 'completed', icon: ArrowDownLeft },
    { id: 2, type: 'debit', amount: 500, description: 'Security deposit refund', date: '1 day ago', status: 'completed', icon: ArrowUpRight },
    { id: 3, type: 'credit', amount: 5400, description: 'Rental payment - Toyota Innova', date: '3 days ago', status: 'completed', icon: ArrowDownLeft },
    { id: 4, type: 'debit', amount: 2000, description: 'Withdrawal to bank', date: '1 week ago', status: 'completed', icon: ArrowUpRight }
  ];

  const achievements = [
    { id: 1, title: 'Early Adopter', description: 'Joined in the first month', icon: Award, unlocked: true },
    { id: 2, title: 'Top Rated', description: 'Maintained 4.8+ rating', icon: Star, unlocked: true },
    { id: 3, title: 'Road Warrior', description: 'Completed 50+ trips', icon: Car, unlocked: false },
    { id: 4, title: 'Trusted Owner', description: 'Zero disputes', icon: Shield, unlocked: true }
  ];

  const blockchainTransactions = [
    { hash: '0x8f7c5a1b2e3d...', type: 'Rental Escrow', amount: '₹3,600', status: 'Confirmed', time: '2 hours ago' },
    { hash: '0x2a4f6e8c9d1b...', type: 'Deposit Release', amount: '₹2,000', status: 'Confirmed', time: '1 day ago' },
    { hash: '0x5e7d9f3a1c8b...', type: 'Rating Update', amount: '-', status: 'Confirmed', time: '3 days ago' }
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(user.walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center text-4xl font-bold shadow-2xl shadow-purple-500/50">
              {user.avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold">{user.name}</h1>
                {user.verified && (
                  <CheckCircle className="w-8 h-8 text-green-400" />
                )}
              </div>
              <div className="flex items-center gap-6 text-gray-400 mb-4">
                <span>{user.email}</span>
                <span>•</span>
                <span>{user.phone}</span>
                <span>•</span>
                <span>Member since {user.memberSince}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500/20 rounded-lg">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">{user.rating}</span>
                  <span className="text-gray-400 text-sm">({user.totalReviews} reviews)</span>
                </div>
                <div className="px-4 py-2 bg-green-500/20 rounded-lg">
                  <span className="text-green-400 font-semibold">{user.kycStatus}</span>
                </div>
              </div>
            </div>
            <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg flex items-center gap-2 transition-all">
              <Edit className="w-5 h-5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-7 h-7" />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm mb-2">{stat.label}</div>
              <div className="text-xs text-green-400 font-semibold">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/10 mb-8">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'wallet', label: 'Wallet', icon: Wallet },
            { id: 'blockchain', label: 'Blockchain', icon: Shield },
            { id: 'achievements', label: 'Achievements', icon: Award }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all ${
                activeTab === tab.id
                  ? 'text-cyan-400 border-b-2 border-cyan-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'profile' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <h3 className="text-2xl font-bold mb-6">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Full Name</label>
                    <div className="p-3 bg-white/5 rounded-lg">{user.name}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Email Address</label>
                    <div className="p-3 bg-white/5 rounded-lg">{user.email}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Phone Number</label>
                    <div className="p-3 bg-white/5 rounded-lg">{user.phone}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <h3 className="text-2xl font-bold mb-6">KYC Documents</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                      <div>
                        <div className="font-semibold">Driving License</div>
                        <div className="text-sm text-gray-400">{user.documents.license}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                      <div>
                        <div className="font-semibold">Aadhar Card</div>
                        <div className="text-sm text-gray-400">{user.documents.aadhar}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                      <div>
                        <div className="font-semibold">PAN Card</div>
                        <div className="text-sm text-gray-400">{user.documents.pan}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wallet' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Balance Card */}
                <div className="p-8 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 backdrop-blur-sm rounded-2xl border border-cyan-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <Wallet className="w-8 h-8 text-cyan-400" />
                    <h3 className="text-2xl font-bold">Wallet Balance</h3>
                  </div>
                  <div className="text-5xl font-bold mb-6">₹{user.balance.toLocaleString()}</div>
                  <div className="flex gap-3">
                    <button className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all">
                      Add Funds
                    </button>
                    <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all">
                      Withdraw
                    </button>
                  </div>
                </div>

                {/* Wallet Address */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                  <h3 className="text-xl font-bold mb-4">Blockchain Wallet</h3>
                  <div className="flex items-center gap-3 p-4 bg-black/30 rounded-lg">
                    <div className="flex-1 font-mono text-sm break-all">{user.walletAddress}</div>
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
                    >
                      {copied ? <CheckCircle className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                  <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>
                  <div className="space-y-3">
                    {recentTransactions.map(tx => (
                      <div key={tx.id} className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            tx.type === 'credit' ? 'bg-green-500/20' : 'bg-purple-500/20'
                          }`}>
                            <tx.icon className={`w-6 h-6 ${
                              tx.type === 'credit' ? 'text-green-400' : 'text-purple-400'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold mb-1">{tx.description}</div>
                            <div className="text-sm text-gray-400">{tx.date}</div>
                          </div>
                          <div className="text-right">
                            <div className={`text-xl font-bold ${
                              tx.type === 'credit' ? 'text-green-400' : 'text-purple-400'
                            }`}>
                              {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                            </div>
                            <div className="text-xs text-gray-400">{tx.status}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                  <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full p-3 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg flex items-center gap-3 transition-all">
                      <DollarSign className="w-5 h-5 text-cyan-400" />
                      <span>Request Payment</span>
                    </button>
                    <button className="w-full p-3 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center gap-3 transition-all">
                      <ArrowUpRight className="w-5 h-5 text-purple-400" />
                      <span>Send Money</span>
                    </button>
                    <button className="w-full p-3 bg-white/10 hover:bg-white/20 rounded-lg flex items-center gap-3 transition-all">
                      <Clock className="w-5 h-5" />
                      <span>Transaction History</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'blockchain' && (
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h3 className="text-2xl font-bold mb-6">Blockchain Transactions</h3>
              <div className="space-y-4">
                {blockchainTransactions.map((tx, idx) => (
                  <div key={idx} className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-cyan-400" />
                        <span className="font-semibold">{tx.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm px-3 py-1 bg-green-500/20 text-green-400 rounded-full">
                          {tx.status}
                        </span>
                        <button className="p-1 hover:bg-white/10 rounded transition-all">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-sm text-gray-400">{tx.hash}</div>
                      <div className="text-right">
                        <div className="font-bold text-cyan-400">{tx.amount}</div>
                        <div className="text-xs text-gray-400">{tx.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map(achievement => (
                <div
                  key={achievement.id}
                  className={`p-6 rounded-2xl border transition-all ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border-cyan-500/30'
                      : 'bg-white/5 border-white/10 opacity-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-cyan-500 to-purple-600'
                        : 'bg-white/10'
                    }`}>
                      <achievement.icon className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold mb-1">{achievement.title}</h4>
                      <p className="text-gray-400 text-sm mb-3">{achievement.description}</p>
                      {achievement.unlocked ? (
                        <div className="flex items-center gap-2 text-green-400 text-sm font-semibold">
                          <CheckCircle className="w-4 h-4" />
                          <span>Unlocked</span>
                        </div>
                      ) : (
                        <div className="text-gray-500 text-sm font-semibold">Locked</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;