export const site = {
  name: "Vibhor Grover",
  url: "https://heyvibhor.com",
  role: "Senior Software Engineer",
  description:
    "Vibhor Grover is a senior software engineer working on frontend architecture, performance and applied AI. Explore his projects and engineering notes.",
};
export const sections = {
  projects: [
    "Projects",
    "Independent projects and the engineering decisions behind them.",
  ],
  writing: [
    "Writing",
    "Notes on building web applications, measuring performance and evaluating AI systems.",
  ],
  lab: ["Lab", "Interactive experiments with code and AI."],
} as const;
export type Section = keyof typeof sections;
export const keys = Object.keys(sections) as Section[];

export const profile = {
  introduction:
    "I’ve spent 8+ years designing web platforms, leading engineering teams and making applications faster. My focus now is building AI features people can rely on in their daily work.",
  github: "https://github.com/heyvibhor",
  email: "vibhor.developer@gmail.com",
  linkedin: "https://linkedin.com/in/vibhor-grover",
  roles: [
    ["Sephora", "Senior Software Engineer", "2025 to present", "sephora.png"],
    ["Payoneer", "Technical Lead", "2024 to 2025", "payoneer.png"],
    ["Trademo", "Frontend Architect", "2023 to 2024", "trademo.png"],
    ["Info Edge", "Lead Engineer", "2021 to 2023", "info-edge.gif"],
    ["LocoNav", "Senior Software Engineer", "2019 to 2021", "loconav.png"],
    ["Grappus", "Frontend Developer", "2019", "grappus.png"],
    ["Pronto IT Labs", "Agile Developer", "2018 to 2019", "pronto-it-labs.jpg"],
  ],
};
