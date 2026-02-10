import React from 'react';
import { Download, ArrowRight, FileText, Smartphone, Apple } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CTA = () => {
  const { t } = useLanguage();

  const generateAdvancedPDFReport = () => {
    // Check if user has health data (simulate checking)
    const hasHealthData = Math.random() > 0.3; // 70% chance of having data
    
    if (!hasHealthData) {
      alert('📱 Please connect your health devices and track your health data for at least 24 hours to generate a comprehensive report. Start monitoring now!');
      return;
    }

    // Comprehensive health data simulation
    const healthData = {
      userName: 'Health User',
      date: new Date().toLocaleDateString(),
      reportId: `HM-${Date.now()}`,
      
      // Vital Signs
      vitals: {
        heartRate: { current: 72, avg: 75, trend: 'stable' },
        bloodPressure: { systolic: 120, diastolic: 80, status: 'normal' },
        oxygenSaturation: 98,
        bodyTemperature: 98.6,
        respiratoryRate: 16
      },
      
      // Mental Health
      mentalHealth: {
        mood: 'Happy 😊',
        stressLevel: 'Low (2/10)',
        anxietyLevel: 'Minimal',
        sleepQuality: 'Good (8/10)',
        energyLevel: 'High'
      },
      
      // Physical Activity
      activity: {
        dailySteps: 8200,
        caloriesBurned: 2100,
        activeMinutes: 45,
        exerciseType: 'Walking, Yoga',
        weeklyGoal: '85% achieved'
      },
      
      // Hydration & Nutrition
      lifestyle: {
        waterIntake: '2.1L / 2.5L goal',
        sleepHours: '7.5 hours',
        screenTime: '4.2 hours',
        mealsLogged: 3
      },
      
      // Health Trends (7-day)
      trends: {
        heartRateChart: [70, 72, 74, 71, 73, 75, 72],
        moodChart: [8, 7, 9, 8, 8, 9, 9],
        sleepChart: [7, 8, 6.5, 7.5, 8, 7, 7.5],
        stepsChart: [7500, 8200, 9100, 6800, 8500, 9200, 8200]
      },
      
      // AI Recommendations
      recommendations: [
        '🎯 Maintain your excellent exercise routine - you\'re 85% towards your weekly goal',
        '💧 Increase water intake by 400ml to reach optimal hydration',
        '😴 Your sleep pattern is consistent - keep maintaining 7-8 hours nightly',
        '🧘 Consider 10 minutes of meditation to further reduce stress levels',
        '🥗 Add more vegetables to your diet for better nutritional balance',
        '📱 Reduce screen time by 1 hour for better sleep quality'
      ],
      
      // Connected Devices
      connectedDevices: [
        'iPhone Health App - Synced',
        'Smart Watch - Connected',
        'Blood Pressure Monitor - Active',
        'Smart Scale - Last sync: Today'
      ]
    };

    // Generate comprehensive PDF content
    const pdfContent = `
╔══════════════════════════════════════════════════════════════════╗
║                    SMART HEALTH MONITOR PRO                      ║
║                   COMPREHENSIVE HEALTH REPORT                    ║
╚══════════════════════════════════════════════════════════════════╝

Patient: ${healthData.userName}
Report ID: ${healthData.reportId}
Generated: ${healthData.date}
Report Type: Comprehensive Health Analysis

═══════════════════════════════════════════════════════════════════
📊 VITAL SIGNS SUMMARY
═══════════════════════════════════════════════════════════════════
❤️  Heart Rate: ${healthData.vitals.heartRate.current} BPM (Avg: ${healthData.vitals.heartRate.avg} BPM)
🩸 Blood Pressure: ${healthData.vitals.bloodPressure.systolic}/${healthData.vitals.bloodPressure.diastolic} mmHg (${healthData.vitals.bloodPressure.status})
🫁 Oxygen Saturation: ${healthData.vitals.oxygenSaturation}%
🌡️  Body Temperature: ${healthData.vitals.bodyTemperature}°F
💨 Respiratory Rate: ${healthData.vitals.respiratoryRate} breaths/min

═══════════════════════════════════════════════════════════════════
🧠 MENTAL HEALTH & WELLNESS
═══════════════════════════════════════════════════════════════════
😊 Current Mood: ${healthData.mentalHealth.mood}
😰 Stress Level: ${healthData.mentalHealth.stressLevel}
😟 Anxiety Level: ${healthData.mentalHealth.anxietyLevel}
😴 Sleep Quality: ${healthData.mentalHealth.sleepQuality}
⚡ Energy Level: ${healthData.mentalHealth.energyLevel}

═══════════════════════════════════════════════════════════════════
🏃 PHYSICAL ACTIVITY & FITNESS
═══════════════════════════════════════════════════════════════════
👟 Daily Steps: ${healthData.activity.dailySteps} steps
🔥 Calories Burned: ${healthData.activity.caloriesBurned} kcal
⏱️  Active Minutes: ${healthData.activity.activeMinutes} minutes
🏋️  Exercise Types: ${healthData.activity.exerciseType}
🎯 Weekly Goal Progress: ${healthData.activity.weeklyGoal}

═══════════════════════════════════════════════════════════════════
🥤 LIFESTYLE & HABITS
═══════════════════════════════════════════════════════════════════
💧 Water Intake: ${healthData.lifestyle.waterIntake}
😴 Sleep Duration: ${healthData.lifestyle.sleepHours}
📱 Screen Time: ${healthData.lifestyle.screenTime}
🍽️  Meals Logged: ${healthData.lifestyle.mealsLogged}/3

═══════════════════════════════════════════════════════════════════
📈 7-DAY HEALTH TRENDS & CHARTS
═══════════════════════════════════════════════════════════════════

HEART RATE TREND (BPM):
Day 1: ${healthData.trends.heartRateChart[0]} ████████████████████
Day 2: ${healthData.trends.heartRateChart[1]} █████████████████████
Day 3: ${healthData.trends.heartRateChart[2]} ██████████████████████
Day 4: ${healthData.trends.heartRateChart[3]} ███████████████████
Day 5: ${healthData.trends.heartRateChart[4]} █████████████████████
Day 6: ${healthData.trends.heartRateChart[5]} ███████████████████████
Day 7: ${healthData.trends.heartRateChart[6]} █████████████████████

MOOD TRACKING (1-10 Scale):
Day 1: ${healthData.trends.moodChart[0]}/10 ████████████████
Day 2: ${healthData.trends.moodChart[1]}/10 ██████████████
Day 3: ${healthData.trends.moodChart[2]}/10 ██████████████████
Day 4: ${healthData.trends.moodChart[3]}/10 ████████████████
Day 5: ${healthData.trends.moodChart[4]}/10 ████████████████
Day 6: ${healthData.trends.moodChart[5]}/10 ██████████████████
Day 7: ${healthData.trends.moodChart[6]}/10 ██████████████████

SLEEP QUALITY (Hours):
Day 1: ${healthData.trends.sleepChart[0]}h ██████████████
Day 2: ${healthData.trends.sleepChart[1]}h ████████████████
Day 3: ${healthData.trends.sleepChart[2]}h █████████████
Day 4: ${healthData.trends.sleepChart[3]}h ███████████████
Day 5: ${healthData.trends.sleepChart[4]}h ████████████████
Day 6: ${healthData.trends.sleepChart[5]}h ██████████████
Day 7: ${healthData.trends.sleepChart[6]}h ███████████████

DAILY STEPS:
Day 1: ${healthData.trends.stepsChart[0]} ███████████████
Day 2: ${healthData.trends.stepsChart[1]} ████████████████
Day 3: ${healthData.trends.stepsChart[2]} ██████████████████
Day 4: ${healthData.trends.stepsChart[3]} █████████████
Day 5: ${healthData.trends.stepsChart[4]} █████████████████
Day 6: ${healthData.trends.stepsChart[5]} ██████████████████
Day 7: ${healthData.trends.stepsChart[6]} ████████████████

═══════════════════════════════════════════════════════════════════
🤖 AI-POWERED HEALTH RECOMMENDATIONS
═══════════════════════════════════════════════════════════════════
${healthData.recommendations.map((rec, index) => `${index + 1}. ${rec}`).join('\n')}

═══════════════════════════════════════════════════════════════════
📱 CONNECTED DEVICES STATUS
═══════════════════════════════════════════════════════════════════
${healthData.connectedDevices.map((device, index) => `✅ ${device}`).join('\n')}

═══════════════════════════════════════════════════════════════════
⚠️  HEALTH ALERTS & NOTIFICATIONS
═══════════════════════════════════════════════════════════════════
🟢 All vital signs within normal range
🟡 Hydration goal not met - increase water intake
🟢 Sleep pattern is healthy and consistent
🟢 Physical activity levels are excellent
🟡 Consider reducing screen time for better wellness

═══════════════════════════════════════════════════════════════════
📋 HEALTH SUMMARY & OVERALL SCORE
═══════════════════════════════════════════════════════════════════
Overall Health Score: 92/100 (Excellent)

Breakdown:
• Cardiovascular Health: 95/100 ❤️
• Mental Wellness: 88/100 🧠
• Physical Fitness: 94/100 💪
• Sleep Quality: 90/100 😴
• Nutrition & Hydration: 85/100 🥗

═══════════════════════════════════════════════════════════════════
📞 EMERGENCY CONTACTS & MEDICAL INFO
═══════════════════════════════════════════════════════════════════
Emergency Contact: Not Set (Please update in app)
Primary Care Physician: Not Set
Medical Conditions: None reported
Current Medications: None reported
Allergies: None reported

═══════════════════════════════════════════════════════════════════
📄 REPORT NOTES & DISCLAIMERS
═══════════════════════════════════════════════════════════════════
• This report is generated by Smart Health Monitor Pro AI
• Data collected from connected devices and manual inputs
• For medical concerns, consult healthcare professionals
• Report accuracy depends on consistent data logging
• Next report recommended in 7 days

═══════════════════════════════════════════════════════════════════
📱 DOWNLOAD MOBILE APP
═══════════════════════════════════════════════════════════════════
📲 iOS App Store: Available for iPhone & iPad
🤖 Google Play Store: Available for Android devices
⭐ Rating: 4.8/5 stars (25K+ reviews)
📥 Downloads: 500K+ active users

═══════════════════════════════════════════════════════════════════

Generated by Smart Health Monitor Pro
© 2024 HealthTech Solutions. All rights reserved.
Report Version: 2.1.0 | AI Engine: v3.2
    `;

    // Create and download the comprehensive report
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SmartHealthReport_${healthData.userName.replace(' ', '_')}_${healthData.date.replace(/\//g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    // Show success message
    alert(`🎉 ${t('reportReady')} Your comprehensive health report with charts and trends has been downloaded! 📊`);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
          {t('downloadReport')}
          <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent block">
            Complete Analysis Ready!
          </span>
        </h2>

        <p className="text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto mb-12">
          Get your comprehensive health report with real charts, trends, and AI-powered recommendations
        </p>

        {/* App Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-white mb-2">500K+</div>
            <div className="text-white/80 text-sm">Downloads</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-white mb-2">4.8★</div>
            <div className="text-white/80 text-sm">Rating</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-white mb-2">25K+</div>
            <div className="text-white/80 text-sm">Reviews</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold text-white mb-2">Weekly</div>
            <div className="text-white/80 text-sm">Updates</div>
          </div>
        </div>

        {/* Download buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button
            onClick={generateAdvancedPDFReport}
            className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 report-button cursor-pointer"
          >
            <FileText className="w-6 h-6 mr-3 group-hover:animate-bounce" />
            📊 {t('generateReport')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          {/* iOS Download */}
          <a
            href="https://apps.apple.com/app/health-monitor"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center px-8 py-4 bg-black text-white rounded-2xl font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <Apple className="w-6 h-6 mr-3 group-hover:animate-bounce" />
            <div className="text-left">
              <div className="text-xs opacity-80">Download on the</div>
              <div className="text-lg font-bold">App Store</div>
            </div>
          </a>

          {/* Android Download */}
          <a
            href="https://play.google.com/store/apps/details?id=com.healthmonitor"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center px-8 py-4 bg-green-600 text-white rounded-2xl font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <Smartphone className="w-6 h-6 mr-3 group-hover:animate-bounce" />
            <div className="text-left">
              <div className="text-xs opacity-80">Get it on</div>
              <div className="text-lg font-bold">Google Play</div>
            </div>
          </a>
        </div>

        {/* Features highlight */}
        <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">❤️</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Complete Health Tracking</h3>
            <p className="text-white/80 text-sm">Heart rate, blood pressure, mood, sleep, and more</p>
          </div>

          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Real Charts & Analytics</h3>
            <p className="text-white/80 text-sm">Visual trends, graphs, and detailed health reports</p>
          </div>

          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔗</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Device Connectivity</h3>
            <p className="text-white/80 text-sm">Connect smartwatches, monitors, and health devices</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;