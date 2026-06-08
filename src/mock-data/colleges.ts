export interface Course {
  name: string;
  duration: string;
  fees: number; // annual fees in INR
  seats: number;
}

export interface Ranking {
  agency: string;
  rank: number;
  year: number;
}

export interface Review {
  studentName: string;
  rating: number;
  title: string;
  content: string;
  date: string;
}

export interface AdmissionExam {
  exam: string;
  cutoffRank: number; // last rank admitted
}

export interface College {
  id: string;
  name: string;
  shortName: string;
  location: {
    city: string;
    state: string;
  };
  rating: number;
  fees: number; // representative annual fees
  placementPercent: number;
  averagePackage: number; // in LPA
  highestPackage: number; // in LPA
  stream: "Engineering" | "Management" | "Medicine" | "Law" | "Science";
  logoGradient: string;
  bannerGradient: string;
  tags: string[];
  description: string;
  rankings: Ranking[];
  accreditation: string;
  courses: Course[];
  recruiters: string[];
  reviews: Review[];
  admissionExams: AdmissionExam[];
}

export const COLLEGES: College[] = [
  {
    id: "iit-bombay",
    name: "Indian Institute of Technology, Bombay",
    shortName: "IIT Bombay",
    location: { city: "Mumbai", state: "Maharashtra" },
    rating: 4.9,
    fees: 220000,
    placementPercent: 98,
    averagePackage: 23.5,
    highestPackage: 168.0,
    stream: "Engineering",
    logoGradient: "from-blue-600 to-indigo-700",
    bannerGradient: "from-slate-900 via-indigo-950 to-slate-900",
    tags: ["NIRF #1 Engineering", "Tier 1", "Government", "High ROI", "100% Placement Support"],
    description: "Established in 1958, Indian Institute of Technology Bombay (IITB) is one of the top engineering universities in Asia, recognized globally for its excellence in technology education, research, and startup incubation.",
    rankings: [
      { agency: "NIRF", rank: 1, year: 2025 },
      { agency: "QS Global", rank: 118, year: 2025 }
    ],
    accreditation: "Institute of Eminence",
    courses: [
      { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 220000, seats: 110 },
      { name: "B.Tech Electrical Engineering", duration: "4 Years", fees: 220000, seats: 95 },
      { name: "B.Tech Mechanical Engineering", duration: "4 Years", fees: 220000, seats: 120 },
      { name: "M.Tech Data Science & Artificial Intelligence", duration: "2 Years", fees: 120000, seats: 40 }
    ],
    recruiters: ["Google", "Microsoft", "Uber", "Apple", "Rubrik", "McKinsey", "Goldman Sachs"],
    reviews: [
      { studentName: "Rohan Sharma", rating: 5, title: "The absolute best experience", content: "Academic rigor is high, but the exposure is second to none in India. Hostels are decent, culture is exceptional.", date: "2026-03-12" },
      { studentName: "Priya Patel", rating: 4.8, title: "Amazing peer group and placements", content: "You study with the smartest minds. Opportunities are limitless. The competitive environment keeps you on your toes.", date: "2026-04-18" }
    ],
    admissionExams: [
      { exam: "JEE Main", cutoffRank: 350 },
      { exam: "GATE", cutoffRank: 120 }
    ]
  },
  {
    id: "iit-delhi",
    name: "Indian Institute of Technology, Delhi",
    shortName: "IIT Delhi",
    location: { city: "New Delhi", state: "Delhi" },
    rating: 4.8,
    fees: 225000,
    placementPercent: 97,
    averagePackage: 22.4,
    highestPackage: 150.0,
    stream: "Engineering",
    logoGradient: "from-emerald-600 to-teal-700",
    bannerGradient: "from-zinc-900 via-emerald-950 to-zinc-900",
    tags: ["NIRF #2 Engineering", "Tier 1", "Government", "Entrepreneurship Hub"],
    description: "IIT Delhi is a public technical university located in Hauz Khas, Delhi. It is one of the oldest IITs and features a massive startup culture, generating some of India's top unicorn founders.",
    rankings: [
      { agency: "NIRF", rank: 2, year: 2025 },
      { agency: "QS Global", rank: 145, year: 2025 }
    ],
    accreditation: "Institute of Eminence",
    courses: [
      { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 225000, seats: 90 },
      { name: "B.Tech Mathematics and Computing", duration: "4 Years", fees: 225000, seats: 60 },
      { name: "B.Tech Chemical Engineering", duration: "4 Years", fees: 225000, seats: 85 }
    ],
    recruiters: ["Google", "Microsoft", "Tower Research", "Jane Street", "Boston Consulting Group"],
    reviews: [
      { studentName: "Aman Gupta", rating: 4.6, title: "Hub of Innovation", content: "Campus life is incredible. Hauz Khas is right next door. The placement statistics speak for themselves.", date: "2026-02-10" }
    ],
    admissionExams: [
      { exam: "JEE Main", cutoffRank: 420 },
      { exam: "GATE", cutoffRank: 140 }
    ]
  },
  {
    id: "bits-pilani",
    name: "Birla Institute of Technology and Science, Pilani",
    shortName: "BITS Pilani",
    location: { city: "Pilani", state: "Rajasthan" },
    rating: 4.7,
    fees: 450000,
    placementPercent: 95,
    averagePackage: 19.5,
    highestPackage: 90.0,
    stream: "Engineering",
    logoGradient: "from-sky-600 to-blue-700",
    bannerGradient: "from-slate-900 via-sky-950 to-slate-900",
    tags: ["No Reservation", "Tier 1", "Private", "Zero Attendance Policy", "Strong Alumni Network"],
    description: "BITS Pilani is a leading premium private university in India. Known for its zero attendance policy, strong coding culture, and vast startup ecosystem including alumni like founders of Zeta, Postman, and redBus.",
    rankings: [
      { agency: "NIRF", rank: 15, year: 2025 },
      { agency: "India Today", rank: 3, year: 2025 }
    ],
    accreditation: "NAAC A++ Grade",
    courses: [
      { name: "B.E. Computer Science", duration: "4 Years", fees: 450000, seats: 120 },
      { name: "B.E. Electronics & Communication", duration: "4 Years", fees: 450000, seats: 100 },
      { name: "M.Sc General Studies (Dual Degree)", duration: "5 Years", fees: 400000, seats: 150 }
    ],
    recruiters: ["Amazon", "Nvidia", "Salesforce", "Cisco", "Apple", "Uber"],
    reviews: [
      { studentName: "Sameer Sen", rating: 4.9, title: "Zero attendance policy is a blessing", content: "You get the freedom to explore side projects, competitive programming, or startups. Infrastructure is state of the art.", date: "2026-05-02" }
    ],
    admissionExams: [
      { exam: "JEE Main", cutoffRank: 1800 },
      { exam: "GATE", cutoffRank: 350 }
    ]
  },
  {
    id: "iim-ahmedabad",
    name: "Indian Institute of Management, Ahmedabad",
    shortName: "IIM Ahmedabad",
    location: { city: "Ahmedabad", state: "Gujarat" },
    rating: 4.95,
    fees: 1200000,
    placementPercent: 100,
    averagePackage: 32.8,
    highestPackage: 115.0,
    stream: "Management",
    logoGradient: "from-amber-600 to-orange-700",
    bannerGradient: "from-stone-900 via-amber-950 to-stone-900",
    tags: ["NIRF #1 MBA", "Tier 1", "Government", "100% Placement", "Case Study Method"],
    description: "IIM Ahmedabad (IIMA) is India's leading business school. Renowned for its rigorous Case Study Method, it produces top executives, policy leaders, and elite global consultants.",
    rankings: [
      { agency: "NIRF", rank: 1, year: 2025 },
      { agency: "Financial Times", rank: 25, year: 2025 }
    ],
    accreditation: "EQUIS Accredited",
    courses: [
      { name: "Post Graduate Programme in Management (MBA)", duration: "2 Years", fees: 1200000, seats: 380 },
      { name: "PGP in Food and Agri-Business Management", duration: "2 Years", fees: 1000000, seats: 50 }
    ],
    recruiters: ["McKinsey & Co", "Boston Consulting Group", "Bain & Company", "Goldman Sachs", "HUL", "TAS"],
    reviews: [
      { studentName: "Neha Nair", rating: 5, title: "Worthy of its reputation", content: "Extremely hectic. The sleep deprivation is real, but the peer learning and career outcomes are absolutely world-class.", date: "2026-01-20" }
    ],
    admissionExams: [
      { exam: "CAT", cutoffRank: 150 } // Cutoff Rank is approximated as general rank equivalent in CAT (top percentile)
    ]
  },
  {
    id: "iim-bangalore",
    name: "Indian Institute of Management, Bangalore",
    shortName: "IIM Bangalore",
    location: { city: "Bangalore", state: "Karnataka" },
    rating: 4.9,
    fees: 1150000,
    placementPercent: 100,
    averagePackage: 31.5,
    highestPackage: 95.0,
    stream: "Management",
    logoGradient: "from-purple-600 to-indigo-700",
    bannerGradient: "from-zinc-900 via-indigo-950 to-zinc-900",
    tags: ["NIRF #2 MBA", "Tier 1", "Government", "Tech-Capital Hub"],
    description: "IIM Bangalore is a highly prestigious management school situated in India's technology capital. Famous for its beautiful green campus and exceptional focus on digital enterprise and entrepreneurship.",
    rankings: [
      { agency: "NIRF", rank: 2, year: 2025 },
      { agency: "FT Global MBA", rank: 32, year: 2025 }
    ],
    accreditation: "EQUIS Accredited",
    courses: [
      { name: "PGP in Management (MBA)", duration: "2 Years", fees: 1150000, seats: 410 },
      { name: "PGP in Business Analytics", duration: "2 Years", fees: 1100000, seats: 60 }
    ],
    recruiters: ["Bain & Co", "McKinsey", "JP Morgan", "Microsoft", "Amazon", "Reliance Industries"],
    reviews: [
      { studentName: "Vikram Reddy", rating: 4.8, title: "Green campus and golden careers", content: "The campus layout is stunning. Faculty members are consultants to NITI Aayog and giant conglomerates. Perfect placement records.", date: "2026-03-05" }
    ],
    admissionExams: [
      { exam: "CAT", cutoffRank: 220 }
    ]
  },
  {
    id: "aiims-delhi",
    name: "All India Institute of Medical Sciences, New Delhi",
    shortName: "AIIMS Delhi",
    location: { city: "New Delhi", state: "Delhi" },
    rating: 4.95,
    fees: 1600, // Extremely low fees
    placementPercent: 100,
    averagePackage: 18.0, // Clinical practice and residency starting packages
    highestPackage: 45.0,
    stream: "Medicine",
    logoGradient: "from-rose-600 to-red-700",
    bannerGradient: "from-slate-900 via-rose-950 to-slate-900",
    tags: ["NIRF #1 Medical", "Tier 1", "Government", "High Clinical Exposure", "Minimal Fees"],
    description: "AIIMS New Delhi is the pinnacle of medical education and healthcare services in India. It offers unmatched clinical exposure with millions of patient footprints yearly.",
    rankings: [
      { agency: "NIRF", rank: 1, year: 2025 },
      { agency: "US News Medical", rank: 120, year: 2025 }
    ],
    accreditation: "Government of India Apex Body",
    courses: [
      { name: "MBBS (Bachelor of Medicine & Surgery)", duration: "5.5 Years", fees: 1628, seats: 125 },
      { name: "MD General Medicine", duration: "3 Years", fees: 2200, seats: 45 }
    ],
    recruiters: ["Apollo Hospitals", "Fortis Healthcare", "Max Healthcare", "Medanta", "AIIMS Residency"],
    reviews: [
      { studentName: "Dr. Aditya Sen", rating: 5, title: "A dream medical institute", content: "The clinical exposure here is something you cannot find anywhere else in the world. Fees are virtually zero, and hostels are subsidised.", date: "2026-04-10" }
    ],
    admissionExams: [
      { exam: "NEET", cutoffRank: 50 }
    ]
  },
  {
    id: "nlsiu-bangalore",
    name: "National Law School of India University, Bangalore",
    shortName: "NLSIU Bangalore",
    location: { city: "Bangalore", state: "Karnataka" },
    rating: 4.9,
    fees: 260000,
    placementPercent: 96,
    averagePackage: 16.5,
    highestPackage: 32.0,
    stream: "Law",
    logoGradient: "from-indigo-700 to-violet-800",
    bannerGradient: "from-slate-900 via-violet-950 to-slate-900",
    tags: ["NIRF #1 Law", "Tier 1", "Government", "Trimester System", "Supreme Court Clerks"],
    description: "NLSIU Bangalore is India's premier national law university. It pioneered the 5-year integrated law degree and trimester system, producing top litigators, corporate lawyers, and policymakers.",
    rankings: [
      { agency: "NIRF", rank: 1, year: 2025 },
      { agency: "India Today Law", rank: 1, year: 2025 }
    ],
    accreditation: "BCI (Bar Council of India) Approved",
    courses: [
      { name: "B.A. LL.B. (Hons)", duration: "5 Years", fees: 262000, seats: 180 },
      { name: "LL.M. Business Law", duration: "1 Year", fees: 180000, seats: 50 }
    ],
    recruiters: ["Cyril Amarchand Mangaldas", "Shardul Amarchand Mangaldas", "Khaitan & Co", "Trilegal", "AZB & Partners"],
    reviews: [
      { studentName: "Ananya Roy", rating: 4.8, title: "Rigor and prestige combined", content: "The trimester system keeps you busy year-round. Top corporate law firms recruit almost the entire graduating batch. Library is outstanding.", date: "2026-05-15" }
    ],
    admissionExams: [
      { exam: "CLAT", cutoffRank: 85 }
    ]
  },
  {
    id: "srcc-delhi",
    name: "Shri Ram College of Commerce, Delhi",
    shortName: "SRCC",
    location: { city: "New Delhi", state: "Delhi" },
    rating: 4.8,
    fees: 30000,
    placementPercent: 92,
    averagePackage: 10.5,
    highestPackage: 35.0,
    stream: "Science", // Categorized under Science/Arts/Commerce -> Science stream representing Humanities/Commerce context
    logoGradient: "from-cyan-600 to-blue-700",
    bannerGradient: "from-neutral-900 via-cyan-950 to-neutral-900",
    tags: ["NIRF Top College", "Tier 1", "Government", "Top Commerce & Economics Hub"],
    description: "Shri Ram College of Commerce (SRCC) is a premier institution of Delhi University. It is widely regarded as the best college for economics and commerce studies in India.",
    rankings: [
      { agency: "NIRF Colleges", rank: 11, year: 2025 },
      { agency: "India Today Arts & Commerce", rank: 1, year: 2025 }
    ],
    accreditation: "NAAC A+ Grade",
    courses: [
      { name: "B.Com (Hons)", duration: "3 Years", fees: 28000, seats: 620 },
      { name: "B.A. (Hons) Economics", duration: "3 Years", fees: 30000, seats: 155 }
    ],
    recruiters: ["Deloitte", "EY", "KPMG", "PwC", "Deutsche Bank", "McKinsey"],
    reviews: [
      { studentName: "Karan Johar", rating: 4.6, title: "Unbeatable placement for commerce graduates", content: "It is basically a mini-MBA school. The placements match standard tier-2 business schools.", date: "2026-02-28" }
    ],
    admissionExams: [
      { exam: "CLAT", cutoffRank: 120 } // Approximate benchmark
    ]
  }
];

