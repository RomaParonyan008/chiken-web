"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Flame,
  Check,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import { spiceLevelNames } from "@/data/products";

export default function ProductClient({ product }: any) {
  const { addItem } = useCart();

  const [spiceLevel, setSpiceLevel] = useState(0);
  const [customizations, setCustomizations] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Link href="/menu">Back</Link>
      </div>
    );
  }

  const toggleCustomization = (item: string) => {
    setCustomizations((prev) =>
      prev.includes(item) ? prev.filter((c) => c !== item) : [...prev, item],
    );
  };

  const pricePerItem = product.basePrice + customizations.length * 1.5;

  const totalPrice = pricePerItem * quantity;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: pricePerItem,
      spiceLevel,
      customizations,
      image: product.image,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen section-container">
      <Link href="/menu" className="text-white">
        <ArrowLeft /> Back
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <motion.img src={product.image} className="rounded-2xl w-full" />

        <div>
          <h1 className="text-4xl text-white">{product.name}</h1>

          <p className="text-gray-400">{product.description}</p>

          <div className="mt-4">
            <span>
              {spiceLevel} - {spiceLevelNames[spiceLevel]}
            </span>

            <input
              type="range"
              min={0}
              max={7}
              value={spiceLevel}
              onChange={(e) => setSpiceLevel(Number(e.target.value))}
            />
          </div>

          <div className="text-3xl text-red-500 mt-4">
            ${totalPrice.toFixed(2)}
          </div>

          <button
            onClick={handleAddToCart}
            className="bg-red-600 text-white px-6 py-3 mt-6"
          >
            {added ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
