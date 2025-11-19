import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-coverflow';
import 'swiper/css/mousewheel';
import { Link } from "react-router-dom";


// Import required modules from Swiper
import { Pagination, Scrollbar, EffectCoverflow, Mousewheel } from 'swiper/modules';

const CuisinePage = () => {
  const cuisines = [
    { id: 1, name: 'Indian', image: 'Rectangle.svg' },
    { id: 2, name: 'Chinese', image: 'Rectangle.svg' },
    { id: 3, name: 'Italian', image: 'Rectangle.svg' },
    { id: 4, name: 'Mexican', image: 'Rectangle.svg' },
    { id: 5, name: 'Thai', image: 'Rectangle.svg' },
  ];

  return (
    <div className="bg-white font-sans flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-black text-white py-4 px-8 flex justify-between items-center">
        <img src="bromag.png" alt="Bromag Logo" className="h-8" />
        <div className="hidden lg:flex space-x-6">
          <a href="#online-order" className="hover:underline">Online Order</a>
          <a href="#call-for-order" className="hover:underline">Call for Order</a>
          <a href="#table-reservation" className="hover:underline">Table Reservation</a>
          <a href="#take-away" className="hover:underline">Take Away</a>
          <a href="#dine-out" className="hover:underline">Dine Out</a>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded-full">Login</button>
      </nav>

      {/* Header Section with Search and Cart */}
      <div className="pt-8 pb-4 px-8 flex flex-col lg:flex-row justify-between items-center">
        {/* Left Section */}
        <div className="text-center lg:text-left mb-6 lg:mb-0">
          <h1 className="text-xl font-semibold mb-1">Online Order</h1>
          <h2 className="text-3xl font-bold">MULTI CUISINES</h2>
        </div>
        {/* Right Section with Search and Cart */}
        <div className="flex flex-col items-center lg:items-end space-y-4">
          <input
            type="text"
            placeholder="Search Cuisines"
            className="w-48 p-2 border rounded-full text-gray-700 focus:outline-none"
          />
          <button className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full border border-orange-500">
  <Link to="/Final">Go to Cart</Link>
</button>

        </div>
      </div>

      {/* Description */}
      <p className="text-center text-lg font-medium text-gray-600 mb-4">
        Select which <span className="text-orange-500 font-bold">cuisines</span> you prefer.
      </p>

      {/* Cuisine Carousel */}
      <div className="w-full mx-auto py-6 flex-grow">
        <Swiper
          modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
          slidesPerView={3} // Show 3 slides at once
          spaceBetween={10} // Reduce space between slides
          centeredSlides={true} // Ensure the active slide is always centered
          loop={true} // Enable looping
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true, hide: true }}
          mousewheel={{ forceToAxis: true }}
          effect="coverflow"
          coverflowEffect={{
            rotate: 0,       // No rotation
            stretch: 0,      // No stretch
            depth: 150,      // Depth of the effect
            modifier: 1.5,   // Slightly reduce size of center image
            slideShadows: false, // Disable shadows
          }}
          className="mySwiper w-full"
        >
          {cuisines.map((cuisine) => (
            <SwiperSlide key={cuisine.id}>
            <Link to="/cart" className="relative rounded-lg overflow-hidden flex items-center justify-center">
              <img
                src={cuisine.image}
                alt={cuisine.name}
                className="object-cover w-full h-auto max-w-[300px] mx-auto"
              />
              <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-1 rounded">
                {cuisine.name}
              </p>
            </Link>
          </SwiperSlide>
          
          ))}
        </Swiper>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-4 sm:py-2">
        <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row justify-between space-y-6 sm:space-y-0">
          <div className="sm:w-1/4">
            <img src="bromag.png" alt="Bromag Logo" className="h-12 mb-4" />
            <p className="text-sm text-gray-400">
              BROMAG INDIA - Integrated food ordering and delivery platform
            </p>
          </div>
          <div className="sm:w-1/4">
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <p className="text-sm text-gray-400">+91 9150289762</p>
            <p className="text-sm text-gray-400">mag@bromagindia.com</p>
            <p className="text-sm text-gray-400">Chennai, Tamil Nadu</p>
          </div>
          <div className="sm:w-1/4">
            <h4 className="font-semibold text-lg mb-4">About Us</h4>
            <p className="text-sm text-gray-400">Who we are</p>
            <p className="text-sm text-gray-400">Privacy Policy</p>
            <p className="text-sm text-gray-400">Terms and Conditions</p>
          </div>
          <div className="sm:w-1/4">
            <h4 className="font-semibold text-lg mb-4">Connect Us</h4>
            <div className="flex space-x-4">
              <a href="#"><img src="icon-instagram.png" alt="Instagram" className="h-6" /></a>
              <a href="#"><img src="icon-youtube.png" alt="YouTube" className="h-6" /></a>
              <a href="#"><img src="icon-linkedin.png" alt="LinkedIn" className="h-6" /></a>
              <a href="#"><img src="icon-whatsapp.png" alt="WhatsApp" className="h-6" /></a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 mt-4 text-sm px-4 lg:px-8">
          &copy; Reserved Bromag India Pvt Ltd
        </div>
      </footer>

    </div>
  );
};

export default CuisinePage;
