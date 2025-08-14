import Sidebar from './../components/sidebar';
import Header from '../components/Header';
import { Bell } from 'lucide-react';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHandler = async () => {
      const token = Cookies.get('auth_token');
      if (!token) {
        navigate("/login");
      }

      const fet = await fetch("http://localhost:8000/notifications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await fet.json();
      setNotifications(result);
      console.log(result);
    };
    fetchHandler();
  }, [navigate]);

  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Header />

        <section className="w-cor mx-auto px-6 mt-12 space-y-10">
          <div className="flex items-center gap-4">
            <Bell className="text-indigo-600" size={28} />
            <h2 className="text-3xl font-bold text-gray-800">Notifications</h2> {/* Unchanged as it's a title */}
          </div>

          <div className="space-y-5">
            {notifications.map((note, idx) => (
              <div
                key={idx}
                className="bg-white shadow-md p-5 rounded-xl flex items-start gap-4 hover:shadow-lg transition"
              >
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Valeur critique détectée</h4> {/* Changed */}
                  <p className="text-sm text-gray-600">ID du patient : {note.patient_id}</p> {/* Changed */}
                  <p className="text-sm text-gray-600">Nom : {note.name} {note.family_name}</p> {/* Changed */}
                  <p className="text-sm text-gray-600">Catégorie : {note.category}</p> {/* Changed */}
                  <p className="text-sm text-gray-600">Les valeurs : {note.body}</p> {/* Changed */}
                  <p className="text-xs text-gray-400 mt-1">{note.date.slice(0, 10)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
