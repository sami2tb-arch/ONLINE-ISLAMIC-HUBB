import { Course, CourseType, TeamMember, Rule, FAQItem, LocalizedContent } from './types';

export const CONTACT_INFO = {
  phone1: "+91 97003-62205",
  phone2: "+91 70328-35053",
  email: "islamichubb@gmail.com",
  website: "www.islamichubb.com"
};

export const TEAM: TeamMember[] = [
  {
    name: "Hazrat Mufti Abu Bakar Jabir Qasmi",
    role: "Chief Adviser"
  },
  {
    name: "Mufti Muhammad Kafeel Ahmed",
    role: "Director"
  }
];

// English Data
const COURSES_EN: Course[] = [
  {
    id: "tajweed-deeniyat",
    title: "Tajweed & Deeniyat",
    duration: "2 Years",
    type: CourseType.LONG_TERM,
    audience: "Anyone wishing to enhance recitation and learn Tajweed rules.",
    description: "A foundational course focusing on the correct pronunciation (Makharij) of the Holy Qur'an and essential Islamic knowledge. It is an obligation upon every Muslim to learn the Qur'an to the extent necessary.",
    features: [
      "Strong focus on proper Makharij (articulation points)",
      "Thorough explanation of Noorani Qaida rules",
      "Training to read any Arabic text with confidence",
      "Regular consultations with parents/guardians"
    ],
    curriculum: [
      "Tajweed: Noorani Qaida followed by complete Qur'an",
      "Deeniyat: Beliefs, Salah, Fasting, Zakat, Hajj, Hadith",
      "Urdu: 'Rahbar-e-Urdu' (after fluency in recitation)"
    ]
  },
  {
    id: "quran-memorization",
    title: "Qur'an Memorization (Hifz)",
    duration: "3 Years",
    type: CourseType.LONG_TERM,
    audience: "Anyone wishing to preserve the Qur'an in their heart. Note: Mastering Tajweed is essential first.",
    description: "A structured system for Hifz-ul-Qur'an, enabling individuals to memorize the Qur'an while managing daily responsibilities. 'Allah will never punish a heart that has memorized the Qur'an.'",
    features: [
      "Dedicate 3 hours daily with full focus",
      "Minimum 8 Juz (Paras) completion in first year",
      "Exams after every half Juz and full Juz",
      "Daily recitation in Salah is emphasized"
    ]
  },
  {
    id: "ibadur-rahman",
    title: "Ibadur Rahman Course",
    duration: "2 Years",
    type: CourseType.LONG_TERM,
    audience: "Men who can dedicate 2 hours a day.",
    description: "Designed for busy men to support religious growth, nurture knowledge, and build an Islamic household environment. Become a righteous servant of Allah.",
    features: [
      "Building a harmonious Islamic home",
      "Essential knowledge of Qur'an, Hadith, Fiqh, Aqeedah",
      "Training to become an Islamic Teacher",
      "Managing an organized Maktab"
    ],
    semesterBreakdown: [
      { semester: "First", subjects: ["Tafsir (Yaseen, Rahman, etc.)", "Urdu & Seerat", "Fiqh (Taharat & Salah)", "Tajweed (Noorani Qaida)"] },
      { semester: "Second", subjects: ["Hadith (Knowledge, Signs of Qiyamah)", "Aqeedah (Imaniyat)", "Social Ethics", "Tajweed Completion"] },
      { semester: "Third", subjects: ["Tafsir (Baqarah, Nisa)", "Seerat (4 Caliphs)", "Fiqh (Zakat, Hajj, Marriage)", "Tajweed (Juz 30 Nazirah)"] },
      { semester: "Fourth", subjects: ["Hadith (Zuhd & Duas)", "Aqeedah (Objections)", "Social Ethics", "Tajweed (Juz 30 Memorization)"] }
    ]
  },
  {
    id: "momina",
    title: "Momina Course",
    duration: "2 Years",
    type: CourseType.LONG_TERM,
    audience: "Women/Homemakers who can dedicate 2 hours a day.",
    description: "'When a woman is educated, a generation thrives.' Empowering women with authentic Islamic knowledge and moral training to shape the next generation.",
    features: [
      "Building a harmonious Islamic home",
      "Essential knowledge of Qur'an, Hadith, Fiqh",
      "Training as an Islamic Teacher",
      "Moral and Spiritual Development"
    ],
    semesterBreakdown: [
      { semester: "First", subjects: ["Tafsir (Select Surahs)", "Urdu & Seerat", "Fiqh (Taharat & Salah)", "Tajweed (14 Lessons)"] },
      { semester: "Second", subjects: ["Hadith (Ma'ariful Hadith)", "Aqeedah", "Social Ethics", "Tajweed (Qaida Completion)"] },
      { semester: "Third", subjects: ["Tafsir (Baqarah, Nisa, Mominoon)", "Seerat of Female Companions", "Fiqh (Fasting, Hajj, Marriage)", "Tajweed (Juz 30 Nazirah)"] },
      { semester: "Fourth", subjects: ["Hadith (Zuhd)", "Aqeedah", "Social Ethics", "Tajweed (Juz 30 Memorization)"] }
    ]
  },
  {
    id: "alimiyat",
    title: "Bachelor of Alimiyat",
    duration: "5 Years",
    type: CourseType.LONG_TERM,
    audience: "Students, professionals, and homemakers desiring deep scholarly knowledge.",
    description: "A comprehensive program to develop deep understanding of Islam, Arabic proficiency, and the ability to guide communities. Protect against modern challenges like atheism.",
    features: [
      "Flexible learning for busy schedules",
      "Learn from expert scholars",
      "Emphasis on Arabic language proficiency",
      "Public speaking training"
    ],
    yearBreakdown: [
      { year: "1st Year", subjects: ["Asan Nahw", "Tashil Al-Sarf", "Bahishti Zewar", "Qisas Al-Nabiyyin", "Minhaj Al-Arabiyyah", "Seerat"] },
      { year: "2nd Year", subjects: ["Hidayat Al-Nahw", "Al-Fiqh Al-Muyassar", "Dars Ilm Al-Sighah", "Qur'an Translation", "Muallim Al-Insha", "Mishkat Al-Athar"] },
      { year: "3rd Year", subjects: ["Usul Al-Shashi", "Duroos Al-Balagha", "Qur'an Translation", "Al-Aqeedah Al-Tahawiyyah", "Quduri"] },
      { year: "4th Year", subjects: ["Hussami", "Al-Fawz Al-Kabeer", "Mishkat Al-Masabih", "Qur'an Translation", "Hidayah"] },
      { year: "5th Year", subjects: ["Sahih Al-Bukhari", "Sahih Muslim", "Jami' Al-Tirmidhi", "Sunan Abu Dawood", "Sunan Al-Nasa'i"] }
    ]
  }
];

const RULES_EN: Rule[] = [
  {
    category: "Attendance & Timing",
    items: [
      "Classes are mandatory 5 days a week.",
      "Standard class duration: 40 minutes to 2 hours (depending on course).",
      "100% attendance is rewarded.",
      "Admission may be canceled after two weeks of unnotified absence.",
      "Leave requests must be submitted 2 hours in advance."
    ]
  },
  {
    category: "Classroom Etiquette",
    items: [
      "Full concentration and attentiveness required.",
      "Teachers are representatives of the Prophet (PBUH) and must be respected.",
      "Video participation is mandatory (Teachers need to see recitation posture).",
      "Children under 7 must be accompanied by a guardian."
    ]
  },
  {
    category: "Academic",
    items: [
      "Daily practice at home is essential.",
      "Exams conducted regularly (after lessons or Juz completion).",
      "Students must follow prescribed methods to overcome weaknesses.",
      "Making notes and doing homework is mandatory."
    ]
  }
];

const FAQS_EN: FAQItem[] = [
  {
    question: "What is the minimum age for enrollment?",
    answer: "For most courses, the minimum age is 15 years. For younger children (under 7), a guardian must accompany them."
  },
  {
    question: "Are the classes live or recorded?",
    answer: "Classes are live, interactive online sessions to ensure direct guidance from scholars."
  },
  {
    question: "Is there a fee?",
    answer: "Yes, timely payment of fees is mandatory to sustain the institute and value the education provided."
  },
  {
    question: "Can I access from anywhere?",
    answer: "Yes, Islamic HUBB serves a global student community. You only need a stable internet connection."
  }
];

