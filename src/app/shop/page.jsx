import { getProducts } from "@/lib/shop";
import ShopClient from "@/components/shop/ShopClient";

export default async function ShopPage() {
  const products = await getProducts();

  return <ShopClient initialProducts={products} />;
}
