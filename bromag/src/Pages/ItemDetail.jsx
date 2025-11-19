import React, { useState } from 'react';
import { Link } from "react-router-dom";

const ItemDetail = () => {
  const [quantity, setQuantity] = useState('Normal');
  const [addon, setAddon] = useState(null);
  const [extra, setExtra] = useState(null);

  return (
    <div className="p-4 rounded-lg bg-white max-w-md lg:max-w-lg mx-auto relative h-screen flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Image Section */}
        <div className="relative">
          <img
            src="/Frame 142.svg" // Replace with the actual image URL
            alt="65 Biryani"
            className="w-full h-auto rounded-lg h-64 object-cover"
          />
          <button className="absolute top-2 right-2 text-gray-600">
            &times;
          </button>
        </div>

        {/* Item Details */}
        <div className="py-4">
          <h2 className="text-2xl font-bold">65 Biryani</h2>
          <p className="text-orange-600 font-semibold text-lg">₹219</p>
          <p className="text-gray-500 text-sm mt-2">
            A fragrant rice dish cooked with tender marinated meat, spices, and saffron, embodying the rich flavors of Spice, served with Chicken 65.
          </p>
        </div>

        <hr className="my-4" />

        {/* Quantity Section */}
        <div className="mb-4">
          <h3 className="font-bold text-gray-700">Quantity</h3>
          <div className="mt-2 space-y-2">
            {[
              { label: 'Normal (Serves 1)', price: 100, isVeg: true },
              { label: 'Half Plate (Serves 2)', price: 120, isVeg: true },
              { label: 'Full Plate (Serves 4)', price: 160, isVeg: false },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between p-2 border rounded-lg cursor-pointer">
                <span>
                  {item.isVeg ? '🥦' : '🍗'} {/* Placeholder icons for Veg/Non-Veg */}
                  {item.label}
                </span>
                <span className="text-gray-700 font-semibold">₹{item.price}</span>
                <input
                  type="radio"
                  name="quantity"
                  value={item.label}
                  checked={quantity === item.label}
                  onChange={() => setQuantity(item.label)}
                  className="ml-2"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Addon Section */}
        <div className="mb-4">
          <h3 className="font-bold text-gray-700">Addon</h3>
          <p className="text-sm text-gray-500">Select any of your choice</p>
          <div className="mt-2 space-y-2">
            {[
              { label: 'Ritha', price: 'Free', isVeg: true },
              { label: 'Dalcha', price: 'Free', isVeg: true },
              { label: 'Brinjal Curry', price: 20, isVeg: true },
              { label: 'Plain Gravy', price: 20, isVeg: true },
              { label: 'Egg', price: 15, isVeg: false },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between p-2 border rounded-lg cursor-pointer">
                <span>
                  {item.isVeg ? '🥦' : '🍗'} {/* Placeholder icons for Veg/Non-Veg */}
                  {item.label}
                </span>
                <span className="text-gray-700 font-semibold">{item.price === 'Free' ? 'Free' : `₹${item.price}`}</span>
                <input
                  type="radio"
                  name="addon"
                  value={item.label}
                  checked={addon === item.label}
                  onChange={() => setAddon(item.label)}
                  className="ml-2"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Extra Section */}
        <div className="mb-4">
          <h3 className="font-bold text-gray-700">Extra</h3>
          <p className="text-sm text-gray-500">Select any of your choice</p>
          <div className="mt-2 space-y-2">
            {[
              { label: 'Coke', price: 120, isVeg: true },
              { label: 'Pepsi', price: 120, isVeg: true },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between p-2 border rounded-lg cursor-pointer">
                <span>
                  {item.isVeg ? '🥦' : '🍗'} {/* Placeholder icons for Veg/Non-Veg */}
                  {item.label}
                </span>
                <span className="text-gray-700 font-semibold">₹{item.price}</span>
                <input
                  type="radio"
                  name="extra"
                  value={item.label}
                  checked={extra === item.label}
                  onChange={() => setExtra(item.label)}
                  className="ml-2"
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Centered Footer with Buttons */}
      <div className="fixed bottom-0 left-0 w-full flex justify-center bg-white p-4 border-t border-gray-200">
        <div className="max-w-md w-full flex justify-between">
        <button className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full border border-orange-500">
      <Link to="/Final">Go to Cart</Link>
    </button>
          <button className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full border border-orange-500">
      <Link to="/Final">Go to Cart</Link>
    </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
