import React, { useState } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useNavigate } from 'react-router-dom';

const mapContainerStyle = {
  width: "100%",
  height: "300px",
};

const center = {
  lat: 13.0827, // Default latitude (Chennai)
  lng: 80.2707, // Default longitude (Chennai)
};

const AddressForm = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <nav className="w-full bg-black text-white py-4 px-8 fixed top-0 left-0 z-10">
        <div className="flex justify-between items-center">
          <img src="bromagqr.png" alt="Bromag Logo" className="h-8 w-8" />
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#order" className="hover:underline">Online Order</a>
            <a href="#order" className="hover:underline">Call for Order</a>
            <a href="#reservation" className="hover:underline">Table Reservation</a>
            <a href="#takeaway" className="hover:underline">Take Away</a>
            <a href="#dineout" className="hover:underline">Dine Out</a>
            <button className="hidden md:block bg-white text-black px-4 py-2 rounded-full">
              Login
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Side Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-20 flex">
          <div className="w-3/4 max-w-xs bg-white h-full shadow-lg">
            {/* Profile Section */}
            <div className="flex flex-col items-center p-6 border-b">
              <img
                src="broqr.svg"
                alt="Profile"
                className="w-20 h-20 rounded-full mb-4"
              />
              <h2 className="text-lg font-semibold">Jane Smith</h2>
              <p className="text-gray-500">9876543210</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto pt-16 bg-gray-100">
        <div className="max-w-4xl mx-auto bg-white p-6 shadow rounded mt-6">
          <h2 className="text-2xl font-bold mb-6">Add Your Address</h2>

          {/* Address Type */}
          <div className="mb-4">
            <label className="mr-4">
              <input type="radio" name="addressType" className="mr-2" /> Home
            </label>
            <label className="mr-4">
              <input type="radio" name="addressType" className="mr-2" /> Work
            </label>
            <label>
              <input type="radio" name="addressType" className="mr-2" /> Other
            </label>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="First Name"
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="border p-2 rounded w-full"
            />
            <input
              type="tel"
              placeholder="Your Number"
              className="border p-2 rounded w-full"
            />
            <input
              type="tel"
              placeholder="Other Number"
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Location Options */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Address:</label>
            <div>
              <label className="mr-4">
                <input type="radio" name="location" className="mr-2" /> Autofill Location
              </label>
              <label>
                <input type="radio" name="location" className="mr-2" /> Current Location
              </label>
            </div>
          </div>

          {/* Google Map */}
          <div className="mb-6">
            <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={14}
              >
                <Marker position={center} />
              </GoogleMap>
            </LoadScript>
          </div>

          {/* Manual Address */}
          <p className="mb-2 text-sm text-gray-700">
            *Please manually enter your delivery address.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="Street Name"
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Apt., Suite, etc. (Optional)"
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="City"
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="State"
              className="border p-2 rounded w-full"
            />
            <input
              type="text"
              placeholder="Pincode"
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Save Button */}
          <button className="bg-orange-500 px-4 py-2 rounded text-white w-full"
          onClick={() => navigate('/checkout')}
          >
            Save & Proceed
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-3">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
    {/* Logo and Description */}
    <div className="text-center md:text-left">
      <img src="bromagqr.png" alt="Bromag Logo" className="h-10 mx-auto md:mx-0 mb-2" />
      <p className="text-xs text-gray-400 leading-tight">
        INTEGRATED FOOD ORDERING AND DELIVERY PLATFORM
      </p>
    </div>

    {/* Contact Information */}
    <div className="text-center md:text-left text-xs">
      <h3 className="text-sm font-semibold mb-1">Contact Us</h3>
      <p>📞 +91 9150289762</p>
      <p>✉️ mag@bromagindia.com</p>
      <p>📍 Chennai, Tamil Nadu</p>
    </div>

    {/* About Links */}
    <div className="text-center md:text-left text-xs">
      <h3 className="text-sm font-semibold mb-1">About Us</h3>
      <p>Who we are</p>
      <p>Privacy Policy</p>
      <p>Terms and Conditions</p>
    </div>
  </div>

  <div className="text-center text-xs text-gray-500 mt-2">
    © Reserved Bromag India PVT LTD
  </div>
</footer>

    </div>
  );
};

export default AddressForm;
