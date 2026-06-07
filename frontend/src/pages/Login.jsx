import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import kakaoLeaf from "../assets/kakao-leaf.jpg";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/login",
        form
      );

      if (res.data.success) {
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        navigate("/dashboard");
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Gagal login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">

        {/* LEFT */}

        <div className="hidden md:block relative">

          <img
            src={kakaoLeaf}
            alt="Kakao"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-green-900/40 flex items-center justify-center">

            <div className="text-center text-white px-6">

              <h1 className="text-4xl font-bold">
                SmartKakao
              </h1>

              <p className="mt-4">
                Sistem Cerdas Deteksi Penyakit
                Daun Kakao Menggunakan CNN
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="p-10">

          <h2 className="text-3xl font-bold text-green-700 mb-2">
            Login
          </h2>

          <p className="text-gray-500 mb-8">
            Masuk untuk menggunakan layanan
            SmartKakao.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>
              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Password
              </label>

              <input
                type="password"
                name="password"
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold"
            >
              {loading
                ? "Memproses..."
                : "Login"}
            </button>

          </form>

          <p className="text-center mt-6">

            Belum punya akun?

            <Link
              to="/register"
              className="text-green-700 font-semibold ml-2"
            >
              Daftar Sekarang
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}