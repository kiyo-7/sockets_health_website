import React from "react";
import Header from "../components/Header";

export default function AboutUs() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 py-12 mt-8">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-indigo-700 mb-4">À propos de MediNest 🏥</h1>
            <p className="text-lg text-gray-700">
              Prendre soin de la vie — Votre partenaire de santé de confiance.
            </p>
          </div>

          <section className="bg-white p-10 rounded-3xl shadow-lg space-y-6">
            <h2 className="text-3xl font-semibold text-indigo-600 mb-4">Notre histoire</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Chez <span className="font-semibold text-indigo-500">MediNest</span>, nous pensons que les soins de santé doivent être accessibles, compatissants et innovants.
              Fondé avec la vision de révolutionner les soins aux patients en Algérie, nous avons créé une plateforme qui connecte les patients, les médecins et les infirmiers sans effort.
              Nous sommes animés par notre mission : offrir l'excellence — non seulement dans le traitement, mais dans chaque interaction humaine.
            </p>
          </section>

          <section className="bg-white p-10 rounded-3xl shadow-lg space-y-6">
            <h2 className="text-3xl font-semibold text-indigo-600 mb-4">Notre mission 🚀</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Notre mission est de donner aux prestataires de soins de santé et aux patients les moyens de moderniser les soins via la technologie,
              en simplifiant le parcours du diagnostic à la guérison. Nous nous engageons à :
            </p>
            <ul className="list-disc space-y-3 ml-8 text-gray-700 text-lg">
              <li>Fournir un accès facile aux consultations médicales et diagnostics.</li>
              <li>Offrir une gestion de santé sécurisée, rapide et personnalisée.</li>
              <li>Construire la confiance par la transparence et le soin.</li>
            </ul>
          </section>

          <section className="bg-white p-10 rounded-3xl shadow-lg space-y-6">
            <h2 className="text-3xl font-semibold text-indigo-600 mb-4">Nos valeurs ❤️</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-indigo-500 mb-2">Compassion</h3>
                <p className="text-gray-700 text-lg">Nous traitons chaque patient comme un membre de la famille, avec empathie et respect.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-500 mb-2">Excellence</h3>
                <p className="text-gray-700 text-lg">Nous visons en permanence les plus hauts standards en matière de soins de santé.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-500 mb-2">Innovation</h3>
                <p className="text-gray-700 text-lg">Nous adoptons la technologie pour de meilleurs résultats de santé.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-500 mb-2">Intégrité</h3>
                <p className="text-gray-700 text-lg">Nous agissons honnêtement et respectons toujours la confidentialité.</p>
              </div>
            </div>
          </section>

          <div className="text-center mt-16">
            <h2 className="text-2xl font-bold text-indigo-700 mb-4">Ensemble, construisons un avenir plus sain. 🌍</h2>
            <p className="text-gray-600 text-lg">
              Merci de faire confiance à <span className="font-semibold text-indigo-500">MediNest</span> — 
              votre santé, notre mission.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
