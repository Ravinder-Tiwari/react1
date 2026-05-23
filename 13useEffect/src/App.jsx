import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios'
const App = () => {
  const [theme, settheme] = useState('black');
  function  change(){
    settheme(theme ==="black"?"red":"black")  
  }
async  function result(){
      let rawdata =await  axios('https://pokeapi.co/api/v2/pokemon/ditto');
      console.log(rawdata)
  }
  useEffect(function(){
    console.log("hii")
  },[theme])
  return (
    <div className='h-screen'
    style={{backgroundColor:theme}}>
      <button onClick={change} className='text-white bg-blue-500'>Click</button>
      <button onClick={result}>Click function</button>
    </div>
  )
}

export default App
