import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Play, Download } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800 text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 animate-slideInLeft">
                {t('heroTitle').split(' ').slice(0, 2).join(' ')}
                <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent block">
                  {t('heroTitle').split(' ').slice(2).join(' ')}
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl mb-8 opacity-90 animate-slideInLeft animation-delay-300">
                {t('heroSubtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slideInLeft animation-delay-600">
                <a
                  href="https://apps.apple.com/app/health-monitor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group"
                >
                  <Download className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  {t('downloadFreeApp')}
                </a>
                
                <Link
                  to="/demo"
                  className="inline-flex items-center px-8 py-4 bg-white/20 border-2 border-white/30 rounded-full font-bold text-lg hover:bg-white/30 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group backdrop-blur-sm"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  {t('watchDemo')}
                </Link>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="flex justify-center animate-slideInRight">
              <div className="relative">
                <div className="w-80 h-[600px] bg-gradient-to-b from-gray-200 to-gray-300 rounded-[3rem] p-4 shadow-2xl transform hover:scale-105 transition-transform duration-500 animate-float">
                  <div className="w-full h-full bg-gradient-to-b from-gray-800 to-gray-900 rounded-[2.5rem] flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Health Icon */}
                    <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-8 animate-pulse">
                      <Heart className="w-10 h-10 text-white" />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 w-4/5">
                      <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/20">
                        <div className="text-2xl font-bold text-cyan-400">85</div>
                        <div className="text-sm text-white/80">Health Score</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/20">
                        <div className="text-2xl font-bold text-red-400">72</div>
                        <div className="text-sm text-white/80">BPM</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/20">
                        <div className="text-2xl">😊</div>
                        <div className="text-sm text-white/80">Happy</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/20">
                        <div className="text-2xl font-bold text-green-400">8.2k</div>
                        <div className="text-sm text-white/80">Steps</div>
                      </div>
                    </div>

                    {/* Floating particles */}
                    <div className="absolute top-10 left-10 w-2 h-2 bg-white/30 rounded-full animate-ping"></div>
                    <div className="absolute top-20 right-10 w-3 h-3 bg-cyan-400/50 rounded-full animate-ping animation-delay-1000"></div>
                    <div className="absolute bottom-20 left-8 w-2 h-2 bg-pink-400/50 rounded-full animate-ping animation-delay-2000"></div>
                  </div>
                </div>

                {/* Floating elements around phone */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-gradient-to-r from-green-400 to-teal-500 rounded-full animate-bounce animation-delay-1000"></div>
                <div className="absolute top-1/2 -right-6 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-bounce animation-delay-2000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;