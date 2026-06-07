import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import kakaoLeaf from "../assets/kakao-leaf.jpg";

export default function LandingPage() {
  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-b from-green-50 via-white to-green-50">

        {/* HERO */}
        <section className="max-w-7xl mx-auto px-6 py-24">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                🌿 Artificial Intelligence for Cocoa Farming
              </span>

              <h1 className="text-6xl font-extrabold mt-6 leading-tight text-gray-900">
                SmartKakao
              </h1>

              <h2 className="text-3xl font-bold text-green-700 mt-4">
                Deteksi Penyakit Daun Kakao Berbasis CNN
              </h2>

              <p className="text-gray-600 mt-6 text-lg leading-relaxed">
                Sistem cerdas berbasis Artificial Intelligence
                yang membantu petani mengidentifikasi penyakit
                daun kakao secara cepat, akurat, dan otomatis
                menggunakan metode Convolutional Neural Network.
              </p>

              <div className="flex gap-4 mt-8">

                <Link
                  to="/quick-detect"
                  className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition"
                >
                  Deteksi Cepat
                </Link>

              </div>

              {/* Statistik */}
              <div className="flex gap-10 mt-10">

                <div>
                  <h3 className="text-3xl font-bold text-green-700">
                    CNN
                  </h3>

                  <p className="text-gray-600">
                    Deep Learning
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-green-700">
                    4
                  </h3>

                  <p className="text-gray-600">
                    Kelas Penyakit
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-green-700">
                    AI
                  </h3>

                  <p className="text-gray-600">
                    Real-Time Detection
                  </p>
                </div>

              </div>

            </div>

            <div className="flex justify-center">

              <img
                src={kakaoLeaf}
                alt="Daun Kakao"
                className="rounded-3xl shadow-2xl w-full max-w-lg hover:scale-105 transition duration-500"
              />

            </div>

          </div>

        </section>

        {/* KEUNGGULAN */}
        <section className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-bold text-center mb-12">
            Keunggulan SmartKakao
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              {
                title: "🧠 CNN",
                desc: "Deteksi penyakit menggunakan metode Convolutional Neural Network."
              },
              {
                title: "⚡ Cepat",
                desc: "Analisis gambar hanya dalam hitungan detik."
              },
              {
                title: "📊 Riwayat",
                desc: "Semua hasil deteksi tersimpan dalam database pengguna."
              },
              {
                title: "🌱 Solusi",
                desc: "Menampilkan gejala, penyebab, dan rekomendasi penanganan."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl p-6 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <h3 className="font-bold text-xl mb-3">
                  {item.title}
                </h3>

                <p>{item.desc}</p>
              </div>
            ))}

          </div>

        </section>

        {/* ALUR */}
        <section className="bg-green-50 py-20">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-12">
              Cara Menggunakan
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

              {[
                "Upload Gambar",
                "Analisis CNN",
                "Prediksi Penyakit",
                "Lihat Solusi"
              ].map((step, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow p-6 text-center"
                >
                  <div className="text-5xl font-bold text-green-700 mb-3">
                    {index + 1}
                  </div>

                  <h3 className="font-semibold">
                    {step}
                  </h3>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* PENYAKIT */}
        <section className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-bold text-center mb-12">
            Jenis Penyakit Yang Dikenali
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "🌿 Daun Sehat",
              "🟤 Bercak Daun",
              "⚫ Antraknosa",
              "🍂 Hawar Daun"
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
              >
                <h3 className="font-bold text-lg">
                  {item}
                </h3>
              </div>
            ))}

          </div>

        </section>

        {/* FOOTER */}
        <footer className="bg-green-800 text-white py-10">

          <div className="max-w-7xl mx-auto px-6 text-center">

            <h3 className="text-2xl font-bold">
              SmartKakao
            </h3>

            <p className="mt-3 text-green-100">
              Sistem Cerdas Deteksi Penyakit Daun Kakao
              Menggunakan Convolutional Neural Network (CNN)
            </p>

            <hr className="my-6 border-green-600" />

            <p className="text-sm text-green-200">
              © 2026 SmartKakao. All Rights Reserved.
            </p>

          </div>

        </footer>

      </div>
    </>
  );
}