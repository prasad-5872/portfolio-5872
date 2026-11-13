export interface SiteConfig {
  name: string;
  role: string;
  subtitle: string;
  university: string;
  headline: string;
  supportingLine: string;
  oneSentenceMission: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
    featuredProjectRepo: string;
  };
  resume: {
    url: string | null;
    filename: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    keywords: string[];
  };
}

export const siteConfig: SiteConfig = {
  name: "K. Penchala Prasad",
  role: "Third-Year B.Tech Computer Science Engineering Student",
  subtitle: "Third-Year B.Tech Computer Science Engineering Student",
  university: "Madanapalle Institute of Technology and Science",
  headline: "Learning by building. Growing through problem-solving.",
  supportingLine:
    "Computer Science student interested in software development, programming, problem-solving, and building practical technology solutions.",
  oneSentenceMission:
    "A motivated CS student who learns by building real software and is actively growing toward becoming a professional software engineer.",
  email: "kattiboyinaprasad@gmail.com",
  links: {
    github: "https://github.com/prasad-5872",
    linkedin: "https://www.linkedin.com/in/kattiboyina-penchala-prasad-a5104b323",
    email: "mailto:kattiboyinaprasad@gmail.com",
    featuredProjectRepo: "https://github.com/thanvithasomalaraju/FDMS-alpha-aura.git",
  },
  resume: {
    url: "/resume/K_Penchala_Prasad_Resume.pdf",
    filename: "K_Penchala_Prasad_Resume.pdf",
  },
  seo: {
    title: "K. Penchala Prasad | Computer Science Engineering Student & Developer",
    description:
      "Portfolio of K. Penchala Prasad, a third-year Computer Science Engineering student at MITS interested in programming, data structures, web development, databases, and practical software development.",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://penchala-prasad.dev",
    keywords: [
      "K. Penchala Prasad",
      "Penchala Prasad",
      "Computer Science Student",
      "B.Tech CSE",
      "Madanapalle Institute of Technology and Science",
      "Software Development",
      "Data Structures and Algorithms",
      "Java",
      "Python",
      "C",
      "Spring Boot",
      "MySQL",
    ],
  },
};
