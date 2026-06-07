import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function History() {
  const [history, setHistory] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const loadHistory = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/history/${user.id}`
      );

      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Hapus riwayat deteksi ini?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/history/${id}`
      );

      loadHistory();
    } catch (err) {
      console.error(err);
    }
  };

  const getSummary = () => {
    const summary = {
      "Daun Sehat": 0,
      "Bercak Daun": 0,
      "Antraknosa": 0,
      "Hawar Daun": 0,
    };

    history.forEach((item) => {
      if (summary[item.hasil] !== undefined) {
        summary[item.hasil]++;
      }
    });

    return summary;
  };

  const exportPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    const currentDate =
      new Date().toLocaleString("id-ID");

    const summary = getSummary();

    doc.setFontSize(18);
    doc.text(
      "LAPORAN RIWAYAT DETEKSI",
      105,
      15,
      { align: "center" }
    );

    doc.setFontSize(14);
    doc.text(
      "SmartKakao",
      105,
      23,
      { align: "center" }
    );

    doc.setFontSize(10);

    doc.text(
      "Sistem Cerdas Deteksi Penyakit Daun Kakao",
      105,
      30,
      { align: "center" }
    );

    doc.text(
      "Menggunakan Convolutional Neural Network (CNN)",
      105,
      35,
      { align: "center" }
    );

    doc.setFontSize(11);

    doc.text(
      `Nama Pengguna : ${user.nama}`,
      14,
      50
    );

    doc.text(
      `Tanggal Cetak : ${currentDate}`,
      14,
      57
    );

    doc.text(
      `Total Deteksi : ${history.length}`,
      14,
      64
    );

    doc.setFontSize(12);

    doc.text(
      "Ringkasan Hasil Deteksi",
      14,
      75
    );

    doc.setFontSize(10);

    doc.text(
      `Daun Sehat : ${summary["Daun Sehat"]}`,
      20,
      83
    );

    doc.text(
      `Bercak Daun : ${summary["Bercak Daun"]}`,
      20,
      89
    );

    doc.text(
      `Antraknosa : ${summary["Antraknosa"]}`,
      20,
      95
    );

    doc.text(
      `Hawar Daun : ${summary["Hawar Daun"]}`,
      20,
      101
    );

    autoTable(doc, {
      startY: 110,

      head: [[
        "No",
        "Nama File",
        "Hasil",
        "Confidence",
        "Tanggal"
      ]],

      body: history.map(
        (item, index) => [
          index + 1,
          item.nama_file,
          item.hasil,
          `${item.confidence}%`,
          item.tanggal
        ]
      ),

      styles: {
        fontSize: 9,
      },

      headStyles: {
        fillColor: [34, 139, 34],
      }
    });

    const finalY =
      doc.lastAutoTable.finalY + 15;

    doc.text(
      "Mengetahui,",
      140,
      finalY
    );

    doc.text(
      "Pengguna SmartKakao",
      140,
      finalY + 8
    );

    doc.text(
      user.nama,
      140,
      finalY + 30
    );

    doc.setFontSize(11);

    doc.text(
      `Total Deteksi : ${history.length}`,
      14,
      finalY
    );

    doc.setFontSize(9);

    doc.text(
      "Dicetak dari aplikasi SmartKakao",
      14,
      finalY + 10
    );

    doc.save(
      `Riwayat_Deteksi_${user.nama}.pdf`
    );
  };

  const getBadgeColor = (hasil) => {
    switch (hasil) {
      case "Daun Sehat":
        return "bg-green-100 text-green-700";

      case "Bercak Daun":
        return "bg-yellow-100 text-yellow-700";

      case "Antraknosa":
        return "bg-red-100 text-red-700";

      case "Hawar Daun":
        return "bg-orange-100 text-orange-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-green-700">
            Riwayat Deteksi
          </h1>

          <p className="text-gray-600 mt-2">
            Semua hasil deteksi penyakit daun
            kakao yang pernah dilakukan pengguna.
          </p>

        </div>

        {/* CARD STATISTIK */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              Total Deteksi
            </p>

            <h2 className="text-4xl font-bold text-green-700 mt-2">
              {history.length}
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              Sistem
            </p>

            <h2 className="text-3xl font-bold text-green-700 mt-2">
              SmartKakao
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              Model
            </p>

            <h2 className="text-3xl font-bold text-green-700 mt-2">
              CNN
            </h2>

          </div>

        </div>

        {/* ACTION */}

        <div className="flex justify-end mb-6">

          <button
            onClick={exportPDF}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium shadow"
          >
            📄 Export PDF
          </button>

        </div>

        {/* TABLE */}

        <div className="bg-white rounded-2xl shadow overflow-hidden">

          {history.length === 0 ? (

            <div className="p-12 text-center">

              <h2 className="text-2xl font-bold text-gray-500">
                Belum Ada Riwayat
              </h2>

              <p className="text-gray-400 mt-2">
                Lakukan deteksi terlebih dahulu.
              </p>

            </div>

          ) : (

            <table className="w-full">

              <thead className="bg-green-700 text-white">

                <tr>
                  <th className="p-4">No</th>
                  <th className="p-4">Nama File</th>
                  <th className="p-4">Hasil</th>
                  <th className="p-4">Confidence</th>
                  <th className="p-4">Tanggal</th>
                  <th className="p-4">Aksi</th>
                </tr>

              </thead>

              <tbody>

                {history.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-4 text-center">
                      {index + 1}
                    </td>

                    <td className="p-4">
                      {item.nama_file}
                    </td>

                    <td className="p-4">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(item.hasil)}`}
                      >
                        {item.hasil}
                      </span>

                    </td>

                    <td className="p-4">
                      {item.confidence}%
                    </td>

                    <td className="p-4">
                      {item.tanggal}
                    </td>

                    <td className="p-4">

                      <button
                        onClick={() =>
                          handleDelete(item.id)
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Hapus
                      </button>

                    </td>
                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>
    </>
  );
}