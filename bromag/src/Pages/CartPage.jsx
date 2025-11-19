import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";


import {
  UserIcon,
  ShoppingBagIcon,
  TruckIcon,
  HomeIcon,
  InformationCircleIcon,
  ShieldCheckIcon,
  PhoneIcon,
  ArrowLeftOnRectangleIcon,
} from '@heroicons/react/24/outline';

const CartPage = () => {
    const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
    const categories = ["Biryani", "Masala", "Starters", "Desserts", "Drinks"];
    const filters = ["Veg", "Top-Rated", "Non-Veg", "Best Seller", "Spicy"];
    const [currentFilterIndex, setCurrentFilterIndex] = useState(0);
    const navigate = useNavigate();

  const menuItems = [
    {
      id: 1,
      name: '65 Biryani',
      price: 219,
      description: 'A fragrant rice dish cooked with tender marinated meat, spices, and saffron, embodying the rich flavors of spices, serves with chicken 65.',
      rating: 4.7,
      reviews: 40,
      src: 'Frame 142.svg'
    },
    {
      id: 1,
      name: '65 Biryani',
      price: 219,
      description: 'A fragrant rice dish cooked with tender marinated meat, spices, and saffron, embodying the rich flavors of spices, serves with chicken 65.',
      rating: 4.7,
      reviews: 40,
      src: 'Frame 142.svg'
    },
    {
      id: 1,
      name: '65 Biryani',
      price: 219,
      description: 'A fragrant rice dish cooked with tender marinated meat, spices, and saffron, embodying the rich flavors of spices, serves with chicken 65.',
      rating: 4.7,
      reviews: 40,
      src: 'Frame 142.svg'
    },
    {
      id: 1,
      name: '65 Biryani',
      price: 219,
      description: 'A fragrant rice dish cooked with tender marinated meat, spices, and saffron, embodying the rich flavors of spices, serves with chicken 65.',
      rating: 4.7,
      reviews: 40,
      src: 'Frame 142.svg'
    },
    // Other menu items can go here
  ];
  const handleCategoryClick = (category) => {
    navigate(`/items?category=${category}`);
  };

  const handleItemClick = (id) => {
    navigate(`/item/${id}`);
  };
  const handleNextCategory = () => {
    setCurrentCategoryIndex((prevIndex) =>
      prevIndex < categories.length - 3 ? prevIndex + 1 : prevIndex
    );
  };

  const handlePrevCategory = () => {
    setCurrentCategoryIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : prevIndex
    );
  };

  const handleNextFilter = () => {
    setCurrentFilterIndex((prevIndex) =>
      prevIndex < filters.length - 3 ? prevIndex + 1 : prevIndex
    );
  };

  const handlePrevFilter = () => {
    setCurrentFilterIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : prevIndex
    );
  };

  return (
    <div className="bg-white font-sans min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-black text-white py-4 px-4 lg:px-8 flex justify-between items-center">
        <img src="bromag.png" alt="Bromag Logo" className="h-8" />
        <div className="hidden lg:flex space-x-6">
          <a href="#online-order" className="hover:underline">Online Order</a>
          <a href="#call-for-order" className="hover:underline">Call for Order</a>
          <a href="#table-reservation" className="hover:underline">Table Reservation</a>
          <a href="#take-away" className="hover:underline">Take Away</a>
          <a href="#dine-out" className="hover:underline">Dine Out</a>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded-full">Login</button>
      </nav>

      {/* Main Content */}
      <div className="flex-grow overflow-y-auto">
        {/* Centered Filter Buttons at Top */}
        <div className="flex justify-center items-center mt-4 space-x-2 lg:space-x-4">
          <button
            onClick={handlePrevFilter}
            disabled={currentFilterIndex === 0}
            className={`bg-orange-100 text-orange-500 px-2 py-1 rounded-full border border-orange-500 ${
              currentFilterIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            &larr;
          </button>
          {filters.slice(currentFilterIndex, currentFilterIndex + 3).map((filter, index) => (
            <button
              key={index}
              className={`text-lg lg:text-2xl px-4 lg:px-6 py-2 lg:py-3 rounded-full font-bold transition-colors duration-300 ease-in-out ${
                index === 0 ? 'bg-orange-100 text-orange-500' : 'bg-gray-100 text-gray-700'
              } hover:bg-orange-500 hover:text-white`}
            >
              {filter}
            </button>
          ))}
          <button
            onClick={handleNextFilter}
            disabled={currentFilterIndex >= filters.length - 3}
            className={`bg-orange-100 text-orange-500 px-2 py-1 rounded-full border border-orange-500 ${
              currentFilterIndex >= filters.length - 3 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            &rarr;
          </button>
        </div>

        {/* Left-aligned Section with Search Bar and Categories */}
        <div className="flex mt-8 w-full flex-col lg:flex-row">
          <div className="lg:w-1/4 flex flex-col items-start">
            {/* Search Bar */}
            <input
              type="text"
              className="w-full border border-gray-300 px-4 py-3 rounded-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Search items..."
            />
            
            {/* Category Buttons (Below Search Bar in One Line) */}
            <div className="flex mt-4 space-x-2 lg:space-x-4">
              <button
                onClick={handlePrevCategory}
                disabled={currentCategoryIndex === 0}
                className={`bg-orange-100 text-orange-500 px-2 py-1 rounded-full border border-orange-500 ${
                  currentCategoryIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                &larr;
              </button>
              {categories.slice(currentCategoryIndex, currentCategoryIndex + 3).map((category, index) => (
                <button key={index} className={`px-3 lg:px-4 py-1 lg:py-2 rounded-full ${index === 0 ? 'bg-orange-100 text-orange-500' : 'bg-gray-100 text-gray-700'}`}>
                  {category}
                </button>
              ))}
              <button
                onClick={handleNextCategory}
                disabled={currentCategoryIndex >= categories.length - 3}
                className={`bg-orange-100 text-orange-500 px-2 py-1 rounded-full border border-orange-500 ${
                  currentCategoryIndex >= categories.length - 3 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                &rarr;
              </button>
            </div>
          </div>
          
          {/* Right-aligned Section with Cart Button and Dropdown */}
          <div className="mt-4 lg:mt-0 lg:absolute lg:top-24 lg:right-8 flex flex-col items-end space-y-2">
          <button className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full border border-orange-500">
  <Link to="/Final">Go to Cart</Link>
</button>
            <select className="border px-4 py-2 rounded-full text-gray-700 focus:outline-none">
              <option>Indian</option>
              <option>Chinese</option>
              <option>Italian</option>
              <option>Mexican</option>
              <option>Thai</option>
            </select>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 lg:p-8 flex flex-col space-y-8 overflow-y-auto" style={{ maxHeight: '70vh' }}>
      {menuItems.map(item => (
            <div
              key={item.id}
              className="flex flex-col lg:flex-row items-center lg:justify-between bg-white shadow-md p-4 rounded-lg border cursor-pointer hover:shadow-lg transition duration-300"
              onClick={() => handleItemClick(item.id)}
            >
              <img src={item.src} alt={item.name} className="w-full lg:w-1/3 h-48 object-cover rounded-lg mb-4 lg:mb-0 lg:mr-4" />
              <div className="lg:flex-grow">
                <h3 className="text-lg lg:text-xl font-semibold">{item.name}</h3>
                <p className="text-gray-600 text-sm lg:text-base">{item.description}</p>
                <div className="mt-2 text-orange-500 font-semibold text-lg lg:text-xl">${item.price}</div>
                <div className="mt-1 text-gray-500 text-sm lg:text-base">
                  Rating: {item.rating} &bull; {item.reviews} reviews
                </div>
                {/* Add "Go to Cart" Button */}
      <div className="mt-4">
        <button
          className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition"
          onClick={(e) => {
            e.stopPropagation(); // Prevent triggering handleItemClick
            navigate('/Final'); // Redirect to Cart page
          }}
        >
          Go to Cart
        </button>
      </div>
              </div>
            </div>
          ))}

    {/* Footer */}
      {/* Footer */}
{/* Footer */}
<footer className="bg-gray-900 text-white py-6 sm:py-4">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row flex-wrap justify-between space-y-6 sm:space-y-0">
          <div className="w-full sm:w-1/2 lg:w-1/4 mb-4 sm:mb-0">
            <img src="bromag.png" alt="Bromag Logo" className="h-12 mb-4 mx-auto sm:mx-0" />
            <p className="text-sm text-gray-400 text-center sm:text-left">
              BROMAG INDIA - Integrated food ordering and delivery platform
            </p>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/4 mb-4 sm:mb-0 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-2">Contact Us</h4>
            <p className="text-sm text-gray-400">+91 9150289762</p>
            <p className="text-sm text-gray-400">mag@bromagindia.com</p>
            <p className="text-sm text-gray-400">Chennai, Tamil Nadu</p>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/4 mb-4 sm:mb-0 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-2">About Us</h4>
            <p className="text-sm text-gray-400">Who we are</p>
            <p className="text-sm text-gray-400">Privacy Policy</p>
            <p className="text-sm text-gray-400">Terms and Conditions</p>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/4 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-2">Connect Us</h4>
            <div className="flex justify-center sm:justify-start space-x-4">
              <a href="#"><img src="icon-instagram.png" alt="Instagram" className="h-6" /></a>
              <a href="#"><img src="icon-youtube.png" alt="YouTube" className="h-6" /></a>
              <a href="#"><img src="icon-linkedin.png" alt="LinkedIn" className="h-6" /></a>
              <a href="#"><img src="icon-whatsapp.png" alt="WhatsApp" className="h-6" /></a>
            </div>
          </div>
        </div>

        {/* Footer Copyright Text */}
        <div className="w-full text-center text-gray-400 text-xs py-4 px-4 lg:px-8">
          &copy; Reserved Bromag India Pvt Ltd
        </div>
      </footer>

      {/* Extra Spacing for Scroll */}
      <div className="h-20"></div>
    </div>
    </div>
);
};

export default CartPage;
