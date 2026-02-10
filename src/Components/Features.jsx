import React from 'react';
import { Smartphone, Smile, Activity, FileText, MessageCircle, AlertTriangle, Heart, Droplets, Moon, Brain, Zap, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Features = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Heart,
      title: 'Heart Rate & Blood Pressure',
      description: 'Monitor cardiovascular health with real-time heart rate tracking and blood pressure measurements using camera-based detection.',
      gradient: 'from-red-500 to-pink-600'
    },
    {
      icon: Smile,
      title: 'Emotion & Mood Tracking',
      description: 'AI-powered facial expression analysis detects happiness, stress, anxiety, sadness, and emotional patterns throughout the day.',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Moon,
      title: 'Sleep Quality Analysis',
      description: 'Track sleep patterns, duration, quality, and receive personalized recommendations for better rest and recovery.',
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      icon: Droplets,
      title: 'Hydration & Water Tracking',
      description: 'Monitor daily water intake, set hydration goals, and receive smart reminders to stay properly hydrated.',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Activity,
      title: 'Comprehensive Vital Signs',
      description: 'Track oxygen saturation, body temperature, respiratory rate, and other vital signs using smartphone sensors.',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      icon: Brain,
      title: 'Mental Health Insights',
      description: 'Monitor stress levels, anxiety patterns, cognitive wellness, and receive mindfulness recommendations.',
      gradient: 'from-purple-500 to-violet-600'
    },
    {
      icon: Zap,
      title: 'Energy & Fitness Tracking',
      description: 'Track daily steps, calories burned, exercise routines, and energy levels with detailed activity analysis.',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      icon: FileText,
      title: 'Advanced Health Reports',
      description: 'Generate comprehensive PDF reports with real charts, trends, AI insights, and shareable health summaries.',
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      icon: Smartphone,
      title: 'Device Connectivity',
      description: 'Connect smartwatches, blood pressure monitors, smart scales, and other health devices for complete tracking.',
      gradient: 'from-gray-500 to-gray-700'
    },
    {
      icon: MessageCircle,
      title: 'AI Health Assistant',
      description: 'Get personalized health recommendations, motivational messages, and intelligent insights based on your data.',
      gradient: 'from-teal-500 to-cyan-600'
    },
    {
      icon: AlertTriangle,
      title: 'Emergency SOS & Alerts',
      description: 'Automatic emergency detection for abnormal vitals, falls, or health emergencies with location sharing.',
      gradient: 'from-red-500 to-orange-600'
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Your health data is encrypted, stored securely, and never shared without your explicit permission.',
      gradient: 'from-green-600 to-teal-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t('featuresTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            {t('featuresSubtitle')}
          </p>
          
          {/* Health Categories */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <span className="px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold">❤️ Cardiovascular</span>
            <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">😊 Emotional</span>
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">💧 Hydration</span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">😴 Sleep</span>
            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">🏃 Fitness</span>
            <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">🧠 Mental Health</span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group border border-gray-100"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover indicator */}
              <div className={`w-0 h-1 bg-gradient-to-r ${feature.gradient} mt-6 group-hover:w-full transition-all duration-500`}></div>
            </div>
          ))}
        </div>

        {/* Health Monitoring Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Comprehensive Health Tracking</h3>
            <p className="text-xl opacity-90">Monitor all aspects of your health in one place</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-lg opacity-90">Health Metrics</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">AI</div>
              <div className="text-lg opacity-90">Powered Insights</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">PDF</div>
              <div className="text-lg opacity-90">Reports & Charts</div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="https://apps.apple.com/app/health-monitor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            🏥 {t('startHealthMonitoring')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;