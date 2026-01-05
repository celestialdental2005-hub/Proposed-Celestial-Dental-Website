
import React, { useState } from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    birthday: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: User = {
      id: '123',
      name: isLogin ? 'John Doe' : formData.name,
      email: formData.email,
      phone: formData.phone || '+254 700 000 000',
      birthday: formData.birthday || '1990-01-01',
      isLoggedIn: true
    };
    onLogin(mockUser);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="glass p-10 rounded-[2.5rem] border-white/60 shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-teal-900 mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-slate-500 text-sm">Join Celestial Dental for expert care.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 ml-2 uppercase">Full Name</label>
              <input 
                type="text" 
                required 
                className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 placeholder-slate-400" 
                placeholder="Ex. Jane Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 ml-2 uppercase">Email Address</label>
            <input 
              type="email" 
              required 
              className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 placeholder-slate-400" 
              placeholder="jane@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          {!isLogin && (
            <>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 ml-2 uppercase">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 placeholder-slate-400" 
                  placeholder="+254 700 000 000"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 ml-2 uppercase">Birthday</label>
                <input 
                  type="date" 
                  required 
                  className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-900"
                  value={formData.birthday}
                  onChange={(e) => setFormData({...formData, birthday: e.target.value})}
                />
              </div>
            </>
          )}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 ml-2 uppercase">Password</label>
            <input 
              type="password" 
              required 
              className="w-full bg-white/70 border border-white/80 p-4 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-900 placeholder-slate-400" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button className="w-full bg-teal-600 text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-teal-700 transition-all transform hover:-translate-y-1 mt-6 focus-visible:ring-4 focus-visible:ring-teal-300">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-slate-500">{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
          <button onClick={() => setIsLogin(!isLogin)} className="text-teal-600 font-bold ml-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded px-1">
            {isLogin ? 'Register' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
