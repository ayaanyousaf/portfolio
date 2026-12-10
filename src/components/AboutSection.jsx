import { useState } from "react";
import { FileUser, Github, Linkedin, ChevronDown } from "lucide-react";
import { SectionFade } from "./ui/SectionFade";
import SpringFade from "./ui/SpringFade";
import { track } from "@vercel/analytics";

export const AboutSection = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionFade animate="animate-fade-in-down" threshold={0.7}>
          <h2 className="font-[Poppins] text-4xl md:text-5xl font-semibold mb-12 text-center">
            About <span className="text-primary"> Me</span>
          </h2>
        </SectionFade>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[4.5rem] items-center">
          <SpringFade
            direction="right"
            distance={100}
            delay={0.2}
            className="order-2 md:order-1"
          >
            <div className="font-[Poppins] md:max-w-lg space-y-6">
              <p className="flex items-start text-lg text-muted-foreground">
                <span className="shrink-0 pr-2 text-2xl">🎓</span>
                <span className="flex-1 text-left">
                  Fourth-year Computer Science student at Ontario Tech University.
                </span>
              </p>

              <p className="flex items-start text-lg text-muted-foreground">
                <span className="shrink-0 pr-2 text-2xl">🧪</span>
                <span className="flex-1 text-left">
                  Currently focused on software quality assurance and test automation.
                </span>
              </p>

              <p className="flex items-start text-lg text-muted-foreground">
                <span className="shrink-0 pr-2 text-2xl">👨🏽‍💻</span>
                <span className="flex-1 text-left">
                  Passionate about developing reliable, maintainable, and high-quality software.
                </span>
              </p>

              <p className="flex items-start text-lg text-muted-foreground">
                <span className="shrink-0 pr-2 text-2xl">📝</span>
                <span className="flex-1 text-left">
                  I enjoy solving complex problems and always having something new to learn.
                </span>
              </p>

              <p className="flex items-start text-lg text-muted-foreground">
                <span className="shrink-0 pr-2 text-2xl">🏋🏽‍♂️</span>
                <span className="flex-1 text-left">
                  Beyond code, I enjoy lifting weights, travelling, and playing
                  video games.
                </span>
              </p>

              <p className="flex items-start text-lg text-muted-foreground">
                <span className="shrink-0 pr-2 text-2xl">🚀</span>
                <span className="flex-1 text-left">
                  Actively seeking internship and new graduate opportunities.
                </span>
              </p>

              <div className="flex w-full pt-4 justify-center">
                <a href="#contact" className="transparent-button inline-flex">
                  Get In Touch
                </a>
              </div>
            </div>
          </SpringFade>
          <SpringFade
            direction="left"
            distance={100}
            delay={0.2}
            className="order-1 md:order-2"
          >
            <div className="grid grid-cols-1 gap-6">
              <div className="image-glow h-56 w-56 md:w-90 md:h-90 md:mb-2 rounded-full overflow-hidden mx-auto">
                <img src="/selfie.jpg" alt="Ayaan Yousaf" className="w-full h-full object-cover" />
              </div>
              <div className="justify-self-center p-6">
                <div className="grid grid-cols-2 items-center justify-center gap-4">
                  <a
                    href="https://www.linkedin.com/in/ayaanysf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center linkedin-gradient button-hover rounded-lg p-4 w-30 text-sm font-semibold"
                    onClick={() => track("LinkedIn Clicked")}
                  >
                    <Linkedin className="mr-1" size={20} /> LinkedIn
                  </a>

                  <a
                    href="https://github.com/ayaanyousaf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center github-gradient button-hover rounded-lg p-4 w-[7.5rem] text-sm font-semibold"
                    onClick={() => track("GitHub Clicked")}
                  >
                    <Github className="mr-1" size={20} /> GitHub
                  </a>

                  <div className="relative col-span-2 justify-self-center">
                    <button
                      type="button"
                      className="flex justify-center items-center resume-gradient button-hover rounded-lg p-4 w-36 text-sm font-semibold cursor-pointer"
                      onClick={() => setResumeOpen((prev) => !prev)}
                      aria-expanded={resumeOpen}
                    >
                      <FileUser className="mr-1" size={20} />
                      Resume
                      <ChevronDown
                        size={16}
                        className={`ml-1 transition-transform duration-200 ${resumeOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {resumeOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-60 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden font-[Poppins] text-sm">
                        <a
                          href="/Ayaan_Yousaf_SWE_Resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-3 hover:bg-primary/10 transition-colors"
                          onClick={() => {
                            track("SWE Resume Clicked");
                            setResumeOpen(false);
                          }}
                        >
                          <FileUser size={18} />
                          Software Engineering
                        </a>

                        <a
                          href="/Ayaan_Yousaf_QA_Resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-3 hover:bg-primary/10 transition-colors"
                          onClick={() => {
                            track("QA Resume Clicked");
                            setResumeOpen(false);
                          }}
                        >
                          <FileUser size={18} />
                          QA & Test Automation
                        </a>

                        <a
                          href="/Ayaan_Yousaf_IT_Resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-3 hover:bg-primary/10 transition-colors"
                          onClick={() => {
                            track("IT Resume Clicked");
                            setResumeOpen(false);
                          }}
                        >
                          <FileUser size={18} />
                          IT Support
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SpringFade>
        </div>
      </div>
    </section>
  );
};
