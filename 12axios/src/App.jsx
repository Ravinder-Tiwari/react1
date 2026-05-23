import React from 'react';
import axios from 'axios'
import { useState } from "react";

const App = () => {
  const [allUsers, setallUsers] = useState([]);
 async function getData(){
  const response = await  axios.get('https://picsum.photos/v2/list')
console.log(response)
  const allUrls = response.data.map(item => item.url);
  setallUsers(allUrls)
  }
  return (
    <div className='app'>
      <button onClick={getData}>Click</button>
       {
        allUsers.map(function(elem,idx){
         return  <h1>Hii</h1>
        })
       }
    </div>
  );
};

export default App;