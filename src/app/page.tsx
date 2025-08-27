'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/header';
import RideComparison from '@/components/ridecomparison';
import Recommendation from '@/components/recommendation';
import ActionButton from '@/components/callToAction';
import BottomNavBar from '@/components/bottomNavBar';
import LocationInput from '@/components/locationInputs';
import { RideOption, Location } from '@/types'; 

const mockRideOptions: RideOption[] = [
  {
    id: '1',
    name: 'UberX',
    provider: 'Uber',
    price: 13.66,
    duration: 9,
    seats: 4,
    eta: '12-15 min',
    isBestOption: true,
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Affordable, everyday rides'
  },
  {
    id: '2',
    name: 'Waymo One',
    provider: 'Waymo',
    price: 16.51,
    duration: 9,
    seats: 4,
    eta: '12-15 min',
    priceDifference: 2.85,
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Self-driving experience'
  },
  {
    id: '3',
    name: 'Lyft Standard',
    provider: 'Lyft',
    price: 14.25,
    duration: 7,
    seats: 4,
    eta: '10-12 min',
    imageUrl: 'https://via.placeholder.com/50',
    description: 'Reliable ride at a great value'
  },
  {
    id: '4',
    name: 'Bolt',
    provider: 'Bolt',
    price: 11.99,
    duration: 8,
    seats: 4,
    eta: '11-14 min',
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

  const handleLocationSelect = (location: Location) => {
    console.log('Selected location:', location);
    // You might want to do something with the selected location
  };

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
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            RideSync
          </h1>
          <p className="text-gray-600">
            Compare rides and find the best option
          </p>
        </div>

        {/* Location Inputs */}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
          <LocationInput
            onLocationSelect={handleLocationSelect}
            placeholder="Enter pickup location"
            type="pickup"
            value={pickup}
            onChange={setPickup}
          />
          
          <div className="flex justify-center my-2">
            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
              <div className="w-4 h-0.5 bg-gray-400"></div>
            </div>
          </div>
          
          <LocationInput
            onLocationSelect={handleLocationSelect}
            placeholder="Enter destination"
            type="destination"
            value={destination}
            onChange={setDestination}
          />
          
          <button
            onClick={handleSearchRides}
            disabled={!pickup || !destination}
            className={`w-full mt-4 py-3 px-4 rounded-lg font-medium transition-all ${
              !pickup || !destination
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-700  text-white hover:bg-gray-800'
            }`}
          >
            Find Rides
          </button>
        </div>

        {/* Loading State */}
        {loading && !rideOptions.length && (
          <div className="bg-white rounded-xl p-6 text-center mb-6 shadow-sm">
            <div className="flex justify-center">
              <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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
            <Recommendation 
              rideOptions={rideOptions.filter(ride => ride.isBestOption || ride.priceDifference)} 
              onRideSelect={handleRideSelect} 
            />
            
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