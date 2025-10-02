import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);
  const isProductInCart = cart.some((item) => item.id === product.id);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group transition-all duration-300 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden">
        <img src={product.image} alt={product.title} className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105" />
        <span className="absolute top-3 right-3 bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full">{product.category}</span>
      </div>
      <div className="p-4 flex flex-col">
        <h3 className="text-lg font-semibold text-slate-800 truncate h-7">{product.title}</h3>
        <p className="text-slate-500 mt-1 text-sm">{product.description.substring(0, 60)}...</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</p>
          <button
            onClick={() => isProductInCart ? removeFromCart(product.id) : addToCart(product)}
            className={`px-4 py-2 rounded-lg font-semibold text-white transition-colors duration-300 ${isProductInCart ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-primary-hover'}`}
          >
            {isProductInCart ? 'Remove' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;