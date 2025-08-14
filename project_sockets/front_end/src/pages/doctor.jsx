import { useState, useEffect } from "react";
import Sidebar from "./../components/sidebar";
import Header from "../components/Header";

export default function Doctors() {
  const [patientId, setPatientId] = useState(""); // For storing patient ID input
  const [patient, setPatient] = useState(null); // For storing patient details
  const [diagnoses, setDiagnoses] = useState([]); // For storing diagnoses
  const [loading, setLoading] = useState(false); // For loading state

  // Handle search by patient ID
  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/diagnoses/${patientId}`);
      const data = await response.json();

      if (response.ok) {
        setDiagnoses(data.diagnoses);
        setPatient(data.patient); // Set patient details
      } else {
        alert("Patient introuvable.");
        setDiagnoses([]);
        setPatient(null);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des données du patient:", error);
      alert("Erreur lors de la récupération des données.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Header />

        <section className="w-[1040px] mx-auto px-6 mt-12">
          <h2 className="text-3xl font-bold text-indigo-700 mb-8">Tableau de bord du médecin</h2>

          {/* Patient Search Bar */}
          <div className="mb-8">
            <input
              type="text"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="w-1/3 p-3 border rounded-xl"
              placeholder="Entrez l'ID du patient"
            />
            <button
              onClick={handleSearch}
              className="ml-4 p-3 bg-indigo-700 text-white rounded-xl hover:bg-indigo-800"
            >
              Rechercher
            </button>
          </div>

          {/* Display Patient Details */}
          {patient && (
            <div className="mb-8 bg-white p-6 rounded-2xl shadow">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Détails du patient</h3>
              <p className="text-lg text-gray-800">Nom: {patient.name} {patient.family_name}</p>
              <p className="text-lg text-gray-800">ID du patient: {patientId}</p>
            </div>
          )}

          {/* Displaying Diagnoses in Cards */}
          {loading ? (
            <div>Chargement...</div>
          ) : (
            <div className="grid grid-cols-3 gap-8">
              {diagnoses.length > 0 ? (
                diagnoses.map((diagnosis) => (
                  <div
                    key={diagnosis._id}
                    className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-200 ease-in-out"
                  >
                    <h4 className="text-lg font-semibold text-indigo-700">Diagnostic</h4>
                    <div className="mt-4">
                      <p className="text-sm text-gray-600">Fréquence cardiaque: {diagnosis.heart_rate} bpm</p>
                      <p className="text-sm text-gray-600">Température: {diagnosis.temperature} °C</p>
                      <p className="text-sm text-gray-600">Saturation en O2: {diagnosis.o2_saturation} %</p>
                      <p className="text-sm text-gray-600">Date: {diagnosis.date.substring(0, 10)} </p>
                    </div>
                  </div>
                ))
              ) : (
                <p>Aucun diagnostic disponible pour ce patient.</p>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
