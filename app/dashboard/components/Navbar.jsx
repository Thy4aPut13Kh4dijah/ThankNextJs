"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <div
      style={{
        width: "100%",
        background: "#020617",
        borderBottom: "1px solid #1e293b",
        color: "white",
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <b>E-Book Admin Panel</b>

      <div style={{ display: "flex", gap: 20 }}>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/admin">Admin</Link>
        <Link href="/users">Users</Link>
        <Link href="/login">Logout</Link>
      </div>
    </div>
  );
}