"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-blue shadow flex gap-6 p-4 text-lg font-semibold">
      <Link href="/">Home</Link>
      <Link href="/products">Products</Link>
      <Link href="/orders">Orders</Link>
    </nav>
  );
}
