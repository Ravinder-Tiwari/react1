import React from 'react';
import Section1 from './Sections1';
import Section2 from './Section2';

const Sections = () => {
  return (
    <div className='sections'
    style={{backgroundColor:"red",display:"flex",justifyContent:"space-between",padding:"10px"}}>
        <Section1 />
        <Section2 />
    </div>
  );
};

export default Sections;