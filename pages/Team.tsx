
import React from 'react';
import { Link } from 'react-router-dom';

const TEAM_MEMBERS = [
  {
    name: "Dr. Jane Kamau",
    role: "Lead Dentist & Founder",
    specialty: "Cosmetic Dentistry",
    image: "https://images.unsplash.com/photo-1559839734-2b71f153678c?auto=format&fit=crop&q=80&w=400",
    bio: "With over 20 years of experience, Dr. Jane is passionate about transforming smiles and building patient confidence."
  },
  {
    name: "Dr. Mark Otieno",
    role: "Senior Orthodontist",
    specialty: "Braces & Aligners",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    bio: "Specializing in complex bite corrections, Dr. Mark brings global expertise to our Kamakis and Eldoret branches."
  },
  {
    name: "Dr. Sarah Kiprop",
    role: "Pediatric Specialist",
    specialty: "Children's Dentistry",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
    bio: "Dr. Sarah makes dental visits fun! She ensures our youngest patients at Kasarani feel safe and comfortable."
  },
  {
    name: "Dr. David Muli",
    role: "Implantologist",
    specialty: "Dental Implants & Surgery",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    bio: "An expert in restorative surgery, David focuses on permanent solutions for missing teeth using the latest German tech."
  }
];

const Team: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-16">
      {/* Decorative Background Blobs */}
      <div className="absolute top-20 left-[-10%] w-[40%] h-[40%] bg-teal-200/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-[-10%] w-[40%] h-[40%] bg-yellow-200/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="text-center mb-20">
          <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-bold mb-4 uppercase tracking-widest">
            World Class Expertise
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">Meet the Specialists</h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Our team of handpicked specialists combines international training with a 
            sincere commitment to your well-being.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, i) => (
            <div 
              key={i} 
              className="glass p-6 rounded-[2.5rem] border-white/50 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 group"
            >
              <div className="relative mb-8 rounded-[2rem] overflow-hidden aspect-[4/5] shadow-inner">
                <img 
                  src={member.image} 
                  alt={`Portrait of ${member.name}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-bold text-sm tracking-wide uppercase">#YourSmileMatters</span>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-teal-600 font-bold text-sm mb-4">{member.role}</p>
                
                <div className="inline-block px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold mb-6 uppercase tracking-wider">
                  {member.specialty}
                </div>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  {member.bio}
                </p>

                <div className="flex justify-center gap-3">
                  <div className="w-10 h-10 rounded-full glass border-white/40 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all cursor-pointer">
                    <span className="sr-only">LinkedIn Profile</span>
                    LN
                  </div>
                  <div className="w-10 h-10 rounded-full glass border-white/40 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all cursor-pointer">
                    <span className="sr-only">Professional Portfolio</span>
                    PT
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 glass-dark p-12 rounded-[3rem] text-center border-teal-200/30">
          <h2 className="text-3xl font-bold text-teal-900 mb-4 italic">Ready to start your journey?</h2>
          <p className="text-teal-700 max-w-xl mx-auto mb-8">
            Our specialists are available at Kasarani, Kamakis, and Eldoret. Book your consultation today.
          </p>
          <Link 
            to="/book" 
            className="inline-block bg-teal-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl shadow-teal-200 transition-all focus-visible:ring-4 focus-visible:ring-teal-300"
          >
            Schedule a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Team;
