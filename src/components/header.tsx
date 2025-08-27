import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-blue-400 to-indigo-600 text-white shadow-lg fixed top-0 w-full z-50 rounded-b-2xl">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and brand name with modern rounded elements */}
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-2 shadow-md">
              <div className="bg-white rounded-xl p-1.5">
                <svg 
                  className="w-6 h-6 text-blue-600" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M13 10V3L4 14h7v7l9-11h-7z" 
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-xl font-bold bg-white/10 py-1.5 px-4 rounded-xl backdrop-blur-sm">RideSync</h1>
          </div>

          {/* Desktop navigation with rounded buttons */}
          <nav className="hidden md:flex space-x-2">
            <a href="#" className="px-4 py-2 rounded-xl hover:bg-white/10 transition-all duration-300 font-medium">Home</a>
            <a href="#" className="px-4 py-2 rounded-xl hover:bg-white/10 transition-all duration-300 font-medium">About</a>
            <a href="#" className="px-4 py-2 rounded-xl hover:bg-white/10 transition-all duration-300 font-medium">Contact</a>
          </nav>

          {/* Mobile menu button with modern rounded design */}
          <button 
            className="md:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu with rounded elements */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex flex-col space-y-3">
              <a 
                href="#" 
                className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 font-medium text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="#" 
                className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 font-medium text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="#" 
                className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 font-medium text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;