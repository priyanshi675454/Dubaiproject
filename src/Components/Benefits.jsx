import React from 'react';
import { Check, TrendingUp, Heart, Share2 } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Check,
      title: 'Affordable & Accessible',
      description: 'No expensive smartwatch required - works with any smartphone'
    },
    {
      icon: TrendingUp,
      title: 'Complete Health Picture',
      description: 'Tracks both physical vitals and mental well-being in one app'
    },
    {
      icon: Heart,
      title: 'Motivational Approach',
      description: 'Positive, supportive messages that encourage healthy habits'
    },
    {
      icon: Share2,
      title: 'Easy Sharing',
      description: 'Share detailed health reports with doctors or family members'
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
              Why Choose 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                HealthMonitor Pro?
              </span>
            </h2>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:translate-x-2 transition-all duration-300 group border border-gray-100"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: 'fadeInLeft 0.6s ease-out forwards'
                  }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="flex justify-center animate-float">
            <div className="relative">
              <div className="w-96 h-72 bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-500">
                {/* Chart placeholder */}
                <div className="w-full h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <div className="text-white font-semibold text-lg">
                    📈 Health Trends Chart
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-blue-600">92</div>
                    <div className="text-xs text-gray-600">Health Score</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl text-center">
                    <div className="text-2xl">😊</div>
                    <div className="text-xs text-gray-600">Mood</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-green-600">10K</div>
                    <div className="text-xs text-gray-600">Steps</div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-green-400 to-teal-500 rounded-full animate-bounce animation-delay-1000"></div>
              <div className="absolute top-1/2 -right-6 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-bounce animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;