export const CONTENT: LocalizedContent = {
  courses: COURSES_EN,
  rules: RULES_EN,
  faqs: FAQS_EN,
  localized: {
    hero: {
      badge: "Empowering Learners Since 2018",
      title: "Transforming Online",
      titleHighlight: "Islamic Education",
      description: "Access authentic knowledge from qualified scholars. Structured, flexible, and interactive classes designed for the modern world.",
      ctaPrimary: "Explore Courses",
      ctaSecondary: "Learn More"
    },
    nav: {
      home: "Home",
      about: "About",
      courses: "Courses",
      admissions: "Admissions",
      portal: "Student Portal",
      contact: "Contact",
      enroll: "Enroll Now"
    },
    whyChooseUs: {
      title: "Why Choose Islamic HUBB?",
      subtitle: "We are committed to making Islamic education accessible and effective for people of all ages and backgrounds.",
      features: [
          { title: "Qualified Scholars", desc: "Learn under the guidance of renowned and experienced teachers." },
          { title: "Interactive Classes", desc: "Live sessions ensuring two-way communication and correction." },
          { title: "Organized System", desc: "Structured curriculum tracking progress through regular exams." },
          { title: "Global Community", desc: "Join students from around the world removing location barriers." }
      ]
    },
    ctaSection: {
      title: "Ready to deepen your connection with Allah?",
      desc: "Acquiring religious knowledge is a fundamental right. Don't let busy schedules stop you.",
      button: "Start Your Registration"
    },
    footer: {
      desc: "Transforming online Islamic education for a modern world. Empowering learners since 2018 with authentic knowledge and qualified scholars.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      rights: "All rights reserved.",
      madeWith: "Made with"
    },
    aboutPage: {
      title: "Introduction",
      intro1: "ISLAMIC HUBB is committed to making Islamic education accessible and effective for people of all ages and backgrounds. We believe that acquiring religious knowledge is a fundamental right of every individual and essential for the progress of the Muslim Ummah.",
      intro2: "Since our establishment in 2018, we have worked tirelessly to develop an educational system that seamlessly integrates into even the busiest lives.",
      visionTitle: "Vision",
      visionDesc: "We believe in spreading Islamic teachings through modern means, ensuring that every Muslim—regardless of their country or background—has easy access to authentic and profound religious knowledge.",
      missionTitle: "Our Mission",
      missionList: [
          "Spreading Islamic education in the light of Qur'an and Hadith.",
          "Providing students with both foundational and advanced knowledge.",
          "Nurturing a generation that practices and invites others.",
          "Eliminating time and location barriers through online education."
      ],
      valuesTitle: "Our Core Values",
      values: [
        { title: "Authentic Knowledge", text: "Based on Qur'an, Sunnah, and consensus of renowned scholars." },
        { title: "Expert Teaching", text: "Guidance under experienced and qualified instructors." },
        { title: "Moral Development", text: "Ethical and spiritual growth is an essential part of our curriculum." },
        { title: "Online Accessibility", text: "Students from anywhere in the world can easily enroll." }
      ],
      teamTitle: "Leadership Team"
    },
    admissionsPage: {
      title: "Admissions",
      subtitle: "To ensure a productive learning environment, Islamic HUBB maintains strict standards for attendance and etiquette.",
      policyTitle: "Important Policy",
      policyDesc: "Admission may be canceled after two weeks of unnotified absence. We strictly maintain this rule to respect the teacher's time and the sanctity of knowledge."
    },
    contactPage: {
      title: "Contact Us",
      getInTouch: "Get in Touch",
      faqTitle: "Frequently Asked Questions",
      formTitle: "Enrollment Form",
      formDesc: "Fill out your details to start the admission process.",
      labels: {
        name: "Student Name",
        age: "Age",
        gender: "Gender",
        course: "Course Interested In",
        phone: "Phone (WhatsApp)",
        email: "Email",
        submit: "Submit Application",
        selectGender: "Select Gender",
        male: "Male",
        female: "Female",
        selectCourse: "Select a Course"
      },
      disclaimer: "By submitting, you agree to adhere to the rules and guidelines of Islamic HUBB.",
      successTitle: "Application Received!",
      successDesc: "JazakAllah Khair. Our administration team will review your application and contact you via WhatsApp shortly.",
      submitAnother: "Submit Another"
    },
    coursesPage: {
      title: "Our Academic Programs",
      subtitle: "A structured curriculum designed to take you from fundamentals to advanced scholarly levels.",
      longTerm: "Long Term Courses",
      shortTermTitle: "Also Offering Short Term Courses",
      shortTermList: ["Pre Alimiyat Course", "Tasheeh & Teaching Course", "Asasi Deeniyat Course"],
      shortTermDesc: "Contact us for details on upcoming short-term batches."
    },
    courseDetail: {
      back: "Back to Courses",
      overview: "Overview",
      features: "Key Features",
      curriculum: "Curriculum",
      semester: "Semester",
      ready: "Ready to Enroll?",
      readyDesc: "Take the first step towards Islamic knowledge. Seats are limited for interactive sessions.",
      enrollBtn: "Enroll in this Course",
      rulesBtn: "Read Admission Rules",
      questions: "Questions?",
      questionsDesc: "Contact us on WhatsApp or Email for curriculum details or scholarship info."
    }
  }
};