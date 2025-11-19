import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
    const navigate = useNavigate();

  const [orderItems, setOrderItems] = useState([
    { id: 1, name: "65 Biriyani", description: "Regular", price: 219, quantity: 1 },
    { id: 2, name: "Brinjal Curry", description: "Regular", price: 20, quantity: 1 },
    { id: 3, name: "Egg", description: "Regular", price: 15, quantity: 1 },
    { id: 4, name: "Chicken 65", description: "6 Pieces", price: 200, quantity: 1 },
  ]);

  const updateQuantity = (id, delta) => {
    
    setOrderItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-y-auto h-screen">
      {/* Navbar */}
      <nav className="bg-black text-white py-4 px-4 lg:px-8 flex justify-between items-center">
        <img src="bromag.png" alt="Bromag Logo" className="h-8" />
        <div className="hidden lg:flex space-x-6">
          <a href="#online-order" className="hover:underline">
            Online Order
          </a>
          <a href="#call-for-order" className="hover:underline">
            Call for Order
          </a>
          <a href="#table-reservation" className="hover:underline">
            Table Reservation
          </a>
          <a href="#take-away" className="hover:underline">
            Take Away
          </a>
          <a href="#dine-out" className="hover:underline">
            Dine Out
          </a>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded-full">Login</button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto container mx-auto px-4 lg:px-8 py-6 flex flex-col lg:flex-row lg:space-x-8">
        {/* Left Section */}
        <div className="flex-1 relative bg-no-repeat bg-left-top bg-cover rounded-xl">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md mb-6">
            {/* Address Section */}
            <div className="flex items-center mb-4">
              <span className="text-orange-400 font-semibold">From:</span>
              <div className="ml-4">
                <p className="font-semibold">Adayar Anandha Bhavan</p>
                <p className="text-gray-600">
                  4/533 Guindy Milleth Road, Triplicane High Rd, Chennai
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-orange-400 font-semibold">To:</span>
              <div className="ml-4">
                <p className="font-semibold">Danny Kate</p>
                <p className="text-gray-600">
                  3rd Floor, Flat No. 96, New Anantham Centre, T Nagar, Chennai
                </p>
              </div>
            </div>
          </div>

          {/* Your Order Section */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
            <h2 className="font-bold text-lg mb-4">Your Order</h2>
            <div className="space-y-4">
              {orderItems.map((item) => (
                <div key={item.id} className="flex items-center">
                  <img
                    src="https://via.placeholder.com/64"
                    alt={item.name}
                    className="h-16 w-16 rounded-lg"
                  />
                  <div className="ml-4 flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      className="px-2 py-1 bg-orange-300 rounded"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="px-2 py-1 bg-orange-300 rounded"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="font-semibold text-orange-400 ml-4">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-[#E6AE7A0F] shadow-[0px_2px_4px_0px_#00000040] rounded-xl p-4 sm:p-6 lg:w-1/3">
          <h2 className="font-bold text-lg mb-4">Receipt Overview</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Item Price</span>
              <span>₹454</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹28</span>
            </div>
            <div className="flex justify-between">
              <span>Platform Fee</span>
              <span>₹3</span>
            </div>
            <div className="flex justify-between">
              <span>Packing Fee</span>
              <span>₹15</span>
            </div>
            <div className="flex justify-between text-green-500">
              <span>Coupon Discount</span>
              <span>-₹15</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹35</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Tip</span>
              <span>₹10</span>
            </div>
            <div className="flex justify-between">
              <span>Round Off</span>
              <span>₹5</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total Amount</span>
              <span>₹535</span>
            </div>
          </div>
          <button className="bg-orange-500 px-4 py-2 rounded text-white w-full"
          onClick={() => navigate('/Payment')}
          >
            Save & Proceed
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-4 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center sm:items-start">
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
              <a href="#">
                <img src="icon-instagram.png" alt="Instagram" className="h-6" />
              </a>
              <a href="#">
                <img src="icon-youtube.png" alt="YouTube" className="h-6" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CheckoutPage;
