import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const OTPVerificationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { phoneNumber } = location.state || {}; // Extract the phone number from state

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(5); // Set the timer to 60 seconds initially
  const [isTimeUp, setIsTimeUp] = useState(false); // Track whether time is up

  // Handle OTP input change
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d$/.test(value) && value !== "") return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if digit is entered
    if (value !== "" && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  // Handle backspace behavior
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "") {
      // Move to previous input if backspace is pressed on an empty field
      if (index > 0) {
        document.getElementById(`otp-input-${index - 1}`).focus();
      }
    }
  };

  // Start countdown timer
  useEffect(() => {
    if (timer === 0) {
      setIsTimeUp(true); // Time's up
      return;
    }

    // Set up an interval to decrease the timer every second
    const intervalId = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    // Clean up the interval when the component unmounts or time is up
    return () => clearInterval(intervalId);
  }, [timer]); // Dependency on `timer` state

  // Handle OTP verification form submission
  const handleVerify = (event) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 2000); // Simulate some processing time
  };

  // Handle Resend OTP
  const handleResendOtp = () => {
    if (isTimeUp) {
      setTimer(5); // Reset timer to 60 seconds
      setIsTimeUp(false); // Reset the time-up state
    }
  };

  // Check if all OTP inputs are filled
  const isFormValid = otp.every(digit => digit !== "");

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
            className="sideways-spin w-20 h-20"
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

          {/* Right Section for OTP Form */}
          <div
            className="flex flex-col justify-center px-8 py-6 rounded-3xl w-full lg:w-2/5"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
            }}
          >
            <h2 className="text-center text-3xl font-semibold text-[#f0e68c] mb-4 tracking-wide">
              OTP Verification
            </h2>
            <p className="text-center text-[#dcdcdc] mb-6">
              Enter the 4 digit OTP sent to <strong>{phoneNumber}</strong>
            </p>

            <form onSubmit={handleVerify} className="flex flex-col items-center">
              <div className="flex space-x-4 mb-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-input-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-12 h-12 bg-transparent text-center text-[#ffffff] rounded-lg outline-none placeholder-[#b3b3b3] focus:ring-2 focus:ring-[#ff8800] transition duration-300"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', border: 'none' }}
                  />
                ))}
              </div>

              <p className="text-center text-[#b3b3b3] mb-4">
                Didn’t receive the OTP?{" "}
                <span className="text-[#ff8800]">
                  {isTimeUp ? "00:00 sec" : `00:${timer < 10 ? `0${timer}` : timer} sec`}
                </span>
              </p>
              <p
                className={`text-center text-[#ff8800] mb-6 underline cursor-pointer ${isTimeUp ? "" : "pointer-events-none"}`}
                onClick={handleResendOtp} // This will trigger the resend OTP functionality
              >
                {isTimeUp ? "Resend OTP" : "Resend OTP in 5 seconds"}
              </p>

              <button
                type="submit"
                className="w-full py-3 bg-[#ff8800] text-white rounded-lg font-semibold hover:bg-[#e07b00] transition duration-300 transform hover:scale-105"
                disabled={!isFormValid} // Disable the button if OTP is not complete
              >
                Verify & Proceed
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OTPVerificationPage;
