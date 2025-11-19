import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FinalCart = () => {
  const [isFoodInstructionOpen, setIsFoodInstructionOpen] = useState(false);
  const [isKitchenInstructionOpen, setIsKitchenInstructionOpen] = useState(false);
  const navigate = useNavigate();

  const handleInstructionToggle = (instructionType) => {
    if (instructionType === 'food') {
      setIsFoodInstructionOpen(!isFoodInstructionOpen);
    } else if (instructionType === 'kitchen') {
      setIsKitchenInstructionOpen(!isKitchenInstructionOpen);
    }
  };

  return (
    <div className="bg-white font-sans flex flex-col min-h-screen overflow-y-auto h-screen">
      {/* Navbar */}
      <nav className="bg-black text-white py-3 px-6 flex justify-between items-center">
        <img src="broqr.svg" alt="Bromag Logo" className="h-8" />
        <div className="hidden lg:flex space-x-6">
          <a href="#online-order" className="hover:underline">Online Order</a>
          <a href="#call-for-order" className="hover:underline">Call for Order</a>
          <a href="#table-reservation" className="hover:underline">Table Reservation</a>
          <a href="#take-away" className="hover:underline">Take Away</a>
          <a href="#dine-out" className="hover:underline">Dine Out</a>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded-full">Login</button>
      </nav>

      {/* Header */}
      <div className="pt-4 pb-2 px-6 flex items-center">
        <button className="text-2xl font-bold text-gray-800 mr-4">{'<'}</button>
        <h1 className="text-2xl font-bold">Your Food Cart</h1>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row justify-center gap-6 px-4 lg:px-6 flex-grow mb-6 overflow-y-auto">
        {/* Left Side */}
        <div className="bg-gray-100 rounded-lg p-4 w-full lg:w-1/3 mb-4 sm:mb-0">
          {/* Image Section */}
          <div className="flex justify-center pt-0 sm:pt-8">
            <img
              src="Frame 142.svg"
              alt="65 Biriyani"
              className="rounded-lg w-3/4 sm:w-1/2 lg:w-3/4 max-h-64 object-contain"
            />
          </div>

          {/* Quantity Section */}
          <div className="flex justify-between items-center mt-4">
            <h2 className="text-lg font-bold">65 Biriyani</h2>
            <div className="flex items-center">
              <button className="bg-gray-300 px-2 py-1 rounded">-</button>
              <span className="mx-2">1</span>
              <button className="bg-gray-300 px-2 py-1 rounded">+</button>
            </div>
          </div>
          <p className="text-lg text-orange-500 mt-2">Price ₹219</p>

          {/* Food Instructions */}
          <div className="mt-6">
            <button
              className={`text-green-600 ${isFoodInstructionOpen ? 'text-lg font-bold' : ''}`}
              onClick={() => handleInstructionToggle('food')}
            >
              + Add Food Instruction
            </button>
            {isFoodInstructionOpen && (
              <div className="mt-4 border p-4 max-h-32 overflow-y-auto">
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Handle with Care
                </button>
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Time Delivery
                </button>
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Contact Delivery
                </button>
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Note for Add Food Instruction
                </button>
              </div>
            )}
          </div>

          {/* Kitchen Instructions */}
          <div className="mt-6">
            <button
              className={`text-green-600 ${isKitchenInstructionOpen ? 'text-lg font-bold' : ''}`}
              onClick={() => handleInstructionToggle('kitchen')}
            >
              + Add Kitchen Instruction
            </button>
            {isKitchenInstructionOpen && (
              <div className="mt-4 border p-4 max-h-32 overflow-y-auto">
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Handle with Care
                </button>
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Time Delivery
                </button>
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Contact Delivery
                </button>
                <button className="w-full text-gray-600 mb-2 hover:bg-gray-200 py-2">
                  Note for Kitchen Instruction
                </button>
              </div>
            )}
          </div>

          <button className="text-green-600 mt-4">+ Browse More Food</button>
        </div>

        {/* Right Side */}
        <div className="bg-gray-100 rounded-lg p-4 w-full lg:w-1/4">
          <h2 className="text-lg font-bold mb-4">Order summary</h2>
          <div className="flex justify-between mb-2">
            <span>Item Price x 1</span>
            <span>₹219</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Taxes</span>
            <span>₹25</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Platform Fee</span>
            <span>₹3</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Packing Fee</span>
            <span>₹15</span>
          </div>
          <button
      className="bg-black text-white w-full py-2 rounded-lg mt-4"
      onClick={() => navigate('/address')}
    >
      Confirm & Continue
    </button>
        </div>
      </div>

      {/* Footer
      <footer className="bg-gray-900 text-white py-1 sm:py-2 lg:py-4 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center sm:items-start space-y-4 sm:space-y-0">
          <div className="sm:w-1/4 text-center sm:text-left">
            <img src="broqr.svg" alt="Bromag Logo" className="h-12 mb-4 w-16 sm:w-24 mx-auto sm:mx-0" />
            <p className="text-sm text-gray-400">
              BROMAG INDIA - Integrated food ordering and delivery platform
            </p>
          </div>
          <div className="sm:w-1/4 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-2">Contact Us</h4>
            <p className="text-sm text-gray-400">+91 9150289762</p>
            <p className="text-sm text-gray-400">mag@bromagindia.com</p>
            <p className="text-sm text-gray-400">Chennai, Tamil Nadu</p>
          </div>
          <div className="sm:w-1/4 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-2">About Us</h4>
            <p className="text-sm text-gray-400">Who we are</p>
            <p className="text-sm text-gray-400">Privacy Policy</p>
            <p className="text-sm text-gray-400">Terms and Conditions</p>
          </div>
          <div className="sm:w-1/4 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-2">Connect Us</h4>
            <div className="flex justify-center sm:justify-start space-x-4">
              <a href="#"><img src="icon-instagram.png" alt="Instagram" className="h-6" /></a>
              <a href="#"><img src="icon-youtube.png" alt="YouTube" className="h-6" /></a>
              <a href="#"><img src="icon-twitter.png" alt="Twitter" className="h-6" /></a>
            </div>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default FinalCart;
