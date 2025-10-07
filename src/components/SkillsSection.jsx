import { useState } from "react";

const skills = [
  // frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "TypeScript", level: 80, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Next.js", level: 80, category: "frontend" },
  { name: "Responsive Design", level: 95, category: "frontend" },
  { name: "UI/UX Principles", level: 80, category: "frontend" },

  // Tools
  { name: "GitHub/Git", level: 95, category: "tools" },
  { name: "Figma", level: 85, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "NPM / Yarn", level: 90, category: "tools" },
];

const categories = ["all", "frontend", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="Skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full capitalize transition-colors duration-300 ${
                activeCategory === cat
                  ? "bg-purple-900 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Always show 3 columns */}
        <div className="grid grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className={`p-6 rounded-2xl shadow-md border text-center transition-colors duration-300 ${
                activeCategory !== "all" && activeCategory === skill.category
                  ? "bg-purple-900 text-white border-primary"
                  : "bg-white/80 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100"
              }`}
            >
              {/* Skill Name */}
              <h3 className="text-lg font-semibold mb-3">{skill.name}</h3>

              {/* Level Bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${
                    activeCategory !== "all" &&
                    activeCategory === skill.category
                      ? "bg-white"
                      : "bg-purple-900"
                  }`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

              {/* Percentage */}
              <div className="text-right mt-1">
                <span
                  className={`text-sm ${
                    activeCategory !== "all" && activeCategory === skill.category
                      ? "text-white"
                      : "text-muted-foreground"
                  }`}
                >
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
