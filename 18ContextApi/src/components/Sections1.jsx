import React from 'react';
import { ThemeDataContext } from '../context/ThemeContext';
import { useContext } from 'react';

const Section1 = ({props}) => {
  let data =   useContext(ThemeDataContext)

  return (
    <div>Section1
        {data}
    </div>
  );
};

export default Section1;