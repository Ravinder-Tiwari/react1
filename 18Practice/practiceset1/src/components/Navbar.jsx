import React from 'react';
import { Link } from 'react-router-dom';



const Navbar = () => {
  return (
    <div style={{display:"flex", justifyContent : "flex-end",gap :"10px"}}>
        <Link to='/'>Home</Link>
        <Link to='/products'>Product</Link>
       
    </div>
  );
};

export default Navbar;