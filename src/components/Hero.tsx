import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Gradient orb background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />
      </div>
      <div className="absolute top-20 right-20 w-[300px] h-[300px] rounded-full bg-accent/8 blur-[100px]" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-body tracking-[0.3em] uppercase text-muted-foreground mb-6"
        >
          Nueva Colección 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-light text-foreground leading-[0.95] mb-8"
        >
          Eleva tu
          <span className="block italic text-primary">estilo</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base md:text-lg font-body font-light text-muted-foreground max-w-md mx-auto mb-10"
        >
          Ropa deportiva premium diseñada para quienes buscan rendimiento sin sacrificar elegancia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#productos"
            className="gradient-brand px-8 py-3.5 text-primary-foreground text-sm font-body font-medium tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            Explorar
            <ArrowRight size={16} />
          </a>
          <a
            href="#"
            className="px-8 py-3.5 border border-border text-foreground text-sm font-body font-medium tracking-wider uppercase rounded-sm hover:border-primary hover:text-primary transition-colors"
          >
            Ver lookbook
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
