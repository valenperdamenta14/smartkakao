import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="font-bold text-2xl"
        >
          🌿 SmartKakao
        </Link>

        {!user ? (
          <div>
            <Link
              to="/login"
              className="bg-white text-green-700 px-4 py-2 rounded-lg font-medium"
            >
              Login
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-6">

            <Link
              to="/dashboard"
              className="hover:text-green-200"
            >
              Dashboard
            </Link>

            <Link
              to="/about-cnn"
              className="hover:text-green-200"
            >
              Tentang CNN
            </Link>

            <Link
              to="/detection"
              className="hover:text-green-200"
            >
              Deteksi
            </Link>

            <Link
              to="/history"
              className="hover:text-green-200"
            >
              Riwayat
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}