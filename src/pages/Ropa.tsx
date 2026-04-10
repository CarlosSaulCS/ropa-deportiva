import CategoryPage from "@/components/CategoryPage";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product5 from "@/assets/product-5.jpg";

const products = [
  { image: product1, name: "Crop Top Performance", category: "Tops", price: "$89.00" },
  { image: product2, name: "Leggings Sculpt", category: "Bottoms", price: "$120.00" },
  { image: product3, name: "Sport Bra Essential", category: "Tops", price: "$65.00" },
  { image: product5, name: "Hoodie Cloud", category: "Outerwear", price: "$135.00" },
];

const Ropa = () => (
  <CategoryPage title="Ropa" subtitle="Colección SS26" products={products} />
);

export default Ropa;