// Let's generate 44 more colleges programmatically to reach 52 colleges in total.
const CITIES = [
  { city: "Pune", state: "Maharashtra" },
  { city: "Bangalore", state: "Karnataka" },
  { city: "Hyderabad", state: "Telangana" },
  { city: "Chennai", state: "Tamil Nadu" },
  { city: "Noida", state: "Uttar Pradesh" },
  { city: "Jaipur", state: "Rajasthan" },
  { city: "Kolkata", state: "West Bengal" },
  { city: "Indore", state: "Madhya Pradesh" },
  { city: "Coimbatore", state: "Tamil Nadu" },
  { city: "Bhubaneswar", state: "Odisha" }
];

const STREAMS: Array<"Engineering" | "Management" | "Medicine" | "Law" | "Science"> = [
  "Engineering", "Management", "Medicine", "Law", "Science"
];

const STREAMS_EXAMS = {
  Engineering: "JEE Main",
  Management: "CAT",
  Medicine: "NEET",
  Law: "CLAT",
  Science: "CLAT" // Mapping CLAT or standard marks
};

const GRADIENTS = [
  { logo: "from-blue-600 to-indigo-700", banner: "from-slate-900 via-indigo-950 to-slate-900" },
  { logo: "from-emerald-600 to-teal-700", banner: "from-zinc-900 via-emerald-950 to-zinc-900" },
  { logo: "from-rose-600 to-red-700", banner: "from-slate-900 via-rose-950 to-slate-900" },
  { logo: "from-amber-600 to-orange-700", banner: "from-stone-900 via-amber-950 to-stone-900" },
  { logo: "from-purple-600 to-indigo-700", banner: "from-zinc-900 via-indigo-950 to-zinc-900" },
  { logo: "from-cyan-600 to-blue-700", banner: "from-neutral-900 via-cyan-950 to-neutral-900" },
  { logo: "from-fuchsia-600 to-pink-700", banner: "from-slate-900 via-fuchsia-950 to-slate-900" }
];

