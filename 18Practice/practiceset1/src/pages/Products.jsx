import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import {Link} from 'react-router-dom'
const Products = () => {
     const productData = useContext(ProductContext);
    
      if (!productData || productData.length === 0) {
        return <h2>Loading products...</h2>;
      }
    
      return (
        <div className="allProducts" style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
          {productData.map((elem) => (
            <Link
              className="product" 
              key={elem.id}
              to={`/products/${elem.id}`} style={{textDecoration:"none"}}
            >
              <div style={{display:"flex",flexDirection:"column",width:"300px",height:"400px",textAlign:"center",backgroundColor:"gray",justifyContent:"center",alignItems:"center"}}>
                <img src={elem.image} alt={elem.title} style={{width:"150px",objectFit:"cover"}} />
                <h2 style={{fontSize:"15px"}}>{elem.title}</h2>
              </div>
            </Link>
          ))}
        </div>
      );
};

export default Products;