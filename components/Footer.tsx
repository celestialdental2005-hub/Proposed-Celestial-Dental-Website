
import React from 'react';
import { BRANCHES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-teal-900 text-teal-50 py-16 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-900 font-bold text-2xl">C</div>
            <span className="font-bold text-xl">Celestial Dental</span>
          </div>
          <p className="text-teal-200 text-sm leading-relaxed mb-6">
            Redefining dental care in Kenya with global expertise and advanced technology. 
            #YourSmileMatters
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-teal-700 flex items-center justify-center hover:bg-teal-800 cursor-pointer">FB</div>
            <div className="w-10 h-10 rounded-full border border-teal-700 flex items-center justify-center hover:bg-teal-800 cursor-pointer">IG</div>
            <div className="w-10 h-10 rounded-full border border-teal-700 flex items-center justify-center hover:bg-teal-800 cursor-pointer">LN</div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 text-white">Our Branches</h4>
          <ul className="space-y-4">
            {BRANCHES.map((b) => (
              <li key={b.name}>
                <p className="font-semibold text-yellow-400 text-xs">{b.name}</p>
                <p className="text-sm text-teal-200">{b.location}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 text-white">Quick Links</h4>
          <ul className="space-y-4 text-teal-200 text-sm">
            <li><a href="#" className="hover:text-yellow-400 transition-colors">About Practice</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Our Services</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Insurance Covers</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-6 text-white">Contact Us</h4>
          <ul className="space-y-4 text-sm text-teal-200">
            <li>Email: info@celestialdental.org</li>
            <li>Phone: +254 707 535 000</li>
            <li>Emergency: +254 713 014 906</li>
            <li className="mt-6">
              <span className="block text-xs font-bold text-white uppercase mb-2">Opening Hours</span>
              MON - SUN: 7:00AM - 8:00PM
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-teal-800 mt-16 pt-8 text-center text-teal-400 text-xs">
        <p>Copyright © 2026 Celestial Dental Centre. All Rights Reserved. Designed by Hotlist Group.</p>
      </div>
    </footer>
  );
};

export default Footer;
