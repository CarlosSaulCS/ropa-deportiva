import { Link } from "react-router-dom";
import { Instagram, Mail } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <img src={logo} alt="Unique Brands" className="h-12 w-12 rounded-full object-cover mb-4" />
            <p className="text-sm font-body font-light text-muted-foreground leading-relaxed">
              Ropa deportiva premium para quienes buscan lo extraordinario.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Tienda</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Novedades", to: "/novedades" },
                { label: "Ropa", to: "/ropa" },
                { label: "Accesorios", to: "/accesorios" },
                { label: "Sale", to: "/sale" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm font-body text-muted-foreground hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Info</h4>
            <ul className="space-y-2.5">
              {["Sobre nosotros", "Envíos", "Devoluciones", "Contacto"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm font-body text-muted-foreground hover:text-primary transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Newsletter</h4>
            <p className="text-sm font-body text-muted-foreground mb-4">Recibe ofertas exclusivas.</p>
            <div className="flex">
              <input type="email" placeholder="tu@email.com" className="flex-1 px-4 py-2.5 text-sm font-body bg-background border border-border rounded-l-sm focus:outline-none focus:border-primary" />
              <button className="px-4 py-2.5 gradient-brand text-primary-foreground rounded-r-sm"><Mail size={16} /></button>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={18} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-xs font-body text-muted-foreground">© 2026 Unique Brands. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
