import CategoryPage from "@/components/CategoryPage";
import product1 from "@/assets/product-1.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  { image: product1, name: "Crop Top Performance", category: "Nuevo", price: "$89.00" },
  { image: product5, name: "Hoodie Cloud", category: "Nuevo", price: "$135.00" },
  { image: product6, name: "Sneakers Bloom", category: "Nuevo", price: "$180.00" },
];

const Novedades = () => (
  <CategoryPage title="Novedades" subtitle="Lo último en llegar" products={products} />
);

export default Novedades;
