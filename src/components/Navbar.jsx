import { useState } from 'react';
import { Link } from 'react-router-dom';
import SandwichButton from './SandwichButton';
import XButton from './XButton';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Рестораны', to: '/' },
    { name: 'Блюда', to: '/dishes' },
  ];

  return (
    <nav className="bg-red-400 p-4 shadow-lg sticky top-0 relative overflow-visible">
      <div className="container mx-auto flex items-center justify-between">
          
          {/* Logo/Brand Area */}
          <div className="relative text-2xl font-bold w-24 h-12">
            <img className="absolute -top-7 w-24 h-24 object-contain z-10" src={`/assets/kitty.png`} alt="Логотип" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className="!text-teal-300 hover:bg-gray-700 px-3 py-2 rounded-md text-l font-medium transition duration-300"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <XButton className="h-6 w-6" /> : <SandwichButton className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className="block !text-teal-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-base font-medium transition duration-300"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
    
    </nav>
  );
};

export default Navbar;
