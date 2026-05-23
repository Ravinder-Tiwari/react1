import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './pages/App.jsx';
import CartContext from '../Context/ProductCart.jsx';
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
       <CartContext >
          <App />
       </CartContext>
    </BrowserRouter>
);
