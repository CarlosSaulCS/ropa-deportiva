import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[60] bg-foreground/30 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-background border-l border-border shadow-xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-primary" />
                <h2 className="font-heading text-xl font-light text-foreground">
                  Carrito <span className="text-muted-foreground text-sm">({totalItems})</span>
                </h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={40} className="text-muted-foreground/40 mb-4" />
                  <p className="font-heading text-lg text-muted-foreground mb-1">Tu carrito está vacío</p>
                  <p className="text-sm font-body text-muted-foreground/70">Añade productos para comenzar.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.name} className="flex gap-4 py-3 border-b border-border last:border-0">
                      <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-sm bg-muted" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] font-body tracking-[0.2em] uppercase text-muted-foreground">{item.category}</p>
                          <h3 className="font-heading text-base text-foreground">{item.name}</h3>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 border border-border rounded-sm">
                            <button onClick={() => updateQuantity(item.name, item.quantity - 1)} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-body w-6 text-center text-foreground">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.name, item.quantity + 1)} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
                              <Plus size={12} />
                            </button>
                          </div>
                          <p className="text-sm font-body font-medium text-foreground">{item.price}</p>
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.name)} className="self-start text-muted-foreground hover:text-destructive transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg text-foreground">Total</span>
                  <span className="font-heading text-xl text-foreground">${totalPrice}</span>
                </div>
                <button className="w-full py-3.5 gradient-brand text-primary-foreground text-sm font-body font-medium tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity">
                  Finalizar compra
                </button>
                <button onClick={clearCart} className="w-full py-2 text-xs font-body text-muted-foreground hover:text-foreground tracking-wider uppercase transition-colors">
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
