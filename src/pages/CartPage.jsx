import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = subtotal * 0.10;
  const finalPrice = subtotal - discount;

  if (cart.length === 0) {
    return (
      <div className="text-center mt-20 p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-4xl font-bold text-slate-700 mb-4">Your Cart is Empty</h1>
        <p className="text-slate-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="bg-primary text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary-hover transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-slate-800 mb-6 border-b pb-4">Shopping Cart</h1>
        <div className="space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-24 h-24 object-contain rounded-md bg-slate-100 p-2" />
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">{item.title}</h2>
                  <p className="text-slate-500">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center border rounded-lg">
                  <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 font-bold text-slate-600 hover:bg-slate-100 transition-colors rounded-l-md">-</button>
                  <span className="px-4 text-slate-800">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 font-bold text-slate-600 hover:bg-slate-100 transition-colors rounded-r-md">+</button>
                </div>
                <p className="font-bold text-lg text-slate-900 w-24 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md h-fit">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-4">Order Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between text-green-600"><span>Discount (10%)</span><span>-${discount.toFixed(2)}</span></div>
          <div className="flex justify-between font-bold text-xl text-slate-800 border-t pt-3 mt-3"><span>Total Price</span><span>${finalPrice.toFixed(2)}</span></div>
        </div>
        <button className="w-full mt-6 bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-hover transition-colors">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;