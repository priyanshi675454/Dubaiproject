import React from 'react';
import { Phone, Twitter, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">
          Contact & Developer Info
        </h2>
        
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-center space-x-3 p-6 bg-white rounded-2xl shadow-lg">
            <Phone className="w-6 h-6 text-blue-600" />
            <span className="text-lg font-semibold text-gray-900">Phone:</span>
            <a href="tel:+918200272432" className="text-lg text-blue-600 hover:text-blue-800 transition-colors duration-300">
              +91 8200272432
            </a>
          </div>

          <div className="flex items-center justify-center space-x-3 p-6 bg-white rounded-2xl shadow-lg">
            <Twitter className="w-6 h-6 text-sky-500" />
            <span className="text-lg font-semibold text-gray-900">Twitter:</span>
            <a 
              href="https://twitter.com/Gajjarg78579" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg text-sky-500 hover:text-sky-700 transition-colors duration-300"
            >
              @Gajjarg78579
            </a>
          </div>

          <div className="flex items-center justify-center space-x-3 p-6 bg-white rounded-2xl shadow-lg">
            <Linkedin className="w-6 h-6 text-blue-700" />
            <span className="text-lg font-semibold text-gray-900">LinkedIn:</span>
            <a 
              href="https://www.linkedin.com/in/priyanshi-gajjar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg text-blue-700 hover:text-blue-900 transition-colors duration-300"
            >
              Priyanshi Gajjar
            </a>
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl text-white">
            <p className="text-2xl font-bold">Created by Priyanshi Gajjar</p>
            <p className="text-lg opacity-90 mt-2">Passionate developer creating innovative healthcare solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;