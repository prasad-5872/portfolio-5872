export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description: string;
  category: "Technical Certification" | "Academic Course (NPTEL)" | "Internship & Industry" | "Symposium & Hackathon";
  score?: string;
  grade?: string;
  image?: string;
  credentialUrl?: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: "careerschool-excellence",
    title: "Advanced Python, Data Analytics and Gen AI",
    issuer: "CareerSchool HR Solutions (Zoho Authorized Partner & MSME / Govt of India)",
    date: "July 2026",
    description: "Certificate of Professional Excellence recognizing industry-relevant competencies, practical data analytics, advanced Python, and generative AI aligned with the Software Engineer role.",
    category: "Technical Certification",
    grade: "Professional Excellence",
    image: "/certificates/careerschool-excellence.jpg",
  },
  {
    id: "nptel-entrepreneurship",
    title: "Understanding Incubation and Entrepreneurship",
    issuer: "NPTEL / IIT Bombay (Ministry of Education, Govt. of India)",
    date: "Jan - Apr 2026",
    description: "12-week comprehensive course on venture incubation, startup strategy, and commercial innovation. Scored full marks in online assignments.",
    category: "Academic Course (NPTEL)",
    score: "97%",
    grade: "Elite + Gold",
    image: "/certificates/nptel-entrepreneurship.jpg",
  },
  {
    id: "nptel-big-data",
    title: "Big Data Computing",
    issuer: "NPTEL / IIT Kanpur (Ministry of Education, Govt. of India)",
    date: "Aug - Oct 2026",
    description: "8-week advanced computer science course covering distributed data processing, Hadoop/Spark architectures, large-scale dataset analysis, and scalable pipelines.",
    category: "Academic Course (NPTEL)",
    score: "64%",
    grade: "Elite",
    image: "/certificates/nptel-big-data-computing.jpg",
  },
  {
    id: "nptel-product-engineering",
    title: "Product Engineering and Design Thinking",
    issuer: "NPTEL / IIT Kharagpur (Ministry of Education, Govt. of India)",
    date: "Jan - Mar 2026",
    description: "8-week engineering course on user-centered design, product lifecycle engineering, iterative problem framing, and functional prototyping.",
    category: "Academic Course (NPTEL)",
    score: "63%",
    grade: "Elite",
    image: "/certificates/nptel-product-engineering.jpg",
  },
  {
    id: "nptel-privacy-security",
    title: "Privacy and Security in Online Social Media",
    issuer: "NPTEL / IIIT Hyderabad (Ministry of Education, Govt. of India)",
    date: "Jul - Oct 2026",
    description: "12-week specialized cybersecurity curriculum exploring data privacy leakage, social network vulnerabilities, platform trust, and digital defense mechanisms.",
    category: "Academic Course (NPTEL)",
    score: "61%",
    grade: "Elite",
    image: "/certificates/nptel-privacy-security-social-media.jpg",
  },
  {
    id: "nptel-joy-computing-python",
    title: "The Joy of Computing using Python",
    issuer: "NPTEL / IIT Madras (Ministry of Education, Govt. of India)",
    date: "Jul - Oct 2025",
    description: "12-week foundational computer science course focused on algorithmic thinking, data structures, recursion, dynamic programming, and computational logic with Python.",
    category: "Academic Course (NPTEL)",
    score: "54%",
    image: "/certificates/nptel-joy-of-computing-python.jpg",
  },
  {
    id: "nasscom-acquiring-data",
    title: "Acquiring Data - Data Competency",
    issuer: "FutureSkills Prime / NASSCOM IT-ITeS SSC (Govt. of India)",
    date: "March 2026",
    description: "Certified competency in data ingestion, extraction methods, schema structuring, and pipeline fundamentals aligned with National Occupational Standards.",
    category: "Technical Certification",
    grade: "Gold (70%+ Score)",
    image: "/certificates/nasscom-futureskills-acquiring-data.jpg",
  },
  {
    id: "hackerrank-python",
    title: "Python (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "March 2026",
    description: "Validated algorithmic and syntax competency in Python covering control flow, data collections, string manipulation, and functional operations.",
    category: "Technical Certification",
    image: "/certificates/hackerrank-python-basic.jpg",
  },
  {
    id: "codsoft-java-internship",
    title: "Java Programming Virtual Internship",
    issuer: "CodSoft (ISO 9001:2015 & MSME Registered)",
    date: "Feb - Mar 2026",
    description: "4-week virtual internship delivering modular Java tasks, object-oriented software development, and application logic with commendation from team leadership.",
    category: "Internship & Industry",
    image: "/certificates/codsoft-internship-completion.jpg",
  },
  {
    id: "tcs-ion-career-edge",
    title: "TCS iON Career Edge - Young Professional",
    issuer: "Tata Consultancy Services (TCS iON)",
    date: "Apr - Aug 2025",
    description: "Comprehensive corporate readiness program covering professional business communication, soft skills, IT fundamentals, accounting foundations, and applied AI.",
    category: "Internship & Industry",
    image: "/certificates/tcs-ion-career-edge.jpg",
  },
  {
    id: "be10x-ai-workshop",
    title: "AI Tools and ChatGPT Professional Workshop",
    issuer: "be10x",
    date: "February 2026",
    description: "Hands-on training in workflow acceleration, rapid ideation, data analysis with generative AI, and assistive debugging practices.",
    category: "Technical Certification",
    image: "/certificates/be10x-ai-tools-workshop.jpg",
  },
  {
    id: "mits-gmocs-ideathon",
    title: "Ideathon (GMOCS National Level Symposium 2.0)",
    issuer: "Madanapalle Institute of Technology & Science (CSE Dept)",
    date: "October 2026",
    description: "Active participation in the national-level technical symposium ideathon presenting collaborative software system concepts.",
    category: "Symposium & Hackathon",
    image: "/certificates/mits-gmocs-ideathon.jpg",
  },
];
