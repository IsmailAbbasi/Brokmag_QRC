import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-coverflow';
import { Link } from "react-router-dom";

// Import required modules from Swiper
import { Pagination, Scrollbar, EffectCoverflow, Mousewheel } from 'swiper/modules';

const OrderPage = () => {
  const sponsoredContent = [
    { id: 1, title: "Online Order", image: "sponsored.svg", link: "/online-order" },
    { id: 2, title: "Dine Out", image: "sponsored.svg", link: "/dine-out" },
    { id: 3, title: "Dine Out", image: "sponsored.svg", link: "/dine-out" },
    { id: 4, title: "Table Reservation", image: "sponsored.svg", link: "/table-reservation" },
    { id: 5, title: "Table Reservation", image: "sponsored.svg", link: "/table-reservation" },
  ];

  return (
    <div className="overflow-y-auto h-screen">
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

       {/* Hero Section */}
<div
  className="relative h-[40vh] md:h-[50vh] bg-cover bg-center"
  style={{ backgroundImage: `url('Frame 142.svg')` }}
>
  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center">
    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
      WELCOME TO BROMAG
    </h1>
    <button className="bg-orange-500 text-white px-6 py-2 rounded-full text-md md:text-lg">
      Order Now
    </button>
    <p className="text-white mt-2 text-md md:text-lg">+91 9150289762</p>
  </div>
</div>


        {/* Sponsored Content Section */}
        <div className="px-8 py-12">
          <h2 className="text-2xl font-semibold mb-6 text-center">SPONSORED CONTENT</h2>
          <div className="w-full">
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
                rotate: 0,
                stretch: 0,
                depth: 150,
                modifier: 1.5,
                slideShadows: false,
              }}
              className="mySwiper w-full"
            >
              {sponsoredContent.map((content) => (
                <SwiperSlide key={content.id}>
                  <Link to={content.link} className="relative rounded-lg overflow-hidden flex flex-col items-center">
                    <img
                      src={content.image}
                      alt={content.title}
                      className="object-cover w-full h-auto max-w-[300px] mx-auto"
                    />
                    <p className="text-center mt-2 bg-gray-100 text-black px-4 py-1 rounded text-sm sm:mt-4">
                      {content.title}
                    </p>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8">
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
    </div>
  );
};

export default OrderPage;
