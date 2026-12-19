import type { LanguageCode, WellnessGoal } from "@/types/wellness";

export interface PagesDictionary {
  goals: Record<WellnessGoal, string>;
  timeSlots: { value: string; label: string }[];
  formExtra: {
    namePlaceholder: string;
    cityPlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    thankYouPrefix: string;
    refLabel: string;
    confirmLine: string;
    continueWhatsapp: string;
    sendAnother: string;
    errName: string;
    errMobile: string;
    errEmail: string;
    errCity: string;
    errConsent: string;
  };
  aboutPage: {
    eyebrow: string;
    bookCall: string;
    takeAssessment: string;
    credentialsNote: string;
  };
  programsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreCta: string;
    bookCallCta: string;
    helpTitle: string;
    helpSubtitle: string;
  };
  storiesPage: {
    badge: string;
    title: string;
    subtitle: string;
    awaitingTitle: string;
    awaitingBody: string;
    bookCta: string;
    assessmentCta: string;
    watchVideo: string;
  };
  blogsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allTopics: string;
    backToJournal: string;
    readyTitle: string;
    readySubtitle: string;
    bookConsultation: string;
    share: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    studioTitle: string;
    studioSubtitle: string;
    messageWhatsapp: string;
    formTitle: string;
    formSubtitle: string;
  };
  bmiPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inputsTitle: string;
    inputsSubtitle: string;
    heightLabel: string;
    weightLabel: string;
    calculateBtn: string;
    resultLabel: string;
    underweight: string;
    healthy: string;
    overweight: string;
    obesity: string;
    wantCoaching: string;
    showEnquiry: string;
    hideEnquiry: string;
    categories: Record<string, { label: string; note: string }>;
    disclaimer: string;
  };
  assessmentPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepOf: string;
    complete: string;
    back: string;
    continueBtn: string;
    viewSummaryOnly: string;
    getSummaryGuidance: string;
    generating: string;
    summaryEyebrow: string;
    recommendedPrefix: string;
    savedBanner: string;
    book1on1: string;
    explorePrefix: string;
    retake: string;
    q1: string;
    q2: string;
    q3: string;
    q4: string;
    q5: string;
    q5Sub: string;
    q5Lang: string;
    q6: string;
    q6Sub: string;
    q6Consent: string;
  };
  bookingPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1Label: string;
    step2Label: string;
    step3Title: string;
    noSlots: string;
    confirmBtn: string;
    confirming: string;
    confirmedEyebrow: string;
    confirmedTitlePrefix: string;
    typeLabel: string;
    timeLabel: string;
    feeLabel: string;
    complimentary: string;
    shareWhatsapp: string;
    manageLink: string;
    consentText: string;
    whatsappOptIn: string;
  };
  galleryPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholderNote: string;
  };
  faqPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stillTitle: string;
    stillSubtitle: string;
    contactCta: string;
    bookCta: string;
    items: { question: string; answer: string }[];
  };
  extraBlogs: Record<string, { title: string; categoryName: string; excerpt: string; paragraphs?: string[] }>;
  programFullDesc: Record<string, { fullDescription: string; benefits: string[] }>;
}

export const PAGES_DICT: Record<LanguageCode, PagesDictionary> = {
  en: {
    goals: {
      WeightLoss: "Weight loss",
      WeightGain: "Weight gain",
      FitnessImprovement: "Fitness improvement",
      HealthyLifestyle: "Healthy lifestyle",
      NutritionGuidance: "Nutrition guidance",
      GeneralWellness: "General wellness",
    },
    timeSlots: [
      { value: "Morning (9 AM - 12 PM)", label: "Morning (9 AM - 12 PM IST)" },
      { value: "Afternoon (12 PM - 4 PM)", label: "Afternoon (12 PM - 4 PM IST)" },
      { value: "Evening (4 PM - 7 PM)", label: "Evening (4 PM - 7 PM IST)" },
      { value: "Weekend Slot", label: "Weekend Slot" },
    ],
    formExtra: {
      namePlaceholder: "e.g., Ananya Sharma",
      cityPlaceholder: "e.g., Bengaluru / Mumbai",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "Share anything helpful about your daily routine or wellness goals...",
      thankYouPrefix: "Thank You,",
      refLabel: "Reference",
      confirmLine: "Your wellness enquiry has been securely recorded. Our team will reach out during your preferred time window.",
      continueWhatsapp: "Continue on WhatsApp",
      sendAnother: "Send Another Enquiry",
      errName: "Please enter your full name",
      errMobile: "Please enter a valid mobile number",
      errEmail: "Please enter a valid email",
      errCity: "Please enter your city",
      errConsent: "Please provide consent so our coach can contact you.",
    },
    aboutPage: {
      eyebrow: "About Your Wellness Coach",
      bookCall: "Book a Discovery Call",
      takeAssessment: "Take Wellness Assessment",
      credentialsNote: "Managed cleanly in Admin Dashboard > Coach Profile so only verified credentials are published.",
    },
    programsPage: {
      eyebrow: "Personalized 1-on-1 Coaching",
      title: "Wellness Programs",
      subtitle: "Choose a focused coaching track tailored to your goals, home kitchen, and everyday schedule.",
      exploreCta: "Explore Program",
      bookCallCta: "Book Call",
      helpTitle: "Need Help Choosing a Program?",
      helpSubtitle: "Tell us your goals and our coach will recommend the ideal starting point.",
    },
    storiesPage: {
      badge: "Verified & Consent-Authorized Stories",
      title: "Client Success Stories",
      subtitle: "We strictly publish client journeys, photographs, and video reflections only after receiving explicit written consent.",
      awaitingTitle: "Awaiting Client-Authorized Stories",
      awaitingBody:
        "In alignment with our commitment to honesty and client privacy, no fabricated reviews or synthetic transformations are displayed here. Once real clients grant consent, verified stories appear automatically.",
      bookCta: "Book Your Consultation",
      assessmentCta: "Take Wellness Assessment",
      watchVideo: "Watch Video",
    },
    blogsPage: {
      eyebrow: "Wellness Journal",
      title: "Blogs & Wellness Resources",
      subtitle: "Evidence-informed, easy-to-apply guidance on nutrition, daily movement, hydration, and restorative sleep.",
      allTopics: "All Topics",
      backToJournal: "Back to Wellness Journal",
      readyTitle: "Ready for Personalized Guidance?",
      readySubtitle: "Turn these habits into a tailored weekly routine with 1-on-1 coaching.",
      bookConsultation: "Book Consultation",
      share: "Share",
    },
    contactPage: {
      eyebrow: "Get in Touch",
      title: "Contact Us",
      subtitle: "Have questions about our programs, consultation slots, or coaching style? Send us a message below.",
      studioTitle: "Studio & Support Details",
      studioSubtitle: "Configurable in Admin Dashboard > Brand & Contact Settings",
      messageWhatsapp: "Message on WhatsApp",
      formTitle: "Send an Enquiry",
      formSubtitle: "We typically respond within one business day.",
    },
    bmiPage: {
      eyebrow: "Free Wellness Screening Tool",
      title: "Interactive Adult BMI Calculator",
      subtitle: "Enter your height and weight below to view your Body Mass Index instantly—no sign-up or contact details required.",
      inputsTitle: "Adult BMI Inputs",
      inputsSubtitle: "Instant calculation — no contact details required",
      heightLabel: "Height (centimetres)",
      weightLabel: "Weight (kilograms)",
      calculateBtn: "Calculate My BMI",
      resultLabel: "Calculated Adult BMI",
      underweight: "<18.5 Underweight",
      healthy: "18.5–24.9 Healthy",
      overweight: "25–29.9 Overweight",
      obesity: "30+ Obesity Range",
      wantCoaching: "Want personalized habit coaching beyond a single number?",
      showEnquiry: "Request Optional Consultation",
      hideEnquiry: "Hide Consultation Form",
      categories: {
        "Underweight Range": {
          label: "Underweight Range",
          note: "Values below 18.5 fall in the general adult underweight screening category. A balanced nutrient-dense plan can support healthy weight and vitality.",
        },
        "Healthy Weight Range": {
          label: "Healthy Weight Range",
          note: "Values between 18.5 and 24.9 fall in the standard adult healthy screening range. Focus on balanced nutrition, strength, and restorative sleep.",
        },
        "Overweight Range": {
          label: "Overweight Range",
          note: "Values between 25.0 and 29.9 fall in the general adult overweight screening category. Gradual shifts in meals, daily movement, and sleep recovery can help.",
        },
        "Obesity Screening Range": {
          label: "Obesity Screening Range",
          note: "Values of 30.0 and above fall in the general adult obesity screening category. Structured habit coaching paired with qualified medical guidance is recommended.",
        },
      },
      disclaimer:
        "BMI is a general screening measure for adults and does not independently determine body composition, overall health, or diagnose medical conditions.",
    },
    assessmentPage: {
      eyebrow: "2-Minute Personalized Discovery",
      title: "Not Sure Where to Start? Discover Your Wellness Goals.",
      subtitle: "Answer a few quick questions about your routine and preferences to receive a tailored program recommendation.",
      stepOf: "Step",
      complete: "Complete",
      back: "Back",
      continueBtn: "Continue",
      viewSummaryOnly: "View Summary Only",
      getSummaryGuidance: "Get Summary & Request Guidance",
      generating: "Generating...",
      summaryEyebrow: "Your Personalized Wellness Summary",
      recommendedPrefix: "Recommended Focus:",
      savedBanner: "Your guidance request has been saved. Our coach will connect with you shortly.",
      book1on1: "Book Your 1-on-1 Consultation",
      explorePrefix: "Explore",
      retake: "Retake Assessment",
      q1: "1. What is your primary wellness goal right now?",
      q2: "2. How would you describe your current activity level?",
      q3: "3. Which daily lifestyle routine sounds most like yours?",
      q4: "4. Which coaching format do you prefer?",
      q5: "5. Preferred schedule & language",
      q5Sub: "Choose your ideal consultation time window.",
      q5Lang: "Preferred Coaching Language",
      q6: "6. Receive Your Summary (Optional Coach Follow-up)",
      q6Sub: "View your tailored recommendation immediately, or add your contact details to request 1-on-1 guidance.",
      q6Consent: "I consent to be contacted by the wellness coach with personalized program guidance based on my responses.",
    },
    bookingPage: {
      eyebrow: "1-on-1 Discovery & Coaching",
      title: "Book Your Consultation",
      subtitle: "Select a consultation type, choose an open date and time slot, and confirm your appointment in under a minute.",
      step1Label: "1. Consultation Type & Date",
      step2Label: "2. Select Available Time Slot",
      step3Title: "3. Your Contact Details",
      noSlots: "No slots open on this date (Sunday / holiday). Please pick Monday–Saturday.",
      confirmBtn: "Confirm Consultation Booking",
      confirming: "Confirming Consultation...",
      confirmedEyebrow: "Booking Confirmed",
      confirmedTitlePrefix: "We look forward to speaking with you,",
      typeLabel: "Consultation Type",
      timeLabel: "Scheduled Time",
      feeLabel: "Fee Status",
      complimentary: "Complimentary Discovery Call",
      shareWhatsapp: "Share Booking on WhatsApp",
      manageLink: "Manage / Reschedule Link",
      consentText: "I consent to receive consultation confirmation and coaching contact.",
      whatsappOptIn: "Send booking reminders via WhatsApp (optional).",
    },
    galleryPage: {
      eyebrow: "Visual Inspiration",
      title: "Wellness Gallery",
      subtitle: "Illustrative nutrition, movement, and studio visuals—replaceable anytime via Admin Dashboard > Gallery.",
      placeholderNote: "Temporary studio visual (editable in Admin CMS)",
    },
    faqPage: {
      eyebrow: "Clarity & Expectations",
      title: "Frequently Asked Questions",
      subtitle: "Everything you may want to know before booking your discovery consultation.",
      stillTitle: "Still Have a Question?",
      stillSubtitle: "Reach out via our contact form or chat directly on WhatsApp.",
      contactCta: "Contact Us",
      bookCta: "Book Consultation",
      items: [
        {
          question: "How does personalized wellness coaching work?",
          answer:
            "We begin with a 1-on-1 discovery consultation to understand your current routine, food preferences, activity level, and goals. From there, you receive a tailored weekly nutrition, movement, and habit roadmap.",
        },
        {
          question: "Do I have to give up traditional home-cooked Indian meals?",
          answer:
            "Not at all. Every plan is designed around your everyday kitchen—including dal, rice, roti, millets, vegetables, curd, and regional favourites.",
        },
        {
          question: "Are coaching sessions available online and in multiple languages?",
          answer:
            "Yes! Consultations are conducted online so you can join from anywhere, with support in English, Hindi, and Kannada.",
        },
        {
          question: "Is this coaching a medical treatment or clinical diet prescription?",
          answer:
            "No. Wellness and lifestyle coaching provides educational habit guidance and accountability. Please consult your physician for medical care.",
        },
        {
          question: "Can I reschedule or cancel a consultation after booking?",
          answer:
            "Yes. Once your consultation is confirmed, you receive a secure booking management link to reschedule or cancel directly.",
        },
      ],
    },
    extraBlogs: {},
    programFullDesc: {},
  },
  hi: {
    goals: {
      WeightLoss: "वजन घटाना",
      WeightGain: "वजन बढ़ाना",
      FitnessImprovement: "फिटनेस सुधार",
      HealthyLifestyle: "स्वस्थ जीवनशैली",
      NutritionGuidance: "पोषण मार्गदर्शन",
      GeneralWellness: "सामान्य स्वास्थ्य",
    },
    timeSlots: [
      { value: "Morning (9 AM - 12 PM)", label: "सुबह (9 AM - 12 PM IST)" },
      { value: "Afternoon (12 PM - 4 PM)", label: "दोपहर (12 PM - 4 PM IST)" },
      { value: "Evening (4 PM - 7 PM)", label: "शाम (4 PM - 7 PM IST)" },
      { value: "Weekend Slot", label: "सप्ताहांत स्लॉट" },
    ],
    formExtra: {
      namePlaceholder: "उदा., अनन्या शर्मा",
      cityPlaceholder: "उदा., बेंगलुरु / मुंबई",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "अपनी दिनचर्या या स्वास्थ्य लक्ष्यों के बारे में लिखें...",
      thankYouPrefix: "धन्यवाद,",
      refLabel: "संदर्भ संख्या",
      confirmLine: "आपका वेलनेस अनुरोध सुरक्षित रूप से दर्ज कर लिया गया है। हमारी टीम शीघ्र संपर्क करेगी।",
      continueWhatsapp: "WhatsApp पर जारी रखें",
      sendAnother: "एक और अनुरोध भेजें",
      errName: "कृपया अपना पूरा नाम लिखें",
      errMobile: "कृपया मान्य मोबाइल नंबर लिखें",
      errEmail: "कृपया मान्य ईमेल लिखें",
      errCity: "कृपया अपना शहर लिखें",
      errConsent: "कृपया संपर्क की सहमति प्रदान करें।",
    },
    aboutPage: {
      eyebrow: "अपनी वेलनेस कोच के बारे में",
      bookCall: "परामर्श कॉल बुक करें",
      takeAssessment: "वेलनेस मूल्यांकन लें",
      credentialsNote: "एडमिन डैशबोर्ड > कोच प्रोफ़ाइल से केवल सत्यापित प्रमाणपत्र प्रकाशित किए जाते हैं।",
    },
    programsPage: {
      eyebrow: "व्यक्तिगत 1-ऑन-1 कोचिंग",
      title: "वेलनेस कार्यक्रम",
      subtitle: "अपने लक्ष्यों, घरेलू भोजन और दैनिक समय के अनुसार उपयुक्त कोचिंग चुनें।",
      exploreCta: "कार्यक्रम देखें",
      bookCallCta: "कॉल बुक करें",
      helpTitle: "सही कार्यक्रम चुनने में मदद चाहिए?",
      helpSubtitle: "अपने लक्ष्य बताएं और हमारी कोच आपको सही शुरुआत सुझाएंगी।",
    },
    storiesPage: {
      badge: "सत्यापित एवं सहमति-प्राप्त कहानियाँ",
      title: "ग्राहक सफलता की कहानियाँ",
      subtitle: "हम ग्राहक की लिखित सहमति मिलने के बाद ही उनके अनुभव, फोटो और वीडियो साझा करते हैं।",
      awaitingTitle: "सत्यापित ग्राहक अनुभव जल्द जुड़ेंगे",
      awaitingBody: "ईमानदारी और गोपनीयता के प्रति हमारी प्रतिबद्धता के कारण यहाँ कोई नकली समीक्षा नहीं दिखाई जाती।",
      bookCta: "परामर्श बुक करें",
      assessmentCta: "वेलनेस मूल्यांकन लें",
      watchVideo: "वीडियो देखें",
    },
    blogsPage: {
      eyebrow: "वेलनेस जर्नल",
      title: "ब्लॉग और स्वास्थ्य संसाधन",
      subtitle: "पोषण, दैनिक व्यायाम, हाइड्रेशन और बेहतर नींद पर सरल व उपयोगी लेख।",
      allTopics: "सभी विषय",
      backToJournal: "ब्लॉग सूची पर लौटें",
      readyTitle: "व्यक्तिगत मार्गदर्शन के लिए तैयार हैं?",
      readySubtitle: "1-ऑन-1 कोचिंग के साथ इन आदतों को अपनी दिनचर्या बनाएं।",
      bookConsultation: "परामर्श बुक करें",
      share: "साझा करें",
    },
    contactPage: {
      eyebrow: "संपर्क करें",
      title: "हमसे संपर्क करें",
      subtitle: "कार्यक्रमों या परामर्श समय के बारे में प्रश्न हैं? नीचे संदेश भेजें।",
      studioTitle: "स्टूडियो और सहायता विवरण",
      studioSubtitle: "एडमिन डैशबोर्ड > ब्रांड सेटिंग्स से संपादित करें",
      messageWhatsapp: "WhatsApp पर संदेश भेजें",
      formTitle: "पूछताछ भेजें",
      formSubtitle: "हम आमतौर पर एक कार्य दिवस में उत्तर देते हैं।",
    },
    bmiPage: {
      eyebrow: "निःशुल्क स्वास्थ्य जांच टूल",
      title: "इंटरैक्टिव वयस्क BMI कैलकुलेटर",
      subtitle: "तुरंत अपना BMI जानने के लिए ऊँचाई और वजन दर्ज करें—किसी संपर्क विवरण की आवश्यकता नहीं।",
      inputsTitle: "वयस्क BMI विवरण",
      inputsSubtitle: "त्वरित गणना — बिना किसी पंजीकरण के",
      heightLabel: "ऊँचाई (सेंटीमीटर)",
      weightLabel: "वजन (किलोग्राम)",
      calculateBtn: "मेरा BMI देखें",
      resultLabel: "गणना किया गया वयस्क BMI",
      underweight: "<18.5 कम वजन",
      healthy: "18.5–24.9 स्वस्थ",
      overweight: "25–29.9 अधिक वजन",
      obesity: "30+ मोटापा श्रेणी",
      wantCoaching: "एक संख्या से आगे व्यक्तिगत आदत कोचिंग चाहते हैं?",
      showEnquiry: "वैकल्पिक परामर्श अनुरोध",
      hideEnquiry: "फ़ॉर्म छिपाएँ",
      categories: {
        "Underweight Range": { label: "कम वजन श्रेणी", note: "18.5 से कम मान वयस्क कम वजन स्क्रीनिंग श्रेणी में आता है। पोषक आहार और स्ट्रेंथ योजना मदद कर सकती है।" },
        "Healthy Weight Range": { label: "स्वस्थ वजन श्रेणी", note: "18.5 से 24.9 के बीच मान मानक स्वस्थ श्रेणी में आता है। संतुलित भोजन और अच्छी नींद जारी रखें।" },
        "Overweight Range": { label: "अधिक वजन श्रेणी", note: "25.0 से 29.9 का मान अधिक वजन स्क्रीनिंग श्रेणी में आता है। धीरे-धीरे आदतों में सुधार लाभदायक है।" },
        "Obesity Screening Range": { label: "मोटापा स्क्रीनिंग श्रेणी", note: "30.0 या अधिक मान इस श्रेणी में आता है। व्यक्तिगत कोचिंग और चिकित्सकीय सलाह की अनुशंसा की जाती है।" },
      },
      disclaimer: "BMI वयस्कों के लिए केवल एक सामान्य स्क्रीनिंग माप है और यह किसी चिकित्सीय स्थिति का निदान नहीं करता।",
    },
    assessmentPage: {
      eyebrow: "2-मिनट व्यक्तिगत खोज",
      title: "समझ नहीं आ रहा कहाँ से शुरू करें? अपने वेलनेस लक्ष्य जानें।",
      subtitle: "अपनी दिनचर्या के अनुसार सही कार्यक्रम सुझाव पाने के लिए कुछ आसान प्रश्नों के उत्तर दें।",
      stepOf: "चरण",
      complete: "पूर्ण",
      back: "पीछे",
      continueBtn: "आगे बढ़ें",
      viewSummaryOnly: "केवल सारांश देखें",
      getSummaryGuidance: "सारांश पाएं और मार्गदर्शन मांगें",
      generating: "तैयार हो रहा है...",
      summaryEyebrow: "आपका व्यक्तिगत वेलनेस सारांश",
      recommendedPrefix: "सुझाया गया लक्ष्य:",
      savedBanner: "आपका अनुरोध सुरक्षित कर लिया गया है। हमारी कोच शीघ्र संपर्क करेंगी।",
      book1on1: "1-ऑन-1 परामर्श बुक करें",
      explorePrefix: "देखें:",
      retake: "फिर से मूल्यांकन करें",
      q1: "1. अभी आपका मुख्य वेलनेस लक्ष्य क्या है?",
      q2: "2. आपकी वर्तमान शारीरिक गतिविधि कैसी है?",
      q3: "3. आपकी दैनिक जीवनशैली कैसी है?",
      q4: "4. आप किस प्रकार की कोचिंग पसंद करते हैं?",
      q5: "5. पसंदीदा समय और भाषा",
      q5Sub: "परामर्श के लिए उपयुक्त समय चुनें।",
      q5Lang: "पसंदीदा भाषा",
      q6: "6. अपना सारांश प्राप्त करें (वैकल्पिक कोच संपर्क)",
      q6Sub: "तुरंत सुझाव देखें या व्यक्तिगत मार्गदर्शन के लिए संपर्क विवरण जोड़ें।",
      q6Consent: "मैं अपने उत्तरों के आधार पर कोच द्वारा संपर्क किए जाने की सहमति देता/देती हूँ।",
    },
    bookingPage: {
      eyebrow: "1-ऑन-1 परामर्श बुकिंग",
      title: "अपना परामर्श बुक करें",
      subtitle: "परामर्श का प्रकार, तिथि और उपलब्ध समय चुनकर अपनी अपॉइंटमेंट पक्की करें।",
      step1Label: "1. परामर्श प्रकार और तिथि",
      step2Label: "2. उपलब्ध समय चुनें",
      step3Title: "3. आपका संपर्क विवरण",
      noSlots: "इस तिथि पर कोई स्लॉट उपलब्ध नहीं है। कृपया सोमवार–शनिवार चुनें।",
      confirmBtn: "परामर्श बुकिंग पक्की करें",
      confirming: "बुकिंग हो रही है...",
      confirmedEyebrow: "बुकिंग पक्की हुई",
      confirmedTitlePrefix: "हम आपसे बात करने के लिए उत्सुक हैं,",
      typeLabel: "परामर्श प्रकार",
      timeLabel: "निर्धारित समय",
      feeLabel: "शुल्क स्थिति",
      complimentary: "निःशुल्क परिचय कॉल",
      shareWhatsapp: "WhatsApp पर साझा करें",
      manageLink: "बुकिंग बदलें / रद्द करें",
      consentText: "मैं बुकिंग पुष्टि और कोचिंग संपर्क के लिए सहमत हूँ।",
      whatsappOptIn: "WhatsApp पर रिमाइंडर प्राप्त करें (वैकल्पिक)।",
    },
    galleryPage: {
      eyebrow: "दृश्य प्रेरणा",
      title: "वेलनेस गैलरी",
      subtitle: "पोषण, व्यायाम और स्टूडियो के चित्र—एडमिन डैशबोर्ड से कभी भी बदले जा सकते हैं।",
      placeholderNote: "अस्थायी स्टूडियो चित्र (एडमिन CMS में संपादन योग्य)",
    },
    faqPage: {
      eyebrow: "स्पष्टता और जानकारी",
      title: "अक्सर पूछे जाने वाले प्रश्न",
      subtitle: "परामर्श बुक करने से पहले उपयोगी जानकारी।",
      stillTitle: "क्या कोई अन्य प्रश्न है?",
      stillSubtitle: "संपर्क फ़ॉर्म भरें या WhatsApp पर सीधे बात करें।",
      contactCta: "संपर्क करें",
      bookCta: "परामर्श बुक करें",
      items: [
        {
          question: "व्यक्तिगत वेलनेस कोचिंग कैसे काम करती है?",
          answer: "हम आपकी दिनचर्या, भोजन की पसंद और लक्ष्यों को समझने के लिए 1-ऑन-1 कॉल से शुरुआत करते हैं, फिर साप्ताहिक योजना तैयार करते हैं।",
        },
        {
          question: "क्या मुझे घर का भारतीय भोजन छोड़ना होगा?",
          answer: "बिल्कुल नहीं। दाल, चावल, रोटी, सब्ज़ी और दही जैसे घरेलू भोजन के साथ ही योजना बनाई जाती है।",
        },
        {
          question: "क्या सत्र ऑनलाइन और विभिन्न भाषाओं में उपलब्ध हैं?",
          answer: "हाँ, आप कहीं से भी ऑनलाइन जुड़ सकते हैं—अंग्रेज़ी, हिन्दी और कन्नड़ में सहायता उपलब्ध है।",
        },
      ],
    },
    extraBlogs: {
      "hydration-cadence-for-energy-and-digestion": {
        title: "ऊर्जा और पाचन के लिए सरल हाइड्रेशन की आदतें",
        categoryName: "हाइड्रेशन",
        excerpt: "सही समय पर पानी और हर्बल पेय कैसे दिनभर की थकान कम करते हैं।",
      },
      "sleep-and-recovery-missing-pillar-of-wellness": {
        title: "नींद और रिकवरी: स्वस्थ वजन संतुलन का अनदेखा स्तंभ",
        categoryName: "नींद और रिकवरी",
        excerpt: "7–8 घंटे की अच्छी नींद भूख और ऊर्जा को कैसे संतुलित रखती है।",
      },
      "nutrient-dense-whole-foods-for-healthy-weight-gain": {
        title: "स्वस्थ वजन बढ़ाने के लिए पौष्टिक संपूर्ण आहार",
        categoryName: "स्वस्थ जीवनशैली",
        excerpt: "बिना भारीपन महसूस किए मेवे, बीज, फल और स्मूदी से पोषण कैसे बढ़ाएँ।",
      },
    },
    programFullDesc: {},
  },
  kn: {
    goals: {
      WeightLoss: "ತೂಕ ಇಳಿಕೆ",
      WeightGain: "ತೂಕ ಹೆಚ್ಚಳ",
      FitnessImprovement: "ಫಿಟ್‌ನೆಸ್ ಸುಧಾರಣೆ",
      HealthyLifestyle: "ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ",
      NutritionGuidance: "ಪೋಷಣಾ ಮಾರ್ಗದರ್ಶನ",
      GeneralWellness: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ",
    },
    timeSlots: [
      { value: "Morning (9 AM - 12 PM)", label: "ಬೆಳಗ್ಗೆ (9 AM - 12 PM IST)" },
      { value: "Afternoon (12 PM - 4 PM)", label: "ಮಧ್ಯಾಹ್ನ (12 PM - 4 PM IST)" },
      { value: "Evening (4 PM - 7 PM)", label: "ಸಂಜೆ (4 PM - 7 PM IST)" },
      { value: "Weekend Slot", label: "ವಾರಾಂತ್ಯದ ಸಮಯ" },
    ],
    formExtra: {
      namePlaceholder: "ಉದಾ., ಅನನ್ಯ ಶರ್ಮಾ",
      cityPlaceholder: "ಉದಾ., ಬೆಂಗಳೂರು / ಮೈಸೂರು",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "ನಿಮ್ಮ ದಿನಚರಿ ಅಥವಾ ಆರೋಗ್ಯ ಗುರಿಗಳ ಬಗ್ಗೆ ಇಲ್ಲಿ ಬರೆಯಿರಿ...",
      thankYouPrefix: "ಧನ್ಯವಾದಗಳು,",
      refLabel: "ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ",
      confirmLine: "ನಿಮ್ಮ ವೆಲ್ನೆಸ್ ವಿಚಾರಣೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ. ನಮ್ಮ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತದೆ.",
      continueWhatsapp: "WhatsApp ನಲ್ಲಿ ಮುಂದುವರಿಸಿ",
      sendAnother: "ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      errName: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      errMobile: "ದಯವಿಟ್ಟು ಮಾನ್ಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      errEmail: "ದಯವಿಟ್ಟು ಮಾನ್ಯ ಇಮೇಲ್ ನಮೂದಿಸಿ",
      errCity: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ನಗರವನ್ನು ನಮೂದಿಸಿ",
      errConsent: "ದಯವಿಟ್ಟು ಸಂಪರ್ಕಿಸಲು ಸಮ್ಮತಿ ನೀಡಿ.",
    },
    aboutPage: {
      eyebrow: "ನಿಮ್ಮ ವೆಲ್ನೆಸ್ ಕೋಚ್ ಬಗ್ಗೆ",
      bookCall: "ಪರಿಚಯ ಕರೆ ಬುಕ್ ಮಾಡಿ",
      takeAssessment: "ವೆಲ್ನೆಸ್ ಮೌಲ್ಯಮಾಪನ ತೆಗೆದುಕೊಳ್ಳಿ",
      credentialsNote: "ಕೇವಲ ಪರಿಶೀಲಿಸಿದ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಮಾತ್ರ ಪ್ರಕಟಿಸಲು ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ನಿರ್ವಹಿಸಲಾಗಿದೆ.",
    },
    programsPage: {
      eyebrow: "ವೈಯಕ್ತಿಕ 1-ಆನ್-1 ಕೋಚಿಂಗ್",
      title: "ವೆಲ್ನೆಸ್ ಕಾರ್ಯಕ್ರಮಗಳು",
      subtitle: "ನಿಮ್ಮ ಗುರಿಗಳು, ಮನೆಯ ಅಡುಗೆ ಮತ್ತು ದೈನಂದಿನ ಸಮಯಕ್ಕೆ ತಕ್ಕ ಕೋಚಿಂಗ್ ಮಾರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      exploreCta: "ಕಾರ್ಯಕ್ರಮ ನೋಡಿ",
      bookCallCta: "ಕರೆ ಬುಕ್ ಮಾಡಿ",
      helpTitle: "ಸರಿಯಾದ ಕಾರ್ಯಕ್ರಮ ಆಯ್ಕೆಮಾಡಲು ಸಹಾಯ ಬೇಕೇ?",
      helpSubtitle: "ನಿಮ್ಮ ಗುರಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ, ನಮ್ಮ ಕೋಚ್ ನಿಮಗೆ ಸೂಕ್ತವಾದ ಆರಂಭವನ್ನು ಸೂಚಿಸುತ್ತಾರೆ.",
    },
    storiesPage: {
      badge: "ಪರಿಶೀಲಿಸಿದ ಮತ್ತು ಸಮ್ಮತಿ-ಪಡೆದ ಕಥೆಗಳು",
      title: "ಗ್ರಾಹಕರ ಯಶೋಗಾಥೆಗಳು",
      subtitle: "ಗ್ರಾಹಕರ ಲಿಖಿತ ಸಮ್ಮತಿ ಪಡೆದ ನಂತರವೇ ನಾವು ಅವರ ಅನುಭವ, ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊಗಳನ್ನು ಪ್ರಕಟಿಸುತ್ತೇವೆ.",
      awaitingTitle: "ಗ್ರಾಹಕರ ಸಮ್ಮತಿಯೊಂದಿಗೆ ಕಥೆಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿವೆ",
      awaitingBody:
        "ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಗ್ರಾಹಕರ ಗೌಪ್ಯತೆಗೆ ಬದ್ಧವಾಗಿರುವುದರಿಂದ ಇಲ್ಲಿ ಯಾವುದೇ ನಕಲಿ ವಿಮರ್ಶೆಗಳನ್ನು ತೋರಿಸಲಾಗುವುದಿಲ್ಲ. ಸಮ್ಮತಿ ಪಡೆದ ನಂತರ ಸತ್ಯ ಕಥೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
      bookCta: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      assessmentCta: "ವೆಲ್ನೆಸ್ ಮೌಲ್ಯಮಾಪನ ತೆಗೆದುಕೊಳ್ಳಿ",
      watchVideo: "ವೀಡಿಯೊ ನೋಡಿ",
    },
    blogsPage: {
      eyebrow: "ವೆಲ್ನೆಸ್ ಜರ್ನಲ್",
      title: "ಬ್ಲಾಗ್‌ಗಳು ಮತ್ತು ಆರೋಗ್ಯ ಸಂಪನ್ಮೂಲಗಳು",
      subtitle: "ಪೋಷಣೆ, ದೈನಂದಿನ ಚಟುವಟಿಕೆ, ಹೈಡ್ರೇಶನ್ ಮತ್ತು ಉತ್ತಮ ನಿದ್ರೆಯ ಕುರಿತು ಪ್ರಾಯೋಗಿಕ ಲೇಖನಗಳು.",
      allTopics: "ಎಲ್ಲಾ ವಿಷಯಗಳು",
      backToJournal: "ಲೇಖನಗಳ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ",
      readyTitle: "ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಸಿದ್ಧರಿದ್ದೀರಾ?",
      readySubtitle: "1-ಆನ್-1 ಕೋಚಿಂಗ್ ಮೂಲಕ ಈ ಅಭ್ಯಾಸಗಳನ್ನು ನಿಮ್ಮ ದಿನಚರಿಯನ್ನಾಗಿ ಮಾಡಿಕೊಳ್ಳಿ.",
      bookConsultation: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      share: "ಹಂಚಿಕೊಳ್ಳಿ",
    },
    contactPage: {
      eyebrow: "ಸಂಪರ್ಕಿಸಿ",
      title: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
      subtitle: "ಕಾರ್ಯಕ್ರಮಗಳು, ಸಮಾಲೋಚನೆ ಸಮಯ ಅಥವಾ ಕೋಚಿಂಗ್ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ಕೆಳಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
      studioTitle: "ಸ್ಟುಡಿಯೋ ಮತ್ತು ಸಹಾಯ ವಿವರಗಳು",
      studioSubtitle: "ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ > ಬ್ರಾಂಡ್ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು",
      messageWhatsapp: "WhatsApp ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ",
      formTitle: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      formSubtitle: "ನಾವು ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ಕೆಲಸದ ದಿನದಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇವೆ.",
    },
    bmiPage: {
      eyebrow: "ಉಚಿತ ಆರೋಗ್ಯ ತಪಾಸಣಾ ಸಾಧನ",
      title: "ವಯಸ್ಕರ BMI ಕ್ಯಾಲ್ಕುಲೇಟರ್",
      subtitle: "ನಿಮ್ಮ BMI ಫಲಿತಾಂಶವನ್ನು ತಕ್ಷಣವೇ ನೋಡಲು ಎತ್ತರ ಮತ್ತು ತೂಕವನ್ನು ನಮೂದಿಸಿ—ಯಾವುದೇ ಸಂಪರ್ಕ ಮಾಹಿತಿ ಅಗತ್ಯವಿಲ್ಲ.",
      inputsTitle: "ವಯಸ್ಕರ BMI ವಿವರಗಳು",
      inputsSubtitle: "ತಕ್ಷಣದ ಲೆಕ್ಕಾಚಾರ — ಯಾವುದೇ ನೋಂದಣಿ ಅಗತ್ಯವಿಲ್ಲ",
      heightLabel: "ಎತ್ತರ (ಸೆಂಟಿಮೀಟರ್‌ಗಳಲ್ಲಿ)",
      weightLabel: "ತೂಕ (ಕಿಲೋಗ್ರಾಂಗಳಲ್ಲಿ)",
      calculateBtn: "ನನ್ನ BMI ಲೆಕ್ಕಹಾಕಿ",
      resultLabel: "ಲೆಕ್ಕಾಚಾರ ಮಾಡಿದ BMI",
      underweight: "<18.5 ಕಡಿಮೆ ತೂಕ",
      healthy: "18.5–24.9 ಆರೋಗ್ಯಕರ",
      overweight: "25–29.9 ಅಧಿಕ ತೂಕ",
      obesity: "30+ ಬೊಜ್ಜು ವರ್ಗ",
      wantCoaching: "ಒಂದು ಸಂಖ್ಯೆಯ ಜೊತೆಗೆ ವೈಯಕ್ತಿಕ ಅಭ್ಯಾಸ ತರಬೇತಿ ಬೇಕೇ?",
      showEnquiry: "ಐಚ್ಛಿಕ ಸಮಾಲೋಚನೆ ವಿನಂತಿಸಿ",
      hideEnquiry: "ಫಾರ್ಮ್ ಮುಚ್ಚಿ",
      categories: {
        "Underweight Range": {
          label: "ಕಡಿಮೆ ತೂಕ ವ್ಯಾಪ್ತಿ",
          note: "18.5 ಕ್ಕಿಂತ ಕಡಿಮೆ ಮೌಲ್ಯವು ವಯಸ್ಕರ ಕಡಿಮೆ ತೂಕದ ವರ್ಗದಲ್ಲಿ ಬರುತ್ತದೆ. ಪೌಷ್ಟಿಕ ಆಹಾರ ಮತ್ತು ಶಕ್ತಿ ವ್ಯಾಯಾಮವು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        },
        "Healthy Weight Range": {
          label: "ಆರೋಗ್ಯಕರ ತೂಕ ವ್ಯಾಪ್ತಿ",
          note: "18.5 ಮತ್ತು 24.9 ನಡುವಿನ ಮೌಲ್ಯವು ಸಾಮಾನ್ಯ ಆರೋಗ್ಯಕರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ. ಸಮತೋಲಿತ ಆಹಾರ ಮತ್ತು ಉತ್ತಮ ನಿದ್ರೆಯನ್ನು ಮುಂದುವರಿಸಿ.",
        },
        "Overweight Range": {
          label: "ಅಧಿಕ ತೂಕ ವ್ಯಾಪ್ತಿ",
          note: "25.0 ಮತ್ತು 29.9 ನಡುವಿನ ಮೌಲ್ಯವು ಅಧಿಕ ತೂಕದ ವರ್ಗದಲ್ಲಿದೆ. ಆಹಾರ ಮತ್ತು ದೈನಂದಿನ ಚಟುವಟಿಕೆಯಲ್ಲಿ ನಿಧಾನಗತಿಯ ಬದಲಾವಣೆಗಳು ಸಹಕಾರಿ.",
        },
        "Obesity Screening Range": {
          label: "ಬೊಜ್ಜು ತಪಾಸಣಾ ವ್ಯಾಪ್ತಿ",
          note: "30.0 ಮತ್ತು ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯವು ಈ ವರ್ಗದಲ್ಲಿ ಬರುತ್ತದೆ. ವೈಯಕ್ತಿಕ ಕೋಚಿಂಗ್ ಜೊತೆಗೆ ವೈದ್ಯಕೀಯ ಸಲಹೆಯನ್ನು ಪಡೆಯುವುದು ಉತ್ತಮ.",
        },
      },
      disclaimer: "BMI ವಯಸ್ಕರಿಗೆ ಸಾಮಾನ್ಯ ತಪಾಸಣಾ ಅಳತೆಯಾಗಿದ್ದು, ಇದು ಸ್ವತಂತ್ರವಾಗಿ ಆರೋಗ್ಯ ಸ್ಥಿತಿಯನ್ನು ಅಥವಾ ರೋಗವನ್ನು ನಿರ್ಧರಿಸುವುದಿಲ್ಲ.",
    },
    assessmentPage: {
      eyebrow: "2-ನಿಮಿಷದ ವೈಯಕ್ತಿಕ ಅನ್ವೇಷಣೆ",
      title: "ಎಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಬೇಕು ಎಂದು ತಿಳಿಯುತ್ತಿಲ್ಲವೇ? ನಿಮ್ಮ ವೆಲ್ನೆಸ್ ಗುರಿಗಳನ್ನು ತಿಳಿಯಿರಿ.",
      subtitle: "ನಿಮ್ಮ ದಿನಚರಿಗೆ ತಕ್ಕ ಕಾರ್ಯಕ್ರಮ ಸಲಹೆ ಪಡೆಯಲು ಕೆಲವು ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.",
      stepOf: "ಹಂತ",
      complete: "ಪೂರ್ಣಗೊಂಡಿದೆ",
      back: "ಹಿಂದೆ",
      continueBtn: "ಮುಂದುವರಿಸಿ",
      viewSummaryOnly: "ಸಾರಾಂಶ ಮಾತ್ರ ನೋಡಿ",
      getSummaryGuidance: "ಸಾರಾಂಶ ಪಡೆಯಿರಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ಕೇಳಿ",
      generating: "ಸಿದ್ಧವಾಗುತ್ತಿದೆ...",
      summaryEyebrow: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ವೆಲ್ನೆಸ್ ಸಾರಾಂಶ",
      recommendedPrefix: "ಸೂಚಿಸಿದ ವಿಭಾಗ:",
      savedBanner: "ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶನ ವಿನಂತಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ. ನಮ್ಮ ಕೋಚ್ ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.",
      book1on1: "1-ಆನ್-1 ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      explorePrefix: "ನೋಡಿ:",
      retake: "ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ",
      q1: "1. ಈಗ ನಿಮ್ಮ ಪ್ರಮುಖ ವೆಲ್ನೆಸ್ ಗುರಿ ಯಾವುದು?",
      q2: "2. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ದೈಹಿಕ ಚಟುವಟಿಕೆಯ ಮಟ್ಟ ಹೇಗಿದೆ?",
      q3: "3. ನಿಮ್ಮ ದೈನಂದಿನ ಜೀವನಶೈಲಿ ಹೇಗಿದೆ?",
      q4: "4. ನೀವು ಯಾವ ರೀತಿಯ ಕೋಚಿಂಗ್ ಬಯಸುತ್ತೀರಿ?",
      q5: "5. ಸೂಕ್ತ ಸಮಯ ಮತ್ತು ಭಾಷೆ",
      q5Sub: "ಸಮಾಲೋಚನೆಗೆ ನಿಮಗೆ ಅನುಕೂಲಕರ ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      q5Lang: "ಆದ್ಯತೆಯ ಭಾಷೆ",
      q6: "6. ನಿಮ್ಮ ಸಾರಾಂಶವನ್ನು ಪಡೆಯಿರಿ (ಐಚ್ಛಿಕ ಕೋಚ್ ಸಂಪರ್ಕ)",
      q6Sub: "ತಕ್ಷಣ ಸಲಹೆ ನೋಡಿ ಅಥವಾ 1-ಆನ್-1 ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ.",
      q6Consent: "ನನ್ನ ಉತ್ತರಗಳ ಆಧಾರದ ಮೇಲೆ ಕೋಚ್ ಸಂಪರ್ಕಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.",
    },
    bookingPage: {
      eyebrow: "1-ಆನ್-1 ಸಮಾಲೋಚನೆ",
      title: "ನಿಮ್ಮ ಸಮಾಲೋಚನೆಯನ್ನು ಬುಕ್ ಮಾಡಿ",
      subtitle: "ಸಮಾಲೋಚನೆಯ ವಿಧ, ದಿನಾಂಕ ಮತ್ತು ಲಭ್ಯವಿರುವ ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ತಕ್ಷಣ ದೃಢೀಕರಿಸಿ.",
      step1Label: "1. ಸಮಾಲೋಚನೆ ವಿಧ ಮತ್ತು ದಿನಾಂಕ",
      step2Label: "2. ಲಭ್ಯವಿರುವ ಸಮಯ ಆಯ್ಕೆಮಾಡಿ",
      step3Title: "3. ನಿಮ್ಮ ಸಂಪರ್ಕ ವಿವರಗಳು",
      noSlots: "ಈ ದಿನಾಂಕದಂದು ಸಮಯ ಲಭ್ಯವಿಲ್ಲ (ಭಾನುವಾರ / ರಜೆ). ದಯವಿಟ್ಟು ಸೋಮವಾರ–ಶನಿವಾರ ಆಯ್ಕೆಮಾಡಿ.",
      confirmBtn: "ಸಮಾಲೋಚನೆ ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸಿ",
      confirming: "ದೃಢೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
      confirmedEyebrow: "ಬುಕಿಂಗ್ ದೃಢಪಟ್ಟಿದೆ",
      confirmedTitlePrefix: "ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಲು ನಾವು ಎದುರು ನೋಡುತ್ತಿದ್ದೇವೆ,",
      typeLabel: "ಸಮಾಲೋಚನೆ ವಿಧ",
      timeLabel: "ನಿಗದಿತ ಸಮಯ",
      feeLabel: "ಶುಲ್ಕ ಸ್ಥಿತಿ",
      complimentary: "ಉಚಿತ ಪರಿಚಯ ಕರೆ",
      shareWhatsapp: "WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",
      manageLink: "ಬದಲಾಯಿಸಿ / ರದ್ದುಗೊಳಿಸಿ ಲಿಂಕ್",
      consentText: "ಸಮಾಲೋಚನೆ ದೃಢೀಕರಣ ಮತ್ತು ಸಂಪರ್ಕಕ್ಕೆ ನಾನು ಸಮ್ಮತಿಸುತ್ತೇನೆ.",
      whatsappOptIn: "WhatsApp ಮೂಲಕ ನೆನಪಿಸುವ ಸಂದೇಶ ಕಳುಹಿಸಿ (ಐಚ್ಛಿಕ).",
    },
    galleryPage: {
      eyebrow: "ದೃಶ್ಯ ಸ್ಫೂರ್ತಿ",
      title: "ವೆಲ್ನೆಸ್ ಗ್ಯಾಲರಿ",
      subtitle: "ಪೋಷಣೆ, ವ್ಯಾಯಾಮ ಮತ್ತು ಸ್ಟುಡಿಯೋ ಚಿತ್ರಗಳು—ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು.",
      placeholderNote: "ತಾತ್ಕಾಲಿಕ ಸ್ಟುಡಿಯೋ ಚಿತ್ರ (ಅಡ್ಮಿನ್ CMS ನಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು)",
    },
    faqPage: {
      eyebrow: "ಸ್ಪಷ್ಟತೆ ಮತ್ತು ಮಾಹಿತಿ",
      title: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
      subtitle: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡುವ ಮೊದಲು ನೀವು ತಿಳಿಯಬೇಕಾದ ಪ್ರಮುಖ ವಿಷಯಗಳು.",
      stillTitle: "ಇನ್ನೂ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",
      stillSubtitle: "ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಮೂಲಕ ಅಥವಾ WhatsApp ನಲ್ಲಿ ನೇರವಾಗಿ ಮಾತನಾಡಿ.",
      contactCta: "ಸಂಪರ್ಕಿಸಿ",
      bookCta: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ",
      items: [
        {
          question: "ವೈಯಕ್ತಿಕ ವೆಲ್ನೆಸ್ ಕೋಚಿಂಗ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?",
          answer:
            "ನಿಮ್ಮ ದಿನಚರಿ, ಆಹಾರದ ಅಭಿರುಚಿ ಮತ್ತು ಗುರಿಗಳನ್ನು ತಿಳಿಯಲು 1-ಆನ್-1 ಕರೆಯೊಂದಿಗೆ ಆರಂಭಿಸಿ, ನಂತರ ನಿಮಗೆ ತಕ್ಕ ವಾರದ ಆಹಾರ ಮತ್ತು ವ್ಯಾಯಾಮ ಯೋಜನೆ ನೀಡಲಾಗುತ್ತದೆ.",
        },
        {
          question: "ಸಾಂಪ್ರದಾಯಿಕ ಮನೆಯೂಟವನ್ನು ಬಿಡಬೇಕಾಗುತ್ತದೆಯೇ?",
          answer: "ಖಂಡಿತಾ ಇಲ್ಲ. ಬೇಳೆ, ಅನ್ನ, ರೊಟ್ಟಿ, ತರಕಾರಿ, ಮೊಸರು ಮತ್ತು ನಿಮ್ಮ ಮನೆಯ ಆಹಾರದಲ್ಲೇ ಸಮತೋಲಿತ ಯೋಜನೆ ರೂಪಿಸಲಾಗುತ್ತದೆ.",
        },
        {
          question: "ಕೋಚಿಂಗ್ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿದೆಯೇ?",
          answer: "ಹೌದು! ನೀವು ಎಲ್ಲಿಂದಲಾದರೂ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಭಾಗವಹಿಸಬಹುದು. ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾರ್ಗದರ್ಶನ ಲಭ್ಯವಿದೆ.",
        },
        {
          question: "ಬುಕ್ ಮಾಡಿದ ಸಮಯವನ್ನು ಬದಲಾಯಿಸಬಹುದೇ?",
          answer: "ಹೌದು, ದೃಢೀಕರಣದ ನಂತರ ಸಿಗುವ ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಮೂಲಕ ಸಮಯವನ್ನು ಬದಲಾಯಿಸಬಹುದು ಅಥವಾ ರದ್ದುಗೊಳಿಸಬಹುದು.",
        },
      ],
    },
    extraBlogs: {
      "hydration-cadence-for-energy-and-digestion": {
        title: "ಚೈತನ್ಯ ಮತ್ತು ಜೀರ್ಣಕ್ರಿಯೆಗಾಗಿ ಸರಳ ಹೈಡ್ರೇಶನ್ ಅಭ್ಯಾಸಗಳು",
        categoryName: "ಹೈಡ್ರೇಶನ್",
        excerpt: "ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ನೀರು ಮತ್ತು ಹರ್ಬಲ್ ಪಾನೀಯಗಳು ಮಧ್ಯಾಹ್ನದ ಆಯಾಸವನ್ನು ಹೇಗೆ ತಡೆಯುತ್ತವೆ.",
        paragraphs: [
          "ರಾತ್ರಿ ಒಮ್ಮೆಲೇ ಹೆಚ್ಚು ನೀರು ಕುಡಿಯುವ ಬದಲು, ಬೆಳಗ್ಗೆ ಎದ್ದ ತಕ್ಷಣ, ಊಟದ ಮುನ್ನ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ವೇಳೆ ನಿಯಮಿತವಾಗಿ ನೀರು ಕುಡಿಯುವ ಅಭ್ಯಾಸ ಬೆಳೆಸಿಕೊಳ್ಳಿ.",
          "ಸೌತೆಕಾಯಿ, ಮಜ್ಜಿಗೆ ಮತ್ತು ಋತುಮಾನದ ಹಣ್ಣುಗಳು ದೇಹದ ನೀರಿನ ಅಂಶವನ್ನು ಸಹಜವಾಗಿ ಕಾಪಾಡುತ್ತವೆ.",
        ],
      },
      "sleep-and-recovery-missing-pillar-of-wellness": {
        title: "ನಿದ್ರೆ ಮತ್ತು ವಿಶ್ರಾಂತಿ: ಆರೋಗ್ಯಕರ ತೂಕ ಸಮತೋಲನದ ಪ್ರಮುಖ ಆಧಾರ",
        categoryName: "ನಿದ್ರೆ ಮತ್ತು ವಿಶ್ರಾಂತಿ",
        excerpt: "7–8 ಗಂಟೆಗಳ ಉತ್ತಮ ನಿದ್ರೆ ಹಸಿವು, ಮನಸ್ಥಿತಿ ಮತ್ತು ದೇಹದ ಚೇತರಿಕೆಯನ್ನು ಹೇಗೆ ನಿಯಂತ್ರಿಸುತ್ತದೆ.",
        paragraphs: [
          "ಕಡಿಮೆ ನಿದ್ರೆಯು ಒತ್ತಡದ ಹಾರ್ಮೋನ್‌ಗಳನ್ನು ಹೆಚ್ಚಿಸಿ, ಮರುದಿನ ಸಿಹಿ ಮತ್ತು ತಿಂಡಿಗಳ ಬಯಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          "ಮಲಗುವ 30 ನಿಮಿಷ ಮೊದಲು ಮೊಬೈಲ್ ದೂರವಿಟ್ಟು, ರಾತ್ರಿ ಊಟವನ್ನು ಮಲಗುವ 2 ಗಂಟೆ ಮೊದಲು ಮುಗಿಸುವುದು ಉತ್ತಮ ನಿದ್ರೆಗೆ ಸಹಕಾರಿ.",
        ],
      },
      "nutrient-dense-whole-foods-for-healthy-weight-gain": {
        title: "ಆರೋಗ್ಯಕರ ತೂಕ ಹೆಚ್ಚಳಕ್ಕೆ ಪೌಷ್ಟಿಕ ಸಂಪೂರ್ಣ ಆಹಾರಗಳು",
        categoryName: "ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ",
        excerpt: "ಹೊಟ್ಟೆ ಭಾರವಾಗದಂತೆ ಬಾದಾಮಿ, ಅಂಜೂರ, ಬೀಜಗಳು ಮತ್ತು ಸ್ಮೂದಿಗಳ ಮೂಲಕ ಪೋಷಣೆ ಹೆಚ್ಚಿಸುವ ವಿಧಾನ.",
        paragraphs: [
          "ಆರೋಗ್ಯಕರ ತೂಕ ಹೆಚ್ಚಳಕ್ಕೆ ಕರಿದ ತಿಂಡಿಗಳಿಗಿಂತ ಪೌಷ್ಟಿಕ ಆಹಾರಗಳನ್ನು ಸಣ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ಸೇರಿಸುವುದು ಉತ್ತಮ.",
          "ಬೆಳಗ್ಗಿನ ಸ್ಮೂದಿಯಲ್ಲಿ ನೆನೆಸಿದ ಬಾದಾಮಿ, ಬಾಳೆಹಣ್ಣು, ಖರ್ಜೂರ ಮತ್ತು ಬೀಜಗಳನ್ನು ಸೇರಿಸಿ ಲಘು ಶಕ್ತಿ ವ್ಯಾಯಾಮದೊಂದಿಗೆ ಸೇವಿಸಿ.",
        ],
      },
    },
    programFullDesc: {
      "healthy-weight-loss": {
        fullDescription: "ಮನೆಯೂಟವನ್ನು ಬಿಡದೆ, ನಿರಂತರ ಶಕ್ತಿ ಮತ್ತು ಉತ್ತಮ ಆರೋಗ್ಯದೊಂದಿಗೆ ಸ್ಥಿರವಾಗಿ ತೂಕ ಇಳಿಸಲು ಸಹಾಯ ಮಾಡುವ ವೈಯಕ್ತಿಕ ಕಾರ್ಯಕ್ರಮ.",
        benefits: ["ಸ್ಥಳೀಯ ಆಹಾರಕ್ಕೆ ತಕ್ಕ ಊಟದ ಕ್ರಮ", "ವಾರಕ್ಕೊಮ್ಮೆ 1-ಆನ್-1 ಕೋಚ್ ಪರಿಶೀಲನೆ", "ಪ್ರಯಾಣ ಮತ್ತು ಹಬ್ಬಗಳಲ್ಲೂ ಸುಲಭ ಪಾಲನೆ", "ಜಾಗೃತ ಆಹಾರ ಮತ್ತು ಚೈತನ್ಯ ಅಭ್ಯಾಸಗಳು"],
      },
      "healthy-weight-gain": {
        fullDescription: "ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಹಿತಕರವಾದ ಪೌಷ್ಟಿಕ ಆಹಾರ ಮತ್ತು ಶಕ್ತಿ ವ್ಯಾಯಾಮದೊಂದಿಗೆ ಆರೋಗ್ಯಕರ ತೂಕ ಹಾಗೂ ಬಲವನ್ನು ಬೆಳೆಸುವ ಯೋಜನೆ.",
        benefits: ["ಪೌಷ್ಟಿಕ ಸ್ಮೂದಿ ಮತ್ತು ತಿಂಡಿಗಳ ಕ್ರಮ", "ಶಕ್ತಿ ಮತ್ತು ಸ್ಟ್ಯಾಮಿನಾ ಮಾರ್ಗದರ್ಶನ", "ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಹಸಿವಿನ ಸಮತೋಲನ", "ನಿಯಮಿತ ಪ್ರಗತಿ ಪರಿಶೀಲನೆ"],
      },
      "fitness-and-strength": {
        fullDescription: "ಮನೆ ಅಥವಾ ಜಿಮ್‌ನಲ್ಲಿ 25–40 ನಿಮಿಷಗಳಲ್ಲಿ ಮಾಡಬಹುದಾದ ಚಲನಶೀಲತೆ, ಭಂಗಿ ಮತ್ತು ಶಕ್ತಿ ವ್ಯಾಯಾಮದ ನಿರಂತರ ತರಬೇತಿ.",
        benefits: ["ಮನೆ ಅಥವಾ ಜಿಮ್ ಪ್ರಗತಿಪರ ವ್ಯಾಯಾಮ", "ಕೋರ್ ಮತ್ತು ಕೀಲುಗಳ ಆರೈಕೆ", "ನಿಮ್ಮ ಸಮಯಕ್ಕೆ ತಕ್ಕ ವಾರದ ವೇಳಾಪಟ್ಟಿ", "ಸರಿಯಾದ ಭಂಗಿ ಮತ್ತು ಅಭ್ಯಾಸ ಬೆಂಬಲ"],
      },
      "personalized-nutrition-guidance": {
        fullDescription: "ಸಿರಿಧಾನ್ಯಗಳು, ಬೇಳೆಕಾಳುಗಳು, ತರಕಾರಿಗಳು ಮತ್ತು ಪ್ರೋಟೀನ್ ಸಮತೋಲನದೊಂದಿಗೆ ಮನೆಯೂಟವನ್ನು ಹೇಗೆ ರೂಪಿಸಬೇಕು ಎಂಬುದನ್ನು ಕಲಿಯಿರಿ.",
        benefits: ["ಸಸ್ಯಾಹಾರಿ ಮತ್ತು ಮಾಂಸಾಹಾರಿ ಮಾರ್ಗದರ್ಶನ", "ಸರಳ ದಿನಸಿ ಮತ್ತು ಸಿದ್ಧತಾ ಪಟ್ಟಿ", "ನೀರು ಮತ್ತು ಶಕ್ತಿ ಸಮತೋಲನ ಅಭ್ಯಾಸ", "ಕೋಚ್ ಜೊತೆ ನೇರ ಪ್ರಶ್ನೋತ್ತರ"],
      },
      "healthy-lifestyle-coaching": {
        fullDescription: "ಉತ್ತಮ ನಿದ್ರೆ, ನೀರಿನ ಕ್ರಮ, ಒತ್ತಡ ನಿರ್ವಹಣೆ ಮತ್ತು ದೈನಂದಿನ ಚಲನಶೀಲತೆಯನ್ನು ಬೆಸೆಯುವ ಸಮಗ್ರ ಜೀವನಶೈಲಿ ತರಬೇತಿ.",
        benefits: ["ನಿದ್ರೆ ಮತ್ತು ಸಂಜೆ ವಿಶ್ರಾಂತಿ ಅಭ್ಯಾಸ", "ಒತ್ತಡ ನಿವಾರಣೆಯ ಸರಳ ವಿಧಾನಗಳು", "ಕೆಲಸದ ನಡುವೆ ಚಟುವಟಿಕೆ ನೆನಪುಗಳು", "ವಾರದ ಪ್ರಗತಿ ವಿಮರ್ಶೆ"],
      },
      "sustainable-weight-management": {
        fullDescription: "ಯಾವುದೇ ಆಹಾರ ಭಯವಿಲ್ಲದೆ ನಿಮ್ಮ ಆರೋಗ್ಯಕರ ತೂಕ ಮತ್ತು ಉತ್ತಮ ಅಭ್ಯಾಸಗಳನ್ನು ಜೀವನಪರ್ಯಂತ ಕಾಪಾಡಿಕೊಳ್ಳುವ ಮಾರ್ಗಸೂಚಿ.",
        benefits: ["ದೀರ್ಘಕಾಲದ ಸ್ಥಿರ ನಿರ್ವಹಣಾ ಕ್ರಮ", "ಹೊರಗಿನ ಊಟ ಮತ್ತು ಪ್ರಯಾಣ ಸಲಹೆ", "ಎರಡು ವಾರಕ್ಕೊಮ್ಮೆ ಪರಿಶೀಲನೆ", "ಆತ್ಮವಿಶ್ವಾಸಭರಿತ ಜೀವನಶೈಲಿ"],
      },
    },
  },
};
