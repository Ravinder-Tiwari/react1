import { useContext } from 'react';
import { Context } from '../../Context/ProductCart';
import { Link } from 'react-router-dom';

const Product = () => {
  const productData = useContext(Context);

  if (!productData || productData.length === 0) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div className="allProducts">
      {productData.map((elem) => (
        <Link
          className="product"
          key={elem.id}
          to={`/product/${elem.id}`}
        >
          <div>
            <img src={elem.image} alt={elem.title} />
            <h2>{elem.title}</h2>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Product;
