import CategoryPage from "@/components/CategoryPage";
import product4 from "@/assets/product-4.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  { image: product4, name: "Kit Accesorios Rose", category: "Accesorios", price: "$145.00" },
  { image: product6, name: "Sneakers Bloom", category: "Calzado", price: "$180.00" },
];

const Accesorios = () => (
  <CategoryPage title="Accesorios" subtitle="Premium" products={products} />
);

export default Accesorios;
