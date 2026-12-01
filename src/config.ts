type SocialLinks = {
  email?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
};

export const siteConfig = {
  name: "Sofija Šarafejeva",
  title: "Data Analyst",
  description: "Portfolio website of Sofija Šarafejeva",
  accentColor: "#956B54",
  highlightColor: "#D88A62",
  photo: "/sofija.jpg",
  cv: "/Sofija-Sarafejeva-CV.pdf",
  social: {
    email: "sofija0104@gmail.com",
    linkedin: "https://linkedin.com/in/sofija-sarafejeva",
    github: "https://github.com/maknaesuho",
  } as SocialLinks,
  aboutMe:
    "Data analyst based in Hamburg, with a foundation in Python, SQL, and machine learning from Ironhack’s Data Analytics bootcamp. I have four deployed projects spanning web scraping, predictive modeling, A/B testing, and recommendation systems, plus 4+ years in operations, scheduling, and digital marketing.",
  languages: [
    { name: "Russian", level: "Native (C2)" },
    { name: "Latvian", level: "Native (C1)" },
    { name: "English", level: "Proficient (C1)" },
    { name: "German", level: "B2, telc-certified" },
  ],
  skills: [
    "Python",
    "SQL",
    "Pandas",
    "Scikit-Learn",
    "XGBoost",
    "Tableau",
    "Streamlit",
    "Selenium",
  ],
  projects: [
    {
      name: "🧴 K-Beauty Market Analytics & Routine Matcher",
      description:
        "Scraped and cleaned 2,700+ Korean skincare products into a 2,000+ product catalog, then built an ingredient-safety flag and a scoring algorithm for rating, review volume, and price-value. EDA showed almost no price-rating correlation (r = -0.038) and up to +1.14-star retail rating inflation. Shipped as a Streamlit Routine Matcher with a RAG chat agent.",
      link: "https://korean-routine-finder.streamlit.app/",
      skills: ["Python", "Selenium", "Tableau", "Streamlit"],
    },
    {
      name: "🚆 Deutsche Bahn Delay Prediction",
      description:
        "Cleaned and feature-engineered 21,438 Deutsche Bahn trips from 77K raw records, including a congestion-hub flag. Benchmarked five models and tuned a Random Forest classifier to 77.05% test accuracy and 0.8173 ROC-AUC, ahead of tuned XGBoost.",
      link: "https://github.com/maknaesuho/Ironhack_MachineLearning_DeutscheBahn",
      skills: ["Python", "Pandas", "Scikit-Learn", "XGBoost"],
    },
    {
      name: "📊 Vanguard A/B Test Analysis",
      description:
        "Tested a digital onboarding redesign and found a statistically significant +8.69% completion-rate lift (49.89% to 58.58%), rising to +15.31% for Diamond-tier clients. Built a Tableau dashboard of dwell times, age cohorts, and funnel drop-offs that supported a full rollout.",
      link: "https://github.com/maknaesuho/vanguard-ab-test-analysis",
      skills: ["Python", "SciPy", "Statsmodels", "Tableau"],
    },
    {
      name: "🎧 Gnod Song Recommender",
      description:
        "Built a 1,074-track catalog across 16 genres with the Spotify and ReccoBeats APIs, and chose K-Means (k=6) over four other clustering algorithms. A nearest-neighbor recommender reached a 27.0% same-genre hit rate, about 4.7x random, and is deployed as a Streamlit app.",
      link: "https://gnod-recommender-sofija-sarafejeva.streamlit.app/",
      skills: ["Python", "Scikit-Learn", "Spotipy", "Streamlit"],
    },
  ],
  experience: [
    {
      company: "University of Europe for Applied Sciences",
      title: "Scheduling Expert",
      dateRange: "Sep 2025 - Aug 2026",
      bullets: [
        "Engineered semester course scheduling workflows in CampusNet to coordinate academic staffing and teaching assignments across multiple campuses, supporting planning for 200+ students and faculty per semester",
        "Analyzed capacity and occupancy data for institutional planning, and built a bilingual (German/English) intake process that resolved 200+ scheduling inquiries per semester",
      ],
    },
    {
      company: "VistaJet GmbH",
      title: "Crew Scheduler",
      dateRange: "Oct 2023 - Aug 2025",
      bullets: [
        "Planned and maintained rosters for 350 crew members across a 50-aircraft fleet through real-time capacity monitoring, identifying gaps early to prevent operational disruptions",
        "Rescheduled flights and training events on short notice while maintaining full compliance with EU-OPS Subpart Q flight time limitation regulations",
      ],
    },
    {
      company: "ABOUT YOU GmbH",
      title: "SEO & Online Marketing Working Student",
      dateRange: "Dec 2021 - Sep 2022",
      bullets: [
        "Analyzed website data with Google Search Console and conducted keyword research with Google Keyword Planner to adapt SEO strategy for the Latvian market, including quality control of texts and HTML",
      ],
    },
  ],
  education: [
    {
      school: "Ironhack (remote)",
      degree: "Data Analytics Bootcamp",
      dateRange: "Sep 2026 - Nov 2026",
      achievements: [
        "11-week full-time bootcamp covering Python, SQL, statistics, EDA, machine learning with Scikit-Learn, Tableau, and Agile/Scrum",
        "Data Analytics certificate, November 2026",
      ],
    },
    {
      school: "NHL Stenden University of Applied Sciences",
      degree: "BA International Tourism Management",
      dateRange: "2019 - 2023",
      achievements: ["Leeuwarden, the Netherlands"],
    },
    {
      school: "Additional certificates",
      degree: "Data, web, and digital marketing",
      dateRange: "2021 - 2026",
      achievements: [
        "Introduction to Data and SQL — Code First Girls, June 2026",
        "Introduction to Web Development — Code First Girls, August 2023",
        "Fundamentals of Digital Marketing — Google, December 2021",
      ],
    },
  ],
};
