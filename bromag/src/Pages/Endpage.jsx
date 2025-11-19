import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EndPage = () => {
  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState("UPI");

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
  };

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundImage: "url('back.svg')", // Replace with your background image path
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Navbar */}
      <nav className="bg-black text-white py-3 px-6 flex justify-between items-center">
        <img src="broqr.svg" alt="Bromag Logo" className="h-8" />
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
        <button className="bg-white text-black px-4 py-2 rounded-full">
          Login
        </button>
      </nav>

      {/* Content Section */}
      <div className="flex flex-grow items-center justify-center md:justify-between px-6 flex-col md:flex-row">
        {/* Image on Left */}
        <div className="w-full md:w-1/2 flex justify-center mb-6 md:mb-0">
          <img
            src="Group 96.svg" // Replace with your image path
            alt="Left Side Illustration"
            className="h-auto max-w-full object-contain"
            style={{
              maxHeight: "400px", // Adjust for scaling
            }}
          />
        </div>

        {/* Text on Right */}
        <div
          className="w-full md:w-1/2 text-white text-center md:text-right flex items-center justify-center md:justify-end px-4 md:px-0"
          style={{
            fontFamily: "Poppins, sans-serif",
          }}
        >
          <div>
            <p
              className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight md:leading-snug"
              style={{
                letterSpacing: "0.03em",
                color: "#FC762D",
              }}
            >
              FOOD IS GETTING
            </p>
            <p
              className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight md:leading-snug"
              style={{
                letterSpacing: "0.03em",
                color: "#FC762D",
              }}
            >
              READY
            </p>
          </div>
        </div>
      </div>



      {/* Footer */}
      <footer className="bg-black text-white py-6">
        {/* Footer content here */}
      </footer>
    </div>
  );
};

export default EndPage;
