import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, CheckCircle, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../Contexts/LanguageContext';

const ThankYouPage = () => {
  const navigate = useNavigate();
  const { t, selectedCountry } = useLanguage();

  useEffect(() => {
    // Auto redirect to home page after 5 seconds
    const timer = setTimeout(() => {
      navigate('/home');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-blue-600 to-purple-800 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Back Button */}
      <Link 
        to="/language-selection" 
        className="absolute top-8 left-8 z-10 flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-300 group bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
      >
        <ArrowLeft className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-300" />
        <span>Back to Language</span>
      </Link>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Success Animation */}
          <div className="mb-8 animate-fadeInUp">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mb-6 animate-bounce shadow-2xl">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* Thank You Message */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 animate-fadeInUp animation-delay-300">
            <div className="text-6xl mb-6">🎉</div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {t('thankYouTitle')}
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">
              {t('thankYouMessage')}
            </p>

            {/* Selected Language Display */}
            {selectedCountry && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
                <div className="flex items-center justify-center space-x-4">
                  <span className="text-4xl">{selectedCountry.flag}</span>
                  <div className="text-left">
                    <div className="text-xl font-semibold text-white">{selectedCountry.nativeName}</div>
                    <div className="text-white/70">{selectedCountry.country}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Loading Message */}
            <div className="flex items-center justify-center space-x-3 text-white/80 mb-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              <span className="text-lg">{t('redirectingMessage')}</span>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full animate-pulse" style={{
                  animation: 'progressBar 5s ease-in-out forwards'
                }}></div>
              </div>
            </div>

            {/* Skip Button */}
            <button
              onClick={() => navigate('/home')}
              className="inline-flex items-center px-6 py-3 bg-white/20 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/30 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Skip & Continue to Website
            </button>
          </div>

          {/* Features Preview */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 animate-fadeInUp animation-delay-600">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl mb-3">❤️</div>
              <h3 className="text-lg font-semibold text-white mb-2">Health Monitoring</h3>
              <p className="text-white/70 text-sm">Complete health tracking system</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-lg font-semibold text-white mb-2">Smart Reports</h3>
              <p className="text-white/70 text-sm">AI-powered health insights</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🌍</div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Access</h3>
              <p className="text-white/70 text-sm">Available in your language</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ThankYouPage;