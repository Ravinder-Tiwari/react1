import React from 'react';
import { Outlet } from 'react-router-dom';

const About = () => {
  return (
    <div>
        <h1>about</h1>
    <main>{<Outlet />}</main>
    </div>
  );
};

export default About;