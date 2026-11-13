export interface SkillGroup {
  category: string;
  description: string;
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface SkillsData {
  coreSkills: SkillGroup;
  projectTechnologies: SkillGroup;
}

export const skillsData: SkillsData = {
  coreSkills: {
    category: "Core Skills",
    description: "Foundational programming languages and algorithmic principles studied and practiced academically and independently.",
    skills: [
      { name: "C", note: "Procedural programming & systems fundamentals" },
      { name: "Java", note: "Object-oriented programming & application logic" },
      { name: "Python", note: "Scripting, logic, and data handling" },
      { name: "Data Structures & Algorithms", note: "Problem solving, algorithmic thinking, and complexity" },
    ],
  },
  projectTechnologies: {
    category: "Project Technologies (Food Delivery Management System)",
    description: "Specific technologies utilized during the development and integration of the team project.",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "Bootstrap" },
      { name: "JavaScript" },
      { name: "Spring Boot" },
      { name: "MySQL" },
    ],
  },
};
