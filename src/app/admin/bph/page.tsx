"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/app/lib/api";
import Link from "next/link";

export default function BphList() {
  const [data, setData] = useState([]);

  const loadData = () => {
    fetch(`${API_URL}/bph`)
      .then((res) => res.json())
      .then((data) => setData(data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;

    await fetch(`${API_URL}/bph/${id}`, { method: "DELETE" });
    loadData();
  };

  return (
    <div className="container mt-4">
      <h2>Data BPH</h2>

      <Link href="/admin/bph/add" className="btn btn-success mb-3">
        + Tambah BPH
      </Link>

      <table className="table table-bordered table-striped">
        <thead style={{ backgroundColor: "#0051a8", color: "white" }}>
          <tr>
            <th>#</th>
            <th>Nama</th>
            <th>jabatan</th>
            <th>Gambar</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center">
                Tidak ada data
              </td>
            </tr>
          ) : (
            data.map((item: any, i: number) => (
              <tr key={item._id}>
                <td>{i + 1}</td>
                <td>{item.nama}</td>
                <td>{item.jabatan}</td>
                <td>
                  {item.gambar ? (
                    <img
                      src={item.gambar}
                      alt=""
                      style={{ height: 60, borderRadius: 6 }}
                    />
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <Link
                    href={`/admin/bph/${item._id}`}
                    className="btn btn-primary btn-sm me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item._id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
