import { Link, Route, Routes } from 'react-router-dom';
import Home from './Home';
import ProductDetails from './ProductDetails';
import Product from './Product';
import axios from 'axios';

const App = () => {
  
  return (

    <div>
      <Routes >
        <Route path='/' element = {<Home />} />
        <Route path='/product' element = {<Product /> }/>
        <Route path='/product/:id' element = {<ProductDetails /> }/>
      </Routes>
    </div>

  );
};

export default App;
