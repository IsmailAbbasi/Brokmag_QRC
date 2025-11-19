import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupPage.css'; // Ensure this file contains the .sideways-spin class

const LoginPage = () => {
  const navigate = useNavigate();
  const [countryCode, setCountryCode] = useState("+91"); // Country code (editable)
  const [phoneNumber, setPhoneNumber] = useState(""); // Store phone number entered
  const [loading, setLoading] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigate('/otp', { state: { phoneNumber: `${countryCode} ${phoneNumber}` } }); // Pass full phone number to OTP page
    }, 2000);
  };

  const handlePhoneNumberChange = (event) => {
    let value = event.target.value;

    // Allow only numbers
    const regex = /^[0-9]*$/;

    // Allow up to 10 digits after the country code
    if (regex.test(value) && value.length <= 10) {
      setPhoneNumber(value);
    }
  };

  const handleCountryCodeChange = (event) => {
    // Make sure only numbers and plus sign can be typed in the country code
    const value = event.target.value;
    const regex = /^[\d\+]*$/;
    if (regex.test(value)) {
      setCountryCode(value);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{
        background: 'radial-gradient(74.39% 74.39% at 50% 50%, #890E06 0%, #000000 100%)',
        margin: '0',
        padding: '0',
        overflow: 'hidden',
      }}
    >
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <img
            src="bromaglogo.png"
            alt="Loading..."
            className="sideways-spin w-20 h-20" // Apply custom sideways rotation animation here
          />
        </div>
      ) : (
        <div
          className="flex flex-col lg:flex-row w-full max-w-6xl rounded-3xl justify-between"
          style={{
            maxHeight: 'none',
            backgroundColor: 'transparent',
          }}
        >
          {/* Left Section for Logo */}
          <div className="flex items-center justify-center lg:w-2/5 w-full bg-transparent p-6">
            <img
              src="bromaglogo.png"
              alt="Logo"
              className="w-full h-auto object-contain max-w-[80%]"
            />
          </div>

          {/* Dashed Vector Line (Divider) */}
          <div
            className="hidden lg:block w-[2px] bg-gradient-to-b from-white via-transparent to-transparent mx-4"
            style={{ backgroundSize: '100% 15px', backgroundRepeat: 'repeat' }}
          ></div>

          {/* Right Section for Form */}
          <div
            className="flex flex-col justify-center px-8 py-20 rounded-3xl w-full lg:w-2/5"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
            }}
          >
            <h2 className="text-center text-3xl font-semibold text-[#f0e68c] mb-8 tracking-wide">
              Login
            </h2>

            <form onSubmit={handleLogin} className="flex flex-col space-y-8">
              <div>
                <label className="block text-[#f0e68c] mb-2 text-lg font-medium">Phone Number</label>
                <div className="flex space-x-2">
                  {/* Country Code Input */}
                  <input
                    type="text"
                    value={countryCode}
                    onChange={handleCountryCodeChange}
                    className="w-20 px-3 py-2 bg-transparent text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                    placeholder="+91"
                  />
                  {/* Phone Number Input */}
                  <input
                    type="tel"
                    placeholder="Enter phone number..."
                    className="w-full px-5 py-3 bg-transparent text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                    value={phoneNumber}
                    onChange={handlePhoneNumberChange} // Handle phone number change
                    maxLength="10" // Limit to 10 digits
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#ff8800] text-white rounded-lg font-semibold hover:bg-[#e07b00] transition duration-300 transform hover:scale-105"
              >
                Log In
              </button>
            </form>

            <p className="text-center text-[#b3b3b3] mt-8">
              Don’t have an account? <a href="/signup" className="text-[#ff8800] underline">Sign Up</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
