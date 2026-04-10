import { motion } from "framer-motion";

const categories = [
  { name: "Ropa", subtitle: "Colección SS26" },
  { name: "Accesorios", subtitle: "Premium" },
];

const Categories = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat, i) => (
          <motion.a
            key={cat.name}
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-sm bg-muted aspect-[3/4] md:aspect-[3/4] flex items-end p-8 cursor-pointer"
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 gradient-brand opacity-[0.07] group-hover:opacity-[0.15] transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />

            <div className="relative z-10">
              <p className="text-[10px] font-body tracking-[0.3em] uppercase text-background/70 mb-1">
                {cat.subtitle}
              </p>
              <h3 className="font-heading text-3xl font-light text-background">
                {cat.name}
              </h3>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Categories;
