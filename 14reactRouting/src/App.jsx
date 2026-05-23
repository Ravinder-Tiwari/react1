import React from 'react';
import { Route,Routes } from 'react-router-dom';
import  Home from './pages/Home'
import About from './pages/About.jsx'
import Navbar from './components/Navbar.jsx';
import Product from './pages/Product.jsx'
import Random from './pages/Ranom.jsx';
import Notfound from './pages/Notfound.jsx';
const App = () => {
  
  return (
    <div className='text-2xl h-screen bg-black text-white'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Product' element={<Product />} />

        {/* Dynamic route */}
        <Route path='/Product/:id' element={<Random />} />
        <Route path='*' element={<Notfound/>} />

      </Routes>
    </div>
  );
};

export default App;