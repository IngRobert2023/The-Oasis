"use client"

import { useRouter } from "next/navigation"

export default function ProductCard({ product }: any) {
  const router = useRouter()

  return (
    <div
      onClick={() => router.push(`/market/product/${product.id}`)}
      className="cursor-pointer p-4 rounded-xl bg-slate-900 border border-white/10 hover:scale-105 transition"
    >
      <img src={product.image} className="w-full h-40 object-cover rounded-lg mb-3" />

      <p className="font-semibold">{product.name}</p>

      <p className="text-violet-400 font-bold">
        ${product.price}
      </p>
    </div>
  )
}