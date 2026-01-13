import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Softbuilders Software Design",
    location: "Business Bay, Dubai",
    period: "July 2024 – December 2025",
    responsibilities: [
      "Developed and maintained high-performance MERN stack applications",
      "Collaborated with UI/UX teams to deliver responsive and user-friendly designs",
      "Integrated RESTful APIs for seamless frontend-backend communication",
      "Optimized performance through debugging and refactoring",
      "Deployed applications with smooth CI/CD workflows",
    ],
  },
  {
    title: "Software Developer (MERN Stack)",
    company: "Kodlar Innovations",
    location: "Kinfra Park, Kerala, India",
    period: "April 2022 – May 2024",
    responsibilities: [
      "Built responsive web applications using React.js and Node.js",
      "Developed reusable frontend components for scalability",
      "Managed and optimized MongoDB databases",
      "Actively participated in agile development cycles",
    ],
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="container-custom relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Work Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My Professional{" "}
            <span className="text-gradient">Journey</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Building impactful solutions across organizations
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 -translate-x-1/2 z-10" />

              {/* Content */}
              <div className={`flex-1 ml-8 md:ml-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <div className="p-6 rounded-2xl bg-card border border-border card-glow hover:border-primary/30 transition-colors">
                  <div className={`flex items-center gap-2 text-primary mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Briefcase className="w-4 h-4" />
                    <span className="text-sm font-medium">{exp.title}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2">{exp.company}</h3>

                  <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>
                  </div>

                  <ul className={`space-y-2 text-sm text-muted-foreground ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="flex items-start gap-2">
                        {index % 2 === 1 && <span className="text-primary mt-1.5 shrink-0">•</span>}
                        <span>{resp}</span>
                        {index % 2 === 0 && <span className="text-primary mt-1.5 shrink-0 md:order-first">•</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
