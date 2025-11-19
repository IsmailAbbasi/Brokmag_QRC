import React from "react";

const ReservationForm = () => {
  return (
    <div className="overflow-y-auto h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-black text-white py-4 px-8 flex justify-between items-center">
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

      {/* Main Content */}
      <main className="p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Kindly Fill in Your Details <span className="text-orange-500">To Reserve a Table.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white shadow p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Kindly fill in below details...</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Enter Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                  placeholder="Enter full name here..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Enter Phone Number</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                  placeholder="Enter phone number here..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Enter Alternative Phone Number</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                  placeholder="Enter alternative phone number..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Enter Your Pickup Address</label>
                <textarea
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                  placeholder="Enter your pickup address..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Enter Your Location</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                  placeholder="Click here to allow location access..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Enter Total Guests</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                  placeholder="Enter total number of guests here..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Select Booking Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Select Time Slot</label>
                <select className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500">
                  <option value="">Select time slot</option>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>
            </form>
          </div>

          {/* Table Details */}
          <div className="bg-white shadow p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Selected table details</h3>
            <label className="block text-sm font-medium mb-2">Change Table</label>
            <select className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-orange-500">
              <option value="table1">Table 1 (2 Seats)</option>
              <option value="table2">Table 2 (4 Seats)</option>
              <option value="table3">Table 3 (6 Seats)</option>
              <option value="table4">Table 4 (8 Seats)</option>
            </select>
            <div className="overflow-hidden rounded-lg mt-4">
              <img
                src="https://via.placeholder.com/400x300"
                alt="Table"
                className="w-full object-cover"
              />
            </div>
            <p className="mt-4">
              <span className="font-bold">Total Seating:</span> 2
            </p>
            <p>
              <span className="font-bold">Table No:</span> 02
            </p>
          </div>
        </div>

        {/* Confirm Booking Button */}
        <div className="flex justify-center mt-8">
          <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600">
            Confirm Booking
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-8 flex flex-wrap justify-between">
          <div className="w-full lg:w-1/4 mb-6">
            <img src="broqr.svg" alt="Bromag Logo" className="h-12 mb-4" />
            <p className="text-gray-400">BROMAG INDIA - Integrated food ordering and delivery platform</p>
          </div>
          <div className="w-full lg:w-1/4 mb-6">
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <p>+91 9150289762</p>
            <p>mag@bromagindia.com</p>
            <p>Chennai, Tamil Nadu</p>
          </div>
          <div className="w-full lg:w-1/4 mb-6">
            <h4 className="font-semibold mb-4">About Us</h4>
            <p>Who we are</p>
            <p>Privacy Policy</p>
            <p>Terms and Conditions</p>
          </div>
          <div className="w-full lg:w-1/4">
            <h4 className="font-semibold mb-4">Connect Us</h4>
            <div className="flex space-x-4">
              <a href="#"><img src="icon-instagram.png" alt="Instagram" className="h-6" /></a>
              <a href="#"><img src="icon-youtube.png" alt="YouTube" className="h-6" /></a>
              <a href="#"><img src="icon-linkedin.png" alt="LinkedIn" className="h-6" /></a>
              <a href="#"><img src="icon-whatsapp.png" alt="WhatsApp" className="h-6" /></a>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 mt-4 text-sm">
          &copy; Reserved Bromag India Pvt Ltd
        </div>
      </footer>
    </div>
  );
};

export default ReservationForm;
