"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { API_URL } from "@/app/lib/api";

export default function EditBph({ params }: { params: { id: string } }) {
  const router = useRouter();
  const id = params.id;

  const [nama, setNama] = useState("");
  const [posisi, setPosisi] = useState("");
  const [gambar, setGambar] = useState("");

  // Load data lama
  useEffect(() => {
    fetch(`${API_URL}/bph/${id}`)
      .then((res) => res.json())
      .then((d) => {
        setNama(d.nama);
        setPosisi(d.posisi);
        setGambar(d.gambar);
      });
  }, [id]);

  // Submit update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch(`${API_URL}/bph/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, posisi, gambar }),
    });

    router.push("/admin/bph");
    router.refresh();
  };

  return (
    <div className="container py-4" style={{ maxWidth: "600px" }}>
      <h2 className="fw-bold mb-4">Edit Data BPH</h2>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-4 shadow-sm border">
        {/* Nama */}
        <label className="fw-semibold mb-1">Nama</label>
        <input
          className="form-control mb-3"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama lengkap"
        />

        {/* Posisi */}
        <label className="fw-semibold mb-1">Posisi</label>
        <input
          className="form-control mb-3"
          value={posisi}
          onChange={(e) => setPosisi(e.target.value)}
          placeholder="Contoh: Ketua, Wakil, Bendahara"
        />

        {/* URL Gambar */}
        <label className="fw-semibold mb-1">URL Gambar</label>
        <input
          className="form-control mb-3"
          value={gambar}
          onChange={(e) => setGambar(e.target.value)}
          placeholder="https://example.com/foto.jpg"
        />

        {/* Preview Gambar */}
        {gambar && (
          <div className="text-center mb-3">
            <img
              src={gambar}
              alt="Preview"
              className="rounded shadow-sm"
              style={{
                width: 120,
                height: 120,
                border: "2px solid #eee",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        <button className="btn btn-primary w-100 py-2 mt-2 fw-semibold" type="submit">
          Simpan Perubahan
        </button>
      </form>
    </div>
  );
}
