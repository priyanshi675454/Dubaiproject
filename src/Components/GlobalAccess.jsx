import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const GlobalAccess = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showRegistration, setShowRegistration] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    language: '',
    healthGoal: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { register, isLoading } = useAuth();

  const countries = [
    { code: 'US', name: 'United States', flag: '🇺🇸', lang: 'English', phoneCode: '+1' },
    { code: 'IN', name: 'India', flag: '🇮🇳', lang: 'हिंदी / English', phoneCode: '+91' },
    { code: 'CN', name: 'China', flag: '🇨🇳', lang: '中文', phoneCode: '+86' },
    { code: 'BR', name: 'Brazil', flag: '🇧🇷', lang: 'Português', phoneCode: '+55' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸', lang: 'Español', phoneCode: '+34' },
    { code: 'FR', name: 'France', flag: '🇫🇷', lang: 'Français', phoneCode: '+33' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪', lang: 'Deutsch', phoneCode: '+49' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵', lang: '日本語', phoneCode: '+81' },
    { code: 'KR', name: 'South Korea', flag: '🇰🇷', lang: '한국어', phoneCode: '+82' },
    { code: 'RU', name: 'Russia', flag: '🇷🇺', lang: 'Русский', phoneCode: '+7' },
    { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', lang: 'العربية', phoneCode: '+966' }
  ];

  const selectCountry = (country) => {
    setSelectedCountry(country);
    setTimeout(() => {
      setShowRegistration(true);
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const success = await register({
      ...formData,
      country: selectedCountry,
      phone: `${selectedCountry?.phoneCode}${formData.phone}`
    });

    if (success) {
      setShowRegistration(false);
      setShowSuccess(true);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Choose Your Country & Get Started
          </h2>
          <p className="text-xl text-white/90 max-w-4xl mx-auto">
            Select your country, choose your language, and register to start your health monitoring journey
          </p>
        </div>

        {!showSuccess && (
          <>
            {/* Country Selection */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-white/20">
              <h3 className="text-2xl font-bold text-center mb-8">🌍 Step 1: Select Your Country & Language</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                {countries.map((country) => (
                  <div
                    key={country.code}
                    onClick={() => selectCountry(country)}
                    className={`bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center cursor-pointer transition-all duration-300 border-2 hover:bg-white/20 hover:scale-105 ${
                      selectedCountry?.code === country.code 
                        ? 'border-green-400 bg-green-400/20 scale-105' 
                        : 'border-white/20'
                    }`}
                  >
                    <div className="text-3xl mb-2">{country.flag}</div>
                    <div className="font-semibold mb-1">{country.name}</div>
                    <div className="text-sm text-white/70">{country.lang}</div>
                  </div>
                ))}
              </div>

              {selectedCountry && (
                <div className="bg-green-400/20 border border-green-400/50 rounded-2xl p-6 text-center animate-fadeIn">
                  <h4 className="text-green-400 font-bold mb-2">✅ Selected Country & Language</h4>
                  <div className="text-lg font-semibold">
                    {selectedCountry.flag} {selectedCountry.name} - {selectedCountry.lang}
                  </div>
                </div>
              )}
            </div>

            {/* Registration Form */}
            {showRegistration && (
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 animate-fadeIn">
                <h3 className="text-2xl font-bold text-center mb-8">📝 Step 2: Create Your Account</h3>
                
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block font-semibold mb-2">👤 Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-semibold mb-2">📧 Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block font-semibold mb-2">📱 Contact Number *</label>
                    <div className="flex gap-3">
                      <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 backdrop-blur-sm">
                        <span className="font-semibold">
                          {selectedCountry?.flag} {selectedCountry?.phoneCode}
                        </span>
                      </div>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                        placeholder="1234567890"
                      />
                    </div>
                  </div>

                  {/* Language */}
                  <div>
                    <label className="block font-semibold mb-2">🌐 Preferred Language *</label>
                    <select
                      required
                      value={formData.language}
                      onChange={(e) => setFormData({...formData, language: e.target.value})}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                    >
                      <option value="">Select your preferred language</option>
                      <option value="en">🇺🇸 English</option>
                      <option value="es">🇪🇸 Español</option>
                      <option value="fr">🇫🇷 Français</option>
                      <option value="de">🇩🇪 Deutsch</option>
                      <option value="hi">🇮🇳 हिंदी</option>
                      <option value="zh">🇨🇳 中文</option>
                      <option value="ar">🇸🇦 العربية</option>
                      <option value="pt">🇧🇷 Português</option>
                      <option value="ru">🇷🇺 Русский</option>
                      <option value="ja">🇯🇵 日本語</option>
                      <option value="ko">🇰🇷 한국어</option>
                    </select>
                  </div>

                  {/* Health Goal */}
                  <div>
                    <label className="block font-semibold mb-2">🎯 Primary Health Goal</label>
                    <select
                      value={formData.healthGoal}
                      onChange={(e) => setFormData({...formData, healthGoal: e.target.value})}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                    >
                      <option value="">Select your main health goal</option>
                      <option value="general">🏥 General Health Monitoring</option>
                      <option value="fitness">💪 Fitness & Exercise Tracking</option>
                      <option value="mental">🧠 Mental Health & Mood</option>
                      <option value="chronic">❤️ Chronic Condition Management</option>
                      <option value="preventive">🛡️ Preventive Health Care</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-4 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                        Creating Account...
                      </div>
                    ) : (
                      '🚀 Create Account & Continue'
                    )}
                  </button>
                </form>
              </div>
            )}
          </>
        )}

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-400/20 border border-green-400/50 rounded-3xl p-12 text-center animate-fadeIn">
            <div className="text-6xl mb-6">🎉</div>
            <h3 className="text-3xl font-bold text-green-400 mb-4">Welcome to HealthMonitor Pro!</h3>
            <p className="text-xl mb-8">Your account has been created successfully. Choose your next step:</p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => alert('Redirecting to App Store...')}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                📱 Download Mobile App
              </button>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-8 py-4 bg-white/20 border-2 border-white/30 text-white rounded-full font-bold hover:bg-white/30 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                🌐 Explore Website Features
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GlobalAccess;