import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/logo.jpeg";

const links = [
  { label: "Novedades", to: "/novedades" },
  { label: "Ropa", to: "/ropa" },
  { label: "Accesorios", to: "/accesorios" },
  { label: "Sale", to: "/sale" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, setIsOpen: openCart } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <img src={logo} alt="Unique Brands" className="h-10 w-10 rounded-full object-cover" />
        </Link>

        <div className="flex items-center gap-5">
          <button className="text-muted-foreground hover:text-primary transition-colors"><Search size={18} /></button>
          <button className="text-muted-foreground hover:text-primary transition-colors"><User size={18} /></button>
          <button onClick={() => openCart(true)} className="text-muted-foreground hover:text-primary transition-colors relative">
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 gradient-brand rounded-full text-[10px] font-medium text-primary-foreground flex items-center justify-center">{totalItems}</span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background border-b border-border px-6 py-6 space-y-4">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-body font-medium tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
