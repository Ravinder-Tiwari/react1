    import React from 'react';
    import { useParams } from 'react-router-dom';
    import { useContext } from 'react';
    import { ProductContext } from '../context/ProductContext';

    const ProductDetails = () => {
        const productData = useContext(ProductContext);
        const { id } = useParams();
        let showData = productData.find((elem) => elem.id == id);
        
        return (
            <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                    <div style={{display:"flex",flexDirection:"column",width:"300px",height:"400px",textAlign:"center",backgroundColor:"gray",justifyContent:"center",alignItems:"center"}}>
                    <img src={showData.image} alt={showData.title} style={{width:"150px",objectFit:"cover"}} />
                    <h2 style={{fontSize:"15px"}}>{showData.title}</h2>
                </div>
            </div>
        );
    };
    export default ProductDetails;