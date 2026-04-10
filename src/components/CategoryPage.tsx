import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Product {
  image: string;
  name: string;
  category: string;
  price: string;
}

interface CategoryPageProps {
  title: string;
  subtitle: string;
  products: Product[];
}

const CategoryPage = ({ title, subtitle, products }: CategoryPageProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-12 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-body tracking-[0.3em] uppercase text-muted-foreground mb-3"
        >
          {subtitle}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-5xl md:text-6xl font-light text-foreground"
        >
          {title}
        </motion.h1>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
            {products.map((product, i) => (
              <ProductCard key={product.name} {...product} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground font-body py-20">
            Próximamente nuevos productos.
          </p>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default CategoryPage;
