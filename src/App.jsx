
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  

  return (
    <>
    <Navbar/>
    <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/product/:id" element={<ProductDetails />}/>
    <Route path="/cart" element={<Cart />}/>
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/success" element={<Success />} />
    <Route path="/login" element={<Login />} />
     <Route path="/signup" element={<Signup />} />
    </Routes>
     
    </>
  )
}

export default App
