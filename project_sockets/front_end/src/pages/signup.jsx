import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/footer";
import { useNavigate } from "react-router-dom";

export default function SignUp() {

  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    family_name: "",
    birthday: "",
    category: "",
    phone: "",
    address: "",
    email: "",
    password: "",
    role: "",
  });

  const specialties = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Psychiatry",
    "Radiology",
    "Surgery",
    "General Medicine",
  ];

  const roles = ["Doctor", "Nurse"]; 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Sign Up Data:", formData);

    try {
        const response = await fetch('http://localhost:8000/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        if (response.ok) {
            const result = await response.json();
            console.log(result);
            navigate("/")
        } else {
            const error = await response.json();
            console.error('Sign Up Error:', error.message);
            alert("Erreur lors de l'inscription. Veuillez réessayer.");
        }
    } catch (error) {
        console.error('Error during request:', error);
        alert("Une erreur s'est produite lors de l'inscription.");
    }
  };

  return (
    <>
      <Header />

      <section className="flex items-center w-cor justify-center min-h-screen bg-gradient-to-r from-[#00BCD4] to-indigo-300 px-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 space-y-6">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Créez votre compte
          </h2>
          <p className="text-center text-gray-500">Rejoignez notre plateforme médicale</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex gap-4">
              <div className="flex flex-col space-y-1 w-1/2">
                <label className="text-sm font-medium text-gray-700">Prénom</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-col space-y-1 w-1/2">
                <label className="text-sm font-medium text-gray-700">Nom de famille</label>
                <input
                  type="text"
                  name="family_name"
                  required
                  value={formData.family_name}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Date de naissance</label>
              <input
                type="date"
                name="birthday"
                required
                value={formData.birthday}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Spécialité médicale</label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              >
                <option value="">Sélectionnez une spécialité</option>
                {specialties.map((spec, idx) => (
                  <option key={idx} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Rôle</label>
              <select
                name="role"
                required
                value={formData.role}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              >
                <option value="">Sélectionnez un rôle</option>
                {roles.map((role, idx) => (
                  <option key={idx} value={role}>{role}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Numéro de téléphone</label>
              <input
                type="text"
                name="phone"
                required
                value={formData.phone.toString()}
                onChange={handleChange}
                placeholder="+213 X XX XX XX XX"
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Adresse</label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="rue, ville, wilaya"
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">E-mail</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="email@exemple.com"
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Mot de passe</label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300"
            >
              S'inscrire
            </button>
          </form>

          <p className="text-center text-sm text-gray-500">
            Vous avez déjà un compte ?{" "}
            <Link to="/login" className="text-indigo-600 hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
