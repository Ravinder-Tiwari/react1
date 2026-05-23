import React, { useContext } from 'react';
import { Context } from '../../Context/ProductCart';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
   const {id} =  useParams()
   
    let productData = useContext(Context)
    
     const selectedProduct = productData.find((elem)=>id == elem.id)
     console.log(selectedProduct);
     

  return (
      <div>
            <img src={selectedProduct.image} alt={selectedProduct.title} />
            <h2>{selectedProduct.title}</h2>
          </div>
  );
};

export default ProductDetails;