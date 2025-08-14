import { useEffect, useState } from 'react';
import Sidebar from '../components/sidebar';
import Header from '../components/Header';
import { FileText, Users, Stethoscope } from 'lucide-react';
import img1 from './../assets/img1.jpg'; // still used for the Welcome banner only

export default function Dashboard() {
  const [stats, setStats] = useState([
    { icon: <FileText size={28} />, label: 'Articles', value: 0 },
    { icon: <Users size={28} />, label: 'Patients', value: 0 },
    { icon: <Stethoscope size={28} />, label: 'Médecins', value: 0 },
  ]);
  const [recentArticles, setRecentArticles] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchArticles();
  }, []);

  const fetchStats = async () => {
    try {
      const patientsRes = await fetch('http://localhost:8000/patients/count');
      const patientsData = await patientsRes.json();

      const doctorsRes = await fetch('http://localhost:8000/doctors/count');
      const doctorsData = await doctorsRes.json();

      const articlesRes = await fetch('http://localhost:8000/articles');
      const articlesData = await articlesRes.json();

      setStats([
        { icon: <FileText size={28} />, label: 'Articles', value: articlesData.length },
        { icon: <Users size={28} />, label: 'Patients', value: patientsData.count },
        { icon: <Stethoscope size={28} />, label: 'Médecins', value: doctorsData.count },
      ]);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    }
  };

  const fetchArticles = async () => {
    try {
      const res = await fetch('http://localhost:8000/articles');
      const data = await res.json();
      setRecentArticles(data.slice(0, 3)); // Only 3 articles
    } catch (err) {
      console.error('Failed to fetch articles', err);
    }
  };

  const handleLogout = () => {
    document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/login'; // Redirect after logout
  };

  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Header />

        <section className="max-w-[1040px] mx-auto px-6 mt-12 space-y-12">
          {/* Welcome Banner */}
          <div className="bg-indigo-100 p-6 rounded-2xl shadow flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-indigo-700">Bienvenue!</h2>
              <p className="text-gray-600 mt-1">Voici ce qui se passe dans votre tableau de bord aujourd'hui.</p>
            </div>
            <img src="https://thumbs.dreamstime.com/b/happy-young-male-doctor-man-smile-handsome-15357662.jpg" alt="Bienvenue" className="h-24 w-24 object-cover rounded-xl" />
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow flex items-center gap-4 hover:shadow-lg transition">
                <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">{stat.icon}</div>
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <h3 className="text-xl font-semibold">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Grid with Articles + Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Articles */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Articles récents</h3>
              <div className="space-y-4">
                {recentArticles.map((a, idx) => (
                  <div key={idx} className="flex gap-4 bg-white shadow-md rounded-xl overflow-hidden p-4 hover:shadow-lg transition">
                    <img
                      src={"http://localhost:8000/"+a.image || img1} 
                      className="w-24 h-24 object-cover rounded-md"
                    />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800">{a.title}</h4>
                      <p className="text-sm text-gray-500">{new Date(a.date).toLocaleDateString()}</p>
                      <button className="mt-2 text-indigo-600 hover:underline text-sm">Lire la suite</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Actions */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Actions rapides</h3>
              <div className="bg-white p-5 rounded-xl shadow space-y-3">
                <button className="w-full py-2 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
                  Ajouter un nouvel article
                </button>
                <button className="w-full py-2 px-4 border border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-50 transition">
                  Voir les rendez-vous
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full py-2 px-4 rounded-xl border-2 border-solid border-red-600 text-red-600 hover:underline transition"
                >
                  Se déconnecter
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
