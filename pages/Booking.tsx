
import React, { useState } from 'react';
import { User, Appointment, Branch } from '../types';
import { SERVICES, BRANCHES } from '../constants';

interface BookingProps {
  user: User;
  onBook: (appt: Appointment) => void;
}

const Booking: React.FC<BookingProps> = ({ user, onBook }) => {
  const [formData, setFormData] = useState({
    branch: 'Kasarani' as Branch,
    service: SERVICES[0],
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time) {
      alert("Please select a date and time.");
      return;
    }

    const newAppt: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      date: formData.date,
      time: formData.time,
      service: formData.service,
      branch: formData.branch,
      status: 'upcoming'
    };

    onBook(newAppt);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="glass p-10 md:p-16 rounded-[3rem] border-white/60 shadow-2xl">
        <header className="text-center mb-12">
          <h2 className="text-4xl font-bold text-teal-900 mb-4">Book Appointment</h2>
          <p className="text-slate-500">Fast, convenient, and #YourSmileMatters</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <fieldset className="space-y-3">
              <legend className="block text-sm font-bold text-slate-700 ml-2 mb-2">Choose Branch</legend>
              <div className="grid grid-cols-1 gap-3">
                {BRANCHES.map((b) => {
                  const branchKey = b.name.split(' ')[0] as Branch;
                  const isChecked = formData.branch.includes(branchKey);
                  return (
                    <label 
                      key={b.name} 
                      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border focus-within:ring-2 focus-within:ring-teal-500 ${isChecked ? 'bg-teal-600 border-teal-600 text-white shadow-lg shadow-teal-100' : 'bg-white/50 border-white/80 text-slate-700 hover:bg-white'}`}
                    >
                      <input 
                        type="radio" 
                        className="sr-only" 
                        name="branch" 
                        value={b.name}
                        checked={isChecked}
                        onChange={() => setFormData({...formData, branch: branchKey})}
                      />
                      <div>
                        <span className="block font-bold">{b.name}</span>
                        <span className={`block text-xs ${isChecked ? 'text-teal-100' : 'text-slate-500'}`}>{b.location}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-6">
              <div className="space-y-3">
                <label htmlFor="service-select" className="block text-sm font-bold text-slate-700 ml-2">Select Service</label>
                <select 
                  id="service-select"
                  className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 appearance-none"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                <label htmlFor="appt-date" className="block text-sm font-bold text-slate-700 ml-2">Preferred Date</label>
                <input 
                  id="appt-date"
                  type="date" 
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700"
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div className="space-y-3">
                <span className="block text-sm font-bold text-slate-700 ml-2">Preferred Time</span>
                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Appointment time">
                  {["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={formData.time === t}
                      onClick={() => setFormData({...formData, time: t})}
                      className={`p-3 rounded-xl text-xs font-bold transition-all focus-visible:ring-2 focus-visible:ring-teal-500 ${formData.time === t ? 'bg-yellow-500 text-white shadow-lg' : 'bg-white/50 text-slate-600 hover:bg-white'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 text-center">
             <button type="submit" className="bg-teal-600 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-teal-700 transition-all shadow-xl hover:shadow-teal-100 transform hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-teal-300">
               Confirm Booking
             </button>
             <p className="mt-6 text-sm text-slate-400">
               By booking, you agree to receive SMS & Email reminders about your visit.
             </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;
