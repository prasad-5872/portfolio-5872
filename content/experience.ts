export interface ExperienceItem {
  company: string;
  type: string;
  role: string | null;
  period: string | null;
  location: string | null;
  description: string | null;
  technologies: string[] | null;
  highlights: string[] | null;
  verificationImage?: string | null;
  pdfUrl?: string | null;
}

export const experienceData: ExperienceItem[] = [
  {
    company: "Careerschool HR Solutions Private Limited",
    type: "Offline Internship",
    role: "Software Engineering Intern - Advanced Python, Analytics & Gen AI",
    period: "01 June 2026 to 13 July 2026",
    location: "Near Baashyaam Willow Square, Guindy Industrial Estate, Chennai",
    description: "Successfully completed an intensive offline internship in Advanced Python, Analytics, and Generative AI. Demonstrated strong self-motivation, positive attitude towards learning, and fulfillment of all engineering and project responsibilities.",
    technologies: ["Advanced Python", "Data Analytics", "Generative AI", "Software Engineering"],
    highlights: [
      "Certified by Careerschool HR Solutions Private Limited (Date: 24.07.2026).",
      "Actively participated in training sessions, project architecture, and software task deliverables.",
      "Recognized for dedication, commitment, and a professional approach to assigned engineering responsibilities.",
    ],
    verificationImage: "/certificates/careerschool-excellence.jpg",
    pdfUrl: "/resume/K_Penchala_Prasad_Resume.pdf",
  },
  {
    company: "CodSoft",
    type: "Virtual Internship",
    role: "Java Programming Intern",
    period: "15 Feb 2026 - 15 Mar 2026 (4 Weeks)",
    location: "Remote / Virtual",
    description: "4-week virtual engineering internship focused on Object-Oriented Programming, Core Java development, and problem-solving through modular application tasks.",
    technologies: ["Java", "OOP", "Data Structures", "Software Design"],
    highlights: [
      "Completed 4 weeks of structured virtual software tasks and practical code deliverables.",
      "Received completion certificate with wonderful remarks for showcased skills and contributions.",
    ],
    verificationImage: "/certificates/codsoft-internship-completion.jpg",
    pdfUrl: null,
  },
];
