"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function load() {
    const res = await fetch("/api/product");
    const data = await res.json();
    setProducts(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function addProduct() {
    if (!name || !price) {
      alert("Nama & harga wajib");
      return;
    }

    await fetch("/api/product/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        price,
        imageUrl,
      }),
    });

    setName("");
    setPrice("");
    setImageUrl("");
    load();
  }

  async function deleteProduct(id) {
    await fetch("/api/product/delete?id=" + id, {
      method: "DELETE",
    });
    load();
  }

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <h1 className="text-2xl font-semibold mb-4">
        Admin – Kelola Produk
      </h1>

      {/* FORM */}
      <div className="flex gap-2 mb-6">
        <input
          placeholder="Nama Produk"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-3 py-2 border rounded"
        />
        <input
          placeholder="Harga"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="px-3 py-2 border rounded w-32"
        />
        <input
          placeholder="URL gambar"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="px-3 py-2 border rounded w-72"
        />
        <button
          onClick={addProduct}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Tambah
        </button>
      </div>

      {/* LIST */}
      {products.length === 0 && (
        <p className="text-gray-500">Belum ada produk</p>
      )}

      <ul className="space-y-3">
        {products.map((p) => (
          <li
            key={p.id}
            className="flex justify-between items-center border p-3 rounded"
          >
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-gray-500">Rp {p.price}</p>
            </div>
            <button
              onClick={() => deleteProduct(p.id)}
              className="px-3 py-1 bg-black text-white rounded"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
