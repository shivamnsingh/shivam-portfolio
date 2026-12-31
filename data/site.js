/**
 * Site-wide profile, contact and link details.
 * Every component reads from here, so a change made once updates the
 * navbar, hero, contact section, footer and metadata together.
 */
export const site = {
  name: "Shivam",
  role: "Data Scientist & Analyst",
  url: "https://shivammsingh.vercel.app",
  description:
    "Final-year B.Sc. Data Science student working across data science, analytics, machine learning and LLM applications — from EDA and model validation to Gemini-powered tools.",
  email: "singhshivam11230@gmail.com",
  phone: "+91-8779681920",
  phoneHref: "tel:+918779681920",
  whatsapp: "https://wa.me/918779681920",
  socials: {
    github: "https://github.com/shivamnsingh",
    linkedin: "https://linkedin.com/in/shivamnsingh",
  },
  disciplines: [
    "Data Science",
    "Data Analytics",
    "Machine Learning",
    "AI Engineering",
    "LLM Applications",
  ],
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
