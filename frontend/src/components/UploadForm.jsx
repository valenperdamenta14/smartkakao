import { useState } from "react";
import axios from "axios";
import ResultCard from "./ResultCard";

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
  };

  const handlePredict = async () => {
    if (!file) {
      alert("Silakan pilih gambar terlebih dahulu.");
      return;
    }

    const user =
      JSON.parse(localStorage.getItem("user")
    );

    const formData = new FormData();

    if (user) {
      formData.append(
        "user_id",
        user.id
      );
    }

    formData.append(
      "file",
      file
    );

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setResult(response.data);

    } catch (error) {
      console.error(error);

      console.log(
        error.response?.data
      );

      alert(
        JSON.stringify(
          error.response?.data
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">

      {/* Upload Card */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Upload Gambar
        </h2>

        <div className="space-y-5">

          <div>
            <label className="block mb-2 font-medium">
              Pilih dari Galeri
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Ambil Foto Langsung
            </label>

            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="w-full border rounded-xl p-3"
            />
          </div>

        </div>

        {preview && (
          <div className="grid md:grid-cols-2 gap-8 mb-8">

            <div>

              <h3 className="font-semibold mb-3 text-lg">
                Preview Gambar
              </h3>

              <img
                src={preview}
                alt="Preview"
                className="w-full rounded-2xl shadow-lg border"
              />

            </div>

            <div className="bg-green-50 rounded-2xl p-6">

              <h3 className="font-semibold text-xl mb-4">
                Informasi File
              </h3>

              <div className="space-y-2">

                <p>
                  <strong>Nama File:</strong>
                  {" "}
                  {file?.name}
                </p>

                <p>
                  <strong>Ukuran:</strong>
                  {" "}
                  {(file?.size / 1024).toFixed(2)}
                  KB
                </p>

                <p>
                  <strong>Tipe:</strong>
                  {" "}
                  {file?.type}
                </p>

              </div>

            </div>

          </div>
        )}

        <button
          onClick={handlePredict}
          disabled={loading}
          className="
            bg-green-700
            hover:bg-green-800
            text-white
            px-8
            py-4
            rounded-xl
            font-semibold
            shadow-lg
            transition
            "
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Menganalisis...
            </div>
          ) : (
            "Deteksi Penyakit"
          )}
        </button>

      </div>

      {/* Info Card */}

      <div className="space-y-6">

        {!result && (
          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h3 className="text-2xl font-bold text-green-700 mb-4">
              Informasi Deteksi
            </h3>

            <div className="space-y-4 text-gray-700">

              <p>
                📷 Unggah gambar daun kakao yang jelas.
              </p>

              <p>
                🌿 Sistem akan menganalisis kondisi daun
                menggunakan model CNN.
              </p>

              <p>
                🧠 Model mampu mengenali:
              </p>

              <ul className="list-disc ml-6">
                <li>Daun Sehat</li>
                <li>Bercak Daun</li>
                <li>Antraknosa</li>
                <li>Hawar Daun</li>
              </ul>

            </div>

          </div>
        )}

        {result && (
          <ResultCard result={result} />
        )}

      </div>

    </div>
  );
}