import React from 'react';
import { useParams } from 'react-router-dom';
const Random = () => {
    let a = useParams()
  console.log(a);
  return (
    <div>Randomdata</div>
  );
};

export default Random;