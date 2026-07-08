import { Article, Author } from "../types";

export const AUTHORS: Record<string, Author> = {
  "charles-charles": {
    id: "charles-charles",
    name: "Charles Charles",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150",
    role: "Lead Tech Writer & Software Engineer",
    bio: "Charles Charles is the founder and principal author of Prime Learn Space, dedicated to deep tech analysis, TS frameworks, and startup unit economics.",
    twitter: "charles_tech",
    github: "charlesdev"
  }
};

export const ARTICLES: Article[] = [
  {
    id: "birth-certificate-online-registration-guide",
    title: "How to Apply for a Birth Certificate Online in India (Complete Step-by-Step Guide)",
    slug: "birth-certificate-online-registration-guide",
    category: "Government",
    tags: [
      "Birth Certificate",
      "CRS",
      "Civil Registration System",
      "Government",
      "India",
      "Online Application"
    ],
    excerpt: "Learn how to apply for a birth certificate online through the Civil Registration System (CRS). This guide covers account creation, form submission, required documents, and certificate approval.",
    publishDate: "2026-07-02",
    updatedDate: "2026-07-02",
    readingTime: 10,
    viewCount: 2450,
    commentCount: 4,
    featuredImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    trending: true,
    editorsPick: false,
    mostRead: false,
    isTutorial: true,
    author: AUTHORS["charles-charles"],
    introduction: "Applying for a birth certificate in India has become much easier through the Civil Registration System (CRS). Whether the birth occurred at home, in a government hospital, or a private hospital, you can complete the registration online. This guide explains every step of the process, from creating an account to submitting the application and receiving approval.",
    toc: [
      { id: "eligibility", text: "1. Who Can Apply?" },
      { id: "create-account", text: "2. Create a CRS Account" },
      { id: "fill-form", text: "3. Fill the Birth Registration Form" },
      { id: "documents", text: "4. Upload Required Documents" },
      { id: "submission", text: "5. Submit the Application" },
      { id: "faq", text: "Frequently Asked Questions" }
    ],
    sections: [
      {
        id: "eligibility",
        title: "1. Who Can Apply?",
        paragraphs: [
          "The online birth registration process is available across India through the Civil Registration System (CRS).",
          "Parents or legal guardians can apply for a newborn's birth certificate.",
          "Adults who do not already have a birth certificate can also apply, subject to local authority requirements."
        ]
      },
      {
        id: "create-account",
        title: "2. Create a CRS Account",
        paragraphs: [
          "Visit the official Civil Registration System (CRS) website.",
          "Click 'General Public' and select 'Sign Up'.",
          "Enter your personal details including your name, date of birth, address, Aadhaar number, mobile number, and email address.",
          "Verify your mobile number using the OTP sent to your phone.",
          "After successful verification, log in using your registered mobile number."
        ],
        tipBox: "While creating the account, enter the parent's or guardian's details—not the child's information."
      },
      {
        id: "fill-form",
        title: "3. Fill the Birth Registration Form",
        paragraphs: [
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
        id: "documents",
        title: "4. Upload Required Documents",
        paragraphs: [
          "Upload supporting documents if required by your state authority.",
          "Hospital discharge summaries, doctor's certificates, or other supporting documents may be requested.",
          "Save the application as a draft before proceeding to the next step."
        ],
        warningBox: "Ensure all uploaded documents are clear and accurate. Incorrect information may delay approval."
      },
      {
        id: "submission",
        title: "5. Submit the Application",
        paragraphs: [
          "Review all entered information carefully.",
          "Submit the application.",
          "Depending on your state, there may or may not be an application fee.",
          "Your local birth registration authority will verify the application.",
          "Once approved, your birth certificate will be available for download or collection according to your state's process."
        ]
      }
    ],
    faq: [
      {
        question: "Can I apply if the child was born at home?",
        answer: "Yes. The CRS portal allows registration for home births as well as births in government and private hospitals."
      },
      {
        question: "Is Aadhaar mandatory?",
        answer: "Parents' Aadhaar details are generally required during registration. Newborn babies usually do not have an Aadhaar number."
      },
      {
        question: "Can I register without deciding the child's name?",
        answer: "Yes. The portal provides an option to register the birth even if the child has not yet been named."
      },
      {
        question: "Is there any application fee?",
        answer: "Application fees depend on your state's registration policy. In many cases, birth registration is free."
      }
    ],
    conclusion: "The Civil Registration System has made birth certificate registration simple and accessible across India. By following the correct steps and providing accurate information, parents and guardians can complete the registration process online with minimal effort.",
    cta: {
      title: "Start Your Birth Certificate Application",
      description: "Visit the official Civil Registration System portal and register your birth certificate online in just a few simple steps.",
      buttonText: "Apply Now",
      link: "https://crsorgi.gov.in"
    }
  },
  {
    id: "tamilnadu-online-property-registration",
    title: "Tamil Nadu Introduces Mandatory Online Property Registration from Home",
    slug: "tamilnadu-online-property-registration",
    category: "Government",
    tags: [
      "Tamil Nadu",
      "Property Registration",
      "Online Registration",
      "TNREGINET",
      "Land Registration",
      "Government News",
      "Digital Services"
    ],
    excerpt: "The Tamil Nadu Government has announced a new online property registration system that allows citizens to register eligible property documents from home without visiting the Sub-Registrar Office.",
    publishDate: "2026-07-02",
    updatedDate: "2026-07-02",
    readingTime: 8,
    viewCount: 1890,
    commentCount: 2,
    featuredImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200&h=630",
    featured: true,
    trending: true,
    editorsPick: false,
    mostRead: false,
    isTutorial: true,
    author: AUTHORS["charles-charles"],
    introduction: "The Tamil Nadu Government has introduced a major digital initiative to simplify property registration. Under the new system, eligible property documents can now be registered online without visiting the Sub-Registrar Office. Citizens can submit documents, complete identity verification, and receive digitally signed registered documents through the official online portal.",
    toc: [
      { id: "overview", text: "1. What is the New Online Registration Service?" },
      { id: "eligible-documents", text: "2. Documents Eligible for Online Registration" },
      { id: "how-it-works", text: "3. How the Registration Process Works" },
      { id: "requirements", text: "4. Technical Requirements" },
      { id: "benefits", text: "5. Benefits of Online Registration" },
      { id: "faq", text: "Frequently Asked Questions" }
    ],
    sections: [
      {
        id: "overview",
        title: "1. What is the New Online Registration Service?",
        paragraphs: [
          "The Registration Department of Tamil Nadu has introduced a new online property registration system to simplify document registration.",
          "Eligible property documents can now be submitted online without visiting the Sub-Registrar Office.",
          "Citizens can complete the registration process from anywhere using the official TNREGINET portal.",
          "Once approved by the Sub-Registrar, the registered document will be digitally signed and made available for download."
        ]
      },
      {
        id: "eligible-documents",
        title: "2. Documents Eligible for Online Registration",
        paragraphs: [
          "The online registration facility is currently available for selected document types.",
          "These include:",
          "• First Sale of Residential Plots",
          "• First Sale of Apartments",
          "• Tamil Nadu Housing Board Sale Documents",
          "• Mortgage Documents for Bank Loans",
          "• Receipt and Release Documents approved by the Registration Department"
        ],
        tipBox: "Additional document categories are expected to be added in future updates."
      },
      {
        id: "how-it-works",
        title: "3. How the Registration Process Works",
        paragraphs: [
          "Users must create an account on the TNREGINET portal.",
          "Upload all required property documents.",
          "Upload Aadhaar details of the buyer, seller, and witnesses.",
          "Identity verification must be completed using biometric fingerprint or iris authentication.",
          "After successful verification, the Sub-Registrar reviews the application.",
          "Once approved, the digitally signed registered document can be downloaded from the portal or received electronically."
        ],
        codeBlock: {
          language: "text",
          code: "Create Account → Upload Documents → Aadhaar Verification → Biometric Authentication → Sub-Registrar Approval → Download Registered Document"
        }
      },
      {
        id: "requirements",
        title: "4. Technical Requirements",
        paragraphs: [
          "Applicants must have the following equipment to complete online registration:",
          "• Stable Internet Connection",
          "• Biometric Fingerprint Scanner",
          "• Webcam",
          "• Aadhaar Authentication Facility"
        ],
        warningBox: "Mobile phone fingerprint sensors cannot be used for Aadhaar biometric verification. A certified biometric fingerprint scanner is required."
      },
      {
        id: "benefits",
        title: "5. Benefits of Online Registration",
        paragraphs: [
          "No need to visit the Sub-Registrar Office for eligible registrations.",
          "Submit applications from home or office.",
          "Track application status online.",
          "Receive digitally signed documents electronically.",
          "Reduce dependency on document writers and avoid additional service charges.",
          "Save both time and travel expenses."
        ]
      }
    ],
    faq: [
      {
        question: "Do I still need to visit the Sub-Registrar Office?",
        answer: "For eligible document categories, the registration process can be completed entirely online without visiting the office."
      },
      {
        question: "Is biometric verification mandatory?",
        answer: "Yes. Aadhaar-based biometric verification using a certified fingerprint scanner or iris scanner is required."
      },
      {
        question: "Can I use my mobile phone fingerprint scanner?",
        answer: "No. Mobile fingerprint scanners are not supported. You must use an approved biometric device."
      },
      {
        question: "Can Common Service Centres (e-Sevai Centres) help with registration?",
        answer: "Yes. Citizens who do not have the required biometric hardware can visit authorized browsing centres or e-Sevai centres for assistance."
      },
      {
        question: "Where can I apply?",
        answer: "Applications can be submitted through the official Tamil Nadu Registration Department (TNREGINET) portal."
      }
    ],
    conclusion: "Tamil Nadu's new online property registration service is a significant step toward digital governance. By allowing citizens to register eligible property documents from home, the government aims to make the registration process faster, more transparent, and more convenient while reducing unnecessary visits to government offices.",
    cta: {
      title: "Apply for Online Property Registration",
      description: "Create your account on the TNREGINET portal and register eligible property documents completely online.",
      buttonText: "Start Registration",
      link: "https://tnreginet.gov.in"
    }
  },
  {
    id: "indian-citizenship-proof-explained",
    title: "What Is Proof of Indian Citizenship? Understanding the Debate Around Citizenship Documents",
    slug: "indian-citizenship-proof-explained",
    category: "Government",
    tags: [
      "Indian Citizenship",
      "Citizenship Certificate",
      "Passport",
      "Aadhaar Card",
      "Voter ID",
      "Birth Certificate",
      "NRC",
      "CAA",
      "Government",
      "India"
    ],
    excerpt: "A detailed guide explaining what legally proves Indian citizenship, why documents such as Aadhaar and passports are often misunderstood, and how Indian citizenship is determined under the Citizenship Act, 1955.",
    publishDate: "2026-07-02",
    updatedDate: "2026-07-02",
    readingTime: 10,
    viewCount: 3120,
    commentCount: 6,
    featuredImage: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=1200&h=630",
    featured: true,
    trending: true,
    editorsPick: false,
    mostRead: false,
    isTutorial: false,
    author: AUTHORS["charles-charles"],
    introduction: "Questions about Indian citizenship have become increasingly common in recent years. Many people believe that documents such as Aadhaar, Passport, PAN Card, Voter ID, Birth Certificate, or Driving Licence automatically prove citizenship. However, Indian law is more complex than simply possessing one particular document. Various public discussions and government statements have created confusion regarding what actually establishes Indian citizenship. This article explains how citizenship is defined under Indian law, the purpose of commonly used identity documents, and why there is ongoing debate over proof of citizenship.",
    toc: [
      { id: "citizenship-debate", text: "1. Why Citizenship Has Become a Major Public Issue" },
      { id: "documents", text: "2. Do Identity Documents Prove Citizenship?" },
      { id: "law", text: "3. What the Citizenship Act Says" },
      { id: "passport", text: "4. The Role of the Indian Passport" },
      { id: "nrc-caa", text: "5. NRC, CAA and Citizenship Concerns" },
      { id: "faq", text: "Frequently Asked Questions" }
    ],
    sections: [
      {
        id: "citizenship-debate",
        title: "1. Why Citizenship Has Become a Major Public Issue",
        paragraphs: [
          "Over the past few years, questions regarding Indian citizenship have become part of public debate. Citizens often hear conflicting statements about which documents are valid proof of citizenship. This has created uncertainty among millions of people who possess government-issued identity documents but remain unsure whether those documents legally establish their citizenship.",
          "Many people fear that future verification exercises may require additional documentation. These concerns have increased because discussions surrounding citizenship are frequently linked with voter verification, migration, national security, and government welfare schemes.",
          "The uncertainty has also resulted in widespread confusion about whether ordinary citizens may someday be asked to prove their citizenship using documents that many people do not possess."
        ]
      },
      {
        id: "documents",
        title: "2. Do Identity Documents Prove Citizenship?",
        paragraphs: [
          "India issues numerous official documents, including Aadhaar, Passport, PAN Card, Voter ID Card, Driving Licence, Ration Card, Birth Certificate, and Bank Passbooks. Each serves a different administrative purpose.",
          "Aadhaar establishes identity and residency for accessing government and private services. A Passport primarily serves as an international travel document issued to Indian citizens after verification. A Voter ID allows eligible citizens to participate in elections, while PAN is intended for taxation purposes. Birth Certificates record birth details and Driving Licences certify driving eligibility.",
          "Although these documents provide valuable evidence regarding identity, address, age, or travel authorization, government statements have repeatedly clarified that no single document automatically functions as a universal citizenship certificate under Indian law."
        ]
      },
      {
        id: "law",
        title: "3. What Does the Citizenship Act, 1955 Say?",
        paragraphs: [
          "Indian citizenship is governed primarily by the Citizenship Act, 1955. The Act explains the legal methods through which citizenship may be acquired. These include citizenship by birth, descent, registration, naturalization, and incorporation of territory.",
          "Rather than naming one compulsory document as proof of citizenship, the Act focuses on legal eligibility and the circumstances under which citizenship is acquired.",
          "In disputes regarding citizenship, authorities and courts generally consider multiple documents together instead of relying upon only one certificate. Supporting records such as birth information, family records, passports, voter records, educational documents, and other evidence may all become relevant depending on the circumstances."
        ]
      },
      {
        id: "passport",
        title: "4. Is an Indian Passport Proof of Citizenship?",
        paragraphs: [
          "An Indian Passport is issued only after a detailed verification process that includes police verification and identity confirmation. Because of this process, many people consider it strong evidence that its holder is an Indian citizen.",
          "However, official government responses have often stated that the Passport is legally classified as a travel document rather than a formal citizenship certificate. This distinction has generated considerable public debate because passports are issued exclusively to Indian citizens.",
          "Legal experts point out that while a passport may provide important evidence of citizenship, courts may still examine additional records whenever citizenship becomes a disputed legal issue."
        ],
        tipBox: "Possessing multiple authentic government documents generally provides stronger supporting evidence than relying on a single document alone."
      },
      {
        id: "nrc-caa",
        title: "5. NRC, CAA and Public Concerns",
        paragraphs: [
          "Discussions surrounding the National Register of Citizens (NRC) and the Citizenship Amendment Act (CAA) have significantly increased public interest in citizenship documentation. Many citizens became concerned about whether they would someday need to establish their citizenship through documentary evidence.",
          "Several public debates have questioned which documents authorities may accept during any future verification process. While government agencies have clarified legal provisions on multiple occasions, public confusion continues because different institutions often discuss citizenship from different administrative perspectives.",
          "Experts generally recommend preserving important records such as Birth Certificates, Passports, Aadhaar, Voter ID Cards, educational certificates, property records, and family documents. Maintaining accurate and updated records can help reduce complications if official verification is ever required."
        ],
        warningBox: "No single document is universally recognized as the sole proof of Indian citizenship in every legal situation. Citizenship determinations depend on applicable laws and the facts of each individual case."
      }
    ],
    faq: [
      {
        question: "Is Aadhaar proof of Indian citizenship?",
        answer: "No. Aadhaar is primarily an identity and residency document used for authentication and service delivery. It is not officially recognized as a citizenship certificate."
      },
      {
        question: "Does an Indian Passport prove citizenship?",
        answer: "A passport is issued only to Indian citizens after verification, but legally it is classified as a travel document rather than a standalone citizenship certificate."
      },
      {
        question: "What law governs Indian citizenship?",
        answer: "Indian citizenship is governed by the Citizenship Act, 1955, along with applicable constitutional provisions and subsequent amendments."
      },
      {
        question: "Can one document alone establish citizenship?",
        answer: "Generally, citizenship questions are resolved by considering legal eligibility together with multiple supporting records instead of relying on one document alone."
      },
      {
        question: "Should citizens preserve old documents?",
        answer: "Yes. Keeping important documents such as Birth Certificates, Passports, Aadhaar Cards, Voter IDs, educational records, and property documents is always recommended."
      }
    ],
    conclusion: "The debate surrounding Indian citizenship highlights the importance of understanding the difference between identity documents and legal citizenship. While documents such as Aadhaar, Passport, PAN Card, Voter ID, and Birth Certificate each serve important administrative purposes, no single document is universally recognized as a standalone citizenship certificate under every legal circumstance. Indian citizenship is determined under the Citizenship Act, 1955, and when disputes arise, authorities may consider multiple pieces of evidence together. Citizens should therefore preserve all official records carefully and remain informed about current legal requirements rather than relying on misinformation or speculation.",
    cta: {
      title: "Stay Updated on Government Policies",
      description: "Read our latest articles explaining Indian laws, digital services, government schemes, and important public policy updates in simple language.",
      buttonText: "Explore More Articles",
      link: "#government-services"
    }
  },
  {
    id: "new-epfo-portal-faster-claims-smarter-processing",
    title: "New EPFO Portal: Faster Claims, Smarter Processing & What Changes for Employees",
    slug: "new-epfo-portal-faster-claims-smarter-processing",
    category: "Finance",
    tags: [
      "EPFO",
      "Provident Fund",
      "PF Claims",
      "UAN",
      "EPF",
      "Employees",
      "India",
      "Finance",
      "Digital Services",
      "Retirement"
    ],
    excerpt: "India's new EPFO portal brings faster claim settlements, smarter digital processing, simplified KYC, and improved online services for employees managing their provident fund accounts.",
    publishDate: "2026-07-08",
    updatedDate: "2026-07-08",
    readingTime: 8,
    viewCount: 1540,
    commentCount: 1,
    featuredImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200&h=630",
    featured: true,
    trending: true,
    editorsPick: false,
    mostRead: false,
    isTutorial: false,
    author: AUTHORS["charles-charles"],
    introduction: "India's Employees' Provident Fund Organisation (EPFO) has launched a redesigned digital portal to improve the experience of millions of employees. The upgraded platform focuses on faster claim processing, simplified KYC verification, improved UAN services, and smarter digital workflows. Employees can now access provident fund services more efficiently while benefiting from greater transparency, reduced paperwork, and quicker online claim settlements.",
    toc: [
      { id: "overview", text: "1. Overview of the New EPFO Portal" },
      { id: "changes", text: "2. Major Changes for Employees" },
      { id: "benefits", text: "3. Benefits of the New Portal" },
      { id: "tips", text: "4. Tips Before Filing Claims" },
      { id: "faq", text: "Frequently Asked Questions" }
    ],
    sections: [
      {
        id: "overview",
        title: "1. Overview of the New EPFO Portal",
        paragraphs: [
          "The upgraded EPFO portal modernizes provident fund services by introducing faster online processing and improved digital account management. Employees can submit claims, update KYC information, transfer PF accounts after changing jobs, and track application status through a single platform.",
          "Automation helps reduce manual verification, minimizes processing delays, and improves the overall user experience."
        ]
      },
      {
        id: "changes",
        title: "2. Major Changes for Employees",
        paragraphs: [
          "The portal offers quicker PF claim processing, simplified KYC updates, easier UAN management, real-time claim tracking, improved employer-employee data synchronization, and reduced paperwork.",
          "These improvements aim to make provident fund services more reliable and efficient for employees across India."
        ]
      },
      {
        id: "benefits",
        title: "3. Benefits of the New Portal",
        paragraphs: [
          "Employees can expect faster withdrawals, improved transparency, enhanced account security, better mobile accessibility, fewer documentation errors, and quicker grievance resolution.",
          "The digital-first approach also reduces the need for physical visits to EPFO offices."
        ]
      },
      {
        id: "tips",
        title: "4. Tips Before Filing Claims",
        paragraphs: [
          "Ensure Aadhaar, PAN, bank account details, and mobile number are linked with your UAN before submitting a claim. Keeping KYC information updated can help avoid delays during claim verification."
        ],
        tipBox: "Always verify your KYC details and employer contributions before filing any EPFO claim."
      }
    ],
    faq: [
      {
        question: "What is the new EPFO portal?",
        answer: "It is an upgraded digital platform that simplifies provident fund services through faster processing and improved online account management."
      },
      {
        question: "Who can use the portal?",
        answer: "Employees covered under the EPF scheme, employers, and eligible pension beneficiaries can use the portal."
      },
      {
        question: "Does the new portal speed up PF claims?",
        answer: "Yes. Automation and digital verification are intended to reduce processing time for eligible claims."
      },
      {
        question: "Can KYC be updated online?",
        answer: "Yes. Eligible users can update and verify their KYC information through the portal."
      },
      {
        question: "Why is UAN important?",
        answer: "The Universal Account Number (UAN) links all EPF accounts and enables employees to manage provident fund services online."
      }
    ],
    conclusion: "The new EPFO portal marks an important step in India's digital transformation of employee welfare services. Faster claims, improved transparency, smarter processing, and simplified online account management are expected to benefit millions of EPF members. Employees should keep their KYC details updated and regularly monitor their provident fund accounts to take full advantage of the portal's enhanced features.",
    cta: {
      title: "Stay Updated with Finance News",
      description: "Read our latest articles on personal finance, banking, investments, taxation, and government financial updates.",
      buttonText: "Explore More Articles",
      link: "#finance"
    }
  },
  {
    id: "walmart-lowers-prices-thousands-items",
    title: "Walmart Lowers Prices on Thousands of Items, Including Beef and Coca-Cola",
    slug: "walmart-lowers-prices-thousands-items",
    category: "Business",
    tags: [
      "Walmart",
      "Retail",
      "Price Cuts",
      "United States",
      "Beef",
      "Coca-Cola",
      "Consumer",
      "Inflation",
      "Shopping",
      "Business"
    ],
    excerpt: "Walmart has reduced prices on thousands of products, including beef and Coca-Cola, to help shoppers save money while strengthening its competitive position in the retail market.",
    publishDate: "2026-07-08",
    updatedDate: "2026-07-08",
    readingTime: 7,
    viewCount: 1650,
    commentCount: 2,
    featuredImage: "https://images.unsplash.com/photo-1708484061139-6a6a8daacccc?q=80&w=1074&auto=format&fit=crop",
    featured: true,
    trending: true,
    editorsPick: false,
    mostRead: false,
    isTutorial: false,
    author: AUTHORS["charles-charles"],
    introduction: "Walmart has announced price reductions on thousands of everyday products across its stores in the United States, including popular grocery items such as beef and Coca-Cola. The move is aimed at helping customers manage household expenses while reinforcing Walmart's position as a low-price retailer. The company says lower prices are possible through improved supply chain efficiency, stronger supplier partnerships, and strategic inventory management. As consumers continue looking for value, Walmart hopes the initiative will increase customer loyalty and attract more shoppers.",
    toc: [
      { id: "price-cuts", text: "1. Why Walmart Reduced Prices" },
      { id: "products", text: "2. Products Included" },
      { id: "customers", text: "3. Impact on Customers" },
      { id: "business", text: "4. Business Strategy" },
      { id: "faq", text: "Frequently Asked Questions" }
    ],
    sections: [
      {
        id: "price-cuts",
        title: "1. Why Walmart Reduced Prices",
        paragraphs: [
          "Walmart lowered prices to provide better value for shoppers facing higher living costs. The retailer aims to make everyday essentials more affordable while remaining competitive in the retail industry."
        ]
      },
      {
        id: "products",
        title: "2. Products Included",
        paragraphs: [
          "Thousands of products have received price reductions, including fresh beef, Coca-Cola beverages, groceries, household essentials, and other frequently purchased items. Discounts may vary by store and region."
        ]
      },
      {
        id: "customers",
        title: "3. Impact on Customers",
        paragraphs: [
          "Lower prices can help families reduce grocery expenses and stretch household budgets. Customers may benefit from improved savings on everyday purchases without sacrificing product availability."
        ]
      },
      {
        id: "business",
        title: "4. Business Strategy",
        paragraphs: [
          "The pricing initiative supports Walmart's long-term strategy of attracting more shoppers through everyday low prices. Increased customer traffic and higher sales volume may help offset lower profit margins on individual products."
        ],
        tipBox: "Compare prices regularly, as promotions and discounts may differ by location and product availability."
      }
    ],
    faq: [
      {
        question: "Why is Walmart lowering prices?",
        answer: "The company aims to help customers save money while strengthening its competitive position in the retail market."
      },
      {
        question: "Which products are included?",
        answer: "Thousands of products, including beef, Coca-Cola, groceries, and household essentials, are part of the price reductions."
      },
      {
        question: "Will all stores have the same discounts?",
        answer: "Prices and promotions may vary depending on the store location and local market conditions."
      },
      {
        question: "How does Walmart keep prices low?",
        answer: "The retailer uses efficient supply chain management, large-scale purchasing, and supplier partnerships to reduce costs."
      },
      {
        question: "Who benefits from these price cuts?",
        answer: "Customers shopping for everyday essentials can benefit from lower prices and improved value."
      }
    ],
    conclusion: "Walmart's decision to reduce prices on thousands of products, including beef and Coca-Cola, reflects its commitment to offering affordable everyday essentials. The strategy is expected to help consumers manage household budgets while strengthening Walmart's competitive position in the United States retail market. As pricing and promotions may differ by location, shoppers can maximize savings by checking local store offers and seasonal discounts.",
    cta: {
      title: "Explore More Business News",
      description: "Stay updated with the latest business, retail, company, and global market news from around the world.",
      buttonText: "Read More Articles",
      link: "#business"
    }
  },
  {
    id: "parliament-committee-recommends-ayushman-bharat-cover-10-lakh",
    title: "Parliament Committee Recommends Raising Ayushman Bharat Health Cover to ₹10 Lakh",
    slug: "parliament-committee-recommends-ayushman-bharat-cover-10-lakh",
    category: "Government",
    tags: [
      "Ayushman Bharat",
      "PM-JAY",
      "Health Insurance",
      "Parliament Committee",
      "India",
      "Healthcare",
      "Government Scheme",
      "Medical Cover",
      "Public Health",
      "Finance"
    ],
    excerpt: "A parliamentary committee has recommended increasing the Ayushman Bharat health insurance cover from ₹5 lakh to ₹10 lakh per family, aiming to improve financial protection against rising healthcare costs in India.",
    publishDate: "2026-07-08",
    updatedDate: "2026-07-08",
    readingTime: 8,
    viewCount: 3410,
    commentCount: 3,
    featuredImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200&h=630",
    featured: true,
    trending: true,
    editorsPick: false,
    mostRead: false,
    isTutorial: false,
    author: AUTHORS["charles-charles"],
    introduction: "A parliamentary committee in India has recommended increasing the health insurance coverage under the Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) from ₹5 lakh to ₹10 lakh per eligible family. The recommendation comes in response to rising healthcare costs, increasing hospitalization expenses, and the growing financial burden faced by families during medical emergencies. If accepted by the government, the enhanced coverage could provide stronger financial protection, improve access to quality healthcare, and reduce out-of-pocket medical spending for millions of beneficiaries. The proposal also highlights the need to strengthen public healthcare infrastructure, expand hospital participation, and ensure better implementation of the scheme across the country.",
    toc: [
      { id: "proposal", text: "1. What the Committee Recommended" },
      { id: "importance", text: "2. Why the Increase Is Being Proposed" },
      { id: "impact", text: "3. Potential Benefits for Beneficiaries" },
      { id: "next-steps", text: "4. What Happens Next" },
      { id: "faq", text: "Frequently Asked Questions" }
    ],
    sections: [
      {
        id: "proposal",
        title: "1. What the Committee Recommended",
        paragraphs: [
          "The parliamentary committee has proposed increasing the Ayushman Bharat health insurance cover from ₹5 lakh to ₹10 lakh per eligible family. The recommendation is intended to provide greater financial support for expensive medical treatments and hospitalizations."
        ]
      },
      {
        id: "importance",
        title: "2. Why the Increase Is Being Proposed",
        paragraphs: [
          "Healthcare costs in India have increased significantly in recent years. The committee believes that the existing insurance limit may not be sufficient for serious illnesses, advanced surgeries, and prolonged treatments. Increasing the coverage could reduce the financial burden on economically vulnerable families."
        ]
      },
      {
        id: "impact",
        title: "3. Potential Benefits for Beneficiaries",
        paragraphs: [
          "A higher insurance limit could improve access to quality healthcare, reduce out-of-pocket medical expenses, and provide better protection against catastrophic health costs. Beneficiaries may also have access to a wider range of treatments under the scheme if the recommendation is implemented."
        ],
        tipBox: "The recommendation is not automatically effective. The Government of India must review and approve the proposal before any change is officially implemented."
      },
      {
        id: "next-steps",
        title: "4. What Happens Next",
        paragraphs: [
          "The committee's recommendation will be examined by the government before any final decision is announced. If approved, the revised coverage amount and implementation timeline will be communicated through official government notifications and Ayushman Bharat guidelines."
        ],
        warningBox: "As of now, this is a recommendation by a parliamentary committee and not an officially implemented policy change."
      }
    ],
    faq: [
      {
        question: "What is Ayushman Bharat PM-JAY?",
        answer: "Ayushman Bharat PM-JAY is a Government of India health insurance scheme that provides eligible families with cashless hospitalization benefits at empanelled hospitals."
      },
      {
        question: "What has the parliamentary committee recommended?",
        answer: "The committee has recommended increasing the health insurance cover from ₹5 lakh to ₹10 lakh per eligible family."
      },
      {
        question: "Has the ₹10 lakh cover been approved?",
        answer: "No. The proposal is currently a recommendation and requires government approval before it can be implemented."
      },
      {
        question: "Why is the increase being considered?",
        answer: "The recommendation aims to address rising medical costs and improve financial protection for beneficiaries facing expensive treatments."
      },
      {
        question: "Who will benefit if the proposal is approved?",
        answer: "Eligible families covered under the Ayushman Bharat PM-JAY scheme would benefit from the increased health insurance coverage."
      }
    ],
    conclusion: "The recommendation to raise Ayushman Bharat's health insurance cover to ₹10 lakh reflects growing concerns about rising healthcare expenses and the need for stronger financial protection. If approved by the Government of India, the proposal could significantly enhance the benefits available to eligible families under PM-JAY, helping them access quality medical care with reduced financial stress. Until an official notification is issued, beneficiaries should continue to follow existing scheme guidelines while monitoring government announcements for further updates.",
    cta: {
      title: "Stay Updated on Government Schemes",
      description: "Read our latest articles on government policies, healthcare schemes, public welfare programs, and important citizen updates.",
      buttonText: "Explore More Articles",
      link: "#government-services"
    }
  }
];

const DEFAULT_COLORS = [
  "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
  "bg-teal-50 text-teal-700 dark:bg-teal-950/30 dark:text-teal-400",
  "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
  "bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400",
  "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400",
  "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",
  "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400",
  "bg-sky-50 text-sky-700 dark:bg-sky-950/30 dark:text-sky-400"
];

const FIXED_CATEGORY_STYLES: Record<string, string> = {
  "Government": "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
  "Finance": "bg-teal-50 text-teal-700 dark:bg-teal-950/30 dark:text-teal-400",
  "Business": "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
};

// Compute categories dynamically based on the current articles list
const uniqueCategories = Array.from(new Set(ARTICLES.map(a => a.category)));

export const POPULAR_CATEGORIES = uniqueCategories.map((name, index) => {
  const count = ARTICLES.filter(a => a.category.toLowerCase() === name.toLowerCase()).length;
  const color = FIXED_CATEGORY_STYLES[name] || DEFAULT_COLORS[index % DEFAULT_COLORS.length];
  return { name, count, color };
}).sort((a, b) => b.count - a.count);

export const POPULAR_TAGS = [
  "Government", "Property Registration", "Citizenship", "EPFO", "Retail", "Healthcare", "India", "Digital Services"
];

export const SIDEBAR_TAGS = POPULAR_TAGS;
