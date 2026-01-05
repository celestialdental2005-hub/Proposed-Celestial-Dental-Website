
import React, { useMemo } from 'react';
import { User, Appointment } from '../types';

interface DashboardProps {
  user: User;
  appointments: Appointment[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, appointments }) => {
  const isBirthday = useMemo(() => {
    if (!user.birthday) return false;
    const today = new Date();
    const bday = new Date(user.birthday);
    return today.getMonth() === bday.getMonth() && today.getDate() === bday.getDate();
  }, [user.birthday]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Birthday Banner */}
      {isBirthday && (
        <div 
          role="alert" 
          aria-label="Birthday celebration notification"
          className="bg-gradient-to-r from-teal-600 to-yellow-500 p-8 rounded-[2rem] mb-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="absolute w-2 h-2 bg-white rounded-full animate-bounce" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}></div>
            ))}
          </div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-4xl font-bold mb-2">Happy Birthday, {user.name}! 🎂</h2>
            <p className="text-lg opacity-90">Enjoy 15% off any cosmetic treatment this month as our gift to you.</p>
          </div>
          <button className="relative z-10 bg-white text-teal-800 font-bold px-8 py-3 rounded-full hover:bg-teal-50 transition-all focus-visible:ring-4 focus-visible:ring-white">
            Redeem Gift
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Profile Sidebar */}
        <aside className="col-span-1 space-y-8" aria-label="User profile summary">
          <div className="glass p-8 rounded-3xl border-white/50 shadow-sm text-center lg:text-left">
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 text-4xl font-bold mb-4 shadow-inner" aria-hidden="true">
                {user.name.charAt(0)}
              </div>
              <h3 className="font-bold text-2xl text-slate-900">{user.name}</h3>
              <p className="text-slate-500">{user.email}</p>
            </div>
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Phone:</span>
                <span className="font-semibold">{user.phone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Birthday:</span>
                <span className="font-semibold">{user.birthday}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Member Since:</span>
                <span className="font-semibold">Jan 2024</span>
              </div>
            </div>
            <button className="w-full mt-8 bg-slate-100 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-200 transition-all focus-visible:ring-2 focus-visible:ring-teal-500">
              Edit Profile
            </button>
          </div>

          <div className="glass p-8 rounded-3xl border-white/50 shadow-sm bg-teal-50/50">
            <h4 className="font-bold text-lg mb-4 text-teal-900">Dental Health Tip</h4>
            <p className="text-sm text-teal-700 leading-relaxed italic">
              "Remember to floss daily! Brushing only cleans about 60% of your teeth surfaces."
            </p>
          </div>
        </aside>

        {/* Appointments Main Content */}
        <div className="col-span-1 lg:col-span-2 space-y-12">
          <section aria-labelledby="upcoming-appointments-heading">
            <div className="flex items-center justify-between mb-8">
              <h3 id="upcoming-appointments-heading" className="text-2xl font-bold text-slate-900">Your Appointments</h3>
              <button className="text-teal-600 font-bold text-sm hover:underline focus-visible:ring-2 focus-visible:ring-teal-500 rounded p-1">+ New Booking</button>
            </div>
            
            <div className="space-y-4">
              {appointments.length > 0 ? appointments.map((appt) => (
                <div key={appt.id} className="glass p-6 rounded-2xl border-white/60 flex items-center justify-between hover:shadow-md transition-all">
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-xs font-bold ${appt.status === 'completed' ? 'bg-slate-100 text-slate-500' : 'bg-teal-100 text-teal-700'}`} aria-hidden="true">
                      <span className="text-lg">{appt.date.split('-')[2]}</span>
                      <span className="uppercase">{new Date(appt.date).toLocaleString('default', { month: 'short' })}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{appt.service}</h4>
                      <div className="flex gap-4 text-xs text-slate-500 mt-1">
                        <span aria-label={`Time: ${appt.time}`}>🕒 {appt.time}</span>
                        <span aria-label={`Location: ${appt.branch} Branch`}>📍 {appt.branch} Branch</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase ${appt.status === 'upcoming' ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {appt.status}
                  </div>
                </div>
              )) : (
                <p className="text-slate-500 italic py-8">No appointments found.</p>
              )}
            </div>
          </section>

          <section aria-labelledby="dental-history-heading">
             <h3 id="dental-history-heading" className="text-2xl font-bold text-slate-900 mb-8">Dental History</h3>
             <div className="glass overflow-x-auto rounded-3xl border-white/50">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                   <tr>
                     <th scope="col" className="px-6 py-4">Date</th>
                     <th scope="col" className="px-6 py-4">Procedure</th>
                     <th scope="col" className="px-6 py-4">Status</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100 text-sm">
                   <tr className="hover:bg-teal-50/30 transition-colors">
                     <td className="px-6 py-4 text-slate-600 whitespace-nowrap">Jan 12, 2024</td>
                     <td className="px-6 py-4 font-semibold text-slate-800">Initial Consultation</td>
                     <td className="px-6 py-4 text-teal-600 font-bold uppercase text-xs">Record Filed</td>
                   </tr>
                 </tbody>
               </table>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