const COLLEGE_NAMES_BY_STREAM = {
  Engineering: [
    "National Institute of Technology", "Indian Institute of Information Technology", 
    "College of Engineering", "Institute of Technology & Science", 
    "Vellore Institute of Technology", "Manipal Institute of Technology", 
    "PSG College of Technology", "RV College of Engineering"
  ],
  Management: [
    "Symbiosis Institute of Business Management", "Narsee Monjee Institute of Management Studies", 
    "Xavier School of Management", "Management Development Institute", 
    "Institute of Management Technology", "Faculty of Management Studies"
  ],
  Medicine: [
    "Christian Medical College", "King George's Medical University", 
    "Armed Forces Medical College", "Madras Medical College", 
    "Grant Medical College", "Kasturba Medical College"
  ],
  Law: [
    "National Law University", "Symbiosis Law School", 
    "Government Law College", "NALSAR University of Law", 
    "West Bengal National University of Juridical Sciences", "ILS Law College"
  ],
  Science: [
    "Indian Institute of Science Education and Research", "St. Stephen's College", 
    "Loyola College", "Madras Christian College", 
    "Fergusson College", "St. Xavier's College"
  ]
};

const RECRUITERS_POOL = [
  "Microsoft", "Google", "Amazon", "Meta", "TCS", "Infosys", "Wipro", "Cognizant", 
  "Goldman Sachs", "McKinsey", "Bain & Company", "Apollo Hospitals", "Max Healthcare", 
  "Cyril Amarchand Mangaldas", "Trilegal", "Reliance", "HDFC Bank", "ICICI Bank"
];

