import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Smartphone, Watch } from 'lucide-react';

const ConnectedDevices = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const devices = [
    {
      id: 1,
      title: 'Heart Rate Monitor',
      image: 'https://images.pexels.com/photos/3259625/pexels-photo-3259625.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Professional-grade heart rate monitoring with real-time data',
      icon: Heart
    },
    {
      id: 2,
      title: 'Smart Health Tracker',
      image: 'https://cdnph.upi.com/svc/sv/i/7641709058309/2024/1/17090588378497/Samsung-unveils-Galaxy-Ring-health-tracker.jpg',
      description: 'Comprehensive health tracking with advanced sensors',
      icon: Smartphone
    },
    {
      id: 3,
      title: 'Wearable Device',
      image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Sleek wearable technology for continuous monitoring',
      icon: Watch
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % devices.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + devices.length) % devices.length);
  };

  React.useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="connected-devices" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Connected Devices & Visuals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Preview the types of health devices supported by our platform
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-blue-50 to-purple-50">
            {/* Slides */}
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {devices.map((device, index) => (
                <div key={device.id} className="w-full flex-shrink-0">
                  <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12 items-center">
                    {/* Image */}
                    <div className="relative group">
                      <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                        <img
                          src={device.image}
                          alt={device.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      {/* Floating icon */}
                      <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                        <device.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center lg:text-left">
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">
                        {device.title}
                      </h3>
                      <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        {device.description}
                      </p>
                      
                      {/* Features */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-center lg:justify-start space-x-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-700">Real-time monitoring</span>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-700">Cloud synchronization</span>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-700">Mobile app integration</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-300 group"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-300 group"
            >
              <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {devices.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectedDevices;