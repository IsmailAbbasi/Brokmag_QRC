import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-coverflow';
import 'swiper/css/mousewheel';
import { Link } from "react-router-dom";

import {
    UserIcon,
    ShoppingBagIcon,
    TruckIcon,
    HomeIcon,
    InformationCircleIcon,
    ShieldCheckIcon,
    PhoneIcon,
    ArrowLeftOnRectangleIcon, // Replaces LogoutIcon in v2
  } from '@heroicons/react/24/outline';
  
// Import required modules from Swiper
import { Pagination, Scrollbar, EffectCoverflow, Mousewheel } from 'swiper/modules';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAddressDropdownOpen, setIsAddressDropdownOpen] = useState(false);

  const cuisines = [
    { id: 1, name: 'Indian', image: 'Rectangle.svg' },
    { id: 2, name: 'Chinese', image: 'Rectangle.svg' },
    { id: 3, name: 'Italian', image: 'Rectangle.svg' },
    { id: 4, name: 'Mexican', image: 'Rectangle.svg' },
    { id: 5, name: 'Thai', image: 'Rectangle.svg' },
  ];
  const foods = [
    { id: 1, name: "Indian", image: "image 20.svg" },
    { id: 1, name: "Indian", image: "image 20.svg" },
    { id: 2, name: "Chinese", image: "image 21.svg" },
    { id: 3, name: "Italian", image: "image 22.svg" },
  ];
  
  const sponsored = [
    { id: 1, name: 'Indian', image: 'image 20.svg' },
    { id: 2, name: 'Chinese', image: 'image 20.svg' },
    { id: 3, name: 'Italian', image: 'image 20.svg' },
    { id: 3, name: 'Italian', image: 'image 20.svg' },
    { id: 3, name: 'Italian', image: 'image 20.svg' },
  ];
  

    return (
        <>
        <div className="overflow-y-auto h-screen">
         {/* Navbar */}
         <nav className="w-full bg-white text-black py-3 px-4 fixed top-0 left-0 z-10 shadow-md md:bg-black md:text-white">
         {/* Mobile View */}
         <div className="md:hidden flex items-center justify-between w-full space-x-2">
        {/* Left: Side Drawer Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-black focus:outline-none"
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

        {/* Address Section */}
        <div className="relative flex items-center justify-start space-x-2 cursor-pointer">
          <img src="location.png" alt="Location Icon" className="w-5 h-5" />
          <div className="flex flex-col">
            <span 
              className="text-sm font-bold text-black truncate flex items-center"
              onClick={() => setIsAddressDropdownOpen(!isAddressDropdownOpen)} // Toggle dropdown on click
            >
              Home
              {/* Dropdown Icon */}
              <svg
                className="w-4 h-4 ml-1 text-gray-600 cursor-pointer inline-block"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
            <span className="text-xs text-gray-600 truncate">
              F11/46, Jogabai Extn Okhla, New Delhi
            </span>
          </div>
        </div>

        {/* Right: Bromag QR Logo */}
        <img src="bromagqr.png" alt="Bromag Logo" className="h-8 w-8" />
      </div>

      {/* Dropdown Menu */}
      {isAddressDropdownOpen && (
        <div className="absolute bg-white shadow-lg p-4 mt-2 rounded-md w-64 z-50">
          <ul className="space-y-2 text-gray-700">
            <li className="cursor-pointer hover:bg-gray-200 p-2 rounded">Option 1</li>
            <li className="cursor-pointer hover:bg-gray-200 p-2 rounded">Option 2</li>
            <li className="cursor-pointer hover:bg-gray-200 p-2 rounded">Option 3</li>
          </ul>
        </div>
      )}

    {/* Right: Bromag QR Logo */}

  {/* Search Bar (Mobile Only) */}
  <div className="md:hidden mt-2">
    <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
      <svg
        className="w-5 h-5 text-gray-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        placeholder="Search for anything..."
        className="ml-2 w-full bg-transparent outline-none text-sm text-gray-700"
      />
    </div>
  </div>

  {/* Desktop View */}
  <div className="hidden md:flex justify-between items-center">
    {/* Left: Logo */}
    <img src="bromagqr.png" alt="Bromag Logo" className="h-8 w-8" />

    {/* Center: Navigation Links */}
    <div className="flex space-x-6">
      <a href="cuisine" className="hover:underline">
        Online Order
      </a>
      <a href="Order" className="hover:underline">
        Call for Order
      </a>
      <a href="Reservation" className="hover:underline">
        Table Reservation
      </a>
      <a href="#takeaway" className="hover:underline">
        Take Away
      </a>
      <a href="#dineout" className="hover:underline">
        Dine Out
      </a>
    </div>

    {/* Right: Login Button */}
    <button className="bg-white text-black px-4 py-2 rounded-full">
      Login
    </button>
  </div>
</nav>

      {/* Side Drawer for Mobile */}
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

            {/* Menu Items */}
            <div className="p-4">
              <p className="text-gray-500 font-semibold mb-3">Order Details</p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Online Order</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Takeaway</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Dine In</span>
                </div>
              </div>

              <p className="text-gray-500 font-semibold mt-6 mb-3">Others</p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Privacy Policy</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Terms and Conditions</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Contact Us</span>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center space-x-4 text-red-500">
                  <span className="font-medium">Sign Out</span>
                </div>
              </div>
            </div>
          </div>

          {/* Background Overlay */}
          <div
            className="flex-1 bg-black bg-opacity-50"
            onClick={() => setIsMenuOpen(false)}
          ></div>
        </div>
      )}
      
      {/* Red Section */}
      <div className="w-full">
  {/* Navbar */}
  <nav className="bg-gray-900 p-4">
    <div className="container mx-auto flex justify-between items-center">
      <h1 className="text-white text-2xl font-bold">Brand</h1>
      <div className="flex space-x-4">
        <a href="#" className="text-white">Home</a>
        <a href="#" className="text-white">About</a>
        <a href="#" className="text-white">Services</a>
        <a href="#" className="text-white">Contact</a>
      </div>
    </div>
  </nav>

  {/* Content Section */}
  <div
    className="flex flex-col items-center justify-center text-center mx-auto w-full"
    style={{
      background: 'radial-gradient(74.39% 74.39% at 50% 50%, #890E06 0%, #000000 100%)',
    }}
  >
    {/* Mobile-specific spacing and size */}
    <div className="px-4 py-8 lg:px-0 lg:py-32 lg:h-screen lg:flex lg:flex-col lg:justify-center">
      {/* Headline */}
      <h1 className="text-lg lg:text-7xl font-extrabold text-yellow-400 mb-2 lg:mb-8 tracking-wide pt-8 uppercase">
        THE HONEST DISCOUNT
      </h1>

      <p className="text-[12px] md:text-lg lg:text-xl text-white tracking-wider mb-1 uppercase">Avail The Coupon</p>
      <p className="text-[12px] md:text-lg lg:text-xl text-yellow-300 tracking-wider mb-4 lg:mb-8 uppercase">Applicable On First Order</p>

      {/* Discount Cards */}
      <div className="flex flex-row justify-center gap-2 lg:gap-4 mb-4 lg:mb-12">
        <div className="bg-gray-800 text-white px-2 py-1 rounded-md text-center w-20 h-10 flex flex-col justify-center items-center">
          <span className="text-[8px] font-semibold">Order upto ₹700</span>
          <span className="text-[8px]">Get ₹70 Discount</span>
        </div>
        <div className="bg-gray-800 text-white px-2 py-1 rounded-md text-center w-20 h-10 flex flex-col justify-center items-center">
          <span className="text-[8px] font-semibold">Order upto ₹1000</span>
          <span className="text-[8px]">Get ₹100 Discount</span>
        </div>
        <div className="bg-gray-800 text-white px-2 py-1 rounded-md text-center w-20 h-10 flex flex-col justify-center items-center">
          <span className="text-[8px] font-semibold">Order upto ₹2000</span>
          <span className="text-[8px]">Get ₹200 Discount</span>
        </div>
      </div>

      {/* Logo Section */}
      <div className="relative flex items-center justify-center mb-4 lg:mb-20">
        <h2
          className="text-2xl lg:text-9xl font-extrabold flex items-center justify-center"
          style={{ color: 'rgba(255, 255, 255, 0.3)', letterSpacing: '0.2em' }}
        >
          <span>BR</span>
          <span className="inline-block w-6 h-6 lg:w-24 lg:h-24 bg-transparent rounded-full flex items-center justify-center mx-1 lg:mx-4">
            <img src="bromagqr.png" alt="Bromag Logo" className="h-full w-full" />
          </span>
          <span>MAG</span>
        </h2>
      </div>

      {/* Tagline */}
      <p className="text-[10px] lg:text-lg text-orange-300 tracking-wide mb-2 uppercase">
        INTEGRATED FOOD ORDERING AND DELIVERY PLATFORM
      </p>
    </div>
  </div>
