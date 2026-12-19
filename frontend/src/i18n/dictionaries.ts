import type { LanguageCode, WellnessGoal } from "@/types/wellness";

export interface LocalizedProgramCopy {
  title: string;
  category: string;
  durationText: string;
  shortDescription: string;
  benefits: string[];
}

export interface LocalizedBlogCopy {
  title: string;
  categoryName: string;
  excerpt: string;
}

export interface Dictionary {
  brandSubtitle: string;
  nav: {
    home: string;
    about: string;
    programs: string;
    stories: string;
    blogs: string;
    contact: string;
    bookConsultation: string;
    bmiCalculator: string;
    assessment: string;
    gallery: string;
    faq: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappCta: string;
    badgeGuidance: string;
    badgeNoCrashDiets: string;
    quickCheckLabel: string;
    quickCheckTitle: string;
    tryTools: string;
  };
  sections: {
    programsEyebrow: string;
    programsTitle: string;
    programsSubtitle: string;
    viewAll: string;
    enquireNow: string;
    details: string;
    aboutTitle: string;
    philosophyTitle: string;
    approachTitle: string;
    credentialsTitle: string;
    missionLabel: string;
    readFullStory: string;
    howItWorksEyebrow: string;
    howItWorksTitle: string;
    assessmentEyebrow: string;
    assessmentHeadline: string;
    assessmentSubtext: string;
    assessmentCta: string;
    openBmiCta: string;
    storiesEyebrow: string;
    storiesTitle: string;
    viewStories: string;
    zeroFakeBadge: string;
    zeroFakeHeading: string;
    zeroFakeBody: string;
    startJourneyCta: string;
    trustStandardsCta: string;
    whyChooseTitle: string;
    blogsEyebrow: string;
    blogsTitle: string;
    readAll: string;
    minRead: string;
    finalCtaHeadline: string;
    finalCtaSubtext: string;
    requestCallbackBtn: string;
    hideCallbackBtn: string;
    callbackFormTitle: string;
    callbackFormSubtitle: string;
    whatsappCoach: string;
    whatsappShort: string;
  };
  coachFallback: {
    displayName: string;
    title: string;
    introduction: string;
    philosophy: string;
    coachingApproach: string;
    personalMission: string;
    certifications: string[];
    placeholderNote: string;
  };
  programsBySlug: Record<string, LocalizedProgramCopy>;
  blogsBySlug: Record<string, LocalizedBlogCopy>;
  howItWorksSteps: { title: string; desc: string }[];
  whyChooseItems: { title: string; desc: string }[];
  form: {
    fullName: string;
    mobileNumber: string;
    emailOptional: string;
    preferredLanguage: string;
    city: string;
    wellnessGoal: string;
    preferredTime: string;
    messageOptional: string;
    consentLabel: string;
    whatsappOptInLabel: string;
    submitCta: string;
    submitting: string;
  };
  footer: {
    taglineDesc: string;
    quickLinks: string;
    programs: string;
    programLinks: {
      weightLoss: string;
      weightGain: string;
      fitness: string;
      nutrition: string;
      allPrograms: string;
      bookCall: string;
    };
    legal: string;
    privacy: string;
    terms: string;
    disclaimer: string;
    coachPortal: string;
    developedBy: string;
    disclaimerBanner: string;
  };
  cookie: {
    title: string;
    desc: string;
    acceptAll: string;
    essentialOnly: string;
  };
}

