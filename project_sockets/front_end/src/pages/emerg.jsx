import React from "react";
import Header from "../components/Header";

export default function Emergencies() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 py-10 mt-8">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <h1 className="text-4xl font-bold text-indigo-700 text-center mb-6">
            Situations d'Urgence 🚑
          </h1>

          <section className="bg-white p-8 rounded-3xl shadow-lg space-y-6">
            <h2 className="text-2xl font-semibold text-red-600 mb-4">
              Que faire en cas d'urgence :
            </h2>
            <ul className="list-disc space-y-4 ml-6 text-gray-700 text-lg">
              <li>Restez calme et assurez d'abord votre sécurité.</li>
              <li>Appelez immédiatement les services d'urgence.</li>
              <li>Fournissez des informations claires et précises sur la situation.</li>
              <li>Effectuez les premiers secours si vous êtes formé.</li>
              <li>Ne déplacez pas les blessés sauf si nécessaire (incendie, effondrement, etc.).</li>
              <li>Suivez les instructions des secouristes.</li>
            </ul>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-lg space-y-6">
            <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
              Numéros d'Urgence Importants en Algérie 📞 :
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-indigo-50 p-6 rounded-2xl shadow text-center space-y-2">
                <h3 className="text-xl font-bold text-indigo-700">
                  Services Médicaux d'Urgence (SAMU)
                </h3>
                <p className="text-lg text-gray-700">☎️ 14</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-2xl shadow text-center space-y-2">
                <h3 className="text-xl font-bold text-indigo-700">
                  Protection Civile (Pompiers)
                </h3>
                <p className="text-lg text-gray-700">☎️ 14 ou 1021</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-2xl shadow text-center space-y-2">
                <h3 className="text-xl font-bold text-indigo-700">Police</h3>
                <p className="text-lg text-gray-700">☎️ 17</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-2xl shadow text-center space-y-2">
                <h3 className="text-xl font-bold text-indigo-700">
                  Gendarmerie Nationale
                </h3>
                <p className="text-lg text-gray-700">☎️ 1055</p>
              </div>
            </div>
          </section>

          <div className="text-center mt-12">
            <p className="text-gray-600 text-lg">
              Soyez toujours préparé. Sauvegardez ces numéros dans votre téléphone ! 📱
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
