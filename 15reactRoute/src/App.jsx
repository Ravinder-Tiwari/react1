import React from 'react';
import Navbar from './components/Navbar';
import { Routes,Route, useParams } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
const App = () => {
  
  return (
    <div>
        <Navbar />
        <Routes>
          <Route path="/" element = {<Home/>} />
          <Route path="/:id" element = {<Home/>} />
          <Route path="/about" element = {<About/>}>
            <Route path="/about/blog" element = {<Blog />} />
          </Route>
        </Routes>
        
    </div>
  );
};

export default App;