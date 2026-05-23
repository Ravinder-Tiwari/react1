import React from 'react';

const App = () => {
  let a = 18
  let b = document.querySelector(".hey");
  let c = [10,20,30]
  return (
    c.filter(function(elem){
      return elem>10
    })
  );
};

export default App;