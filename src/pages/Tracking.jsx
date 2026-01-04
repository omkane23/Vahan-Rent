import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, AlertTriangle, Clock, Fuel, Battery, Shield, Activity, Play, Pause, Square, Bell, Settings, Maximize2, Zap, TrendingUp } from 'lucide-react';

const Tracking = () => {
  const [isTracking, setIsTracking] = useState(true);
  const [alerts, setAlerts] = useState([]);
  const [tripData, setTripData] = useState({
    distance: 0,
    duration: 0,
    avgSpeed: 0
  });

  // Simulate real-time tracking
  useEffect(() => {
    if (isTracking) {
      const interval = setInterval(() => {
        setTripData(prev => ({
          distance: prev.distance + Math.random() * 0.5,
          duration: prev.duration + 1,
          avgSpeed: 45 + Math.random() * 20
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isTracking]);

  const vehicle = {
    name: 'Honda City',
    model: '2022',
    registrationNumber: 'MH12XX1234',
    status: 'Active',
    location: {
      lat: 18.5204,
      lng: 73.8567,
      address: 'Koregaon Park, Pune'
    },
    speed: 45,
    fuel: 78,
    battery: 92,
    lastUpdate: 'Just now'
  };

  const geoFenceZones = [
    { id: 1, name: 'Pune City', status: 'Inside', color: 'green' },
    { id: 2, name: 'Mumbai Highway', status: 'Boundary', color: 'yellow' }
  ];

  const recentAlerts = [
    { id: 1, type: 'warning', message: 'Speed limit exceeded (72 km/h)', time: '2 min ago', icon: AlertTriangle },
    { id: 2, type: 'info', message: 'Entered geo-fence zone: Pune City', time: '15 min ago', icon: MapPin },
    { id: 3, type: 'success', message: 'Fuel level checked: 78%', time: '1 hour ago', icon: Fuel }
  ];

  const tripHistory = [
    { time: '14:30', event: 'Trip started', location: 'Koregaon Park', icon: Play },
    { time: '14:45', event: 'Entered highway', location: 'Pune-Mumbai Express', icon: Navigation },
    { time: '15:00', event: 'Speed alert', location: 'Hinjewadi', icon: AlertTriangle },
    { time: '15:15', event: 'Fuel check', location: 'Current location', icon: Fuel }
  ];

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">Live GPS Tracking</h1>
              <p className="text-gray-400">{vehicle.name} • {vehicle.registrationNumber}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                vehicle.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
              }`}>
                <Activity className="w-4 h-4" />
                <span className="font-semibold">{vehicle.status}</span>
              </div>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Container */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
              <div className="relative h-96 bg-gradient-to-br from-cyan-500/10 to-purple-600/10">
                {/* Simulated Map */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Center Pin */}
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center animate-pulse shadow-2xl shadow-cyan-500/50">
                      <Navigation className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Ripple Effect */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 border-4 border-cyan-400/30 rounded-full animate-ping" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-48 border-4 border-purple-400/20 rounded-full animate-ping animation-delay-1000" />
                    </div>
                  </div>
                </div>

                {/* Geo-fence Zones */}
                <div className="absolute top-4 left-4 space-y-2">
                  {geoFenceZones.map(zone => (
                    <div key={zone.id} className="px-3 py-2 bg-black/50 backdrop-blur-sm rounded-lg flex items-center gap-2 text-sm">
                      <div className={`w-2 h-2 rounded-full bg-${zone.color}-400`} />
                      <span>{zone.name}</span>
                      <span className="text-gray-400">• {zone.status}</span>
                    </div>
                  ))}
                </div>

                {/* Current Speed */}
                <div className="absolute top-4 right-4 p-4 bg-black/50 backdrop-blur-sm rounded-xl">
                  <div className="text-4xl font-bold text-cyan-400 mb-1">{vehicle.speed}</div>
                  <div className="text-sm text-gray-400">km/h</div>
                </div>

                {/* Location Info */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/50 backdrop-blur-sm rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                    <span className="font-semibold">Current Location</span>
                  </div>
                  <p className="text-gray-300">{vehicle.location.address}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                    <span>Lat: {vehicle.location.lat.toFixed(4)}</span>
                    <span>•</span>
                    <span>Lng: {vehicle.location.lng.toFixed(4)}</span>
                    <span>•</span>
                    <span className="text-green-400">{vehicle.lastUpdate}</span>
                  </div>
                </div>

                {/* Fullscreen Button */}
                <button className="absolute bottom-4 right-4 p-3 bg-black/50 backdrop-blur-sm rounded-lg hover:bg-black/70 transition-all">
                  <Maximize2 className="w-5 h-5" />
                </button>
              </div>

              {/* Map Controls */}
              <div className="p-4 flex items-center justify-between border-t border-white/10">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsTracking(!isTracking)}
                    className={`p-3 rounded-lg transition-all ${
                      isTracking
                        ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                    }`}
                  >
                    {isTracking ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <span className="text-sm text-gray-400">
                    {isTracking ? 'Tracking Active' : 'Tracking Paused'}
                  </span>
                </div>
                <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all flex items-center gap-2">
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </button>
              </div>
            </div>

            {/* Trip Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                    <Navigation className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Distance</div>
                    <div className="text-2xl font-bold">{tripData.distance.toFixed(1)} km</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Duration</div>
                    <div className="text-2xl font-bold">{formatTime(tripData.duration)}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Avg Speed</div>
                    <div className="text-2xl font-bold">{tripData.avgSpeed.toFixed(0)} km/h</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trip Timeline */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4">Trip Timeline</h3>
              <div className="space-y-4">
                {tripHistory.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-cyan-400" />
                      </div>
                      {idx < tripHistory.length - 1 && (
                        <div className="w-0.5 h-12 bg-white/10 my-2" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <span className="font-semibold">{item.event}</span>
                        <span className="text-sm text-gray-400">{item.time}</span>
                      </div>
                      <p className="text-sm text-gray-400">{item.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Vehicle Status */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4">Vehicle Status</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Fuel className="w-5 h-5 text-blue-400" />
                      <span className="text-sm">Fuel Level</span>
                    </div>
                    <span className="font-bold">{vehicle.fuel}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all"
                      style={{ width: `${vehicle.fuel}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Battery className="w-5 h-5 text-green-400" />
                      <span className="text-sm">Battery</span>
                    </div>
                    <span className="font-bold">{vehicle.battery}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all"
                      style={{ width: `${vehicle.battery}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Recent Alerts</h3>
                <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                  <Bell className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {recentAlerts.map(alert => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg border ${
                      alert.type === 'warning'
                        ? 'bg-yellow-500/10 border-yellow-500/30'
                        : alert.type === 'success'
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-blue-500/10 border-blue-500/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <alert.icon className={`w-5 h-5 flex-shrink-0 ${
                        alert.type === 'warning'
                          ? 'text-yellow-400'
                          : alert.type === 'success'
                          ? 'text-green-400'
                          : 'text-blue-400'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm mb-1">{alert.message}</p>
                        <p className="text-xs text-gray-400">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Blockchain Info */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl border border-cyan-500/30 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-cyan-400" />
                <h3 className="text-xl font-bold">Blockchain Secured</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span>Real-time data on-chain</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-purple-400" />
                  <span>Tamper-proof tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span>Verified GPS logs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .animate-ping {
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default Tracking;