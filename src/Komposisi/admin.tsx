import { useState } from "react";

export default function AdminUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      alert("Pilih gambar dulu!");
      return;
    }

    if (!title || !price) {
      alert("Nama produk dan harga wajib diisi!");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);
    formData.append("price", price);

    try {
      setLoading(true);
      setMessage("");

      const res = await fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Upload berhasil!");
        setFile(null);
        setTitle("");
        setPrice("");
      } else {
        setMessage("❌ Upload gagal!");
        console.error(data);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Server error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Admin Upload Produk
        </h1>

        {/* NAMA PRODUK */}
        <input
          type="text"
          placeholder="Nama Produk"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 border border-gray-300 p-2 rounded focus:outline-blue-500"
        />

        {/* HARGA */}
        <input
          type="text"
          placeholder="Harga (contoh: Rp 79.000)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full mb-3 border border-gray-300 p-2 rounded focus:outline-blue-500"
        />

        {/* FILE GAMBAR */}
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full mb-4 border border-gray-300 p-2 rounded"
        />

        {/* BUTTON */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>

        {/* MESSAGE */}
        {message && (
          <p className="mt-4 text-center font-semibold text-gray-700">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
