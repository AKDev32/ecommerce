"use client";

import type { Product } from "@/lib/schema";
import { ProductCard } from "./product-card";
import { useCartStore } from "@/store/cart-store";

export function ProductList({ products }: { products: Product[] }) {
  const totalItems = useCartStore((state) => state.totalItems);
  const totalPrice = useCartStore((state) => state.totalPrice);

  return (
    <div>
      {/* Cart summary bar */}
      <div className="mb-8 flex items-center justify-between rounded-xl bg-gray-900 px-6 py-4 text-white">
        <span className="text-sm font-medium">
          🛒 {totalItems()} item{totalItems() !== 1 ? "s" : ""} in cart
        </span>
        <span className="text-sm font-bold">
          Total: ${totalPrice().toFixed(2)}
        </span>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
