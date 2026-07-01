import { Article, Author } from "../types";

export const AUTHORS: Record<string, Author> = {
  "david-miller": {
    id: "david-miller",
    name: "Charles Charlie",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    role: "Senior Frontend Engineer",
    bio: "David is a frontend pioneer who has been writing JavaScript since the days of jQuery. He is passionate about React performance, developer experience, and web accessibility.",
    twitter: "",
    github: ""
  }
};

export const ARTICLES: Article[] = [
  {
  "id": "birth-certificate-online-registration-guide",
  "title": "How to Apply for a Birth Certificate Online in India (Complete Step-by-Step Guide)",
  "slug": "birth-certificate-online-registration-guide",
  "category": "Government Services",
  "tags": [
    "Birth Certificate",
    "CRS",
    "Civil Registration System",
    "Government Services",
    "India",
    "Online Application"
  ],
  "excerpt": "Learn how to apply for a birth certificate online through the Civil Registration System (CRS). This guide covers account creation, form submission, required documents, and certificate approval.",
  "publishDate": "2026-07-02",
  "updatedDate": "2026-07-02",
  "readingTime": 10,
  "viewCount": 0,
  "commentCount": 0,
  "featuredImage": "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
  "featured": true,
  "trending": true,
  "editorsPick": false,
  "mostRead": false,
  "isTutorial": true,
  author: AUTHORS["david-miller"],

  "introduction": "Applying for a birth certificate in India has become much easier through the Civil Registration System (CRS). Whether the birth occurred at home, in a government hospital, or a private hospital, you can complete the registration online. This guide explains every step of the process, from creating an account to submitting the application and receiving approval.",

  "toc": [
    {
      "id": "eligibility",
      "text": "1. Who Can Apply?"
    },
    {
      "id": "create-account",
      "text": "2. Create a CRS Account"
    },
    {
      "id": "fill-form",
      "text": "3. Fill the Birth Registration Form"
    },
    {
      "id": "documents",
      "text": "4. Upload Required Documents"
    },
    {
      "id": "submission",
      "text": "5. Submit the Application"
    },
    {
      "id": "faq",
      "text": "Frequently Asked Questions"
    }
  ],

  "sections": [
    {
      "id": "eligibility",
      "title": "1. Who Can Apply?",
      "paragraphs": [
        "The online birth registration process is available across India through the Civil Registration System (CRS).",
        "Parents or legal guardians can apply for a newborn's birth certificate.",
        "Adults who do not already have a birth certificate can also apply, subject to local authority requirements."
      ]
    },

    {
      "id": "create-account",
      "title": "2. Create a CRS Account",
      "paragraphs": [
        "Visit the official Civil Registration System (CRS) website.",
        "Click 'General Public' and select 'Sign Up'.",
        "Enter your personal details including your name, date of birth, address, Aadhaar number, mobile number, and email address.",
        "Verify your mobile number using the OTP sent to your phone.",
        "After successful verification, log in using your registered mobile number."
      ],
      "tipBox": "While creating the account, enter the parent's or guardian's details—not the child's information."
    },

    {
      "id": "fill-form",
      "title": "3. Fill the Birth Registration Form",
      "paragraphs": [
        "After logging in, select 'Birth' and then choose 'Report Birth'.",
        "Select your state and preferred language.",
        "Enter the child's date and time of birth.",
        "Provide the child's name. If the child has not yet been named, you can choose the 'Name Not Available' option.",
        "Enter complete details of both parents, including Aadhaar numbers, mobile numbers, and addresses.",
        "Specify whether the birth took place at home, a government hospital, or a private hospital.",
        "Enter the complete address and hospital details if applicable."
      ]
    },

    {
      "id": "documents",
      "title": "4. Upload Required Documents",
      "paragraphs": [
        "Upload supporting documents if required by your state authority.",
        "Hospital discharge summaries, doctor's certificates, or other supporting documents may be requested.",
        "Save the application as a draft before proceeding to the next step."
      ],
      "warningBox": "Ensure all uploaded documents are clear and accurate. Incorrect information may delay approval."
    },

    {
      "id": "submission",
      "title": "5. Submit the Application",
      "paragraphs": [
        "Review all entered information carefully.",
        "Submit the application.",
        "Depending on your state, there may or may not be an application fee.",
        "Your local birth registration authority will verify the application.",
        "Once approved, your birth certificate will be available for download or collection according to your state's process."
      ]
    }
  ],

  "faq": [
    {
      "question": "Can I apply if the child was born at home?",
      "answer": "Yes. The CRS portal allows registration for home births as well as births in government and private hospitals."
    },
    {
      "question": "Is Aadhaar mandatory?",
      "answer": "Parents' Aadhaar details are generally required during registration. Newborn babies usually do not have an Aadhaar number."
    },
    {
      "question": "Can I register without deciding the child's name?",
      "answer": "Yes. The portal provides an option to register the birth even if the child has not yet been named."
    },
    {
      "question": "Is there any application fee?",
      "answer": "Application fees depend on your state's registration policy. In many cases, birth registration is free."
    }
  ],

  "conclusion": "The Civil Registration System has made birth certificate registration simple and accessible across India. By following the correct steps and providing accurate information, parents and guardians can complete the registration process online with minimal effort.",

  "cta": {
    "title": "Start Your Birth Certificate Application",
    "description": "Visit the official Civil Registration System portal and register your birth certificate online in just a few simple steps.",
    "buttonText": "Apply Now",
    "link": "https://crsorgi.gov.in"
  }
}
];

export const POPULAR_CATEGORIES = [
  { name: "Government Services", count: 10, color: "bg-sky-50 text-sky-700 dark:bg-sky-950/30 dark:text-sky-400" },
];

export const POPULAR_TAGS = [
  "Artificial Intelligence", "Machine Learning", "Programming", "Career", "TypeScript", 
  "Web Development", "Guides", "UI Design", "UX Design", "Startup", "Business", "Finance", 
  "SaaS", "Frontend Development", "SEO", "React", "Node.js", "Python", "Cloud Computing"
];

export const ARCHIVES = [
  { name: "July 2026", count: 4 },
  { name: "June 2026", count: 12 },
  { name: "May 2026", count: 8 },
  { name: "April 2026", count: 15 },
  { name: "March 2026", count: 9 },
  { name: "February 2026", count: 11 }
];
