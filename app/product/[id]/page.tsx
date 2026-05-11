import ProductClient from "./ProductClient";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({
    id: p.id,
  }));
}

export default function Page({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  return <ProductClient product={product} />;
}
