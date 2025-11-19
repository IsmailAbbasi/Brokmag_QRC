import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

const PaymentPage = () => {
    const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState("UPI");

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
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

      {/* Header */}
      <div className="py-4 px-6 flex items-center">
        <button className="text-2xl font-bold text-gray-800 mr-4">{`<`}</button>
        <h1 className="text-2xl font-bold">Payment Options</h1>
      </div>

      {/* Payment Section */}
      <div className="flex-grow flex flex-col items-center px-6 pb-6">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-6">
          <h2 className="text-xl font-bold mb-6">Payment</h2>

          {/* Payment Methods */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              {
                method: "UPI",
                icon: "upi.svg", // Replace with UPI logo path
                isSelected: selectedMethod === "UPI",
              },
              {
                method: "Credit Card / Debit Card",
                icon: "card.svg", // Replace with Credit Card logo path
                isSelected: selectedMethod === "Credit Card / Debit Card",
              },
              {
                method: "Net Banking",
                icon: "netbanking.svg", // Replace with Net Banking logo path
                isSelected: selectedMethod === "Net Banking",
              },
              {
                method: "Pay on Delivery",
                icon: "cod.svg", // Replace with COD logo path
                isSelected: selectedMethod === "Pay on Delivery",
              },
            ].map(({ method, icon, isSelected }) => (
              <button
                key={method}
                className={`flex flex-col items-center justify-center border-2 rounded-lg p-4 ${
                  isSelected ? "border-orange-500 bg-orange-50" : "border-gray-300"
                }`}
                onClick={() => handleMethodChange(method)}
              >
                <img src={icon} alt={method} className="h-16 mb-2" />
                <span
                  className={`text-sm font-medium ${
                    isSelected ? "text-orange-500" : "text-gray-800"
                  }`}
                >
                  {method}
                </span>
              </button>
            ))}
          </div>

          {/* Input Section for UPI */}
          {selectedMethod === "UPI" && (
            <div className="flex flex-col mt-4">
              <label
                htmlFor="upi-id"
                className="text-sm font-medium text-gray-700 mb-2"
              >
                Enter your UPI ID
              </label>
              <input
                id="upi-id"
                type="text"
                placeholder="Enter UPI ID here..."
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
             <button className="bg-orange-500 px-4 py-2 rounded text-white w-full"
          onClick={() => navigate('/EndPage')}
          >
            Verify and Pay
          </button>
             
            </div>
          )}

          {/* Input Section for Credit/Debit Card */}
          {selectedMethod === "Credit Card / Debit Card" && (
            <div className="flex flex-col mt-4 space-y-4">
              <div>
                <label
                  htmlFor="card-number"
                  className="text-sm font-medium text-gray-700 mb-2"
                >
                  Card Number
                </label>
                <input
                  id="card-number"
                  type="text"
                  placeholder="Enter Card Number"
                  className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="flex space-x-4">
                <div className="w-1/2">
                  <label
                    htmlFor="expiry-date"
                    className="text-sm font-medium text-gray-700 mb-2"
                  >
                    Expiry Date
                  </label>
                  <input
                    id="expiry-date"
                    type="text"
                    placeholder="MM/YY"
                    className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div className="w-1/2">
                  <label
                    htmlFor="cvv"
                    className="text-sm font-medium text-gray-700 mb-2"
                  >
                    CVV
                  </label>
                  <input
                    id="cvv"
                    type="password"
                    placeholder="Enter CVV"
                    className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
              <button className="bg-orange-500 px-4 py-2 rounded text-white w-full"
          onClick={() => navigate('/EndPage')}
          >
            Save & Proceed
          </button>
            </div>
          )}

          {/* Input Section for Net Banking */}
          {selectedMethod === "Net Banking" && (
            <div className="flex flex-col mt-4 space-y-4">
              <label
                htmlFor="bank-name"
                className="text-sm font-medium text-gray-700 mb-2"
              >
                Select Bank
              </label>
              <select
                id="bank-name"
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select your bank</option>
                <option value="SBI">State Bank of India</option>
                <option value="HDFC">HDFC Bank</option>
                <option value="ICICI">ICICI Bank</option>
                <option value="Axis">Axis Bank</option>
              </select>
              <button className="bg-orange-500 px-4 py-2 rounded text-white w-full"
          onClick={() => navigate('/EndPage')}
          >
            Save & Proceed
          </button>
            </div>
          )}
          {/* Input Section for Pay on Delivery */}
{selectedMethod === "Pay on Delivery" && (
  <div className="flex flex-col mt-4">
    <p className="text-sm font-medium text-gray-700 mb-4">
      You have selected Pay on Delivery. Please confirm your payment method below.
    </p>
    {/* <button
      className="bg-orange-500 text-white py-2 rounded-lg"
      onClick={() => alert("Pay in Cash option selected!")}
    >
      Pay in Cash
    </button> */}
    <button className="bg-orange-500 px-4 py-2 rounded text-white w-full"
          onClick={() => navigate('/EndPage')}
          >
           Pay in Cash
          </button>
  </div>
)}

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-white py-6">
        {/* Footer content here */}
      </footer>
    </div>
  );
};

export default PaymentPage;
