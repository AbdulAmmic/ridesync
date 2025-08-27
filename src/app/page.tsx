'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/header';
import RideComparison from '@/components/ridecomparison';
import Recommendation from '@/components/recommendation';
import ActionButton from '@/components/callToAction';
import BottomNavBar from '@/components/bottomNavBar';
import { RideOption } from '@/types';

const mockRideOptions: RideOption[] = [
  {
    id: '1',
    name: 'UberX',
    provider: 'Uber',
    price: 12.50,
    duration: 5,
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Affordable, everyday rides'
  },
  {
    id: '2',
    name: 'Uber Comfort',
    provider: 'Uber',
    price: 18.75,
    duration: 7,
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Newer cars with extra legroom'
  },
  {
    id: '3',
    name: 'Lyft Standard',
    provider: 'Lyft',
    price: 11.25,
    duration: 6,
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Reliable ride at a great value'
  },
  {
    id: '4',
    name: 'Bolt',
    provider: 'Bolt',
    price: 9.99,
    duration: 8,
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Fast and economical'
  }
];

const Home = () => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [rideOptions, setRideOptions] = useState<RideOption[]>([]);
  const [selectedRide, setSelectedRide] = useState<RideOption | null>(null);
  const [loading, setLoading] = useState(false);
  const [bestOption, setBestOption] = useState<RideOption | null>(null);

  // Calculate best option whenever rideOptions change
  useEffect(() => {
    if (rideOptions.length > 0) {
      // Simple algorithm to find best value (lowest price with reasonable wait time)
      const best = rideOptions.reduce((prev, current) => {
        const prevScore = prev.price + (prev.duration * 0.3); // Weight duration less than price
        const currentScore = current.price + (current.duration * 0.3);
        return currentScore < prevScore ? current : prev;
      });
      setBestOption(best);
    }
  }, [rideOptions]);

  const handleSearchRides = () => {
    if (!pickup || !destination) return;
    
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setRideOptions(mockRideOptions);
      setLoading(false);
    }, 1500);
  };

  const handleRideSelect = (ride: RideOption) => {
    setSelectedRide(ride);
  };

  const handleConfirmRide = () => {
    if (!selectedRide) return;
    
    setLoading(true);
    
    // Simulate booking process
    setTimeout(() => {
      alert(`Your ${selectedRide.name} ride has been booked!`);
      setLoading(false);
    }, 2000);
  };

  const handleNavItemClick = (itemId: string) => {
    console.log(`Navigating to: ${itemId}`);
    // Handle navigation logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pb-32">
      <Header />
      
      <main className="container mx-auto px-4 pt-24">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Compare & Save on Rides
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the best ride options across multiple providers in one place. 
            Save time and money with our comparison tool.
          </p>
        </div>

        {/* Location Inputs */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pickup Location
              </label>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter pickup address"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <button
            onClick={handleSearchRides}
            disabled={!pickup || !destination}
            className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
              !pickup || !destination
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:shadow-lg'
            }`}
          >
            Find Rides
          </button>
        </div>

        {/* Loading State */}
        {loading && !rideOptions.length && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center mb-6">
            <div className="flex justify-center">
              <svg className="animate-spin h-10 w-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <p className="mt-4 text-gray-600">Finding the best ride options for you...</p>
          </div>
        )}

        {/* Results */}
        {rideOptions.length > 0 && (
          <>
            {bestOption && <Recommendation bestOption={bestOption} />}
            
            <RideComparison
              rideOptions={rideOptions}
              selectedRide={selectedRide}
              onRideSelect={handleRideSelect}
              pickup={pickup}
              destination={destination}
            />
          </>
        )}
      </main>

      {/* Action Button */}
      <ActionButton
        onClick={handleConfirmRide}
        disabled={!selectedRide}
        loading={loading}
        selectedRide={selectedRide?.name}
      />

      {/* Bottom Navigation Bar */}
      <BottomNavBar onItemClick={handleNavItemClick} />
    </div>
  );
};

export default Home;