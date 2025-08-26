import { RideOption } from "@/types";
import { FaCheckCircle, FaCrown, FaClock, FaMoneyBillWave } from "react-icons/fa";

interface RecommendationProps {
  bestOption: RideOption;
}

const Recommendation = ({ bestOption }: RecommendationProps) => {
  return (
    <div className="bg-white rounded-xl p-5 mb-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <FaCrown className="text-amber-400 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">Best Option</h2>
        </div>
        <span className="bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full flex items-center">
          <FaCheckCircle className="mr-1" size={10} />
          RECOMMENDED
        </span>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {bestOption.imageUrl && (
            <div className="relative mr-4">
              <img 
                src={bestOption.imageUrl} 
                alt={bestOption.name} 
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow" 
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                <FaCheckCircle className="text-white" size={8} />
              </div>
            </div>
          )}
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{bestOption.name}</h3>
            <p className="text-sm text-gray-500">Provider: {bestOption.provider}</p>
            {bestOption.description && (
              <p className="text-sm text-gray-600 mt-1">{bestOption.description}</p>
            )}
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">${bestOption.price.toFixed(2)}</div>
          <div className="text-sm text-gray-600 flex items-center justify-end mt-1">
            <FaClock className="mr-1" size={12} />
            {bestOption.duration} min
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center text-sm text-emerald-600">
          <FaMoneyBillWave className="mr-2" />
          Best value: optimal balance of price and arrival time
        </div>
      </div>
    </div>
  );
};

export default Recommendation;