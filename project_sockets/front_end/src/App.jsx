import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import ArticleP from './pages/articles';
import NotFound from './pages/notfound';
import ArticleDetails from './pages/article';
import Dashboard from './pages/dashboard';
import SignIn from './pages/login';
import SignUp from './pages/signup';
import Diagnoses from './pages/diagnoses';
import Account from './pages/profile';
import CreatePatient from './pages/crt_pat_acc';
import Doctors from './pages/doctor';
import Emergencies from './pages/emerg';
import AboutUs from './pages/aboutus';
import ProtectedRoute from './components/ProtectedRoute'; 
import { SocketProvider } from './components/NotificationContext';
import { ToastContainer } from 'react-toastify';  // Import ToastContainer
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for Toastify
import Notification from './pages/notifications';

export default function App() {
  return (
    <SocketProvider>
      <div className="grid place-content-center">

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/art" element={<ArticleP />} />
            <Route path="/article/:id" element={<ArticleDetails />} />
            <Route path="/emergencies" element={<Emergencies />} />
            <Route path="/about" element={<AboutUs />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><Notification /></ProtectedRoute>} />
            <Route path="/diagnoses" element={<ProtectedRoute><Diagnoses /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Account /></ProtectedRoute>} />
            <Route path="/CreatePatient" element={<ProtectedRoute><CreatePatient /></ProtectedRoute>} />
            <Route path="/Doctors" element={<ProtectedRoute><Doctors /></ProtectedRoute>} />

            {/* 404 Not Found */}
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer />
      </div>
    </SocketProvider>
  );
}
