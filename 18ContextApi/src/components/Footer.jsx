import React from 'react';
import { ThemeDataContext } from '../context/ThemeContext';
import { useContext } from 'react';
const Footer = () => {
    let data = useContext(ThemeDataContext)
  return (
    <div className='footer'>Footer-{data}</div>
  );
};

export default Footer;