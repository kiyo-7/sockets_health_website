import { useState } from "react";
import Sidebar from "./../components/sidebar";
import Header from "../components/Header";

export default function CreatePatient() {
  const [formData, setFormData] = useState({
    name: "",
    family_name: "",
    birthday: "",
    category: "",
    phone: "",
    address: "",
    email: "",
    password: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bodyFormData = new FormData();
    Object.keys(formData).forEach((key) => {
      bodyFormData.append(key, formData[key]);
    });
    bodyFormData.append("role", "Patient");
    if (imageFile) {
      bodyFormData.append("image", imageFile);
    }

    try {
      const res = await fetch("http://localhost:8000/signup", {
        method: "POST",
        body: bodyFormData,
      });

      const data = await res.json();
      if (res.ok) {
        setSuccessMessage("Patient créé avec succès !");
        setFormData({
          name: "",
          family_name: "",
          birthday: "",
          category: "",
          phone: "",
          address: "",
          email: "",
          password: "",
        });
        setImageFile(null);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Erreur lors de la création du patient:", error);
    }
  };

  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Header />
        <section className="w-[1040px] mx-auto px-6 mt-12">
          <h2 className="text-3xl font-bold text-indigo-700 mb-8">Créer un Nouveau Patient</h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Prénom</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Nom de famille</label>
                <input
                  type="text"
                  name="family_name"
                  value={formData.family_name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Date de naissance</label>
                <input
                  type="date"
                  name="birthday"
                  value={formData.birthday}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Catégorie</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-2"
                  required
                >
                  <option value="">Sélectionner une catégorie</option>
                  {specialties.map((spec) => (
                    <option key={spec} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Numéro de téléphone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Adresse</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">E-mail</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Mot de passe</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-1">Image de profil</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-indigo-600 text-white py-3 px-6 rounded-xl hover:bg-indigo-700 transition w-full mt-6"
            >
              Créer un patient
            </button>

            {successMessage && (
              <div className="text-green-600 text-center font-semibold mt-4">
                {successMessage}
              </div>
            )}
          </form>
        </section>
      </div>
    </>
  );
}
