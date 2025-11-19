import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignupPage from './Pages/SignupPage.jsx';
import LoginPage from './Pages/LoginPage.jsx';
import HomePage from './Pages/HomePage.jsx';
import OtpPage from './Pages/OtpPage.jsx';
import CuisinePage from './Pages/CuisinePage.jsx';
import CartPage from './Pages/CartPage.jsx';
import ItemDetail from './Pages/ItemDetail.jsx';
import FinalCart from './Pages/FinalCart.jsx';
import AddressForm from './Pages/AddressForm.jsx';
import CheckoutPage from './Pages/CheckoutPage.jsx';
import PaymentPage from './Pages/PaymentPage.jsx';
import Endpage from './Pages/Endpage.jsx';
import OrderPage from './Pages/OrderPage.jsx';
import ReservationPage from './Pages/ResevationPage.jsx';
import ReservationForm from './Pages/ReservationForm.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* HomePage is set as the default route */}
          <Route path="/" element={<HomePage />} />
          {/* Authentication Routes */}
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp" element={<OtpPage />} />
          {/* Main Pages */}
          <Route path="/cuisine" element={<CuisinePage />} />
          <Route path="/cart" element={<CartPage />} />
          {/* Item Detail Route */}
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/Final" element={<FinalCart />} />
          <Route path="/Address" element={<AddressForm />} />
          <Route path="/Checkout" element={<CheckoutPage />} />
          <Route path="/Payment" element={<PaymentPage />} />
          <Route path="/Endpage" element={<Endpage />} />
          <Route path="/Order" element={<OrderPage />} />
          <Route path="/Reservation" element={<ReservationPage />} />
          <Route path="/ReservationForm" element={<ReservationForm />} />
        </Routes>
      </div>
    </Router>
  );
}
 

export default App;
