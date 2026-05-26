"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  // Format price helper
  const formatPrice = (priceStr) => {
    return parseFloat(priceStr.replace(/,/g, ""));
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/products" className="text-slate-500 hover:text-blue-600 transition-colors p-2 -ml-2 rounded-full hover:bg-blue-50">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">Your Shopping Cart</h1>
        </div>

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm p-12 text-center"
          >
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-10 w-10 text-blue-300" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              Looks like you haven't added any products to your cart yet. Discover our premium range of purifiers and appliances.
            </p>
            <Link 
              href="/products" 
              className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 mb-4 flex justify-between items-center">
                <span className="font-medium text-slate-700">You have {totalItems} items in your cart</span>
                <button 
                  onClick={clearCart}
                  className="text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Clear Cart
                </button>
              </div>

              {cart.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6"
                >
                  {/* Image */}
                  <div className="w-full sm:w-32 h-32 bg-slate-50 rounded-2xl p-2 flex-shrink-0 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  
                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-blue-600 mb-1 uppercase tracking-wide">{item.category}</div>
                    <Link href={`/products/${item.id}`} className="text-lg sm:text-xl font-bold text-slate-900 mb-1 hover:text-blue-600 transition-colors line-clamp-1">
                      {item.name}
                    </Link>
                    <div className="text-xl font-bold text-slate-900 mt-2">
                      ₹{item.price}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    
                    {/* Quantity Control */}
                    <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center font-bold text-slate-900">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm transition-all"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Total Item Price & Delete */}
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-bold text-slate-900 sm:hidden">
                        ₹{(formatPrice(item.price) * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sticky top-28">
                <h3 className="text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-medium text-slate-900">₹{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Installation</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-100 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-slate-900 font-bold">Total</span>
                    <span className="text-3xl font-bold text-slate-900">₹{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-xs text-slate-500 text-right mt-1">Inclusive of all taxes</p>
                </div>

                <button 
                  onClick={() => alert("Checkout flow to be implemented!")}
                  className="w-full flex items-center justify-center py-4 px-6 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
                >
                  Proceed to Checkout
                </button>
                
                <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1">
                  <ShieldCheck className="h-4 w-4" /> Secure Checkout
                </p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
