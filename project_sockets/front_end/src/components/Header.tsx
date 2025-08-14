import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";

function Header() {
  const token = Cookies.get("auth_token");
  const [pp, setpp] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = Cookies.get("auth_token");

      try {
        const response = await fetch("http://localhost:8000/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (response.ok) {
          setpp(data.user.image_path);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  return (
    <>
      <header className="bg-white shadow-md rounded-md">
        <div className="max-w-[1040px] mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            <Link to="/">MediNest</Link>
          </h1>
          <nav className="hidden md:flex space-x-6 text-gray-700">
            <Link
              to="/"
              className="list-none cursor-pointer hover:text-indigo-500 hover:underline hover:underline-offset-8 hover:decoration-purple-500 hover:decoration-2"
            >
              Accueil
            </Link>
            <Link
              to="/dashboard"
              className="list-none cursor-pointer hover:text-indigo-500 hover:underline hover:underline-offset-8 hover:decoration-purple-500 hover:decoration-2"
            >
              Tableau de bord
            </Link>
            <Link
              to="/art"
              className="list-none cursor-pointer hover:text-indigo-500 hover:underline hover:underline-offset-8 hover:decoration-purple-500 hover:decoration-2"
            >
              Articles
            </Link>
            <Link
              to="/emergencies"
              className="list-none cursor-pointer hover:text-indigo-500 hover:underline hover:underline-offset-8 hover:decoration-purple-500 hover:decoration-2"
            >
              Urgences
            </Link>
            <Link
              to="/about"
              className="list-none cursor-pointer hover:text-indigo-500 hover:underline hover:underline-offset-8 hover:decoration-purple-500 hover:decoration-2"
            >
              À propos
            </Link>
          </nav>

          {token ? (
            <Link to="/dashboard">
              <img
                className="w-10 h-10 rounded-full object-cover cursor-pointer bg-[#00BcD4]"
                src={"http://localhost:8000/" + pp}
              />
            </Link>
          ) : (
            <Link to="/signup">
              <button className="bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-indigo-700 transition duration-300">
                S'inscrire
              </button>
            </Link>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;
