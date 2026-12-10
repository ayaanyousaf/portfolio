import { useState } from "react"
import { cn } from "../lib/utils";
import { SectionFade } from "./ui/SectionFade";


const skills = [
  // Languages
  { name: "Java", category: "languages", logo: "/assets/Java.svg" },
  { name: "Python", category: "languages", logo: "/assets/Python.svg" },
  { name: "C++", category: "languages", logo: "/assets/CPP.svg" },
  { name: "JavaScript", category: "languages", logo: "/assets/JS.svg" },
  { name: "SQL", category: "languages", logo: "/assets/SQL.svg" },

  // Frameworks & Libraries
  { name: "Selenium", category: "frameworks", logo: "/assets/Selenium.svg" },
  { name: "pytest", category: "frameworks", logo: "/assets/pytest.svg" },
  { name: "React.js", category: "frameworks", logo: "/assets/React.svg" },
  { name: "Node.js", category: "frameworks", logo: "/assets/Node.svg" },
  { name: "Tailwind CSS", category: "frameworks", logo: "/assets/Tailwind.svg" },
  { name: "Vue.js", category: "frameworks", logo: "/assets/Vue.svg" },

  // Databases
  { name: "PostgreSQL", category: "databases", logo: "/assets/PostgreSQL.svg" },
  { name: "MongoDB", category: "databases", logo: "/assets/MongoDB.png" },

  // Tools
  { name: "Git", category: "tools", logo: "/assets/Git.svg" },
  { name: "Linux (Ubuntu)", category: "tools", logo: "/assets/Linux.svg" },
  { name: "VS Code", category: "tools", logo: "/assets/VSCode.svg" },
  { name: "Visual Studio", category: "tools", logo: "/assets/VisualStudio.svg" },
  { name: "IntelliJ IDEA", category: "tools", logo: "/assets/IntelliJ.svg" },
  { name: "Jupyter Notebook", category: "tools", logo: "/assets/Jupyter.svg" },
]

const categories = ["all", "languages", "frameworks", "databases", "tools"]


export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all"); // Category filter state

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <SectionFade animate="animate-fade-in-down" threshold={0.7}>
          <h2 className="font-[Poppins] text-4xl md:text-5xl font-semibold mb-12 text-center">
            Technical <span className="text-primary"> Skills</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={cn(
                  "px-3 md:px-5 py-2 rounded-full transition-colors duration-300 capitalize cursor-pointer",
                  activeCategory === category ? "bg-primary text-primary-foreground" : "bg-secondary/70 text-foreground hover:bg-secondary"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </SectionFade>

        <div
          key={activeCategory}
          className="flex flex-wrap gap-4 justify-center"
        >  {/* Skill Card */}
          {filteredSkills.map((skill, index) => (
            <SectionFade key={skill.name} animate="animate-fade-in-up" threshold={0.7}>
              <div
                style={{ animationDelay: `${index * 0.3}s`, animationDuration: `${filteredSkills.length * 0.3 + 1}s` }}
                className={cn(
                  "flex flex-col justify-center items-center overflow-hidden rounded-xl",
                  "h-20 w-20 min-[390px]:h-22 min-[390px]:w-22 md:h-40 md:w-40 p-2",
                  "gradient-border md:shadow-xs",
                  "card-hover hover:border-2 hover:border-primary hover:card-glow",
                  "max-md:motion-safe:animate-skill-glow"
                )}
              >
                <img src={skill.logo} alt={skill.name} className="mx-auto max-w-10 max-h-10 md:max-w-25 md:max-h-25 justify-self-center" />
                <h3 className="mt-2 text-primary-foreground text-xs md:text-base text-center font-semibold"> {skill.name} </h3>
              </div>
            </SectionFade>
          ))}
        </div>
      </div>
    </section>
  )
}