import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/footer";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Se connecter avec:", email, password);

    try {
      const response = await fetch("http://localhost:8000/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        Cookies.set("auth_token", data.token, { expires:7, secure: true, sameSite: "strict" });
        navigate("/"); 
      } else {
        alert("Erreur : Mauvais email ou mot de passe");
      }
    } catch (error) {
      alert("Erreur lors de la connexion :", error);
    }
  };

  return (
    <>
      <Header />

      <section className="w-cor flex items-center justify-center h-[90vh] bg-gradient-to-r from-[#00BCD4] to-indigo-300 px-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 space-y-6">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Bienvenue de nouveau 👋
          </h2>
          <p className="text-center text-gray-500">Veuillez vous connecter pour continuer</p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Mot de passe</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300"
            >
              Se connecter
            </button>
          </form>

          <p className="text-center text-sm text-gray-500">
            Vous n'avez pas de compte ?{" "}
            <Link to="/signup" className="text-indigo-600 hover:underline">
              S'inscrire
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
