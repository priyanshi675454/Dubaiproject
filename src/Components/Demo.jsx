import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowLeft, Home } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Demo = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/home"
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-300 group bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
          >
            <Home className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-300" />
            <span>{t('backToHome')}</span>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('demoTitle')}
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {t('demoSubtitle')}
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative aspect-video bg-black/20 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm border border-white/20">
            {/* YouTube Video */}
            <iframe
              src="https://www.youtube.com/embed/gzA9oIukG3o?si=FfM9aaBXlAyHP1WX&autoplay=0&controls=1&rel=0"
              title="Smart Health Monitor Demo Video"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />

            {/* Play button overlay (for styling) */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer group pointer-events-none">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </div>

          {/* Floating elements */}
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce opacity-80"></div>
          <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full animate-bounce animation-delay-1000 opacity-80"></div>
          <div className="absolute -bottom-4 left-10 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-bounce animation-delay-2000 opacity-80"></div>
        </div>

        {/* Features highlight */}
        <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Easy Setup</h3>
            <p className="text-white/80 text-sm">Get started in minutes with our intuitive interface</p>
          </div>

          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Powered</h3>
            <p className="text-white/80 text-sm">Advanced algorithms for accurate health insights</p>
          </div>

          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Rich Reports</h3>
            <p className="text-white/80 text-sm">Comprehensive health reports and analytics</p>
          </div>
        </div>

        {/* Back to Website Button */}
        <div className="text-center mt-12">
          <Link
            to="/home"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            {t('backToHome')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Demo;