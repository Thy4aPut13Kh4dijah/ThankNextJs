"use client";

import { useEffect, useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/user/list");
      const data = await res.json();
      setUsers(data);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-semibold">
          Daftar Users
        </h1>

        <p className="text-gray-500 mb-8">
          Semua user yang terdaftar di sistem
        </p>

        {/* Card container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* table wrapper */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">

              <thead className="bg-gray-100 text-sm text-gray-600">
                <tr>
                  <th className="text-left p-4 font-medium">No</th>
                  <th className="text-left p-4 font-medium">Nama</th>
                  <th className="text-left p-4 font-medium">Email</th>
                  <th className="text-left p-4 font-medium">Tanggal Daftar</th>
                </tr>
              </thead>

              <tbody className="text-sm">
                {users.map((u, i) => (
                  <tr
                    key={u.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4 text-gray-500">
                      {i + 1}
                    </td>

                    <td className="p-4 font-medium">
                      {u.name || "Tanpa Nama"}
                    </td>

                    <td className="p-4 text-gray-700">
                      {u.email}
                    </td>

                    <td className="p-4 text-gray-500">
                      {new Date(u.createdAt).toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-8 text-center text-gray-500"
                    >
                      Belum ada user terdaftar
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
}