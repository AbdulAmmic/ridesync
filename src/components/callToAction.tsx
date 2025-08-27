interface ActionButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  selectedRide?: string;
}

const ActionButton = ({ onClick, disabled = false, loading = false, selectedRide }: ActionButtonProps) => {
  return (
    <div className="fixed bottom-20 left-0 right-0 p-4 z-30">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4">
        <button
          onClick={onClick}
          disabled={disabled || loading}
          className={`w-full py-4 px-6 rounded-xl text-lg font-semibold transition-all
            ${disabled 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
            }
          `}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Finding your ride...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              {selectedRide ? `Book ${selectedRide}` : 'Find Rides'}
            </div>
          )}
        </button>
        
        {selectedRide && (
          <div className="mt-2 text-center text-sm text-gray-500">
            Tap to confirm your {selectedRide} ride
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionButton;