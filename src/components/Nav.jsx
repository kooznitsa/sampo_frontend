import React, { useState } from 'react';

function Nav() {
  const [activeItem, setActiveItem] = useState('Рестораны');
  const menuItems = [
    { name: 'Рестораны', id: 'restaurants' },
    { name: 'Блюда', id: 'dishes' },
  ];

  return (
    <nav className='p-6'>
      <ul className='flex space-x-6 mb-6'>
        {menuItems.map((item) => (
          <li>
            <a
                href={`#${item.id}`}
                className={`px-3 py-2 rounded transition-colors block ${
                activeItem === item.name
                    ? 'bg-blue-500 text-white'
                    : 'hover:bg-gray-200'
                }`}
                onClick={() => setActiveItem(item.name)}
            >
                {item.name}
            </a>
          </li>
        ))}
      </ul>

      <div className='border-t border-gray-300 pt-4'></div>
    </nav>
  );
}

export default Nav;
