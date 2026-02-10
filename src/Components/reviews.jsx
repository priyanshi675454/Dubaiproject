import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Heart, Smartphone } from 'lucide-react';

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York, USA',
      rating: 5,
      date: '2 days ago',
      avatar: '👩‍💼',
      review: 'This app has completely transformed how I monitor my health! The heart rate tracking is incredibly accurate, and I love how it tracks my mood and sleep patterns. The PDF reports are so detailed - I shared them with my doctor and she was impressed!',
      helpful: 234,
      verified: true,
      healthImprovement: 'Lost 15 lbs, better sleep quality'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      location: 'California, USA',
      rating: 5,
      date: '1 week ago',
      avatar: '👨‍⚕️',
      review: 'As a healthcare professional, I\'m impressed by the accuracy and comprehensiveness of this health monitoring system. The AI insights are remarkably accurate, and the device connectivity works flawlessly with various health monitors.',
      helpful: 189,
      verified: true,
      healthImprovement: 'Professional medical validation'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      location: 'Madrid, Spain',
      rating: 5,
      date: '3 days ago',
      avatar: '👩‍🎓',
      review: 'Me encanta esta aplicación! The multilingual support is perfect, and tracking my water intake and emotions has helped me understand my health patterns better. The emergency SOS feature gives me peace of mind.',
      helpful: 156,
      verified: true,
      healthImprovement: 'Better hydration, reduced stress'
    },
    {
      id: 4,
      name: 'Ahmed Al-Rashid',
      location: 'Dubai, UAE',
      rating: 5,
      date: '5 days ago',
      avatar: '👨‍💻',
      review: 'التطبيق رائع جداً! The Arabic support is excellent, and I love how it works without needing expensive smartwatches. The blood pressure monitoring using just my phone camera is amazing technology!',
      helpful: 203,
      verified: true,
      healthImprovement: 'Better blood pressure control'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      location: 'London, UK',
      rating: 5,
      date: '1 day ago',
      avatar: '👩‍🏫',
      review: 'The sleep tracking and mood analysis features are game-changers! I\'ve been using this for 3 months and can see clear improvements in my mental health. The charts in the PDF reports are so professional.',
      helpful: 178,
      verified: true,
      healthImprovement: 'Improved mental health, better sleep'
    },
    {
      id: 6,
      name: 'Hans Mueller',
      location: 'Berlin, Germany',
      rating: 5,
      date: '4 days ago',
      avatar: '👨‍🔬',
      review: 'Fantastische App! The German translation is perfect, and the scientific accuracy of health measurements is impressive. I\'ve connected my smart scale and blood pressure monitor - everything syncs perfectly.',
      helpful: 145,
      verified: true,
      healthImprovement: 'Weight management, heart health'
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Join 500K+ users who have transformed their health with our comprehensive monitoring system
          </p>
          
          {/* Overall Rating */}
          <div className="flex items-center justify-center space-x-8 mb-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                {renderStars(5)}
              </div>
              <div className="text-3xl font-bold text-gray-900">4.8</div>
              <div className="text-gray-600">Overall Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">25K+</div>
              <div className="text-gray-600">Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">500K+</div>
              <div className="text-gray-600">Downloads</div>
            </div>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="flex items-start space-x-6">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {reviews[currentReview].avatar}
                </div>
              </div>

              {/* Review Content */}
              <div className="flex-1">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 flex items-center">
                      {reviews[currentReview].name}
                      {reviews[currentReview].verified && (
                        <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">✓ Verified</span>
                      )}
                    </h3>
                    <p className="text-gray-600">{reviews[currentReview].location}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center mb-1">
                      {renderStars(reviews[currentReview].rating)}
                    </div>
                    <p className="text-sm text-gray-500">{reviews[currentReview].date}</p>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  "{reviews[currentReview].review}"
                </p>

                {/* Health Improvement */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                  <div className="flex items-center">
                    <Heart className="w-5 h-5 text-green-600 mr-2" />
                    <span className="text-green-800 font-semibold">Health Improvement: </span>
                    <span className="text-green-700">{reviews[currentReview].healthImprovement}</span>
                  </div>
                </div>

                {/* Helpful */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">
                      <span className="text-sm">👍 Helpful ({reviews[currentReview].helpful})</span>
                    </button>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Smartphone className="w-4 h-4" />
                    <span className="text-sm">Mobile App Review</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevReview}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
          </button>

          <button
            onClick={nextReview}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-300 group"
          >
            <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
          </button>
        </div>

        {/* Review Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentReview(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentReview === index 
                  ? 'bg-blue-600 w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Review Summary */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl mb-4">⭐</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Excellent Rating</h3>
            <p className="text-gray-600">4.8/5 stars from 25,000+ verified users worldwide</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl mb-4">🏥</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Doctor Approved</h3>
            <p className="text-gray-600">Recommended by healthcare professionals globally</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl mb-4">🌍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Global Community</h3>
            <p className="text-gray-600">Users from 50+ countries improving their health daily</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;