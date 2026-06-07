export default function ResultCard({ result }) {

  const getRiskLevel = () => {
    if (result.confidence >= 90)
      return {
        text: "Tinggi",
        color: "bg-red-500"
      };

    if (result.confidence >= 75)
      return {
        text: "Sedang",
        color: "bg-yellow-500"
      };

    return {
      text: "Rendah",
      color: "bg-green-500"
    };
  };

  const risk = getRiskLevel();

  const isHealthy =
    result.prediction === "Daun Sehat";

  return (
    <div className="bg-white shadow-xl rounded-3xl p-8 mt-8 border border-gray-100">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-3xl font-bold text-green-700">
            Hasil Analisis CNN
          </h2>

          <p className="text-gray-500 mt-1">
            Prediksi berdasarkan citra daun kakao
          </p>
        </div>

        <span
          className={`
          px-4 py-2 rounded-full text-white font-semibold
          ${
            isHealthy
              ? "bg-green-600"
              : "bg-red-500"
          }
          `}
        >
          {result.prediction}
        </span>

      </div>

      {/* Confidence */}

      <div className="mb-8">

        <div className="flex justify-between mb-2">

          <span className="font-medium">
            Tingkat Keyakinan Model
          </span>

          <span className="font-bold text-green-700">
            {result.confidence}%
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-4">

          <div
            className="bg-green-600 h-4 rounded-full"
            style={{
              width: `${result.confidence}%`
            }}
          />

        </div>

      </div>

      {/* Statistik */}

      <div className="grid md:grid-cols-3 gap-4 mb-8">

        <div className="bg-green-50 p-5 rounded-2xl">

          <p className="text-gray-500 text-sm">
            Prediksi
          </p>

          <h3 className="font-bold text-xl text-green-700 mt-1">
            {result.prediction}
          </h3>

        </div>

        <div className="bg-blue-50 p-5 rounded-2xl">

          <p className="text-gray-500 text-sm">
            Confidence
          </p>

          <h3 className="font-bold text-xl text-blue-700 mt-1">
            {result.confidence}%
          </h3>

        </div>

        <div className="bg-red-50 p-5 rounded-2xl">

          <p className="text-gray-500 text-sm">
            Tingkat Risiko
          </p>

          <div className="flex items-center gap-2 mt-2">

            <div
              className={`
              w-3 h-3 rounded-full
              ${risk.color}
              `}
            />

            <span className="font-bold">
              {risk.text}
            </span>

          </div>

        </div>

      </div>

      {/* Gejala */}

      <div className="bg-yellow-50 p-6 rounded-2xl mb-4">

        <h3 className="text-xl font-semibold mb-3">
          Gejala
        </h3>

        <p className="text-gray-700 leading-relaxed">
          {result.gejala}
        </p>

      </div>

      {/* Penyebab */}

      <div className="bg-red-50 p-6 rounded-2xl mb-4">

        <h3 className="text-xl font-semibold mb-3">
          Penyebab
        </h3>

        <p className="text-gray-700 leading-relaxed">
          {result.penyebab}
        </p>

      </div>

      {/* Solusi */}

      <div className="bg-green-50 p-6 rounded-2xl">

        <h3 className="text-xl font-semibold mb-3">
          Rekomendasi Penanganan
        </h3>

        <p className="text-gray-700 leading-relaxed">
          {result.solusi}
        </p>

      </div>

    </div>
  );
}