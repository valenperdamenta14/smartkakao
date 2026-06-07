import Navbar from "../components/Navbar";

export default function AboutCNN() {
  const steps = [
    {
      title: "1. Input Citra",
      desc: "Pengguna mengunggah gambar daun kakao melalui galeri atau kamera perangkat.",
      icon: "📷",
    },
    {
      title: "2. Preprocessing",
      desc: "Gambar diubah menjadi ukuran 224x224 piksel dan dilakukan normalisasi piksel.",
      icon: "⚙️",
    },
    {
      title: "3. Convolution Layer",
      desc: "CNN mengekstraksi fitur penting seperti warna daun, tekstur, bercak, dan pola penyakit.",
      icon: "🧠",
    },
    {
      title: "4. Pooling Layer",
      desc: "Mengurangi dimensi data sambil mempertahankan fitur yang dianggap penting.",
      icon: "📉",
    },
    {
      title: "5. Fully Connected",
      desc: "Fitur hasil ekstraksi digunakan untuk menentukan kelas penyakit daun kakao.",
      icon: "🔗",
    },
    {
      title: "6. Output",
      desc: "Sistem menampilkan hasil klasifikasi beserta confidence, gejala, penyebab, dan solusi.",
      icon: "📊",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="bg-green-50 min-h-screen">

        <div className="max-w-7xl mx-auto px-6 py-12">

          <div className="text-center mb-12">

            <h1 className="text-5xl font-bold text-green-700 mb-4">
              Cara Kerja CNN
            </h1>

            <p className="text-gray-600 max-w-3xl mx-auto">
              SmartKakao menggunakan metode
              Convolutional Neural Network (CNN)
              untuk mengenali pola penyakit pada
              daun kakao secara otomatis.
            </p>

          </div>

          {/* FLOW */}

          <div className="bg-white rounded-2xl shadow-md p-8 mb-12">

            <h2 className="text-2xl font-bold text-center mb-8 text-green-700">
              Alur Proses CNN
            </h2>

            <div className="flex flex-wrap justify-center items-center gap-4">

              {[
                "Input",
                "Preprocessing",
                "Convolution",
                "Pooling",
                "Fully Connected",
                "Output",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center"
                >
                  <div className="bg-green-100 text-green-700 px-5 py-3 rounded-xl font-semibold">
                    {item}
                  </div>

                  {index < 5 && (
                    <span className="mx-3 text-2xl text-green-700">
                      →
                    </span>
                  )}
                </div>
              ))}

            </div>

          </div>

          {/* DETAIL STEP */}

          <div className="grid md:grid-cols-2 gap-6">

            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
              >

                <div className="text-4xl mb-3">
                  {step.icon}
                </div>

                <h2 className="text-xl font-bold text-green-700 mb-3">
                  {step.title}
                </h2>

                <p className="text-gray-600">
                  {step.desc}
                </p>

              </div>
            ))}

          </div>

          {/* INFO PENELITIAN */}

          <div className="mt-12 bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-2xl font-bold text-green-700 mb-4">
              Implementasi Pada SmartKakao
            </h2>

            <div className="space-y-3 text-gray-700">

              <p>
                🌿 CNN digunakan untuk mengklasifikasikan
                kondisi daun kakao berdasarkan citra digital.
              </p>

              <p>
                📷 Input berupa gambar daun yang diunggah
                oleh pengguna.
              </p>

              <p>
                🧠 Model akan menganalisis pola visual
                seperti warna, bercak, dan kerusakan daun.
              </p>

              <p>
                📊 Output berupa hasil prediksi penyakit,
                tingkat keyakinan (confidence score),
                gejala, penyebab, dan solusi penanganan.
              </p>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}