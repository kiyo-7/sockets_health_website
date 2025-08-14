import { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export default function Diagnoses() {
  const [diagnoses, setDiagnoses] = useState([]);
  const [formData, setFormData] = useState({
    id_patient: "",
    heart_rate: "",
    temperature: "",
    o2_saturation: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = Cookies.get("auth_token");
    try {
      const response = await fetch("http://localhost:8000/diagnoses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log(result);
      if (response.ok) {
        // Refresh diagnoses list
        setFormData({
          id_patient: "",
          heart_rate: "",
          temperature: "",
          o2_saturation: "",
        });
      
        toast.success("un diagnostic est enregistré avec succès !");
      } else {
        console.error("Échec de l'ajout du diagnostic:", result.message);
      }
    } catch (error) {
      console.error("Erreur lors de la soumission du diagnostic:", error);
    }
  };

  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Header />

        <section className="w-[1040px] mx-auto px-6 mt-12 space-y-12">
          {/* Diagnose Form */}
          <div className="bg-white p-6 rounded-2xl shadow flex flex-col gap-6">
            <h3 className="text-2xl font-semibold text-gray-800">Ajouter un nouveau diagnostic</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700">ID du patient</label>
                <input
                  type="text"
                  required
                  value={formData.id_patient}
                  onChange={(e) =>
                    setFormData({ ...formData, id_patient: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col w-1/3">
                  <label className="text-sm font-medium text-gray-700">Fréquence cardiaque</label>
                  <input
                    type="number"
                    required
                    value={formData.heart_rate}
                    onChange={(e) =>
                      setFormData({ ...formData, heart_rate: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col w-1/3">
                  <label className="text-sm font-medium text-gray-700">Température</label>
                  <input
                    type="number"
                    required
                    value={formData.temperature}
                    onChange={(e) =>
                      setFormData({ ...formData, temperature: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col w-1/3">
                  <label className="text-sm font-medium text-gray-700">Saturation en O2</label>
                  <input
                    type="number"
                    required
                    value={formData.o2_saturation}
                    onChange={(e) =>
                      setFormData({ ...formData, o2_saturation: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300"
              >
                Ajouter un diagnostic
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