</div>

<div className="bg-white py-16 px-8">
  {/* Tantalize Taste Section */}
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center mb-8">
    <div className="w-full md:w-1/2 md:pl-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">TANTALIZE TASTE</h2>
      <p className="text-gray-600 text-base md:text-lg">
        Immerse yourself in the rich tapestry of tastes, where every bite tells a story of quality, creativity, and sustainability. Our chefs, the architects of this culinary haven, invite you to experience a world where gastronomy transcends expectations.
      </p>
    </div>
  </div>

  {/* Tantalize Taste Swiper Carousel */}
  <div className="max-w-6xl mx-auto mb-8">
    <Swiper
      modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
      slidesPerView={3}
      spaceBetween={10}
      centeredSlides={true}
      loop={true}
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true, hide: true }}
      mousewheel={{ forceToAxis: true }}
      effect="coverflow"
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 1.5,
        slideShadows: false,
      }}
      className="mySwiper w-full"
    >
      {cuisines.map((cuisine) => (
        <SwiperSlide key={cuisine.id}>
          <Link to="/cuisine" className="relative rounded-lg overflow-hidden flex items-center justify-center">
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

  {/* Explore Category Section */}
 <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center mb-8">
      <div className="w-full md:w-1/2 md:pl-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Explore Category
        </h2>
      </div>
    </div>

    {/* Explore Category Swiper Carousel */}
    <div className="max-w-6xl mx-auto mb-8">
  <Swiper
    modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
    slidesPerView={3}  // Ensure 3 images per view on desktop
    spaceBetween={10}   // Space between images
    centeredSlides={true}
    loop={true}
    pagination={{ clickable: true }}
    scrollbar={{ draggable: true, hide: true }}
    mousewheel={{ forceToAxis: true }}
    effect="coverflow"
    coverflowEffect={{
      rotate: 0,
      stretch: 0,
      depth: 150,
      modifier: 1.5,
      slideShadows: false,
    }}
    className="mySwiper w-full"
    breakpoints={{
      320: { slidesPerView: 3 },  // 1 image per view on mobile
      640: { slidesPerView: 3 },  // 2 images per view on tablets
      1024: { slidesPerView: 3 }, // 3 images per view on desktops
    }}
  >
    {foods.map((food) => (
      <SwiperSlide key={food.id}>
        <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
          <img
            src={food.image}
            alt={food.name}
            className="object-cover w-full h-[120px] sm:h-[150px] md:h-[180px] max-w-[200px] mx-auto"  // Reduced size for mobile view
          />
          <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-1 rounded">
            {food.name}
          </p>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>



  {/* Mouthwatering Combo Section */}
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center mb-8">
    <div className="w-full md:w-1/2 md:pr-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">MOUTHWATERING COMBO</h2>
      <p className="text-gray-600 text-base md:text-lg">
        Indulge in today’s savory delights! From succulent non-veg delicacies to mouthwatering veg options, satisfy your cravings with our delectable offer of the day.
      </p>
    </div>
  </div>

  {/* Mouthwatering Combo Swiper Carousel */}
  <div className="max-w-6xl mx-auto">
    <Swiper
      modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
      slidesPerView={3}
      spaceBetween={10}
      centeredSlides={true}
      loop={true}
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true, hide: true }}
      mousewheel={{ forceToAxis: true }}
      effect="coverflow"
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 1.5,
        slideShadows: false,
      }}
      className="mySwiper w-full"
    >
      {cuisines.map((cuisine) => (
        <SwiperSlide key={cuisine.id}>
          <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={cuisine.image}
              alt={cuisine.name}
              className="object-cover w-full h-auto max-w-[300px] mx-auto"
            />
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-1 rounded">
              {cuisine.name}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</div>

      
      
<div className="py-8 px-4 bg-white-100">
  {/* Left-aligned Text Section */}
  <div className="max-w-6xl mx-auto mb-6 text-left">
    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
      LOOK OUT OUR VIDEOS
    </h2>
    <p className="text-gray-600 text-base sm:text-lg">
      Discover the world of flavors through our curated video content that showcases our mouth-watering dishes and recipes.
    </p>
  </div>

  {/* Gradient Background with Scrollable Image Section */}
  <div className="py-8 px-4 rounded-md">
    <div className="overflow-x-auto w-full py-4">
      <div className="flex space-x-0">
        {/* Image 1 */}
        <div
          className="flex-shrink-0 bg-cover bg-center rounded-md transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[180px] sm:h-[90px] md:w-[250px] md:h-[125px] lg:w-[350px] lg:h-[180px]"
          style={{ backgroundImage: "url('/Frame 10.svg')" }}
        ></div>

        {/* Image 2 */}
        <div
          className="flex-shrink-0 bg-cover bg-center rounded-md transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[180px] sm:h-[90px] md:w-[250px] md:h-[125px] lg:w-[350px] lg:h-[180px]"
          style={{ backgroundImage: "url('/Frame 11.svg')" }}
        ></div>

        {/* Image 3 */}
        <div
          className="flex-shrink-0 bg-cover bg-center rounded-md transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[180px] sm:h-[90px] md:w-[250px] md:h-[125px] lg:w-[350px] lg:h-[180px]"
          style={{ backgroundImage: "url('/Frame.png')" }}
        ></div>

        {/* Image 4 */}
        <div
          className="flex-shrink-0 bg-cover bg-center rounded-md transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[180px] sm:h-[90px] md:w-[250px] md:h-[125px] lg:w-[350px] lg:h-[180px]"
          style={{ backgroundImage: "url('/Frame.png')" }}
        ></div>
      </div>
    </div>
  </div>
</div>

    <div className="bg-white py-16 px-8">
  {/* Tantalize Taste Section */}
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center mb-8">
    <div className="w-full md:w-1/2 md:pl-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">NON VEG</h2>
      <p className="text-gray-600 text-base md:text-lg">
        Immerse yourself in the rich tapestry of tastes, where every bite tells a story of quality, creativity, and sustainability. Our chefs, the architects of this culinary haven, invite you to experience a world where gastronomy transcends expectations.
      </p>
    </div>
  </div>

  {/* Tantalize Taste Swiper Carousel */}
  <div className="max-w-6xl mx-auto mb-8">
    <Swiper
      modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
      slidesPerView={3}
      spaceBetween={10}
      centeredSlides={true}
      loop={true}
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true, hide: true }}
      mousewheel={{ forceToAxis: true }}
      effect="coverflow"
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 1.5,
        slideShadows: false,
      }}
      className="mySwiper w-full"
    >
      {cuisines.map((cuisine) => (
        <SwiperSlide key={cuisine.id}>
          <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={cuisine.image}
              alt={cuisine.name}
              className="object-cover w-full h-auto max-w-[300px] mx-auto"
            />
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-1 rounded">
              {cuisine.name}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
  </div>


        <div className="py-8 px-4 bg-white-100">
      {/* Left-aligned Text Section */}
      <div className="max-w-6xl mx-auto mb-6 text-left">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
          Patron critique
        </h2>
        <p className="text-gray-600 text-base sm:text-lg">
          Discover the world of flavors through our curated video content that showcases our mouth-watering dishes and recipes.
        </p>
      </div>

     {/* Gradient Background with Scrollable Image Section */}
<div className="py-8 px-4 rounded-md">
  <div className="overflow-x-auto w-full py-4">
    <div className="flex space-x-4">
      {/* Image 1 */}
      <div
        className="flex-shrink-0 bg-cover bg-center rounded-[15px_0px_0px_0px] transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[200px] sm:h-[120px] md:w-[300px] md:h-[180px] lg:w-[400px] lg:h-[220px]"
        style={{ backgroundImage: "url('/Frame1.png')" }}
      ></div>

      {/* Image 2 */}
      <div
        className="flex-shrink-0 bg-cover bg-center rounded-[15px_0px_0px_0px] transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[200px] sm:h-[120px] md:w-[300px] md:h-[180px] lg:w-[400px] lg:h-[220px]"
        style={{ backgroundImage: "url('/Frame1.png')" }}
      ></div>

      {/* Image 3 */}
      <div
        className="flex-shrink-0 bg-cover bg-center rounded-[15px_0px_0px_0px] transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[200px] sm:h-[120px] md:w-[300px] md:h-[180px] lg:w-[400px] lg:h-[220px]"
        style={{ backgroundImage: "url('/Frame1.png')" }}
      ></div>

      {/* Image 4 */}
      <div
        className="flex-shrink-0 bg-cover bg-center rounded-[15px_0px_0px_0px] transform transition duration-300 ease-in-out hover:scale-110 hover:z-10 w-[140.76px] h-[74.1px] sm:w-[200px] sm:h-[120px] md:w-[300px] md:h-[180px] lg:w-[400px] lg:h-[220px]"
        style={{ backgroundImage: "url('/Frame1.png')" }}
      ></div>
    </div>
  </div>
</div>
</div>

    <div className="bg-white py-16 px-8">
  {/* Tantalize Taste Section */}
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center mb-8">
    <div className="w-full md:w-1/2 md:pl-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">VEG</h2>
      <p className="text-gray-600 text-base md:text-lg">
        Immerse yourself in the rich tapestry of tastes, where every bite tells a story of quality, creativity, and sustainability. Our chefs, the architects of this culinary haven, invite you to experience a world where gastronomy transcends expectations.
      </p>
    </div>
  </div>

  {/* Tantalize Taste Swiper Carousel */}
  <div className="max-w-6xl mx-auto mb-8">
    <Swiper
      modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
      slidesPerView={3}
      spaceBetween={10}
      centeredSlides={true}
      loop={true}
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true, hide: true }}
      mousewheel={{ forceToAxis: true }}
      effect="coverflow"
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 1.5,
        slideShadows: false,
      }}
      className="mySwiper w-full"
    >
      {cuisines.map((cuisine) => (
        <SwiperSlide key={cuisine.id}>
          <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={cuisine.image}
              alt={cuisine.name}
              className="object-cover w-full h-auto max-w-[300px] mx-auto"
            />
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-1 rounded">
              {cuisine.name}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
  </div>


  <div className="py-8 px-4 bg-white-100">
  {/* Left-aligned Text Section */}
  <div className="max-w-6xl mx-auto mb-6 text-left">
    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
      DINE OUT
    </h2>
    <p className="text-gray-600 text-base sm:text-lg">
      Discover the world of flavors through our curated video content that showcases our mouth-watering dishes and recipes.
    </p>
  </div>

  {/* Image with Overlay Text and Button */}
  <div className="relative flex justify-center">
    <img
      src="biryani.png" // Replace with your image path
      alt="Table Reservation"
      className="w-[410.68px] h-[135.7px] sm:w-[1380px] sm:h-[456px] rounded-lg object-cover" // Mobile & Desktop dimensions
    />

    {/* Left-aligned Overlay Text */}
    <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-start px-4 sm:pl-10 text-left bg-opacity-60 rounded-lg">
      {/* Mobile: Small text | Desktop: Original text */}
      <h1 className="text-[1.5rem] sm:text-[4rem] font-bold text-[#FF6E20] mb-2 sm:mb-4">
        Hungry
      </h1>
      <p className="text-sm sm:text-xl text-[#FF6E20] mb-4 sm:mb-6">
        Book your table today and taste the magic!
      </p>

      {/* Mobile: Small button | Desktop: Original button */}
      <button className="px-6 py-2 sm:px-8 sm:py-3 text-white font-semibold text-sm sm:text-lg rounded-md bg-[#FF6E20] hover:bg-orange-600 transition duration-300">
        Reserve Your Table Now
      </button>
    </div>
  </div>
</div>

    {/* <div className="py-8 px-4 bg-white-100">
      <div className="max-w-6xl mx-auto mb-6 text-left">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
        </h2>
        
      </div>
      </div> */}

    
      <div className="bg-white py-16 px-8">
  {/* Tantalize Taste Section */}
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center mb-8">
    <div className="w-full md:w-1/2 md:pl-8">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">SPONSORED CONTENT</h2>
      <p className="text-gray-600 text-base md:text-lg">
        Immerse yourself in the rich tapestry of tastes, where every bite tells a story of quality, creativity, and sustainability. Our chefs, the architects of this culinary haven, invite you to experience a world where gastronomy transcends expectations.
      </p>
    </div>
  </div>

  {/* Tantalize Taste Swiper Carousel */}
  <div className="max-w-6xl mx-auto mb-8">
    <Swiper
      modules={[Pagination, Scrollbar, EffectCoverflow, Mousewheel]}
      slidesPerView={3}
      spaceBetween={10}
      centeredSlides={true}
      loop={true}
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true, hide: true }}
      mousewheel={{ forceToAxis: true }}
      effect="coverflow"
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 1.5,
        slideShadows: false,
      }}
      className="mySwiper w-full"
    >
      {sponsored.map((sponsored) => (
        <SwiperSlide key={sponsored.id}>
          <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={sponsored.image}
              alt={sponsored.name}
              className="object-cover w-full h-auto max-w-[300px] mx-auto"
            />
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-1 rounded">
              {sponsored.name}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>

 <section className="py-10 bg-gradient-to-r from-red-900 to-black text-white">
  <div className="max-w-5xl mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
    {/* Left side: Contest Information */}
    <div className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center relative">
      {/* Image Container (Larger SVG) */}
      <div
        className="relative w-96 h-72 flex justify-center items-start bg-cover bg-center" // Increased width and height for bigger image
        style={{
          backgroundImage: "url('/Group 124.svg')", // Path to your SVG image
          backgroundSize: "contain", // Ensures the image scales properly
          backgroundRepeat: "no-repeat", // Prevents the background from repeating
          borderRadius: "8px",
        }}
      >
       {/* Contest Box Inside Image */}
<div
  className="relative z-0 flex flex-col items-center justify-start space-y-4 mt-4" // Adjust z-index to prevent overlap
  style={{
    width: "100%", // Matches image width
    height: "100%", // Matches image height
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start", // Align items to the top
  }}
>
  {/* Text Positioning */}
  <h3 className="text-lg font-bold text-center mt-4">PLAY THE CONTEST</h3>

  {/* Contest Icons */}
  <div className="flex justify-center space-x-4 mt-2">
    <img
      src="contest1.png"
      alt="Contest 1"
      className="h-16 w-16 object-contain"
    />
    <img
      src="contest2.png"
      alt="Contest 2"
      className="h-16 w-16 object-contain"
    />
    <img
      src="contest3.png"
      alt="Contest 3"
      className="h-16 w-16 object-contain"
    />
  </div>
</div>

      </div>
    </div>

    {/* Right side: Form */}
    <div
      className="w-full md:w-1/2 p-8 rounded-lg"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(8px)",
        boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
      }}
    >
      <h3 className="text-xl font-bold mb-4 text-white">Welcome</h3>
      <p className="mb-6 text-white">Enter The Details To Play</p>
      <form>
        <label className="block text-sm mb-2 text-white">Order ID</label>
        <input
          type="text"
          placeholder="Enter your Order ID..."
          className="w-full mb-4 p-2 rounded-lg bg-gray-100"
        />
        <label className="block text-sm mb-2 text-white">Scratch Card Number</label>
        <input
          type="text"
          placeholder="Enter your Scratch Card Number..."
          className="w-full mb-4 p-2 rounded-lg bg-gray-100"
        />
        <button
          type="submit"
          className="w-full py-2 mt-4 bg-yellow-500 rounded-full text-black font-bold"
        >
          Play
        </button>
      </form>
      <p className="text-xs text-center mt-4 text-white">* Terms And Conditions Apply</p>
    </div>
  </div>
</section>


    {/* Join Bromag Section */}
<section className="text-center py-10 bg-white">
  <h2 className="text-6xl font-bold text-gray-300 tracking-wider">
    JOIN BROMAG
  </h2>
  <p className="text-2xl font-semibold text-gray-400 mt-4">
    DESIGNED & DEVELOPED IN CHENNAI
  </p>
</section>

{/* <footer className="bg-black text-white py-12">
  <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
    <div>
      <img src="bromagqr.png" alt="Bromag Logo" className="h-16 mb-4" />
      <p className="text-sm text-gray-400">INTEGRATED FOOD ORDERING AND DELIVERY PLATFORM</p>
    </div>

    <div className="text-sm">
      <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
      <p>📞 +91 9150289762</p>
      <p>✉️ mag@bromagindia.com</p>
      <p>📍 Chennai, Tamil Nadu</p>
    </div>

    <div className="text-sm">
      <h3 className="text-lg font-semibold mb-2">About Us</h3>
      <p>Who we are</p>
      <p>Privacy Policy</p>
      <p>Terms and Conditions</p>
    </div>
  </div>

  <div className="text-center text-sm text-gray-500 mt-8">
    © reserved Bromag India PVT LTD
  </div>
</footer> */}

<div className="md:hidden fixed bottom-0 left-0 right-0 bg-white text-white flex justify-around items-center py-2 shadow-lg z-10">
  <button className="flex flex-col items-center space-y-1">
    <img src="home.svg" alt="Home" className="h-6 w-6" />
    <span className="text-xs text-black">Home</span>
  </button>
  <button className="flex flex-col items-center space-y-1">
    <img src="dinein.svg" alt="Dine-In" className="h-6 w-6" />
    <span className="text-xs text-black">Dine-In</span>
  </button>
  <button className="flex flex-col items-center space-y-1">
    <img src="cart.svg" alt="Delivery" className="h-6 w-6" />
    <span className="text-xs text-black">Delivery</span>
  </button>
  <button className="flex flex-col items-center space-y-1">
    <img src="delivery.svg" alt="Takeaway" className="h-6 w-6" />
    <span className="text-xs text-black">Takeaway</span>
  </button>
</div>
    </div>
    </div>
    </>
  );
};

export default HomePage;