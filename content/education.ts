export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  currentLevel: string;
  location?: string | null;
  period?: string | null;
}

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Madanapalle Institute of Technology and Science",
    currentLevel: "Third Year",
    location: null,
    period: null,
  },
];
