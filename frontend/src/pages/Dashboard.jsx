import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const [totalDeteksi, setTotalDeteksi] =
    useState(0);

  useEffect(() => {
    getDashboard();
  }, []);

  const getDashboard = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/dashboard/${user.id}`
      );

      setTotalDeteksi(
        res.data.total_deteksi
      );
    } catch (error) {
      console.error(error);
    }
  };

  const stats = [
    {
      icon: "📊",
      title: "Total Deteksi",
      value: totalDeteksi,
    },
    {
      icon: "🧠",
      title: "Model AI",
      value: "CNN",
    },
    {
      icon: "🟢",
      title: "Status Sistem",
      value: "Aktif",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-10">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-green-700">
            Selamat Datang, {user.nama}
          </h1>

          <p className="text-gray-600 mt-2">
            Sistem Cerdas Deteksi Penyakit Daun Kakao
            Menggunakan Convolutional Neural Network (CNN).
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {stats.map((item) => (
            <div
              key={item.title}
              className="
              bg-white
              p-6
              rounded-2xl
              shadow-md
              border
              border-gray-100
              hover:shadow-xl
              transition
              "
            >

              <div className="text-3xl">
                {item.icon}
              </div>

              <h2 className="text-gray-500 mt-3">
                {item.title}
              </h2>

              <p className="text-3xl font-bold mt-2 text-green-700">
                {item.value}
              </p>

            </div>
          ))}

        </div>

        <div className="mt-10 bg-white rounded-xl shadow-md p-6">

          <h2 className="text-2xl font-bold mb-4 text-green-700">
            Informasi Sistem
          </h2>

          <div className="space-y-3 text-gray-700">

            <p>
              🌿 SmartKakao digunakan untuk mendeteksi
              penyakit daun kakao menggunakan metode
              Convolutional Neural Network (CNN).
            </p>

            <p>
              📷 Pengguna dapat melakukan deteksi melalui
              gambar yang diunggah dari galeri maupun
              kamera perangkat.
            </p>

            <p>
              📊 Hasil deteksi tersimpan pada database
              dan dapat dilihat kembali melalui menu
              riwayat deteksi.
            </p>

          </div>

        </div>

      </div>
    </>
  );
}