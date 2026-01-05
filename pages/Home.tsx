
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COLORS, SERVICES, TESTIMONIALS } from '../constants';
import { getDentalTips } from '../geminiService';

const Home: React.FC = () => {
  const [aiTips, setAiTips] = useState<{title: string, tip: string}[]>([]);
  const [loadingTips, setLoadingTips] = useState(true);

  useEffect(() => {
    setLoadingTips(true);
    getDentalTips().then(tips => {
      setAiTips(tips);
      setLoadingTips(false);
    });
  }, []);

  return (
    <div className="px-4 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto mt-8 relative overflow-hidden rounded-[3rem] min-h-[80vh] flex items-center" aria-labelledby="hero-heading">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/40/1920/1080" 
            alt="Smiling patient receiving friendly dental care at Celestial Dental Centre" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-50/90 via-white/50 to-transparent" aria-hidden="true"></div>
        </div>

        <div className="relative z-10 px-10 md:px-20 max-w-3xl">
          <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
            #YourSmileMatters - Nairobi & Eldoret
          </span>
          <h1 id="hero-heading" className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
            A friendlier <br/>
            <span className="text-teal-600">Dental Care</span> <br/>
            expert experience
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
            Over the last 20 years, we've earned the trust of Kenyans through personalized, 
            affordable, and world-class dental care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/book" className="bg-teal-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-teal-700 transition-all shadow-xl hover:shadow-teal-200 transform hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-teal-300">
              Book Appointment
            </Link>
            <Link to="/services" className="glass bg-white/40 text-teal-900 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/60 transition-all border border-white/50 focus-visible:ring-4 focus-visible:ring-teal-200">
              Our Services
            </Link>
          </div>
        </div>

        <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 w-[400px]">
           <div className="glass p-8 rounded-[2rem] border-white/40 shadow-2xl relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-teal-900 rotate-12 shadow-lg" aria-hidden="true">
                NEW<br/>ELDORET
              </div>
              <h3 className="font-bold text-teal-800 text-2xl mb-4">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-teal-100 rounded text-teal-600 flex items-center justify-center text-xs" aria-hidden="true">✔</span>
                  <span className="text-slate-600 text-sm">High-Tech Global Equipment</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-teal-100 rounded text-teal-600 flex items-center justify-center text-xs" aria-hidden="true">✔</span>
                  <span className="text-slate-600 text-sm">World Class Expertise</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-teal-100 rounded text-teal-600 flex items-center justify-center text-xs" aria-hidden="true">✔</span>
                  <span className="text-slate-600 text-sm">Stringent Sterilization</span>
                </li>
              </ul>
           </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="max-w-7xl mx-auto py-24" aria-labelledby="services-heading">
        <div className="text-center mb-16">
          <h2 id="services-heading" className="text-4xl font-bold text-slate-900 mb-4">Our Specialized Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Comprehensive dental care for your whole family using the latest global technologies.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SERVICES.slice(0, 8).map((service, i) => (
            <div key={i} className="glass p-8 rounded-3xl hover:bg-white transition-all group cursor-pointer border border-white/50 shadow-sm hover:shadow-xl hover:-translate-y-2 focus-within:ring-2 focus-within:ring-teal-500">
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-all text-xl font-bold" aria-hidden="true">
                0{i+1}
              </div>
              <h4 className="font-bold text-slate-800 leading-snug">{service}</h4>
              <Link to="/services" className="sr-only">Learn more about {service}</Link>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/services" className="text-teal-600 font-bold hover:underline focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg p-1">View All 14+ Services →</Link>
        </div>
      </section>

      {/* AI Dental Tips - SEO/AIEO Optimized Section */}
      <section className="max-w-7xl mx-auto py-16 bg-teal-900 rounded-[3rem] px-10 md:px-20 text-white relative overflow-hidden" aria-labelledby="ai-tips-heading">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-800 rounded-full blur-[100px] -mr-32 -mt-32" aria-hidden="true"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 id="ai-tips-heading" className="text-3xl font-bold mb-6">AI Powered Dental Tips</h2>
            <p className="text-teal-200 mb-8">Stay ahead of dental issues with our personalized advice generated by Celestial AI.</p>
            <div className="space-y-6" aria-live="polite" aria-busy={loadingTips}>
              {!loadingTips ? aiTips.map((tip, idx) => (
                <div key={idx} className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <h4 className="font-bold text-yellow-400 mb-1">{tip.title}</h4>
                  <p className="text-sm text-teal-50">{tip.tip}</p>
                </div>
              )) : (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                  <p className="animate-pulse">Consulting the Celestial AI...</p>
                </div>
              )}
            </div>
          </div>
          <div className="w-full md:w-1/3 glass bg-white/10 border-white/20 p-8 rounded-3xl">
             <h3 className="font-bold text-xl mb-4">Book with us today</h3>
             <p className="text-sm text-teal-100 mb-6">Experience pain-free dentistry in Kasarani, Kamakis, or Eldoret.</p>
             <Link to="/book" className="block w-full text-center bg-yellow-500 text-teal-900 font-bold py-4 rounded-2xl hover:bg-yellow-400 transition-all focus-visible:ring-4 focus-visible:ring-yellow-300">
               Schedule Visit
             </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto py-24" aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading" className="text-3xl font-bold text-slate-900 text-center mb-12">Patient Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="glass p-10 rounded-[2.5rem] border-white/60">
              <div className="flex gap-1 mb-4" aria-label={`Rating: ${t.rating} out of 5 stars`}>
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-yellow-400 text-xl" aria-hidden="true">★</span>
                ))}
              </div>
              <blockquote className="text-slate-600 italic text-lg mb-8 leading-relaxed">"{t.text}"</blockquote>
              <figcaption className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full" aria-hidden="true"></div>
                <div>
                  <cite className="font-bold text-slate-900 not-italic">{t.name}</cite>
                  <span className="block text-teal-600 text-sm font-medium">Verified Patient</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
