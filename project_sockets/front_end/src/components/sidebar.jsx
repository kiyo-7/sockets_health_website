import { Home, FileText, Users, Stethoscope, PersonStanding, Settings, Bell } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import Cookies from 'js-cookie'
import { useState,useEffect } from 'react';


export default function Sidebar() {

const [role,setrole]=useState([])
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
          setrole(data.user.role);
        }
      } catch (err) {
        console.error(err);
      }
    };
  
    fetchProfile();
  }, []);
  


  const navItems = [
    { name: 'Tableau de bord', icon: <Home size={20} />, to: '/dashboard' },
    { name: 'Articles', icon: <FileText size={20} />, to: '/art' },
    role === "Doctor" && { name: 'Médecins', icon: <Stethoscope size={20} />, to: '/doctors' },
    role === "Nurse" && { name: 'Nouveau patient', icon: <PersonStanding size={20} />, to: '/CreatePatient' },
    role === "Doctor" && { name: 'Notifications', icon: <Bell size={20} />, to: '/notifications' },
    role === "Nurse" && { name: 'Diagnostics', icon: <Users size={20} />, to: '/diagnoses' },
    { name: 'Compte', icon: <Settings size={20} />, to: '/profile' },
  ].filter(Boolean);
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 flex flex-col px-6 py-8">
      <h1 className="text-2xl font-bold text-indigo-600 mb-10">MediNest</h1>
      <nav className="flex flex-col space-y-4">
        {navItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md transition ${
                isActive ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
