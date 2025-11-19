import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupPage.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [countryCode, setCountryCode] = useState('+91'); // Initial state with +91 as default
  const [phoneNumber, setPhoneNumber] = useState(''); // Separate state for phone number
  const [email, setEmail] = useState(''); // State for email
  const [emailError, setEmailError] = useState(''); // State for email validation error

  const handleSignup = (event) => {
    event.preventDefault();
    setLoading(true);

    // Simple email validation
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
      setEmailError('Please enter a valid email address.');
      setLoading(false);
      return;
    }

    setEmailError(''); // Clear the error if email is valid

    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 2000); // You can adjust the time here
  };

  // Handle phone number input change
  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;
    // Allow only numeric input, and ensure the input is not longer than 10 digits
    if (/^\d{0,10}$/.test(value)) {
      setPhoneNumber(value);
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
            className="sideways-spin w-20 h-20" // Add the spin effect to the logo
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
          <div className="flex flex-col items-center justify-center lg:w-2/5 w-full bg-transparent p-6">
            <img
              src="broqr.svg"
              alt="Logo"
              className="w-full h-auto object-contain max-w-[80%]"
              style={{ maxWidth: '250px', marginBottom: '15px' }}
            />
            <div
              className="text-center text-white"
              style={{
                fontFamily: 'Barlow',
                fontSize: '55px',
                fontWeight: '1000',
                lineHeight: '55px',
                
                textAlign: 'center',
                background: 'linear-gradient(90deg, #E57700 0%, #FF5500 100%)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                marginTop: '10px',
              }}
            >
              BROMAG QR
            </div>
          </div>

          {/* Dashed Vector Line (Divider) */}
          <div
            className="hidden lg:block w-[2px] bg-gradient-to-b from-white via-transparent to-transparent mx-4"
            style={{ backgroundSize: '100% 15px', backgroundRepeat: 'repeat' }}
          ></div>

          {/* Right Section for Form */}
          <div
            className="flex flex-col justify-center px-8 py-6 rounded-3xl w-full lg:w-2/5"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
            }}
          >
            <h2 className="text-center text-3xl font-semibold text-[#f0e68c] mb-4 tracking-wide">
              Create Account
            </h2>
            <p className="text-center text-[#dcdcdc] mb-6">Please fill in the details to sign up.</p>

            <form onSubmit={handleSignup}>
              <div className="mb-5">
                <label className="block text-[#f0e68c] mb-2 text-lg font-medium">* Username</label>
                <input
                  type="text"
                  placeholder="Enter your username..."
                  className="w-full px-5 py-3 bg-transparent text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                />
              </div>

              <div className="mb-5">
                <label className="block text-[#f0e68c] mb-2 text-lg font-medium">* Email ID</label>
                <input
                  type="email"
                  placeholder="Enter your Mail ID..."
                  className="w-full px-5 py-3 bg-transparent text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} // Set email state
                />
                {emailError && (
                  <p className="text-red-500 text-sm mt-2">{emailError}</p> // Display email error message
                )}
              </div>

              <div className="mb-6">
                <label className="block text-[#f0e68c] mb-2 text-lg font-medium">* Phone Number</label>
                <div className="flex space-x-2">
                  {/* Country Code Input */}
                  <input
                    type="text"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    maxLength="4" // Allow maximum of 4 characters, for '+91'
                    className="w-1/4 px-5 py-3 bg-transparent text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                  />
                  {/* Phone Number Input */}
                  <input
                    type="text"
                    placeholder="Enter your Phone Number..."
                    value={phoneNumber}
                    onChange={handlePhoneNumberChange}
                    maxLength="10" // Allow only up to 10 digits
                    className="w-3/4 px-5 py-3 bg-transparent text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 mt-4 bg-[#ff8800] text-white rounded-lg font-semibold hover:bg-[#e07b00] transition duration-300 transform hover:scale-105"
              >
                Sign Up
              </button>
            </form>

            <p className="text-center text-[#b3b3b3] mt-6">
              Already have an account? <a href="/login" className="text-[#ff8800] underline">Login</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignupPage;
