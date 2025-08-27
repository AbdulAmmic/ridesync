import { RideOption } from "@/types";
import { FaCrown, FaClock, FaUser } from "react-icons/fa";

interface RecommendationProps {
  rideOptions: RideOption[];
  onRideSelect: (ride: RideOption) => void;
}

const Recommendation = ({ rideOptions, onRideSelect }: RecommendationProps) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommended Rides</h3>
      
      {rideOptions.map((ride) => (
        <div key={ride.id} className="bg-white rounded-lg p-4 mb-3 shadow-sm border border-gray-200">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-900">{ride.provider}</span>
                {ride.isBestOption && (
                  <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded-full flex items-center">
                    <FaCrown className="w-3 h-3 mr-1" />
                    Best Price
                  </span>
                )}
              </div>
              {ride.priceDifference && (
                <span className="text-red-600 text-sm">
                  +${ride.priceDifference.toFixed(2)}
                </span>
              )}
            </div>
            
            <div className="text-right">
              <div className="font-bold text-gray-900">${ride.price.toFixed(2)}</div>
            </div>
          </div>
          
          <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
            <span>{ride.duration} min away • {ride.seats} seats</span>
            <span>{ride.eta}</span>
          </div>
          
          <button
            onClick={() => onRideSelect(ride)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-700  text-white py-3 rounded-lg font-medium text-center hover:bg-gray-800 transition-colors"
          >
            Book with {ride.provider}
          </button>
        </div>
      ))}
    </div>
  );
};

export default Recommendation;