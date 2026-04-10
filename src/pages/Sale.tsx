import CategoryPage from "@/components/CategoryPage";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const products = [
  { image: product2, name: "Leggings Sculpt", category: "Bottoms", price: "$96.00" },
  { image: product3, name: "Sport Bra Essential", category: "Tops", price: "$52.00" },
];

const Sale = () => (
  <CategoryPage title="Sale" subtitle="Hasta -20% de descuento" products={products} />
);

export default Sale;