// Let's programmatically generate the remaining 44 colleges
for (let i = 1; i <= 44; i++) {
  const stream = STREAMS[i % STREAMS.length];
  const locationObj = CITIES[i % CITIES.length];
  const gradients = GRADIENTS[i % GRADIENTS.length];
  
  const pool = COLLEGE_NAMES_BY_STREAM[stream];
  const nameBase = pool[i % pool.length];
  const nameSuffix = locationObj.city;
  const name = `${nameBase}, ${nameSuffix}`;
  
  let shortName = nameBase.split(" ").map(w => w[0]).join("") + ` ${nameSuffix}`;
  if (shortName.length > 15) {
    shortName = nameBase.split(" ").slice(0, 2).map(w => w[0]).join("") + ` ${nameSuffix}`;
  }
  
  const rating = parseFloat((4.0 + (i % 10) * 0.1).toFixed(2));
  
  let fees = 150000;
  if (stream === "Engineering") fees = 180000 + (i % 5) * 30000;
  else if (stream === "Management") fees = 400000 + (i % 5) * 120000;
  else if (stream === "Medicine") fees = 80000 + (i % 5) * 20000;
  else if (stream === "Law") fees = 140000 + (i % 5) * 25000;
  else if (stream === "Science") fees = 25000 + (i % 5) * 10000;
  
  const placementPercent = 80 + (i % 19);
  
  let averagePackage = 6.0 + (i % 8) * 1.5;
  if (stream === "Management") averagePackage = 12.0 + (i % 8) * 2.0;
  else if (stream === "Medicine") averagePackage = 9.0 + (i % 8) * 1.2;
  
  const highestPackage = parseFloat((averagePackage * (3.0 + (i % 3) * 0.5)).toFixed(1));
  averagePackage = parseFloat(averagePackage.toFixed(1));
  
  const exam = STREAMS_EXAMS[stream];
  
  let baseCutoff = 1000;
  if (exam === "JEE Main") baseCutoff = 1500 + (i % 15) * 2000;
  else if (exam === "CAT") baseCutoff = 300 + (i % 15) * 500;
  else if (exam === "NEET") baseCutoff = 200 + (i % 15) * 400;
  else if (exam === "CLAT") baseCutoff = 100 + (i % 15) * 150;
  
  const recruiters = [
    RECRUITERS_POOL[(i) % RECRUITERS_POOL.length],
    RECRUITERS_POOL[(i + 1) % RECRUITERS_POOL.length],
    RECRUITERS_POOL[(i + 2) % RECRUITERS_POOL.length],
    RECRUITERS_POOL[(i + 3) % RECRUITERS_POOL.length]
  ];

  const courses: Course[] = [];
  if (stream === "Engineering") {
    courses.push({ name: "B.Tech Computer Science", duration: "4 Years", fees, seats: 60 + (i % 3) * 30 });
    courses.push({ name: "B.Tech Information Technology", duration: "4 Years", fees: fees - 10000, seats: 60 });
    courses.push({ name: "B.Tech Mechanical Engineering", duration: "4 Years", fees: fees - 20000, seats: 60 });
  } else if (stream === "Management") {
    courses.push({ name: "MBA Finance", duration: "2 Years", fees, seats: 120 });
    courses.push({ name: "MBA Marketing", duration: "2 Years", fees, seats: 120 });
  } else if (stream === "Medicine") {
    courses.push({ name: "MBBS", duration: "5.5 Years", fees, seats: 150 });
    courses.push({ name: "B.Sc Nursing", duration: "4 Years", fees: fees / 3, seats: 60 });
  } else if (stream === "Law") {
    courses.push({ name: "BA LLB (Integrated)", duration: "5 Years", fees, seats: 120 });
    courses.push({ name: "BBA LLB (Integrated)", duration: "5 Years", fees, seats: 60 });
  } else {
    courses.push({ name: "B.Sc Physics (Hons)", duration: "3 Years", fees, seats: 45 });
    courses.push({ name: "B.Sc Chemistry (Hons)", duration: "3 Years", fees, seats: 45 });
    courses.push({ name: "M.Sc Mathematics", duration: "2 Years", fees: fees + 5000, seats: 30 });
  }
  
  const rankNumber = 10 + (i % 25);
  
  const id = `${shortName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${i}`;
  
  COLLEGES.push({
    id,
    name,
    shortName,
    location: locationObj,
    rating,
    fees,
    placementPercent,
    averagePackage,
    highestPackage,
    stream,
    logoGradient: gradients.logo,
    bannerGradient: gradients.banner,
    tags: [`NIRF #${rankNumber}`, "Accredited", "Top Placements"],
    description: `${name} is a renowned academic institution in ${locationObj.city}, ${locationObj.state}, offering a rich learning experience with cutting-edge academic modules and active placement support.`,
    rankings: [
      { agency: "NIRF", rank: rankNumber, year: 2025 }
    ],
    accreditation: "NAAC A+ Grade",
    courses,
    recruiters,
    reviews: [
      { studentName: "Aditi Roy", rating: 4, title: "Great academics and labs", content: "Overall the infrastructure is highly robust and faculty is extremely supportive.", date: "2026-03-22" },
      { studentName: "Rohan Das", rating: rating > 4.2 ? 5 : 4, title: "Decent placement track record", content: "Most students land placements in service or product companies. Faculty does its best.", date: "2026-04-12" }
    ],
    admissionExams: [
      { exam, cutoffRank: baseCutoff },
      ...(stream === "Engineering" ? [{ exam: "GATE", cutoffRank: baseCutoff / 3 }] : [])
    ]
  });
}
