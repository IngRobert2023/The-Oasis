"use client"

import ProductCard from "@/components/ProductCard"

export default function Market() {

  const products = [
    { id: 1, name: "Laptop Gamer", price: 1200, image: "/images/p1.jpg" },
    { id: 2, name: "Audífonos Pro", price: 200, image: "/images/p2.jpg" },
    { id: 3, name: "Smartphone", price: 800, image: "/images/p3.jpg" }
  ]

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-3xl font-bold mb-6">
        Marketplace 🛒
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}

      </div>

    </div>
  )
}