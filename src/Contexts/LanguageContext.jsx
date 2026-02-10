import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Complete translations for all languages
const translations = {
  en: {
    // Thank You Page
    thankYouTitle: 'Thank You for Joining!',
    thankYouMessage: 'Welcome to Smart Health Monitor Pro! Get ready to transform your health journey with our comprehensive monitoring system.',
    redirectingMessage: 'Redirecting to your personalized health dashboard...',
    
    // Navigation
    features: 'Features',
    connectedDevices: 'Connected Devices',
    howItWorks: 'How It Works',
    team: 'Team',
    benefits: 'Benefits',
    contact: 'Contact',
    getStarted: 'Get Started',
    home: 'Home',
    backToHome: 'Back to Home',
    
    // Hero Section
    heroTitle: 'Your Complete Health Monitoring Solution',
    heroSubtitle: 'Track, analyze, and improve your physical and mental well-being with our all-in-one smart health system. No smartwatch required - just your smartphone!',
    downloadFreeApp: 'Download Free App',
    watchDemo: 'Watch Demo',
    
    // Features
    featuresTitle: 'Complete Health Monitoring System',
    featuresSubtitle: 'Monitor every aspect of your health - from heart rate and blood pressure to emotions, sleep, hydration, and mental wellness. All in one intelligent app.',
    startHealthMonitoring: 'Start Complete Health Monitoring',
    
    // Demo
    demoTitle: 'Watch Smart Health Monitor in Action',
    demoSubtitle: 'See how our app simplifies health monitoring and transforms your wellness journey',
    
    // CTA
    downloadReport: 'Download Your Health Report',
    generateReport: 'Generate Advanced Health Report',
    reportReady: 'Your comprehensive health report is ready!',
    
    // Common
    back: 'Back',
    continue: 'Continue',
    welcome: 'Welcome'
  },
  
  de: {
    // Thank You Page
    thankYouTitle: 'Vielen Dank fürs Mitmachen!',
    thankYouMessage: 'Willkommen bei Smart Health Monitor Pro! Machen Sie sich bereit, Ihre Gesundheitsreise mit unserem umfassenden Überwachungssystem zu transformieren.',
    redirectingMessage: 'Weiterleitung zu Ihrem personalisierten Gesundheits-Dashboard...',
    
    // Navigation
    features: 'Funktionen',
    connectedDevices: 'Verbundene Geräte',
    howItWorks: 'Wie es funktioniert',
    team: 'Team',
    benefits: 'Vorteile',
    contact: 'Kontakt',
    getStarted: 'Loslegen',
    home: 'Startseite',
    backToHome: 'Zurück zur Startseite',
    
    // Hero Section
    heroTitle: 'Ihre komplette Gesundheitsüberwachungslösung',
    heroSubtitle: 'Verfolgen, analysieren und verbessern Sie Ihr körperliches und geistiges Wohlbefinden mit unserem All-in-One-Smart-Health-System. Keine Smartwatch erforderlich - nur Ihr Smartphone!',
    downloadFreeApp: 'Kostenlose App herunterladen',
    watchDemo: 'Demo ansehen',
    
    // Features
    featuresTitle: 'Komplettes Gesundheitsüberwachungssystem',
    featuresSubtitle: 'Überwachen Sie jeden Aspekt Ihrer Gesundheit - von Herzfrequenz und Blutdruck bis hin zu Emotionen, Schlaf, Hydratation und geistigem Wohlbefinden. Alles in einer intelligenten App.',
    startHealthMonitoring: 'Komplette Gesundheitsüberwachung starten',
    
    // Demo
    demoTitle: 'Sehen Sie Smart Health Monitor in Aktion',
    demoSubtitle: 'Erfahren Sie, wie unsere App die Gesundheitsüberwachung vereinfacht und Ihre Wellness-Reise transformiert',
    
    // CTA
    downloadReport: 'Laden Sie Ihren Gesundheitsbericht herunter',
    generateReport: 'Erweiterten Gesundheitsbericht erstellen',
    reportReady: 'Ihr umfassender Gesundheitsbericht ist bereit!',
    
    // Common
    back: 'Zurück',
    continue: 'Fortfahren',
    welcome: 'Willkommen'
  },
  
  fr: {
    // Thank You Page
    thankYouTitle: 'Merci de nous avoir rejoint!',
    thankYouMessage: 'Bienvenue sur Smart Health Monitor Pro! Préparez-vous à transformer votre parcours santé avec notre système de surveillance complet.',
    redirectingMessage: 'Redirection vers votre tableau de bord santé personnalisé...',
    
    // Navigation
    features: 'Fonctionnalités',
    connectedDevices: 'Appareils Connectés',
    howItWorks: 'Comment ça marche',
    team: 'Équipe',
    benefits: 'Avantages',
    contact: 'Contact',
    getStarted: 'Commencer',
    home: 'Accueil',
    backToHome: 'Retour à l\'Accueil',
    
    // Hero Section
    heroTitle: 'Votre Solution Complète de Surveillance de Santé',
    heroSubtitle: 'Suivez, analysez et améliorez votre bien-être physique et mental avec notre système de santé intelligent tout-en-un. Aucune smartwatch requise - juste votre smartphone!',
    downloadFreeApp: 'Télécharger l\'App Gratuite',
    watchDemo: 'Voir la Démo',
    
    // Features
    featuresTitle: 'Système Complet de Surveillance de Santé',
    featuresSubtitle: 'Surveillez chaque aspect de votre santé - du rythme cardiaque et de la pression artérielle aux émotions, au sommeil, à l\'hydratation et au bien-être mental. Tout dans une application intelligente.',
    startHealthMonitoring: 'Commencer la Surveillance Complète de Santé',
    
    // Demo
    demoTitle: 'Regardez Smart Health Monitor en Action',
    demoSubtitle: 'Découvrez comment notre application simplifie la surveillance de la santé et transforme votre parcours de bien-être',
    
    // CTA
    downloadReport: 'Téléchargez votre Rapport de Santé',
    generateReport: 'Générer un Rapport de Santé Avancé',
    reportReady: 'Votre rapport de santé complet est prêt!',
    
    // Common
    back: 'Retour',
    continue: 'Continuer',
    welcome: 'Bienvenue'
  },
  
  es: {
    // Thank You Page
    thankYouTitle: '¡Gracias por unirte!',
    thankYouMessage: '¡Bienvenido a Smart Health Monitor Pro! Prepárate para transformar tu viaje de salud con nuestro sistema de monitoreo integral.',
    redirectingMessage: 'Redirigiendo a tu panel de salud personalizado...',
    
    // Navigation
    features: 'Características',
    connectedDevices: 'Dispositivos Conectados',
    howItWorks: 'Cómo Funciona',
    team: 'Equipo',
    benefits: 'Beneficios',
    contact: 'Contacto',
    getStarted: 'Comenzar',
    home: 'Inicio',
    backToHome: 'Volver al Inicio',
    
    // Hero Section
    heroTitle: 'Su Solución Completa de Monitoreo de Salud',
    heroSubtitle: 'Rastree, analice y mejore su bienestar físico y mental con nuestro sistema inteligente de salud todo en uno. ¡No se requiere smartwatch, solo su smartphone!',
    downloadFreeApp: 'Descargar App Gratis',
    watchDemo: 'Ver Demo',
    
    // Features
    featuresTitle: 'Sistema Completo de Monitoreo de Salud',
    featuresSubtitle: 'Monitoree cada aspecto de su salud: desde frecuencia cardíaca y presión arterial hasta emociones, sueño, hidratación y bienestar mental. Todo en una aplicación inteligente.',
    startHealthMonitoring: 'Iniciar Monitoreo Completo de Salud',
    
    // Demo
    demoTitle: 'Vea Smart Health Monitor en Acción',
    demoSubtitle: 'Descubra cómo nuestra aplicación simplifica el monitoreo de salud y transforma su viaje de bienestar',
    
    // CTA
    downloadReport: 'Descarga tu Reporte de Salud',
    generateReport: 'Generar Reporte Avanzado de Salud',
    reportReady: '¡Tu reporte completo de salud está listo!',
    
    // Common
    back: 'Atrás',
    continue: 'Continuar',
    welcome: 'Bienvenido'
  },
  
  ar: {
    // Thank You Page
    thankYouTitle: 'شكراً لانضمامك!',
    thankYouMessage: 'مرحباً بك في Smart Health Monitor Pro! استعد لتحويل رحلتك الصحية مع نظام المراقبة الشامل الخاص بنا.',
    redirectingMessage: 'جاري التوجه إلى لوحة الصحة الشخصية الخاصة بك...',
    
    // Navigation
    features: 'الميزات',
    connectedDevices: 'الأجهزة المتصلة',
    howItWorks: 'كيف يعمل',
    team: 'الفريق',
    benefits: 'الفوائد',
    contact: 'اتصل بنا',
    getStarted: 'ابدأ الآن',
    home: 'الرئيسية',
    backToHome: 'العودة للرئيسية',
    
    // Hero Section
    heroTitle: 'حلك الكامل لمراقبة الصحة',
    heroSubtitle: 'تتبع وحلل وحسن صحتك الجسدية والعقلية مع نظام الصحة الذكي الشامل. لا حاجة لساعة ذكية - فقط هاتفك الذكي!',
    downloadFreeApp: 'تحميل التطبيق المجاني',
    watchDemo: 'مشاهدة العرض التوضيحي',
    
    // Features
    featuresTitle: 'نظام مراقبة الصحة الكامل',
    featuresSubtitle: 'راقب كل جانب من جوانب صحتك - من معدل ضربات القلب وضغط الدم إلى المشاعر والنوم والترطيب والعافية العقلية. كل شيء في تطبيق ذكي واحد.',
    startHealthMonitoring: 'بدء مراقبة الصحة الكاملة',
    
    // Demo
    demoTitle: 'شاهد Smart Health Monitor في العمل',
    demoSubtitle: 'اكتشف كيف يبسط تطبيقنا مراقبة الصحة ويحول رحلة العافية الخاصة بك',
    
    // CTA
    downloadReport: 'تحميل تقرير الصحة الخاص بك',
    generateReport: 'إنشاء تقرير صحي متقدم',
    reportReady: 'تقرير الصحة الشامل الخاص بك جاهز!',
    
    // Common
    back: 'رجوع',
    continue: 'متابعة',
    welcome: 'مرحباً'
  }
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('selectedLanguage');
    const savedCountry = localStorage.getItem('selectedCountry');
    
    if (savedLanguage && savedCountry) {
      setCurrentLanguage(savedLanguage);
      setSelectedCountry(JSON.parse(savedCountry));
    }
  }, []);

  const changeLanguage = (languageCode, countryData) => {
    setCurrentLanguage(languageCode);
    setSelectedCountry(countryData);
    
    // Save to localStorage
    localStorage.setItem('selectedLanguage', languageCode);
    localStorage.setItem('selectedCountry', JSON.stringify(countryData));
  };

  const t = (key) => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  const isRTL = currentLanguage === 'ar';

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      selectedCountry,
      changeLanguage,
      t,
      isRTL
    }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} className={isRTL ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};