import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';

const ReservationPage = () => {
  const tables = [
    { id: 1, name: 'Table 01', capacity: '1 Seater', available: '10 Available', image: 'place 1.svg' },
    { id: 2, name: 'Table 02', capacity: '2 Seater', available: '14 Available', image: 'place 2.svg' },
    { id: 3, name: 'Table 03', capacity: '4 Seater', available: '5 Available', image: 'place 1.svg' },
    { id: 4, name: 'Table 04', capacity: '6 Seater', available: '3 Available', image: 'place 2.svg' },
    { id: 5, name: 'Table 05', capacity: '8 Seater', available: '2 Available', image: 'place 1.svg' },
  ];

  return (
    <div className="overflow-y-auto h-screen">

    <div className="bg-gray-100">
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

      {/* Hero Section */}
      <div
        className="relative h-80 bg-cover bg-center"
        style={{
          backgroundImage: `url('biryani.png')`,
          backgroundSize: 'cover',

        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center">
<h1 className="text-[1.5rem] sm:text-[4rem] font-bold text-[#FF6E20] mb-2 sm:mb-4">
        Hungry
      </h1>          <p className="text-lg text-white">Book your table today and taste the magic!</p>
        </div>
      </div>

      {/* Table Reservation Section */}
      <div
        className="py-12 px-8"
        style={{
            backgroundImage: `
              linear-gradient(180deg, #101010 0%, rgba(16, 16, 16, 0) 100%), 
              url('back.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          
      >
        <h2 className="text-3xl font-semibold text-center mb-6 text-orange-600">
          Reserve your spot in just a click.
        </h2>
        <Swiper
  modules={[Navigation, Pagination]}
  spaceBetween={20}
  slidesPerView={3} // Default for desktop view
  navigation
  pagination={{ clickable: true }}
  className="mySwiper"
  breakpoints={{
    // When the screen width is less than 768px (mobile screens), show 2 slides
    0: {
      slidesPerView: 2,
    },
    // When the screen width is 768px or larger, show the default 3 slides
    768: {
      slidesPerView: 3,
    },
  }}
>
  {tables.map((table) => (
    <SwiperSlide key={table.id} className="flex flex-col items-center">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden max-w-xs">
        <img
          src={table.image}
          alt={table.name}
          className="w-full h-40 object-cover"
        />
        <div className="p-4 text-center">
          <h3 className="text-xl font-bold">{table.name}</h3>
          <p className="text-gray-600">{table.capacity}</p>
          <p className="text-green-500 font-semibold">{table.available}</p>
          <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-full">
            Book Now
          </button>
        </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>


      </div>

      {/* Scrollable Section */}
      <div className="py-12 px-8 overflow-x-scroll bg-black text-white">
        <h2 className="text-3xl font-semibold text-center mb-6">Explore More Tables</h2>
        <div className="flex space-x-6">
          {tables.map((table) => (
            <div
              key={table.id}
              className="bg-white text-black rounded-lg shadow-lg min-w-[300px] overflow-hidden"
            >
              <img src={table.image} alt={table.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-bold">{table.name}</h3>
                <p className="text-gray-600">{table.capacity}</p>
                <p className="text-green-500 font-semibold">{table.available}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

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
    </div>
  );
};

export default ReservationPage;