export const DICTIONARIES: Record<LanguageCode, Dictionary> = {
  en: {
    brandSubtitle: "Wellness · Nutrition · Fitness",
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      stories: "Success Stories",
      blogs: "Blogs",
      contact: "Contact",
      bookConsultation: "Book Consultation",
      bmiCalculator: "BMI Calculator",
      assessment: "Wellness Assessment",
      gallery: "Gallery",
      faq: "FAQ",
    },
    hero: {
      eyebrow: "Personalized Holistic Coaching",
      headline: "Your Journey to a Healthier, Happier You Starts Here.",
      subtext:
        "Personalized wellness coaching designed to help you build healthier habits, achieve your fitness goals and feel more confident in your everyday life.",
      primaryCta: "Book Your Consultation",
      secondaryCta: "Explore Programs",
      whatsappCta: "Chat on WhatsApp",
      badgeGuidance: "1-on-1 Guidance",
      badgeNoCrashDiets: "No Crash Diets",
      quickCheckLabel: "Quick Wellness Check",
      quickCheckTitle: "Adult BMI & 2-min Assessment",
      tryTools: "Try Tools",
    },
    sections: {
      programsEyebrow: "Curated Coaching Pathways",
      programsTitle: "Thoughtfully Designed Wellness Programs",
      programsSubtitle:
        "Structured 1-on-1 coaching tailored to Indian and global lifestyles—built around sustainable nutrition, movement, and compassionate accountability.",
      viewAll: "View All",
      enquireNow: "Enquire Now",
      details: "Details",
      aboutTitle: "Meet Your Wellness Coach",
      philosophyTitle: "Wellness Philosophy",
      approachTitle: "Coaching Approach",
      credentialsTitle: "Qualifications & Certifications",
      missionLabel: "Mission",
      readFullStory: "Read Full Story",
      howItWorksEyebrow: "Simple Guided Process",
      howItWorksTitle: "How Your Coaching Journey Works",
      assessmentEyebrow: "Interactive Wellness Discovery",
      assessmentHeadline: "Not Sure Where to Start? Discover Your Wellness Goals.",
      assessmentSubtext:
        "Complete our 2-minute interactive assessment to receive a tailored program focus and optional 1-on-1 coach guidance.",
      assessmentCta: "Start Wellness Assessment",
      openBmiCta: "Open BMI Calculator",
      storiesEyebrow: "Authenticity & Consent First",
      storiesTitle: "Client Journeys & Trust",
      viewStories: "View Stories",
      zeroFakeBadge: "Zero Fabricated Reviews Policy",
      zeroFakeHeading: "Verified Client Stories Appear Here Once Published with Consent",
      zeroFakeBody:
        "We never publish AI-generated testimonials or fabricated transformations. Client stories appear here automatically once verified and consented in Admin > Testimonials.",
      startJourneyCta: "Start Your Journey",
      trustStandardsCta: "Trust Standards",
      whyChooseTitle: "Why Clients Choose Personalized Coaching",
      blogsEyebrow: "Lifestyle Education",
      blogsTitle: "Wellness Journal & Practical Guides",
      readAll: "Read All",
      minRead: "min read",
      finalCtaHeadline: "Your Wellness Journey Begins with One Small Step.",
      finalCtaSubtext:
        "Book a personalized consultation or reach out on WhatsApp to discuss your routine, goals, and realistic next steps.",
      requestCallbackBtn: "Request a Quick Callback",
      hideCallbackBtn: "Hide Callback Form",
      callbackFormTitle: "Request a Callback",
      callbackFormSubtitle: "Prefer a quick callback? Share your preferred time.",
      whatsappCoach: "WhatsApp Coach",
      whatsappShort: "WhatsApp",
    },
    coachFallback: {
      displayName: "Coach Profile Name (Demo Placeholder)",
      title: "Wellness, Nutrition & Lifestyle Coach",
      introduction:
        "This bio is temporary demonstration copy. Update the coach's real name, story, verified certifications, and portrait directly from Admin Dashboard > Coach Profile.",
      philosophy:
        "True wellness never comes from extreme restriction or temporary willpower. It grows from balanced everyday meals, mindful movement, restorative sleep, and steady guidance.",
      coachingApproach:
        "Every client receives a practical, culturally familiar plan tailored around home-cooked meals, work commitments, and realistic movement routines—supported by warm 1-on-1 check-ins.",
      personalMission:
        "To empower individuals—especially busy women and professionals—to feel energetic, nourished, and confident in their daily lives.",
      certifications: [
        "Add verified certification #1 in Admin > Coach Profile",
        "Add verified nutrition/fitness credential #2 in Admin > Coach Profile",
      ],
      placeholderNote: "Studio placeholder — editable in Admin > Coach Profile.",
    },
    programsBySlug: {},
    blogsBySlug: {},
    howItWorksSteps: [
      { title: "Book your consultation", desc: "Choose a convenient 1-on-1 time slot in minutes." },
      { title: "Discuss your wellness goals", desc: "Share your routine, food preferences, and lifestyle rhythm." },
      { title: "Receive a personalized wellness plan", desc: "Get a practical nutrition, fitness, and habit roadmap." },
      { title: "Track progress with ongoing guidance", desc: "Stay supported with regular check-ins and adjustments." },
    ],
    whyChooseItems: [
      { title: "Personalized coaching", desc: "Built around your body, culture, kitchen, and schedule—never copy-paste templates." },
      { title: "Sustainable lifestyle habits", desc: "Focus on long-term nourishment and energy instead of short-term crash diets." },
      { title: "Individual attention", desc: "Direct 1-on-1 guidance from your coach who listens and adapts with you." },
      { title: "Flexible wellness programs", desc: "Designed for working professionals, homemakers, students, and busy parents." },
      { title: "Progress tracking", desc: "Structured weekly check-ins celebrating energy, habits, and consistency." },
      { title: "Ongoing guidance and motivation", desc: "Practical support through travel, festivals, and busy work weeks." },
    ],
    form: {
      fullName: "Full Name",
      mobileNumber: "Mobile / WhatsApp Number",
      emailOptional: "Email Address (Optional)",
      preferredLanguage: "Preferred Language",
      city: "City",
      wellnessGoal: "Wellness Goal",
      preferredTime: "Preferred Consultation Time",
      messageOptional: "Message or Questions (Optional)",
      consentLabel: "I consent to be contacted regarding my wellness enquiry and agree to the Privacy Policy.",
      whatsappOptInLabel: "Yes, send me helpful consultation updates via WhatsApp (optional).",
      submitCta: "Request Consultation",
      submitting: "Submitting...",
    },
    footer: {
      taglineDesc: "Thoughtful, personalized coaching built for real kitchens, real routines, and lasting vitality.",
      quickLinks: "Quick Links",
      programs: "Programs",
      programLinks: {
        weightLoss: "Weight Loss Program",
        weightGain: "Weight Gain Program",
        fitness: "Fitness Coaching",
        nutrition: "Nutrition & Lifestyle",
        allPrograms: "All Wellness Programs",
        bookCall: "Book a Consultation",
      },
      legal: "Trust & Policies",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      disclaimer: "Health Disclaimer",
      coachPortal: "Coach Portal",
      developedBy: "Developed by Joivora Technologies",
      disclaimerBanner:
        "Health Notice: Wellness and lifestyle coaching is educational and supportive in nature and is not a substitute for professional medical diagnosis or treatment.",
    },
    cookie: {
      title: "Privacy & Analytics Preferences",
      desc: "We use essential cookies for language and booking security, plus optional anonymized analytics (never health or BMI details).",
      acceptAll: "Accept Analytics",
      essentialOnly: "Essential Only",
    },
  },
  hi: {
    brandSubtitle: "स्वास्थ्य · पोषण · फिटनेस",
    nav: {
      home: "होम",
      about: "परिचय",
      programs: "कार्यक्रम",
      stories: "सफलताएँ",
      blogs: "ब्लॉग",
      contact: "संपर्क",
      bookConsultation: "परामर्श बुक करें",
      bmiCalculator: "BMI कैलकुलेटर",
      assessment: "वेलनेस मूल्यांकन",
      gallery: "गैलरी",
      faq: "सामान्य प्रश्न",
    },
    hero: {
      eyebrow: "व्यक्तिगत समग्र स्वास्थ्य कोचिंग",
      headline: "स्वस्थ और खुशहाल जीवन की आपकी यात्रा यहाँ से शुरू होती है।",
      subtext:
        "व्यक्तिगत वेलनेस कोचिंग जो आपको स्वस्थ आदतें बनाने, फिटनेस लक्ष्यों को प्राप्त करने और हर दिन अधिक आत्मविश्वास महसूस करने में मदद करती है।",
      primaryCta: "परामर्श बुक करें",
      secondaryCta: "कार्यक्रम देखें",
      whatsappCta: "WhatsApp पर बात करें",
      badgeGuidance: "1-ऑन-1 मार्गदर्शन",
      badgeNoCrashDiets: "कोई क्रैश डाइट नहीं",
      quickCheckLabel: "त्वरित स्वास्थ्य जांच",
      quickCheckTitle: "वयस्क BMI और 2-मिनट मूल्यांकन",
      tryTools: "टूल आज़माएँ",
    },
    sections: {
      programsEyebrow: "विशेष कोचिंग कार्यक्रम",
      programsTitle: "आपकी जीवनशैली के अनुरूप वेलनेस कार्यक्रम",
      programsSubtitle: "संतुलित पोषण, सक्रिय दिनचर्या और निरंतर मार्गदर्शन के साथ 1-ऑन-1 कोचिंग।",
      viewAll: "सभी देखें",
      enquireNow: "पूछताछ करें",
      details: "विवरण",
      aboutTitle: "अपनी वेलनेस कोच से मिलें",
      philosophyTitle: "वेलनेस दर्शन",
      approachTitle: "कोचिंग दृष्टिकोण",
      credentialsTitle: "योग्यता और प्रमाणपत्र",
      missionLabel: "उद्देश्य",
      readFullStory: "पूरी कहानी पढ़ें",
      howItWorksEyebrow: "सरल मार्गदर्शन प्रक्रिया",
      howItWorksTitle: "कोचिंग प्रक्रिया कैसे काम करती है",
      assessmentEyebrow: "इंटरैक्टिव वेलनेस खोज",
      assessmentHeadline: "समझ नहीं आ रहा कहाँ से शुरू करें? अपने वेलनेस लक्ष्य जानें।",
      assessmentSubtext: "2 मिनट का इंटरैक्टिव मूल्यांकन पूरा करें और व्यक्तिगत मार्गदर्शन प्राप्त करें।",
      assessmentCta: "वेलनेस मूल्यांकन शुरू करें",
      openBmiCta: "BMI कैलकुलेटर खोलें",
      storiesEyebrow: "प्रामाणिकता और सहमति",
      storiesTitle: "ग्राहक अनुभव और विश्वास",
      viewStories: "अनुभव देखें",
      zeroFakeBadge: "शून्य नकली समीक्षा नीति",
      zeroFakeHeading: "सत्यापित ग्राहक अनुभव सहमति के बाद यहाँ प्रकाशित होते हैं",
      zeroFakeBody: "हम कभी भी बनावटी समीक्षाएँ प्रकाशित नहीं करते। ग्राहक की लिखित सहमति के बाद ही अनुभव यहाँ जोड़े जाते हैं।",
      startJourneyCta: "यात्रा शुरू करें",
      trustStandardsCta: "विश्वास मानक",
      whyChooseTitle: "हमारी व्यक्तिगत कोचिंग क्यों चुनें",
      blogsEyebrow: "जीवनशैली शिक्षा",
      blogsTitle: "स्वास्थ्य लेख और व्यावहारिक मार्गदर्शिकाएँ",
      readAll: "सभी पढ़ें",
      minRead: "मिनट",
      finalCtaHeadline: "आपकी वेलनेस यात्रा एक छोटे कदम से शुरू होती है।",
      finalCtaSubtext: "अपनी दिनचर्या और लक्ष्यों पर चर्चा करने के लिए परामर्श बुक करें या WhatsApp पर जुड़ें।",
      requestCallbackBtn: "कॉल बैक का अनुरोध करें",
      hideCallbackBtn: "फ़ॉर्म छिपाएँ",
      callbackFormTitle: "कॉल बैक अनुरोध",
      callbackFormSubtitle: "अपना पसंदीदा समय साझा करें।",
      whatsappCoach: "WhatsApp कोच",
      whatsappShort: "WhatsApp",
    },
    coachFallback: {
      displayName: "कोच प्रोफ़ाइल नाम (डेमो प्लेसहोल्डर)",
      title: "वेलनेस, पोषण एवं जीवनशैली कोच",
      introduction: "यह अस्थायी डेमो विवरण है। लाइव करने से पहले एडमिन डैशबोर्ड से कोच का नाम, अनुभव और प्रमाणपत्र अपडेट करें।",
      philosophy: "सच्चा स्वास्थ्य कठोर डाइट से नहीं बल्कि संतुलित घर के भोजन, नियमित व्यायाम और अच्छी नींद से बनता है।",
      coachingApproach: "हर ग्राहक को उनकी दिनचर्या, पारिवारिक भोजन और समय के अनुसार व्यावहारिक 1-ऑन-1 योजना दी जाती है।",
      personalMission: "व्यस्त लोगों और महिलाओं को हर दिन ऊर्जावान, स्वस्थ और आत्मविश्वासी महसूस करने में मदद करना।",
      certifications: ["एडमिन पैनल में प्रमाणित सर्टिफिकेट #1 जोड़ें", "एडमिन पैनल में सर्टिफिकेट #2 जोड़ें"],
      placeholderNote: "स्टूडियो प्लेसहोल्डर — एडमिन डैशबोर्ड से बदला जा सकता है।",
    },
    programsBySlug: {
      "healthy-weight-loss": {
        title: "स्वस्थ वजन घटाना",
        category: "वजन प्रबंधन",
        durationText: "12 सप्ताह",
        shortDescription: "घर के संतुलित भोजन, सही मात्रा और साप्ताहिक मार्गदर्शन के साथ टिकाऊ वजन घटाना।",
        benefits: ["घर के भोजन पर आधारित योजना", "साप्ताहिक 1-ऑन-1 चेक-इन", "आदत और हाइड्रेशन कोचिंग"],
      },
      "healthy-weight-gain": {
        title: "स्वस्थ वजन बढ़ाना",
        category: "वजन प्रबंधन",
        durationText: "12 सप्ताह",
        shortDescription: "पोषक तत्वों से भरपूर भोजन और शक्ति अभ्यास के साथ स्वस्थ वजन और ऊर्जा बढ़ाएँ।",
        benefits: ["पौष्टिक स्मूदी और स्नैक्स", "पाचन अनुकूल आहार", "स्ट्रेंथ रूटीन मार्गदर्शन"],
      },
      "fitness-and-strength": {
        title: "फिटनेस और शक्ति",
        category: "फिटनेस कोचिंग",
        durationText: "8–12 सप्ताह",
        shortDescription: "घर या जिम के लिए सरल और प्रभावी स्ट्रेंथ, मोबिलिटी और स्टैमिना अभ्यास।",
        benefits: ["घर या जिम वर्कआउट योजना", "मोबिलिटी और कोर सपोर्ट", "साप्ताहिक प्रगति ट्रैकिंग"],
      },
      "personalized-nutrition-guidance": {
        title: "व्यक्तिगत पोषण मार्गदर्शन",
        category: "पोषण",
        durationText: "8 सप्ताह",
        shortDescription: "संतुलित थाली, प्रोटीन, हाइड्रेशन और जागरूक भोजन की आदतों की सरल समझ।",
        benefits: ["भारतीय और घरेलू भोजन", "सरल ग्रोसरी सूची", "सवाल-जवाब सहायता"],
      },
      "healthy-lifestyle-coaching": {
        title: "स्वस्थ जीवनशैली कोचिंग",
        category: "जीवनशैली",
        durationText: "8 सप्ताह",
        shortDescription: "बेहतर नींद, तनाव संतुलन, हाइड्रेशन और दैनिक ऊर्जा के लिए संपूर्ण दिनचर्या।",
        benefits: ["नींद और रिकवरी आदतें", "तनाव प्रबंधन दिनचर्या", "दैनिक मूवमेंट लक्ष्य"],
      },
      "sustainable-weight-management": {
        title: "टिकाऊ वजन रखरखाव",
        category: "रखरखाव",
        durationText: "मासिक",
        shortDescription: "बिना किसी कठोर नियम के अपने स्वस्थ वजन और आदतों को लंबे समय तक बनाए रखें।",
        benefits: ["दीर्घकालिक रखरखाव योजना", "यात्रा और त्योहार रणनीति", "नियमित फॉलो-अप"],
      },
    },
    blogsBySlug: {
      "balanced-indian-plate-sustainable-weight-management": {
        title: "टिकाऊ वजन प्रबंधन के लिए संतुलित भारतीय थाली कैसे बनाएँ",
        categoryName: "स्वस्थ खान-पान",
        excerpt: "दाल, सब्ज़ी, रोटी और सलाद के सही अनुपात से बिना भूखे रहे ऊर्जा और संतुलन बनाए रखें।",
      },
      "why-crash-diets-fail-and-habit-coaching-works": {
        title: "क्रैश डाइट क्यों विफल होती है और छोटी साप्ताहिक आदतें क्यों काम करती हैं",
        categoryName: "वजन प्रबंधन",
        excerpt: "जानिए कैसे छोटे और व्यावहारिक बदलाव लंबे समय तक टिकते हैं।",
      },
      "20-minute-home-strength-routine-for-beginners": {
        title: "व्यस्त सुबह के लिए 20 मिनट का सरल होम स्ट्रेंथ रूटीन",
        categoryName: "फिटनेस रूटीन",
        excerpt: "बिना जिम के घर पर ताकत और स्टैमिना बढ़ाने के आसान तरीके।",
      },
    },
    howItWorksSteps: [
      { title: "अपना परामर्श बुक करें", desc: "कुछ ही मिनटों में अपनी सुविधा अनुसार समय चुनें।" },
      { title: "अपने लक्ष्यों पर चर्चा करें", desc: "अपनी दिनचर्या और भोजन की प्राथमिकताओं को साझा करें।" },
      { title: "व्यक्तिगत योजना प्राप्त करें", desc: "पोषण, फिटनेस और आदतों का व्यावहारिक रोडमैप पाएं।" },
      { title: "निरंतर मार्गदर्शन के साथ प्रगति देखें", desc: "नियमित फॉलो-अप और सहयोग से आगे बढ़ें।" },
    ],
    whyChooseItems: [
      { title: "व्यक्तिगत कोचिंग", desc: "आपकी दिनचर्या और घर के भोजन के अनुसार तैयार।" },
      { title: "टिकाऊ जीवनशैली की आदतें", desc: "कठोर डाइट के बिना दीर्घकालिक ऊर्जा और संतुलन।" },
      { title: "व्यक्तिगत ध्यान", desc: "1-ऑन-1 सहायता जो आपकी ज़रूरतों के अनुसार बदलती है।" },
      { title: "लचीले कार्यक्रम", desc: "कामकाजी लोगों और परिवारों के लिए उपयुक्त।" },
      { title: "प्रगति ट्रैकिंग", desc: "नियमित चेक-इन और आदतों का मूल्यांकन।" },
      { title: "निरंतर प्रेरणा", desc: "त्योहारों और व्यस्त सप्ताहों में भी व्यावहारिक सहयोग।" },
    ],
    form: {
      fullName: "पूरा नाम",
      mobileNumber: "मोबाइल / WhatsApp नंबर",
      emailOptional: "ईमेल पता (वैकल्पिक)",
      preferredLanguage: "पसंदीदा भाषा",
      city: "शहर",
      wellnessGoal: "वेलनेस लक्ष्य",
      preferredTime: "परामर्श का पसंदीदा समय",
      messageOptional: "संदेश (वैकल्पिक)",
      consentLabel: "मैं संपर्क किए जाने की सहमति देता/देती हूँ और गोपनीयता नीति से सहमत हूँ।",
      whatsappOptInLabel: "हाँ, मुझे WhatsApp पर परामर्श अपडेट भेजें (वैकल्पिक)।",
      submitCta: "परामर्श अनुरोध भेजें",
      submitting: "भेजा जा रहा है...",
    },
    footer: {
      taglineDesc: "सच्चे घरेलू भोजन, व्यावहारिक दिनचर्या और स्थायी ऊर्जा के लिए व्यक्तिगत वेलनेस कोचिंग।",
      quickLinks: "त्वरित लिंक",
      programs: "कार्यक्रम",
      programLinks: {
        weightLoss: "वजन घटाने का कार्यक्रम",
        weightGain: "वजन बढ़ाने का कार्यक्रम",
        fitness: "फिटनेस कोचिंग",
        nutrition: "पोषण और जीवनशैली",
        allPrograms: "सभी कार्यक्रम",
        bookCall: "परामर्श बुक करें",
      },
      legal: "नीतियाँ और अस्वीकरण",
      privacy: "गोपनीयता नीति",
      terms: "नियम एवं शर्तें",
      disclaimer: "स्वास्थ्य अस्वीकरण",
      coachPortal: "कोच पोर्टल",
      developedBy: "Joivora Technologies द्वारा विकसित",
      disclaimerBanner:
        "स्वास्थ्य सूचना: वेलनेस कोचिंग केवल शैक्षिक और जीवनशैली सहायता के लिए है और चिकित्सा निदान या उपचार का विकल्प नहीं है।",
    },
    cookie: {
      title: "गोपनीयता और एनालिटिक्स प्राथमिकताएँ",
      desc: "हम भाषा और बुकिंग सुरक्षा के लिए आवश्यक कुकीज़ का उपयोग करते हैं। स्वास्थ्य या BMI डेटा कभी साझा नहीं किया जाता।",
      acceptAll: "एनालिटिक्स स्वीकार करें",
      essentialOnly: "केवल आवश्यक",
    },
  },
  kn: {
    brandSubtitle: "ಆರೋಗ್ಯ · ಪೋಷಣೆ · ಫಿಟ್‌ನೆಸ್",
    nav: {
      home: "ಮುಖಪುಟ",
      about: "ಕೋಚ್ ಬಗ್ಗೆ",
      programs: "ಕಾರ್ಯಕ್ರಮಗಳು",
      stories: "ಯಶೋಗಾಥೆಗಳು",
      blogs: "ಬ್ಲಾಗ್‌ಗಳು",
      contact: "ಸಂಪರ್ಕ",
      bookConsultation: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      bmiCalculator: "BMI ಕ್ಯಾಲ್ಕುಲೇಟರ್",
      assessment: "ವೆಲ್ನೆಸ್ ಮೌಲ್ಯಮಾಪನ",
      gallery: "ಗ್ಯಾಲರಿ",
      faq: "ಪ್ರಶ್ನೋತ್ತರ",
    },
    hero: {
      eyebrow: "ವೈಯಕ್ತಿಕ ಸಮಗ್ರ ಆರೋಗ್ಯ ತರಬೇತಿ",
      headline: "ಆರೋಗ್ಯಕರ, ಸಂತೋಷದ ಬದುಕಿನತ್ತ ನಿಮ್ಮ ಪಯಣ ಇಲ್ಲಿಂದ ಆರಂಭ.",
      subtext:
        "ಆರೋಗ್ಯಕರ ಅಭ್ಯಾಸಗಳನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳಲು, ಫಿಟ್‌ನೆಸ್ ಗುರಿಗಳನ್ನು ತಲುಪಲು ಮತ್ತು ಪ್ರತಿದಿನ ಆತ್ಮವಿಶ್ವಾಸದಿಂದಿರಲು ವೈಯಕ್ತಿಕ ವೆಲ್ನೆಸ್ ಕೋಚಿಂಗ್.",
      primaryCta: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      secondaryCta: "ಕಾರ್ಯಕ್ರಮ ನೋಡಿ",
      whatsappCta: "WhatsApp ಚಾಟ್",
      badgeGuidance: "1-ಆನ್-1 ಮಾರ್ಗದರ್ಶನ",
      badgeNoCrashDiets: "ಕಠಿಣ ಡಯಟ್ ಇಲ್ಲ",
      quickCheckLabel: "ತ್ವರಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ",
      quickCheckTitle: "ವಯಸ್ಕರ BMI ಮತ್ತು 2-ನಿಮಿಷದ ಮೌಲ್ಯಮಾಪನ",
      tryTools: "ಪರಿಶೀಲಿಸಿ",
    },
    sections: {
      programsEyebrow: "ವಿಶೇಷ ತರಬೇತಿ ಮಾರ್ಗಗಳು",
      programsTitle: "ನಿಮ್ಮ ಜೀವನಶೈಲಿಗೆ ತಕ್ಕ ವೆಲ್ನೆಸ್ ಕಾರ್ಯಕ್ರಮಗಳು",
      programsSubtitle: "ಸಮತೋಲಿತ ಆಹಾರ, ದೈನಂದಿನ ಚಟುವಟಿಕೆ ಮತ್ತು ನಿರಂತರ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ 1-ಆನ್-1 ಕೋಚಿಂಗ್.",
      viewAll: "ಎಲ್ಲಾ ನೋಡಿ",
      enquireNow: "ವಿಚಾರಿಸಿ",
      details: "ವಿವರಗಳು",
      aboutTitle: "ನಿಮ್ಮ ವೆಲ್ನೆಸ್ ಕೋಚ್ ಅವರನ್ನು ಭೇಟಿ ಮಾಡಿ",
      philosophyTitle: "ಆರೋಗ್ಯ ತತ್ವಶಾಸ್ತ್ರ",
      approachTitle: "ತರಬೇತಿ ವಿಧಾನ",
      credentialsTitle: "ಅರ್ಹತೆ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳು",
      missionLabel: "ಧ್ಯೇಯ",
      readFullStory: "ಪೂರ್ಣ ವಿವರ ಓದಿ",
      howItWorksEyebrow: "ಸರಳ ಮಾರ್ಗದರ್ಶನ ಹಂತಗಳು",
      howItWorksTitle: "ಕೋಚಿಂಗ್ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
      assessmentEyebrow: "ಸಂವಾದಾತ್ಮಕ ಆರೋಗ್ಯ ಅನ್ವೇಷಣೆ",
      assessmentHeadline: "ಎಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಬೇಕು ಎಂದು ತಿಳಿಯುತ್ತಿಲ್ಲವೇ? ನಿಮ್ಮ ಗುರಿಗಳನ್ನು ತಿಳಿಯಿರಿ.",
      assessmentSubtext: "2 ನಿಮಿಷಗಳ ಮೌಲ್ಯಮಾಪನ ಪೂರ್ಣಗೊಳಿಸಿ ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.",
      assessmentCta: "ಮೌಲ್ಯಮಾಪನ ಪ್ರಾರಂಭಿಸಿ",
      openBmiCta: "BMI ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ",
      storiesEyebrow: "ನಂಬಿಕೆ ಮತ್ತು ಸಮ್ಮತಿ",
      storiesTitle: "ಗ್ರಾಹಕರ ಅನುಭವ ಮತ್ತು ನಂಬಿಕೆ",
      viewStories: "ಕಥೆಗಳನ್ನು ನೋಡಿ",
      zeroFakeBadge: "ನಕಲಿ ವಿಮರ್ಶೆಗಳಿಲ್ಲದ ನೀತಿ",
      zeroFakeHeading: "ಗ್ರಾಹಕರ ಒಪ್ಪಿಗೆಯ ನಂತರವೇ ಸತ್ಯ ಅನುಭವಗಳು ಇಲ್ಲಿ ಪ್ರಕಟವಾಗುತ್ತವೆ",
      zeroFakeBody:
        "ನಾವು ಎಂದಿಗೂ ಕೃತಕ ವಿಮರ್ಶೆಗಳನ್ನು ಪ್ರಕಟಿಸುವುದಿಲ್ಲ. ಗ್ರಾಹಕರ ಲಿಖಿತ ಸಮ್ಮತಿ ಪಡೆದ ನಂತರವೇ ಅವರ ಅನುಭವಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
      startJourneyCta: "ನಿಮ್ಮ ಪಯಣ ಆರಂಭಿಸಿ",
      trustStandardsCta: "ನಂಬಿಕೆ ಮಾನದಂಡ",
      whyChooseTitle: "ವೈಯಕ್ತಿಕ ಕೋಚಿಂಗ್ ಏಕೆ ಆರಿಸಬೇಕು",
      blogsEyebrow: "ಜೀವನಶೈಲಿ ಶಿಕ್ಷಣ",
      blogsTitle: "ಆರೋಗ್ಯ ಲೇಖನಗಳು ಮತ್ತು ಮಾರ್ಗದರ್ಶಿಗಳು",
      readAll: "ಎಲ್ಲಾ ಓದಿ",
      minRead: "ನಿಮಿಷ",
      finalCtaHeadline: "ನಿಮ್ಮ ವೆಲ್ನೆಸ್ ಪಯಣ ಒಂದು ಸಣ್ಣ ಹೆಜ್ಜೆಯಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
      finalCtaSubtext: "ನಿಮ್ಮ ದಿನಚರಿ ಮತ್ತು ಗುರಿಗಳ ಕುರಿತು ಚರ್ಚಿಸಲು ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ ಅಥವಾ WhatsApp ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.",
      requestCallbackBtn: "ತ್ವರಿತ ಕರೆ ವಿನಂತಿಸಿ",
      hideCallbackBtn: "ಫಾರ್ಮ್ ಮುಚ್ಚಿ",
      callbackFormTitle: "ಕರೆಗಾಗಿ ವಿನಂತಿಸಿ",
      callbackFormSubtitle: "ನಿಮಗೆ ಸೂಕ್ತವಾದ ಸಮಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
      whatsappCoach: "WhatsApp ಕೋಚ್",
      whatsappShort: "WhatsApp",
    },
    coachFallback: {
      displayName: "ಕೋಚ್ ಹೆಸರು (ಡೆಮೋ ಮಾಹಿತಿ)",
      title: "ವೆಲ್ನೆಸ್, ಪೋಷಣೆ ಮತ್ತು ಜೀವನಶೈಲಿ ಕೋಚ್",
      introduction:
        "ಇದು ತಾತ್ಕಾಲಿಕ ಮಾದರಿ ಪರಿಚಯವಾಗಿದೆ. ಲೈವ್ ಮಾಡುವ ಮೊದಲು ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಕೋಚ್ ಅವರ ನಿಜವಾದ ಹೆಸರು, ವಿವರ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ನವೀಕರಿಸಿ.",
      philosophy:
        "ನಿಜವಾದ ಆರೋಗ್ಯವು ಕಠಿಣ ಉಪವಾಸದಿಂದಲ್ಲ; ಸಮತೋಲಿತ ಮನೆಯೂಟ, ದೈನಂದಿನ ಚಟುವಟಿಕೆ, ಉತ್ತಮ ನಿದ್ರೆ ಮತ್ತು ನಿರಂತರ ಮಾರ್ಗದರ್ಶನದಿಂದ ಬೆಳೆಯುತ್ತದೆ.",
      coachingApproach:
        "ನಿಮ್ಮ ಮನೆಯ ಆಹಾರ ಪದ್ಧತಿ, ಕೆಲಸದ ಸಮಯ ಮತ್ತು ದೈನಂದಿನ ಜೀವನಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳುವಂತೆ ಪ್ರಾಯೋಗಿಕ 1-ಆನ್-1 ಯೋಜನೆಯನ್ನು ರೂಪಿಸಲಾಗುತ್ತದೆ.",
      personalMission:
        "ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮ ದೈನಂದಿನ ಬದುಕಿನಲ್ಲಿ ಚೈತನ್ಯ, ಆರೋಗ್ಯ ಮತ್ತು ಆತ್ಮವಿಶ್ವಾಸವನ್ನು ಅನುಭವಿಸುವಂತೆ ಮಾಡುವುದು.",
      certifications: [
        "ಅಡ್ಮಿನ್ > ಕೋಚ್ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಪ್ರಮಾಣಪತ್ರ #1 ಸೇರಿಸಿ",
        "ಅಡ್ಮಿನ್ > ಕೋಚ್ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಪ್ರಮಾಣಪತ್ರ #2 ಸೇರಿಸಿ",
      ],
      placeholderNote: "ಸ್ಟುಡಿಯೋ ಮಾದರಿ ಚಿತ್ರ — ಅಡ್ಮಿನ್‌ನಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು.",
    },
    programsBySlug: {
      "healthy-weight-loss": {
        title: "ಆರೋಗ್ಯಕರ ತೂಕ ಇಳಿಕೆ",
        category: "ತೂಕ ನಿರ್ವಹಣೆ",
        durationText: "12 ವಾರಗಳು",
        shortDescription: "ಮನೆಯೂಟ, ಸಮತೋಲಿತ ಪೋಷಣೆ ಮತ್ತು ವಾರದ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಕಠಿಣ ಡಯಟ್ ಇಲ್ಲದೆ ಸ್ಥಿರವಾಗಿ ತೂಕ ಇಳಿಸಿ.",
        benefits: ["ಸ್ಥಳೀಯ ಆಹಾರಕ್ಕೆ ತಕ್ಕ ಯೋಜನೆ", "ವಾರಕ್ಕೊಮ್ಮೆ 1-ಆನ್-1 ಪರಿಶೀಲನೆ", "ಅಭ್ಯಾಸ ಮತ್ತು ನೀರಿನ ಮಾರ್ಗದರ್ಶನ"],
      },
      "healthy-weight-gain": {
        title: "ಆರೋಗ್ಯಕರ ತೂಕ ಹೆಚ್ಚಳ",
        category: "ತೂಕ ನಿರ್ವಹಣೆ",
        durationText: "12 ವಾರಗಳು",
        shortDescription: "ಪೌಷ್ಟಿಕ ಆಹಾರ, ಸುಲಭ ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಶಕ್ತಿ ವ್ಯಾಯಾಮದೊಂದಿಗೆ ಆರೋಗ್ಯಕರ ತೂಕ ಮತ್ತು ಬಲವನ್ನು ಬೆಳೆಸಿ.",
        benefits: ["ಪೌಷ್ಟಿಕ ಸ್ಮೂದಿ ಮತ್ತು ತಿಂಡಿಗಳು", "ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಪೂರಕ ಆಹಾರ", "ಶಕ್ತಿ ತರಬೇತಿ ಮಾರ್ಗದರ್ಶನ"],
      },
      "fitness-and-strength": {
        title: "ಫಿಟ್‌ನೆಸ್ ಮತ್ತು ಶಕ್ತಿ",
        category: "ಫಿಟ್‌ನೆಸ್ ತರಬೇತಿ",
        durationText: "8–12 ವಾರಗಳು",
        shortDescription: "ಮನೆ ಅಥವಾ ಜಿಮ್‌ನಲ್ಲಿ ಮಾಡಬಹುದಾದ ಸರಳ ಶಕ್ತಿ, ಚಲನಶೀಲತೆ ಮತ್ತು ದೈನಂದಿನ ಸ್ಟ್ಯಾಮಿನಾ ಅಭ್ಯಾಸಗಳು.",
        benefits: ["ಮನೆ ಅಥವಾ ಜಿಮ್ ಯೋಜನೆ", "ಭಂಗಿ ಮತ್ತು ಕೋರ್ ಬಲವರ್ಧನೆ", "ನಿಯಮಿತ ಪ್ರಗತಿ ಪರಿಶೀಲನೆ"],
      },
      "personalized-nutrition-guidance": {
        title: "ವೈಯಕ್ತಿಕ ಪೋಷಣಾ ಮಾರ್ಗದರ್ಶನ",
        category: "ಪೋಷಣೆ",
        durationText: "8 ವಾರಗಳು",
        shortDescription: "ಸಮತೋಲಿತ ತಟ್ಟೆ, ಪ್ರೋಟೀನ್, ನೀರು ಕುಡಿಯುವ ಕ್ರಮ ಮತ್ತು ಮನೆಯೂಟದ ಯೋಜನೆಗೆ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ.",
        benefits: ["ಮನೆಯ ಆಹಾರ ಪದ್ಧತಿಗೆ ಪೂರಕ", "ಸರಳ ದಿನಸಿ ಪಟ್ಟಿ", "ನೇರ ಪ್ರಶ್ನೋತ್ತರ ಬೆಂಬಲ"],
      },
      "healthy-lifestyle-coaching": {
        title: "ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ ಕೋಚಿಂಗ್",
        category: "ಜೀವನಶೈಲಿ",
        durationText: "8 ವಾರಗಳು",
        shortDescription: "ಉತ್ತಮ ನಿದ್ರೆ, ಒತ್ತಡ ನಿರ್ವಹಣೆ, ಹೈಡ್ರೇಶನ್ ಮತ್ತು ಚೈತನ್ಯಭರಿತ ದೈನಂದಿನ ದಿನಚರಿ.",
        benefits: ["ನಿದ್ರೆ ಮತ್ತು ವಿಶ್ರಾಂತಿ ಅಭ್ಯಾಸ", "ಒತ್ತಡ ನಿವಾರಣೆ ತಂತ್ರಗಳು", "ದೈನಂದಿನ ಚಟುವಟಿಕೆ ಗುರಿಗಳು"],
      },
      "sustainable-weight-management": {
        title: "ಸ್ಥಿರ ತೂಕ ನಿರ್ವಹಣೆ",
        category: "ನಿರ್ವಹಣೆ",
        durationText: "ಮಾಸಿಕ",
        shortDescription: "ಕಠಿಣ ನಿಯಮಗಳಿಲ್ಲದೆ ನಿಮ್ಮ ಆರೋಗ್ಯಕರ ತೂಕ ಮತ್ತು ಉತ್ತಮ ಅಭ್ಯಾಸಗಳನ್ನು ದೀರ್ಘಕಾಲ ಕಾಪಾಡಿಕೊಳ್ಳಿ.",
        benefits: ["ದೀರ್ಘಕಾಲದ ನಿರ್ವಹಣಾ ಮಾರ್ಗಸೂಚಿ", "ಪ್ರಯಾಣ ಮತ್ತು ಹಬ್ಬಗಳ ಆಹಾರ ತಂತ್ರ", "ನಿರಂತರ ಬೆಂಬಲ"],
      },
    },
    blogsBySlug: {
      "balanced-indian-plate-sustainable-weight-management": {
        title: "ಸ್ಥಿರ ತೂಕ ನಿರ್ವಹಣೆಗೆ ಸಮತೋಲಿತ ಭಾರತೀಯ ಊಟದ ತಟ್ಟೆ ರೂಪಿಸುವ ವಿಧಾನ",
        categoryName: "ಆರೋಗ್ಯಕರ ಆಹಾರ",
        excerpt: "ತರಕಾರಿ, ಬೇಳೆ, ರೊಟ್ಟಿ ಮತ್ತು ಅನ್ನದ ಸರಿಯಾದ ಪ್ರಮಾಣದಿಂದ ಹಸಿವಿಲ್ಲದೆ ದೀರ್ಘಕಾಲದ ಚೈತನ್ಯ ಪಡೆಯಿರಿ.",
      },
      "why-crash-diets-fail-and-habit-coaching-works": {
        title: "ಕಠಿಣ ಡಯಟ್ ಏಕೆ ವಿಫಲವಾಗುತ್ತದೆ ಮತ್ತು ಸಣ್ಣ ವಾರದ ಅಭ್ಯಾಸಗಳು ಏಕೆ ಯಶಸ್ವಿಯಾಗುತ್ತವೆ",
        categoryName: "ತೂಕ ನಿರ್ವಹಣೆ",
        excerpt: "ನಿಮ್ಮ ದಿನಚರಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ಸರಳ ಅಭ್ಯಾಸಗಳು ಹೇಗೆ ಶಾಶ್ವತ ಬದಲಾವಣೆ ತರುತ್ತವೆ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.",
      },
      "20-minute-home-strength-routine-for-beginners": {
        title: "ಬ್ಯುಸಿ ಬೆಳಗ್ಗಿನ ವೇಳೆಗೆ 20 ನಿಮಿಷಗಳ ಸರಳ ಮನೆ ಶಕ್ತಿ ವ್ಯಾಯಾಮ",
        categoryName: "ಫಿಟ್‌ನೆಸ್ ದಿನಚರಿ",
        excerpt: "ಜಿಮ್ ಇಲ್ಲದೆ ಮನೆಯಲ್ಲಿಯೇ ದೇಹದ ಬಲ ಮತ್ತು ಭಂಗಿಯನ್ನು ಸುಧಾರಿಸುವ ಸುಲಭ ವಿಧಾನಗಳು.",
      },
    },
    howItWorksSteps: [
      { title: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ", desc: "ನಿಮಗೆ ಅನುಕೂಲಕರವಾದ ಸಮಯವನ್ನು ಸುಲಭವಾಗಿ ಆಯ್ಕೆಮಾಡಿ." },
      { title: "ನಿಮ್ಮ ಗುರಿಗಳನ್ನು ಚರ್ಚಿಸಿ", desc: "ನಿಮ್ಮ ದಿನಚರಿ ಮತ್ತು ಆಹಾರದ ಆದ್ಯತೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ." },
      { title: "ವೈಯಕ್ತಿಕ ಯೋಜನೆ ಪಡೆಯಿರಿ", desc: "ಪೋಷಣೆ, ಫಿಟ್‌ನೆಸ್ ಮತ್ತು ಅಭ್ಯಾಸಗಳ ಪ್ರಾಯೋಗಿಕ ಮಾರ್ಗಸೂಚಿ ಪಡೆಯಿರಿ." },
      { title: "ನಿರಂತರ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಪ್ರಗತಿ ಕಾಣಿರಿ", desc: "ನಿಯಮಿತ ಚೆಕ್-ಇನ್‌ಗಳೊಂದಿಗೆ ಬೆಂಬಲ ಪಡೆಯಿರಿ." },
    ],
    whyChooseItems: [
      { title: "ವೈಯಕ್ತಿಕ ತರಬೇತಿ", desc: "ನಿಮ್ಮ ಮನೆಯ ಆಹಾರ ಮತ್ತು ಸಮಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ರೂಪಿಸಲಾಗಿದೆ." },
      { title: "ಸ್ಥಿರ ಜೀವನಶೈಲಿ ಅಭ್ಯಾಸಗಳು", desc: "ಕಠಿಣ ಡಯಟ್ ಇಲ್ಲದೆ ದೀರ್ಘಕಾಲದ ಆರೋಗ್ಯ ಮತ್ತು ಶಕ್ತಿ." },
      { title: "ವೈಯಕ್ತಿಕ ಗಮನ", desc: "ನಿಮ್ಮ ಅಗತ್ಯಗಳಿಗೆ ತಕ್ಕಂತೆ 1-ಆನ್-1 ಮಾರ್ಗದರ್ಶನ." },
      { title: "ಹೊಂದಿಕೊಳ್ಳುವ ಕಾರ್ಯಕ್ರಮಗಳು", desc: "ಉದ್ಯೋಗಸ್ಥರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ಅನುಕೂಲಕರ." },
      { title: "ಪ್ರಗತಿ ಪರಿಶೀಲನೆ", desc: "ನಿಯಮಿತ ಫಾಲೋ-ಅಪ್ ಮತ್ತು ಅಭ್ಯಾಸಗಳ ಟ್ರ್ಯಾಕಿಂಗ್." },
      { title: "ನಿರಂತರ ಪ್ರೋತ್ಸಾಹ", desc: "ಹಬ್ಬಗಳು ಮತ್ತು ಬ್ಯುಸಿ ವಾರಗಳಲ್ಲಿಯೂ ಪ್ರಾಯೋಗಿಕ ಬೆಂಬಲ." },
    ],
    form: {
      fullName: "ಪೂರ್ಣ ಹೆಸರು",
      mobileNumber: "ಮೊಬೈಲ್ / WhatsApp ಸಂಖ್ಯೆ",
      emailOptional: "ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)",
      preferredLanguage: "ಆದ್ಯತೆಯ ಭಾಷೆ",
      city: "ನಗರ",
      wellnessGoal: "ವೆಲ್ನೆಸ್ ಗುರಿ",
      preferredTime: "ಸಮಾಲೋಚನೆಗೆ ಸೂಕ್ತ ಸಮಯ",
      messageOptional: "ಸಂದೇಶ (ಐಚ್ಛಿಕ)",
      consentLabel: "ನನ್ನ ವೆಲ್ನೆಸ್ ವಿಚಾರಣೆಗೆ ಸಂಪರ್ಕಿಸಲು ಒಪ್ಪುತ್ತೇನೆ ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಗೆ ಸಮ್ಮತಿಸುತ್ತೇನೆ.",
      whatsappOptInLabel: "ಹೌದು, WhatsApp ಮೂಲಕ ಸಮಾಲೋಚನೆ ಮಾಹಿತಿ ಕಳುಹಿಸಿ (ಐಚ್ಛಿಕ).",
      submitCta: "ಸಮಾಲೋಚನೆ ವಿನಂತಿಸಿ",
      submitting: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    },
    footer: {
      taglineDesc: "ನಿಜವಾದ ಮನೆಯೂಟ, ಸರಳ ದಿನಚರಿ ಮತ್ತು ದೀರ್ಘಕಾಲದ ಚೈತನ್ಯಕ್ಕಾಗಿ ವೈಯಕ್ತಿಕ ತರಬೇತಿ.",
      quickLinks: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
      programs: "ಕಾರ್ಯಕ್ರಮಗಳು",
      programLinks: {
        weightLoss: "ತೂಕ ಇಳಿಕೆ ಕಾರ್ಯಕ್ರಮ",
        weightGain: "ತೂಕ ಹೆಚ್ಚಳ ಕಾರ್ಯಕ್ರಮ",
        fitness: "ಫಿಟ್‌ನೆಸ್ ತರಬೇತಿ",
        nutrition: "ಪೋಷಣೆ ಮತ್ತು ಜೀವನಶೈಲಿ",
        allPrograms: "ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು",
        bookCall: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      },
      legal: "ನೀತಿಗಳು ಮತ್ತು ಹಕ್ಕು ನಿರಾಕರಣೆ",
      privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
      terms: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
      disclaimer: "ಆರೋಗ್ಯ ಹಕ್ಕು ನಿರಾಕರಣೆ",
      coachPortal: "ಕೋಚ್ ಪೋರ್ಟಲ್",
      developedBy: "Joivora Technologies ನಿಂದ ಅಭಿವೃದ್ಧಿಪಡಿಸಲಾಗಿದೆ",
      disclaimerBanner:
        "ಆರೋಗ್ಯ ಸೂಚನೆ: ವೆಲ್ನೆಸ್ ತರಬೇತಿಯು ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಜೀವನಶೈಲಿ ಬೆಂಬಲಕ್ಕಾಗಿದ್ದು, ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ಅಥವಾ ಚಿಕಿತ್ಸೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    },
    cookie: {
      title: "ಗೌಪ್ಯತೆ ಮತ್ತು ಅನಾಲಿಟಿಕ್ಸ್ ಆದ್ಯತೆಗಳು",
      desc: "ಭಾಷೆ ಮತ್ತು ಬುಕಿಂಗ್ ಸುರಕ್ಷತೆಗಾಗಿ ಅಗತ್ಯ ಕುಕೀಗಳನ್ನು ಬಳಸುತ್ತೇವೆ. ಆರೋಗ್ಯ ಅಥವಾ BMI ಮಾಹಿತಿಯನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದಿಲ್ಲ.",
      acceptAll: "ಅನಾಲಿಟಿಕ್ಸ್ ಒಪ್ಪಿ",
      essentialOnly: "ಅಗತ್ಯವಿರುವವು ಮಾತ್ರ",
    },
  },
};

export const GOAL_LABELS: Record<WellnessGoal, string> = {
  WeightLoss: "Weight loss",
  WeightGain: "Weight gain",
  FitnessImprovement: "Fitness improvement",
  HealthyLifestyle: "Healthy lifestyle",
  NutritionGuidance: "Nutrition guidance",
  GeneralWellness: "General wellness",
};
