import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'HealthMonitor Pro',
      content: 'Your complete health monitoring solution. Track, analyze, and improve your well-being with cutting-edge technology.',
      socials: ['📧', '🐦', '💼', '📱']
    },
    {
      title: 'Features',
      links: [
        { text: 'Health Monitoring', href: '#features' },
        { text: 'AI Mood Detection', href: '#features' },
        { text: 'Vital Tracking', href: '#features' },
        { text: 'Health Reports', href: '#features' },
        { text: 'Emergency SOS', href: '#features' }
      ]
    },
    {
      title: 'Support',
      links: [
        { text: 'How It Works', href: '#how-it-works' },
        { text: 'Watch Demo', href: '#demo' },
        { text: 'Meet the Team', href: '#team' },
        { text: 'Contact Us', href: '#contact' },
        { text: 'FAQ', href: '#' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { text: 'Privacy Policy', href: '#' },
        { text: 'Terms of Service', href: '#' },
        { text: 'Data Protection', href: '#' },
        { text: 'Cookie Policy', href: '#' },
        { text: 'Medical Disclaimer', href: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-xl font-bold mb-6 text-cyan-400">
                {section.title}
              </h3>
              
              {section.content && (
                <div>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {section.content}
                  </p>
                  {section.socials && (
                    <div className="flex space-x-4">
                      {section.socials.map((emoji, i) => (
                        <button
                          key={i}
                          className="text-2xl hover:scale-110 transition-transform duration-300"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {section.links && (
                <div className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <a
                      key={linkIndex}
                      href={link.href}
                      className="block text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform"
                    >
                      {link.text}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Heart className="w-5 h-5 text-red-500 mr-2" />
            <span className="text-gray-300">
              © 2024 HealthMonitor Pro. All rights reserved.
            </span>
          </div>
          <p className="text-gray-400">
            Developed by Priyanshi Gajjar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

  