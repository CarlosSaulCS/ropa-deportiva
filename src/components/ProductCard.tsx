import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  image: string;
  name: string;
  category: string;
  price: string;
  index: number;
}

const ProductCard = ({ image, name, category, price, index }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-sm bg-muted aspect-[4/5] mb-4">
        <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <button className="absolute top-4 right-4 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary">
          <Heart size={14} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => addItem({ image, name, category, price })}
            className="w-full py-2.5 bg-foreground text-background text-xs font-body font-medium tracking-widest uppercase rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Añadir al carrito
          </button>
        </div>
      </div>
      <p className="text-[10px] font-body tracking-[0.2em] uppercase text-muted-foreground mb-1">{category}</p>
      <h3 className="font-heading text-lg font-normal text-foreground mb-1">{name}</h3>
      <p className="text-sm font-body font-light text-foreground">{price}</p>
    </motion.div>
  );
};

export default ProductCard;
