"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [soldToday, setSoldToday] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/product");
      const data = await res.json();

      setBooks(data);
      setSoldToday(5);

      const revenue = data.reduce((t, b) => t + (b.price || 0), 0);
      setTotalRevenue(revenue);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* HEADER */}
        <h1 className="text-3xl font-semibold">
          📚 Bookstore Dashboard
        </h1>
        <p className="text-gray-500 mb-8">
          Ringkasan data buku dan penjualan
        </p>

        {/* STAT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="rounded-2xl p-6 shadow-xl bg-white">
            <p className="text-gray-500">Total Buku</p>
            <h2 className="text-4xl font-bold mt-2">
              {books.length}
            </h2>
          </div>

          <div className="rounded-2xl p-6 shadow-xl bg-white">
            <p className="text-gray-500">Terjual Hari Ini</p>
            <h2 className="text-4xl font-bold mt-2">
              {soldToday}
            </h2>
          </div>

          <div className="rounded-2xl p-6 shadow-xl bg-white">
            <p className="text-gray-500">Total Pendapatan</p>
            <h2 className="text-4xl font-bold mt-2">
              Rp {totalRevenue.toLocaleString("id-ID")}
            </h2>
          </div>
        </div>

        {/* BOOK LIST */}
        <h2 className="text-xl font-semibold mb-4">
          Daftar Buku
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((b) => (
            <div
              key={b.id}
              className="bg-white p-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition"
            >
              {b.imageUrl ? (
                <img
                  src={b.imageUrl}
                  alt={b.name}
                  className="w-full h-40 object-cover rounded-xl mb-3 bg-gray-200"
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500">
                  No Cover
                </div>
              )}

              <p className="font-medium">{b.name}</p>
              <p className="text-sm text-gray-500 mb-2">
                Rp {b.price}
              </p>

              <button className="w-full py-2 rounded-lg bg-black text-white text-sm hover:bg-gray-800 transition">
                Detail Buku
              </button>
            </div>
          ))}

          {books.length === 0 && (
            <p className="text-gray-500">
              Belum ada buku ditambahkan
            </p>
          )}
        </div>
      </div>
    </div>
  );
}