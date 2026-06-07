import Navbar from "../components/Navbar";
import UploadForm from "../components/UploadForm";

export default function QuickDetect() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">

        {/* HERO */}
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">

          <div className="text-center">

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              ⚡ Quick Detection
            </span>

            <h1 className="text-5xl font-bold mt-6">
              Deteksi Cepat Penyakit Daun Kakao
            </h1>

            <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
              Gunakan fitur ini untuk mencoba sistem
              SmartKakao tanpa harus login terlebih dahulu.
              Hasil deteksi akan ditampilkan secara langsung
              namun tidak disimpan ke database riwayat pengguna.
            </p>

          </div>

        </section>

        {/* INFORMASI */}
        <section className="max-w-6xl mx-auto px-6 mb-10">

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-2">
                📷 Upload Gambar
              </h3>

              <p className="text-gray-600">
                Pilih gambar daun kakao dari galeri
                atau ambil foto langsung menggunakan kamera.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-2">
                🧠 Analisis CNN
              </h3>

              <p className="text-gray-600">
                Sistem akan menganalisis citra daun
                menggunakan model Convolutional
                Neural Network (CNN).
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-2">
                🌱 Hasil Prediksi
              </h3>

              <p className="text-gray-600">
                Menampilkan hasil klasifikasi,
                tingkat keyakinan, gejala,
                penyebab, dan solusi penanganan.
              </p>
            </div>

          </div>

        </section>

        {/* FORM DETEKSI */}
        <section className="max-w-5xl mx-auto px-6 pb-20">

          <UploadForm />

        </section>

      </div>
    </>
  );
}