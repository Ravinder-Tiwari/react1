import React, { createContext } from 'react';
import axios from 'axios';
import { useState,useEffect } from 'react';
export const ProductContext = createContext()
const Context = (props) => {
    const [product, setProduct] = useState([]);

  async  function getData(){
        let response  = await axios.get(`https://fakestoreapi.com/products`)
        setProduct(response.data)
        
    }

    useEffect(()=>{
        getData()
    },[])

    return (
    <div>
        <ProductContext.Provider value={product}>
            {props.children}
        </ProductContext.Provider>
    </div>
  );
};

export default Context;