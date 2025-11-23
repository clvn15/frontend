"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_URL } from "@/app/lib/api";


export default function CreateBph() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [jabatan, setjabatan] = useState("");
  const [gambar, setGambar] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch(`${API_URL}/bph`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, jabatan, gambar }),
    });

    router.push("/admin/bph");
  };

  return (
    <div className="container mt-4">
      <h2>Create BPH</h2>

      <form onSubmit={handleSubmit}>
        <label>Nama</label>
        <input
          className="form-control"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <label className="mt-2">jabatan</label>
        <input
          className="form-control"
          value={jabatan}
          onChange={(e) => setjabatan(e.target.value)}
        />

        <label className="mt-2">URL Gambar</label>
        <input
          className="form-control"
          value={gambar}
          onChange={(e) => setGambar(e.target.value)}
        />

        <button className="btn btn-primary mt-3">Simpan</button>
      </form>
    </div>
  );
}
