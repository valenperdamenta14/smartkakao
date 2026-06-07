import Navbar from "../components/Navbar";
import UploadForm from "../components/UploadForm";

export default function Detection() {
  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-b from-green-50 to-white min-h-screen">

        <div className="max-w-7xl mx-auto px-6 py-12">

          <div className="text-center mb-12">

            <h1 className="text-5xl font-bold text-green-700">
              Deteksi Penyakit Daun Kakao
            </h1>

            <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
              Unggah gambar daun kakao dan biarkan
              model Convolutional Neural Network (CNN)
              menganalisis kondisi tanaman secara otomatis.
            </p>

          </div>

          <UploadForm />

        </div>

      </div>
    </>
  );
}