import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  { image: product1, name: "Crop Top Performance", category: "Tops", price: "$89.00" },
  { image: product2, name: "Leggings Sculpt", category: "Bottoms", price: "$120.00" },
  { image: product3, name: "Sport Bra Essential", category: "Tops", price: "$65.00" },
  { image: product4, name: "Kit Accesorios Rose", category: "Accesorios", price: "$145.00" },
  { image: product5, name: "Hoodie Cloud", category: "Outerwear", price: "$135.00" },
  { image: product6, name: "Sneakers Bloom", category: "Calzado", price: "$180.00" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Categories */}
      <Categories />

      {/* Products */}
      <section id="productos" className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-body tracking-[0.3em] uppercase text-muted-foreground mb-3">
            Selección curada
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
            Lo más <span className="italic text-primary">deseado</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
          {products.map((product, i) => (
            <ProductCard key={product.name} {...product} index={i} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="mx-6 my-20 rounded-sm overflow-hidden gradient-brand py-20 px-6 text-center">
        <p className="text-xs font-body tracking-[0.3em] uppercase text-primary-foreground/70 mb-4">
          Exclusivo online
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-light text-primary-foreground mb-6">
          -20% en tu primera compra
        </h2>
        <p className="text-sm font-body font-light text-primary-foreground/80 mb-8 max-w-md mx-auto">
          Usa el código UNIQUE20 en tu primer pedido y comienza tu experiencia premium.
        </p>
        <a
          href="#"
          className="inline-block px-8 py-3.5 bg-background text-foreground text-sm font-body font-medium tracking-wider uppercase rounded-sm hover:bg-background/90 transition-colors"
        >
          Comprar ahora
        </a>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
