import React from 'react';
import { Download, Play, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      icon: Download,
      title: 'Download & Setup',
      description: 'Install the app on your smartphone and complete the quick setup process. No additional devices needed!',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      number: '2',
      icon: Play,
      title: 'Start Monitoring',
      description: 'Let the app track your vitals, mood, and activity using your phone\'s sensors and camera technology.',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      number: '3',
      icon: TrendingUp,
      title: 'Get Insights',
      description: 'View your health trends, receive personalized recommendations, and download detailed reports to share.',
      gradient: 'from-green-500 to-teal-600'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with health monitoring in just three simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 transform -translate-y-1/2 opacity-20"></div>

          <div className="grid lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center relative group"
                style={{
                  animationDelay: `${index * 200}ms`,
                  animation: 'fadeInUp 0.6s ease-out forwards'
                }}
              >
                {/* Step number circle */}
                <div className={`relative z-10 w-20 h-20 bg-gradient-to-r ${step.gradient} rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {step.description}
                </p>

                {/* Connection line for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden w-1 h-12 bg-gradient-to-b from-gray-300 to-transparent mx-auto mt-8"></div>
                )}

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 transform scale-110"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            Start Your Health Journey
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;