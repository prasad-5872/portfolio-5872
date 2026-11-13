# Portfolio Documentation & Customization Guide

## K. Penchala Prasad - Engineering Portfolio

A modern, minimal, editorial personal developer portfolio designed for **K. Penchala Prasad**, a third-year B.Tech CSE student at Madanapalle Institute of Technology and Science (MITS).

> *"A motivated CS student who learns by building real software and is actively growing toward becoming a professional software engineer."*

---

## 🚀 Running the Project

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Linting
```bash
npm run lint      # Runs Next.js ESLint checks (0 errors)
npx tsc --noEmit  # Runs strict TypeScript validation (0 errors)
npm run build     # Creates optimized production build
npm run start     # Starts production server on port 3000
```

---

## 📝 How to Update Content

All textual content is decoupled from components and lives inside the [`content/`](file:///c:/Users/hp/Downloads/my_portfolio/content/) directory:

### 1. Adding Your Resume PDF
1. Place your resume PDF in [`public/resume/`](file:///c:/Users/hp/Downloads/my_portfolio/public/resume/) (e.g. `public/resume/Penchala_Prasad_Resume.pdf`).
2. Open [`content/site.ts`](file:///c:/Users/hp/Downloads/my_portfolio/content/site.ts#L38-L41).
3. Change:
   ```ts
   resume: {
     url: "/resume/Penchala_Prasad_Resume.pdf",
   }
   ```
   *Note: When `url` is `null`, the website automatically renders a polite "Resume on Request" `mailto:` link.*

---

### 2. Adding Project Screenshots
Screenshots are rendered in both the case study page ([`/projects/food-delivery-management-system`](http://localhost:3000/projects/food-delivery-management-system)) and the interactive lightbox modal.

Place your image files in [`public/projects/fdms/`](file:///c:/Users/hp/Downloads/my_portfolio/public/projects/fdms/):
- `landing.png`
- `login.png`
- `customer-menu.png`
- `restaurant-dashboard.png`
- `delivery-portal.png`
- `admin-dashboard.png`
- `live-tracking.png`
- `order-management.png`

*Note: Clean labeled placeholder frames are displayed automatically whenever a file has not yet been added.*

---

### 3. Adding Achievements and Certifications
Open [`content/achievements.ts`](file:///c:/Users/hp/Downloads/my_portfolio/content/achievements.ts). Add items to the array:
```ts
export const achievementsData: AchievementItem[] = [
  {
    id: "cert-1",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024",
    description: "Cloud fundamentals, security, and architectural best practices.",
    credentialUrl: "https://aws.amazon.com/verification",
  },
];
```
*Note: If the array is empty, the portfolio displays a polished card linking to your LinkedIn profile.*

---

### 4. Updating Technical Challenges & Retrospective
Open [`content/projects/food-delivery-management-system.ts`](file:///c:/Users/hp/Downloads/my_portfolio/content/projects/food-delivery-management-system.ts#L173-L177) and populate the `technicalChallenges` array.

---

## 🎨 Architectural Highlights
- **Strict Accuracy First**: Zero fabricated numbers, metrics, or technologies.
- **Responsive Layout**: Engineered for 1440, 1280, 1024, 768, 390, and 360px viewports.
- **Theme Support**: Seamless Dark/Light theme switching with CSS variables and `prefers-color-scheme` support.
- **Accessibility & Motion**: Reduced-motion compliance, skip links, semantic landmarks, and WCAG AA contrast.
- **SEO Ready**: JSON-LD Person schema, dynamic OpenGraph image generator, sitemap, and robots.txt.
