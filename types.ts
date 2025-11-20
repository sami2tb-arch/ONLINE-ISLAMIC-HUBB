export enum CourseType {
  LONG_TERM = 'Long Term',
  SHORT_TERM = 'Short Term'
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  type: CourseType;
  audience: string;
  description: string;
  features: string[];
  curriculum?: string[];
  semesterBreakdown?: { semester: string; subjects: string[] }[];
  yearBreakdown?: { year: string; subjects: string[] }[];
  // Image removed
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
}

export interface Rule {
  category: string;
  items: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Translations {
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  nav: {
    home: string;
    about: string;
    courses: string;
    admissions: string;
    portal: string;
    contact: string;
    enroll: string;
  };
  whyChooseUs: {
    title: string;
    subtitle: string;
    features: { title: string; desc: string }[];
  };
  ctaSection: {
    title: string;
    desc: string;
    button: string;
  };
  footer: {
    desc: string;
    quickLinks: string;
    contactUs: string;
    rights: string;
    madeWith: string;
  };
  aboutPage: {
    title: string;
    intro1: string;
    intro2: string;
    visionTitle: string;
    visionDesc: string;
    missionTitle: string;
    missionList: string[];
    valuesTitle: string;
    values: { title: string; text: string }[];
    teamTitle: string;
  };
  admissionsPage: {
    title: string;
    subtitle: string;
    policyTitle: string;
    policyDesc: string;
  };
  contactPage: {
    title: string;
    getInTouch: string;
    faqTitle: string;
    formTitle: string;
    formDesc: string;
    labels: {
      name: string;
      age: string;
      gender: string;
      course: string;
      phone: string;
      email: string;
      submit: string;
      selectGender: string;
      male: string;
      female: string;
      selectCourse: string;
    };
    disclaimer: string;
    successTitle: string;
    successDesc: string;
    submitAnother: string;
  };
  coursesPage: {
    title: string;
    subtitle: string;
    longTerm: string;
    shortTermTitle: string;
    shortTermList: string[];
    shortTermDesc: string;
  };
  courseDetail: {
    back: string;
    overview: string;
    features: string;
    curriculum: string;
    semester: string;
    ready: string;
    readyDesc: string;
    enrollBtn: string;
    rulesBtn: string;
    questions: string;
    questionsDesc: string;
  };
}

export interface LocalizedContent {
  courses: Course[];
  rules: Rule[];
  faqs: FAQItem[];
  localized: Translations;
}