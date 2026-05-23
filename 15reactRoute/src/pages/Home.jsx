import React from 'react';
import { useParams } from 'react-router-dom';
const Home = () => {
     let a = useParams()
  console.log(a.id)
  return (
    <div>Home</div>
  );
};

export default Home;