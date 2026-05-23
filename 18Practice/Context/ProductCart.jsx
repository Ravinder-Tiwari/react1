import { createContext } from 'react';
import React, { useEffect, useState } from 'react';
import axios from 'axios';


export const Context =  createContext()

const CartContext = (props) => {
  const [productData, setProductData] = useState([]);

  async function getData() {
    const response = await axios.get(`https://fakestoreapi.com/products`);
    setProductData(response.data);
    console.log(response);
    
  }

  useEffect(() => {
    getData();
  }, []);

  return (
       <div>
         <Context.Provider value={productData}>
              {props.children}
        </Context.Provider>
       </div>
  );
};

export default CartContext;