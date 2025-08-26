import { RideOption } from '../types';
import { FaCheck, FaClock, FaDollarSign, FaCar, FaMotorcycle, FaTaxi } from 'react-icons/fa';

interface RideComparisonProps {
  rideOptions: RideOption[];
  selectedRide: RideOption | null;
  onRideSelect: (ride: RideOption) => void;
  pickup: string;
  destination: string;
}

// Map provider names to appropriate icons
const getRideIcon = (provider: string) => {
  switch (provider.toLowerCase()) {
    case 'uber': 
    case 'uberx': 
      return <FaCar className="w-5 h-5" />;
    case 'lyft': 
      return <FaCar className="w-5 h-5" />;
    case 'bolt': 
      return <FaMotorcycle className="w-5 h-5" />;
    case 'taxi': 
      return <FaTaxi className="w-5 h-5" />;
    default: 
      return <FaCar className="w-5 h-5" />;
  }
};

const RideComparison = ({ 
  rideOptions, 
  selectedRide, 
  onRideSelect, 
  pickup, 
  destination 
}: RideComparisonProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6 border border-gray-100">
      <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h2 className="text-xl font-semibold text-gray-800">Available Rides</h2>
        <p className="text-sm text-gray-600 mt-1">From {pickup} to {destination}</p>
      </div>
      
      <div className="divide-y divide-gray-100">
        {rideOptions.map(ride => (
          <div 
            key={ride.id}
            onClick={() => onRideSelect(ride)}
            className={`p-5 transition-all duration-300 cursor-pointer
              ${selectedRide?.id === ride.id 
                ? 'bg-blue-50 border-l-4 border-blue-500' 
                : 'hover:bg-gray-50'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`p-3 rounded-xl mr-4 ${
                  selectedRide?.id === ride.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  {getRideIcon(ride.provider)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{ride.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">Provider: {ride.provider}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center justify-end font-bold text-gray-900 text-lg">
                  <FaDollarSign className="w-3 h-3 mr-1" />
                  {ride.price.toFixed(2)}
                </div>
                <div className="flex items-center justify-end text-sm text-gray-600 mt-1">
                  <FaClock className="w-3 h-3 mr-1" />
                  {ride.duration} min
                </div>
              </div>
            </div>
            
            {selectedRide?.id === ride.id && (
              <div className="mt-3 flex items-center text-blue-600 text-sm font-medium">
                <div className="bg-blue-600 text-white p-1 rounded-full mr-2">
                  <FaCheck className="w-3 h-3" />
                </div>
                Selected - Tap to confirm
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Best value indicator */}
      {rideOptions.length > 0 && (
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-600">
            💡 <span className="font-medium">Tip:</span> The best value is usually the option with the best balance of price and wait time
          </p>
        </div>
      )}
    </div>
  );
};

export default RideComparison;