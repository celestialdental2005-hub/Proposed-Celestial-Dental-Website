
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Appointment, BlogPost } from './types';
import { COLORS, SERVICES, BRANCHES } from './constants';
import Home from './pages/Home';
import Services from './pages/Services';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Blog from './pages/Blog';
import Auth from './pages/Auth';
import Team from './pages/Team';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      date: '2024-05-15',
      time: '10:00 AM',
      service: 'Teeth Cleaning',
      branch: 'Kasarani',
      status: 'completed'
    }
  ]);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addAppointment = (appt: Appointment) => {
    setAppointments([appt, ...appointments]);
    // Simulate SMS/Email logic
    alert(`Reminder: Appointment booked for ${appt.date} at ${appt.time}. An SMS and Email confirmation has been sent to your registered contact details.`);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar user={user} onLogout={handleLogout} />
        <main id="main-content" className="flex-grow pt-20 focus:outline-none" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/team" element={<Team />} />
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard user={user} appointments={appointments} /> : <Auth onLogin={handleLogin} />} 
            />
            <Route 
              path="/book" 
              element={user ? <Booking user={user} onBook={addAppointment} /> : <Auth onLogin={handleLogin} />} 
            />
            <Route path="/blog" element={<Blog />} />
            <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
