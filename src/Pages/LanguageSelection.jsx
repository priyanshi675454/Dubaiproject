import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Globe, ArrowRight, Heart, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../Contexts/LanguageContext';

const LanguageSelection = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const navigate = useNavigate();
  const { changeLanguage } = useLanguage();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', country: 'United States', nativeName: 'English' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪', country: 'Germany', nativeName: 'Deutsch' },
    { code: 'fr', name: 'Français', flag: '🇫🇷', country: 'France', nativeName: 'Français' },
    { code: 'es', name: 'Español', flag: '🇪🇸', country: 'Spain', nativeName: 'Español' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦', country: 'Saudi Arabia', nativeName: 'العربية' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳', country: 'India', nativeName: 'हिंदी' },
    { code: 'zh', name: '中文', flag: '🇨🇳', country: 'China', nativeName: '中文' },
    { code: 'pt', name: 'Português', flag: '🇧🇷', country: 'Brazil', nativeName: 'Português' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺', country: 'Russia', nativeName: 'Русский' },
    { code: 'ja', name: '日本語', flag: '🇯🇵', country: 'Japan', nativeName: '日本語' },
    { code: 'ko', name: '한국어', flag: '🇰🇷', country: 'South Korea', nativeName: '한국어' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹', country: 'Italy', nativeName: 'Italiano' }
  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    
    // Change language context
    changeLanguage(language.code, language);
    
    // Navigate to thank you page
    setTimeout(() => {
      navigate('/thank-you');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Back Button */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 z-10 flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-300 group bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
      >
        <ArrowLeft className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-300" />
        <span>Back to Sign In</span>
      </Link>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12 animate-fadeInUp">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-pink-500 to-blue-500 rounded-3xl mb-6 animate-bounce">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
              Choose Your Language
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              Select your preferred language for the best experience
            </p>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Globe className="w-6 h-6" />
              <span className="text-lg">Available in 12+ languages worldwide</span>
            </div>
          </div>

          {/* Language Selection */}
          {!selectedLanguage ? (
            <div className="animate-fadeInUp animation-delay-300">
              <h2 className="text-3xl font-bold text-white mb-8">
                🌍 Select Your Language
              </h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {languages.map((language, index) => (
                  <div
                    key={language.code}
                    onClick={() => handleLanguageSelect(language)}
                    className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-2xl group border border-white/20"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: 'fadeInUp 0.6s ease-out forwards'
                    }}
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {language.flag}
                    </div>
                    <div className="text-white font-semibold text-lg mb-1">
                      {language.nativeName}
                    </div>
                    <div className="text-white/70 text-sm">
                      {language.country}
                    </div>
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="w-5 h-5 text-white mx-auto" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-white/60">
                <p className="text-lg">Click on your preferred language to continue</p>
              </div>
            </div>
          ) : (
            // Selected Language Confirmation
            <div className="animate-fadeIn">
              <div className="bg-green-400/20 border border-green-400/50 rounded-3xl p-12 max-w-2xl mx-auto">
                <div className="text-6xl mb-6">✅</div>
                <h2 className="text-3xl font-bold text-green-400 mb-4">
                  Language Selected!
                </h2>
                <div className="text-2xl text-white mb-6">
                  {selectedLanguage.flag} {selectedLanguage.nativeName}
                </div>
                <p className="text-white/80 text-lg mb-8">
                  {selectedLanguage.country}
                </p>
                
                <div className="flex items-center justify-center space-x-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  <span className="text-white text-lg">Setting up your experience...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;