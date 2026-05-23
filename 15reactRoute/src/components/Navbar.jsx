import React from 'react';

import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar'>
        <NavLink to='/' style={({isActive})=>({color:isActive?"red":'white'})}>
            Home
        </NavLink>
        <NavLink to='/about' style={({isActive})=>({color:isActive?"red":'white'})}>
            About
        </NavLink>
    </div>
  );
};

export default Navbar;