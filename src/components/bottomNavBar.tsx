import { useState } from 'react';
import { 
  FaHome, 
  FaSearch, 
  FaHistory, 
  FaUser, 
  FaMapMarkerAlt 
} from 'react-icons/fa';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

interface BottomNavBarProps {
  activeItem?: string;
  onItemClick?: (itemId: string) => void;
}

const BottomNavBar = ({ activeItem = 'home', onItemClick }: BottomNavBarProps) => {
  const [active, setActive] = useState(activeItem);

  const handleClick = (itemId: string) => {
    setActive(itemId);
    if (onItemClick) {
      onItemClick(itemId);
    }
  };

  const navItems: NavItem[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <FaHome className="w-5 h-5" />,
      href: '#'
    },
    {
      id: 'search',
      label: 'Search',
      icon: <FaSearch className="w-5 h-5" />,
      href: '#'
    },
    {
      id: 'map',
      label: 'Map',
      icon: <FaMapMarkerAlt className="w-5 h-5" />,
      href: '#'
    },
    {
      id: 'history',
      label: 'History',
      icon: <FaHistory className="w-5 h-5" />,
      href: '#'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <FaUser className="w-5 h-5" />,
      href: '#'
    }
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] max-w-md mx-auto z-40">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-1.5">
        <div className="flex items-center justify-between">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl transition-all duration-300
                ${active === item.id 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
            >
              <div className={`transition-transform duration-300 ${active === item.id ? 'transform -translate-y-1' : ''}`}>
                {item.icon}
              </div>
              <span className={`text-xs mt-1 font-medium transition-all duration-300 ${active === item.id ? 'opacity-100' : 'opacity-0 absolute'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavBar;