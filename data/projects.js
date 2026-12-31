/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROJECTS — the single source of truth for the Work section.
 *
 *  To add a project:
 *    1. Put the screenshot in /public/images/projects/ with a descriptive name,
 *       e.g. /images/projects/project-dashboard.webp
 *       (PNG, JPG or WebP; ideally at least 1600px wide. next/image creates
 *       the AVIF/WebP versions and responsive sizes on its own.)
 *    2. Add one entry to `projects` below and set `image` to its path.
 *
 *  No component changes are needed. If `image` is null, the card shows a
 *  neutral placeholder cover instead of a made-up screenshot.
 *
 *  Fields
 *    id            unique slug (used as the React key and anchor id)
 *    title         short project name
 *    tagline       optional one-line subtitle shown under the title
 *    description   one or two sentences, plain language
 *    category      short label, e.g. "Machine Learning"
 *    image         "/images/projects/file.webp" or null
 *    imageAlt      describe what the screenshot shows
 *    imagePosition optional CSS object-position for the crop (default "top")
 *    technologies  array of strings
 *    githubUrl     repository URL (or null)
 *    liveUrl       live demo URL (or null — the button is then hidden)
 *    featured      true → large card in the first row
 * ─────────────────────────────────────────────────────────────────────────
 */

/** @typedef {{
 *   id: string, title: string, tagline?: string, description: string, highlight?: string,
 *   category: string, image: string | null, imageAlt?: string,
 *   imagePosition?: string, technologies: string[],
 *   githubUrl: string | null, liveUrl: string | null, featured: boolean
 * }} Project */

/** @type {Project[]} */
export const projects = [
  {
    id: "datagenie-ai",
    title: "DataGenie AI",
    tagline: "AI-assisted data workspace",
    description:
      "Upload messy CSV files, profile and clean datasets with interactive previews, then explore data using natural language. Gemini generates SQL grounded in the actual database schema, validates queries as read-only and executes them using DuckDB. Includes RAG-powered chat over uploaded datasets.",
    category: "LLM Application",
    image: "/images/projects/datagenie-cover.webp",
    imageAlt: "AI data analytics workspace with data previews, charts and query tools",
    imagePosition: "center",
    technologies: ["FastAPI", "React", "DuckDB", "Gemini API", "RAG", "Pandas"],
    githubUrl: "https://github.com/shivamnsingh/datagenie",
    liveUrl: "https://datageniee.vercel.app/",
    featured: true,
  },
  {
    id: "olist-delivery-risk",
    title: "Olist Delivery Risk",
    tagline: "Predicting late deliveries",
    description:
      "An end-to-end e-commerce analytics project investigating late deliveries using 96,470 delivered orders. Combines exploratory analysis, operational KPI analysis, logistic regression, XGBoost, SHAP explainability and Portuguese review text mining to identify delivery-risk patterns.",
    highlight: "Logistic regression achieved a 2.00x top-decile lift in rolling backtesting.",
    category: "Predictive Analytics",
    image: "/images/projects/olist-delivery-cover.webp",
    imageAlt: "E-commerce delivery analytics dashboard with route and risk visualizations",
    imagePosition: "center",
    technologies: ["Python", "Pandas", "Scikit-learn", "XGBoost", "SHAP", "NLP"],
    githubUrl: "https://github.com/shivamnsingh/olist-delivery-risk-analytics",
    liveUrl: null,
    featured: true,
  },
  {
    id: "paid-acquisition-analysis",
    title: "Paid Acquisition Analysis",
    tagline: "Where should the next ₹1 crore go?",
    description:
      "A growth analytics case study evaluating paid acquisition campaigns for a subscription-based consumer application. Analyses customer acquisition costs, trial-to-paid conversion, subscription performance, ROAS and campaign efficiency to develop an evidence-based budget allocation strategy.",
    highlight:
      "Shows why the cheapest customer trials do not necessarily generate the highest revenue, and recommends reallocating the next ₹1 crore based on conversion and revenue performance.",
    category: "Marketing Analytics",
    image: "/images/projects/paid-acquisition-cover.webp",
    imageAlt: "Marketing analytics dashboard with campaign and acquisition performance charts",
    imagePosition: "center",
    technologies: ["Python", "Pandas", "SQL", "Data Analytics", "Marketing Analytics"],
    // Set only when the repository is publicly accessible; unset to hide its GitHub button.
    githubUrl: process.env.NEXT_PUBLIC_PAID_ACQUISITION_REPOSITORY_URL || null,
    liveUrl: null,
    featured: true,
  },
  {
    id: "digital-payments-analysis",
    title: "Digital Payments Analysis",
    tagline: "Understanding transaction failures",
    description:
      "An interactive Power BI dashboard analysing digital payment transactions to identify payment failure patterns, transaction success rates and service-wise performance. Uses interactive KPIs and visual insights to support data-driven payment performance analysis.",
    category: "Business Intelligence",
    image: "/images/projects/digital-payments-cover.webp",
    imageAlt: "Digital payments analytics dashboard with transaction and performance charts",
    imagePosition: "center",
    technologies: ["Power BI", "Data Analytics", "Data Visualization", "KPI Analysis"],
    githubUrl: "https://github.com/shivamnsingh/powerbi-digital-payments-analysis",
    liveUrl: null,
    featured: true,
  },
  {
    id: "clinical-trial-survival-analysis",
    title: "Clinical Trial Survival Analysis",
    tagline: "Why do clinical trials stop early?",
    description:
      "An end-to-end statistical analysis of 264,559 clinical trials using Kaplan–Meier estimation, Cox Proportional Hazards models and competing risks to investigate factors associated with clinical trial termination and completion timelines.",
    highlight:
      "Identifies differences in trial termination patterns across industry-sponsored and other trials while accounting for time-to-event and competing-risk considerations.",
    category: "Statistical Analysis",
    image: "/images/projects/clinical-trial-cover.webp",
    imageAlt: "Clinical trial analysis with Kaplan-Meier survival curves and statistical plots",
    imagePosition: "center",
    technologies: [
      "Python",
      "Pandas",
      "Lifelines",
      "Survival Analysis",
      "Cox Proportional Hazards",
      "Statistics",
    ],
    githubUrl: "https://github.com/shivamnsingh/clinical-trial-survival-analysis",
    liveUrl: null,
    featured: true,
  },
];

/**
 * Smaller repositories and collections, listed as compact rows under the
 * project grid (formerly "Business & Ventures").
 */
export const moreWork = [
  {
    name: "Beyond the Paycheck",
    role: "Payroll-loan analysis",
    note: "Payroll-loan delinquency analysis using Brazilian central bank data.",
    href: "https://github.com/shivamnsingh/beyond-the-paycheck",
  },
  {
    name: "BolKhata",
    role: "Digital credit ledger",
    note: "Voice-first digital credit ledger for Indian kirana shops.",
    href: "https://github.com/shivamnsingh/BolKhata",
  },
  {
    name: "Messi Career Analytics",
    role: "Power BI dashboard",
    note: "Interactive football analytics dashboard built using Power BI.",
    href: "https://github.com/shivamnsingh/Messi-Career-Analytics",
  },
  {
    name: "20 Days, 20 Decisions",
    role: "Analytics series",
    note: "A data analytics series covering EDA, A/B testing, RFM segmentation and business decisions.",
    href: "https://github.com/shivamnsingh/20-Days-20-Decisions",
  },
];

export const skillGroups = [
  { title: "Python & Data", body: "Python, Pandas, NumPy, Matplotlib, Seaborn" },
  { title: "SQL & Databases", body: "SQL, MySQL, PostgreSQL, Data Analysis" },
  {
    title: "Machine Learning",
    body: "Scikit-learn, XGBoost, Random Forest, Logistic Regression, Decision Trees",
  },
  {
    title: "ML Techniques",
    body: "Feature Engineering, Hyperparameter Tuning, Cross-Validation, Classification, Regression, K-Means",
  },
  {
    title: "Analytics & Statistics",
    body: "EDA, Statistical Analysis, Hypothesis Testing, Predictive Modeling, Data Cleaning",
  },
  {
    title: "BI & Tools",
    body: "Power BI, Excel, Git, GitHub, Jupyter, Google Colab, Docker",
  },
  {
    title: "AI & LLM Engineering",
    body: "Gemini API, RAG, Text-to-SQL, FastAPI, DuckDB",
  },
];
