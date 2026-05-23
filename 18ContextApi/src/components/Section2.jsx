import React from 'react';
import { ThemeDataContext } from '../context/ThemeContext';
import { useContext } from 'react';
const Section2 = () => {
   let data =  useContext(ThemeDataContext)
  return (
    <div>Section2 - {data}</div>
  );
};

export default Section2;