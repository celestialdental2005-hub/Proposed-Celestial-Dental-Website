
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold text-teal-900 mb-6">Our Dental Services</h1>
        <p className="text-slate-600 text-lg max-w-3xl mx-auto">
          From preventative care to complex cosmetic makeovers, Celestial Dental Centre 
          offers the widest range of high-tech dentistry in Nairobi & Eldoret.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, i) => (
          <div key={i} className="glass p-8 rounded-[2.5rem] border-white/60 hover:bg-white transition-all shadow-sm group">
            <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-teal-600 group-hover:text-white transition-all shadow-inner">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
               </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">{service}</h3>
            <p className="text-slate-500 leading-relaxed text-sm mb-8">
              Expert care utilizing imported equipment from the USA, UK, and Germany to ensure international standards.
            </p>
            <a href="#" className="text-teal-600 font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 inline-block transition-transform">Learn More →</a>
          </div>
        ))}
      </div>

      <div className="mt-24 glass p-16 rounded-[3rem] text-center border-teal-100 bg-teal-50/30">
        <h2 className="text-3xl font-bold text-teal-900 mb-6 italic">"#YourSmileMatters"</h2>
        <p className="text-slate-600 max-w-2xl mx-auto mb-10">
          We handpick our team through a detailed selection process to make sure you are always in the best hands.
        </p>
        <Link 
          to="/team" 
          className="inline-block bg-teal-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-xl shadow-teal-200 transition-all focus-visible:ring-4 focus-visible:ring-teal-300"
        >
          Meet Our Specialists
        </Link>
      </div>
    </div>
  );
};

export default Services;
