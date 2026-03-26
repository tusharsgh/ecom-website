"use client";

import { useCart } from "@/app/context/CartContext";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Cart() {
  const { isCartOpen, setIsCartOpen, cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 w-full h-full bg-[var(--color-overlay)] z-[100] backdrop-blur-[4px] flex justify-end">
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-[450px] h-full bg-[var(--color-surface)] flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.1)] relative z-10"
          >
            <div className="p-8 border-b border-[var(--color-border)] flex justify-between items-center">
              <h2 className="text-2xl font-serif">Your Cart</h2>
              <button className="outline-none" onClick={() => setIsCartOpen(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8">
              {cartItems.length === 0 ? (
                <div className="text-center py-8 text-[#666]">
                  <ShoppingBagEmpty />
                  <p>Your cart is empty.</p>
                  <button 
                    className="w-full mt-4 bg-[var(--color-text)] hover:bg-[var(--color-copper)] text-white px-8 py-3 text-sm tracking-widest uppercase transition-colors duration-400"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={item.id} 
                    className="flex gap-4 mb-8 pb-4 border-b border-[var(--color-border)]"
                  >
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      width={80} 
                      height={100}
                      className="w-20 h-[100px] object-cover bg-[#f5f5f5]"
                    />
                    <div className="flex-grow flex flex-col">
                      <div className="flex justify-between items-start">
                        <h3 className="text-base font-medium mb-1">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-[var(--color-copper)] outline-none hover:opacity-70 transition-opacity">
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <p className="font-serif text-lg text-[var(--color-copper)] mt-auto mb-2">₹{item.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-2 border border-[var(--color-border)] px-2 py-1">
                          <button className="outline-none" onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                          <span className="text-sm w-5 text-center">{item.quantity}</span>
                          <button className="outline-none" onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-8 border-t border-[var(--color-border)] bg-[var(--color-bg)]">
                <div className="flex justify-between font-serif text-2xl mb-4">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
                </div>
                <p className="text-sm text-[#666] mb-4">
                  Taxes and shipping calculated at checkout.
                </p>
                <button className="w-full bg-[var(--color-text)] hover:bg-[var(--color-copper)] text-white px-8 py-4 text-sm tracking-widest uppercase transition-colors duration-400">
                  Checkout Now
                </button>
              </div>
            )}
          </motion.div>
          {/* Click away listener */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 w-full h-full cursor-pointer z-0"
            onClick={() => setIsCartOpen(false)}
          />
        </div>
      )}
    </AnimatePresence>
  );
}

function ShoppingBagEmpty() {
  return (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4 text-[var(--color-border)]">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  );
}
