import React, { useState } from 'react';
import { Search, Filter, MapPin, Star, Fuel, Users, Settings, Calendar, DollarSign, Shield, Heart, ChevronDown, X, SlidersHorizontal } from 'lucide-react';

const CarListing = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: [0, 5000],
    carType: [],
    transmission: [],
    fuelType: []
  });
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [favorites, setFavorites] = useState([]);

  const cars = [
    {
      id: 1,
      name: 'Honda City',
      model: '2022',
      type: 'Sedan',
      price: 1200,
      rating: 4.8,
      reviews: 45,
      owner: 'Amit Kumar',
      location: 'Mumbai, Maharashtra',
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 5,
      trips: 28,
      image: '🚗',
      features: ['GPS', 'Insurance', 'Smart Lock'],
      availability: 'Available'
    },
    {
      id: 2,
      name: 'Hyundai Creta',
      model: '2023',
      type: 'SUV',
      price: 1800,
      rating: 4.9,
      reviews: 62,
      owner: 'Priya Sharma',
      location: 'Pune, Maharashtra',
      transmission: 'Automatic',
      fuel: 'Diesel',
      seats: 5,
      trips: 35,
      image: '🚙',
      features: ['GPS', 'Insurance', 'Geo-Fencing'],
      availability: 'Available'
    },
    {
      id: 3,
      name: 'Maruti Swift',
      model: '2021',
      type: 'Hatchback',
      price: 900,
      rating: 4.6,
      reviews: 38,
      owner: 'Rahul Verma',
      location: 'Delhi',
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 4,
      trips: 42,
      image: '🚗',
      features: ['GPS', 'Insurance'],
      availability: 'Available'
    },
    {
      id: 4,
      name: 'Toyota Innova',
      model: '2022',
      type: 'MPV',
      price: 2200,
      rating: 4.9,
      reviews: 51,
      owner: 'Sneha Patel',
      location: 'Bangalore',
      transmission: 'Manual',
      fuel: 'Diesel',
      seats: 7,
      trips: 30,
      image: '🚐',
      features: ['GPS', 'Insurance', 'Smart Lock', 'Geo-Fencing'],
      availability: 'Available'
    },
    {
      id: 5,
      name: 'Mahindra XUV700',
      model: '2023',
      type: 'SUV',
      price: 2500,
      rating: 4.8,
      reviews: 28,
      owner: 'Vikram Singh',
      location: 'Jaipur',
      transmission: 'Automatic',
      fuel: 'Diesel',
      seats: 7,
      trips: 18,
      image: '🚙',
      features: ['GPS', 'Insurance', 'Smart Lock'],
      availability: 'Rented'
    },
    {
      id: 6,
      name: 'Tata Nexon',
      model: '2022',
      type: 'SUV',
      price: 1400,
      rating: 4.7,
      reviews: 33,
      owner: 'Ananya Reddy',
      location: 'Hyderabad',
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 5,
      trips: 25,
      image: '🚙',
      features: ['GPS', 'Insurance'],
      availability: 'Available'
    }
  ];

  const carTypes = ['Sedan', 'SUV', 'Hatchback', 'MPV'];
  const transmissionTypes = ['Automatic', 'Manual'];
  const fuelTypes = ['Petrol', 'Diesel', 'Electric'];

  const toggleFavorite = (carId) => {
    setFavorites(prev => 
      prev.includes(carId) ? prev.filter(id => id !== carId) : [...prev, carId]
    );
  };

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = car.price >= selectedFilters.priceRange[0] && car.price <= selectedFilters.priceRange[1];
    const matchesType = selectedFilters.carType.length === 0 || selectedFilters.carType.includes(car.type);
    const matchesTransmission = selectedFilters.transmission.length === 0 || selectedFilters.transmission.includes(car.transmission);
    const matchesFuel = selectedFilters.fuelType.length === 0 || selectedFilters.fuelType.includes(car.fuel);
    
    return matchesSearch && matchesPrice && matchesType && matchesTransmission && matchesFuel;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Find Your Perfect Ride
            </h1>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Pune, Maharashtra</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by car name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl flex items-center gap-2 transition-all"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
              {Object.values(selectedFilters).some(f => Array.isArray(f) ? f.length > 0 : false) && (
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Panel */}
        {showFilters && (
          <div className="mb-6 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 animate-slideDown">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Car Type */}
              <div>
                <label className="block text-sm font-semibold mb-3">Car Type</label>
                <div className="space-y-2">
                  {carTypes.map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedFilters.carType.includes(type)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedFilters(prev => ({
                              ...prev,
                              carType: [...prev.carType, type]
                            }));
                          } else {
                            setSelectedFilters(prev => ({
                              ...prev,
                              carType: prev.carType.filter(t => t !== type)
                            }));
                          }
                        }}
                        className="w-4 h-4 rounded border-white/20 bg-white/10 text-cyan-500 focus:ring-cyan-500"
                      />
                      <span className="text-sm group-hover:text-cyan-400 transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Transmission */}
              <div>
                <label className="block text-sm font-semibold mb-3">Transmission</label>
                <div className="space-y-2">
                  {transmissionTypes.map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedFilters.transmission.includes(type)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedFilters(prev => ({
                              ...prev,
                              transmission: [...prev.transmission, type]
                            }));
                          } else {
                            setSelectedFilters(prev => ({
                              ...prev,
                              transmission: prev.transmission.filter(t => t !== type)
                            }));
                          }
                        }}
                        className="w-4 h-4 rounded border-white/20 bg-white/10 text-cyan-500 focus:ring-cyan-500"
                      />
                      <span className="text-sm group-hover:text-cyan-400 transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fuel Type */}
              <div>
                <label className="block text-sm font-semibold mb-3">Fuel Type</label>
                <div className="space-y-2">
                  {fuelTypes.map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedFilters.fuelType.includes(type)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedFilters(prev => ({
                              ...prev,
                              fuelType: [...prev.fuelType, type]
                            }));
                          } else {
                            setSelectedFilters(prev => ({
                              ...prev,
                              fuelType: prev.fuelType.filter(t => t !== type)
                            }));
                          }
                        }}
                        className="w-4 h-4 rounded border-white/20 bg-white/10 text-cyan-500 focus:ring-cyan-500"
                      />
                      <span className="text-sm group-hover:text-cyan-400 transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setSelectedFilters({ priceRange: [0, 5000], carType: [], transmission: [], fuelType: [] })}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
              >
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-400">
            <span className="text-white font-semibold">{filteredCars.length}</span> cars available
          </p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Sort by:</span>
            <select className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500">
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        {/* Car Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <div key={car.id} className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all hover:scale-105 hover:shadow-2xl">
              {/* Car Image */}
              <div className="relative h-48 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 flex items-center justify-center">
                <span className="text-8xl">{car.image}</span>
                {car.availability === 'Rented' && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/80 backdrop-blur-sm rounded-full text-xs font-semibold">
                    Currently Rented
                  </div>
                )}
                <button
                  onClick={() => toggleFavorite(car.id)}
                  className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all"
                >
                  <Heart className={`w-5 h-5 ${favorites.includes(car.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              {/* Car Info */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{car.name}</h3>
                    <p className="text-sm text-gray-400">{car.model} • {car.type}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-semibold">{car.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{car.location}</span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1 px-3 py-1 bg-white/5 rounded-full text-xs">
                    <Settings className="w-3 h-3" />
                    {car.transmission}
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-white/5 rounded-full text-xs">
                    <Fuel className="w-3 h-3" />
                    {car.fuel}
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-white/5 rounded-full text-xs">
                    <Users className="w-3 h-3" />
                    {car.seats} seats
                  </div>
                </div>

                {/* Blockchain Features */}
                <div className="flex gap-2 mb-4">
                  {car.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-1 px-2 py-1 bg-cyan-500/10 rounded-md text-xs text-cyan-400">
                      <Shield className="w-3 h-3" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <span className="text-2xl font-bold text-cyan-400">₹{car.price}</span>
                    <span className="text-sm text-gray-400">/day</span>
                  </div>
                  <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all">
                    Book Now
                  </button>
                </div>

                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                  <span>{car.trips} trips</span>
                  <span>{car.reviews} reviews</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-4 bg-white/5 rounded-full flex items-center justify-center">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No cars found</h3>
            <p className="text-gray-400">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default CarListing;