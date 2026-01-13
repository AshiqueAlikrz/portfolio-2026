import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, X, Globe, Shield, Users, FileText } from "lucide-react";

const projects = [
  {
    title: "HOMNIFI INTERNATIONAL LTD",
    subtitle: "Web3 Platform",
    icon: Globe,
    color: "from-blue-500 to-cyan-500",
    description: "A cutting-edge Web3 platform with interactive dashboards and real-time features.",
    features: [
      "Developed interactive React.js dashboard components",
      "Integrated APIs using Axios with Redux state management",
      "Implemented JWT authentication",
      "Added real-time notifications for better UX and security",
    ],
    tags: ["React.js", "Redux", "Axios", "JWT", "Web3"],
  },
  {
    title: "Typing Center ERP Software",
    subtitle: "ERP & Billing System",
    icon: FileText,
    color: "from-green-500 to-emerald-500",
    description: "Comprehensive ERP solution for typing centers with advanced billing and reporting.",
    features: [
      "Invoice generation and transaction tracking",
      "Daily, monthly, and overall reporting system",
      "Built a comprehensive admin dashboard with key metrics",
      "Improved workflow efficiency through automation",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "Express.js"],
  },
  {
    title: "AMS – Association Management System",
    subtitle: "Community Management Platform",
    icon: Users,
    color: "from-purple-500 to-pink-500",
    description: "Real-time community management platform with chat and event management features.",
    features: [
      "Built real-time group chat using React.js and Socket.io",
      "Implemented admin features for events and photo galleries",
      "Used MongoDB and Express.js for secure data handling",
    ],
    tags: ["React.js", "Socket.io", "MongoDB", "Express.js"],
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="container-custom relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Some of My{" "}
            <span className="text-gradient">Best Work</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Real-world applications that solve real problems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group p-6 rounded-2xl bg-card border border-border card-glow hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <project.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-primary font-medium mb-3">{project.subtitle}</p>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                View Details
                <ExternalLink className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${selectedProject.color} flex items-center justify-center mb-6`}>
              <selectedProject.icon className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-2">{selectedProject.title}</h3>
            <p className="text-primary font-medium mb-4">{selectedProject.subtitle}</p>
            <p className="text-muted-foreground mb-6">{selectedProject.description}</p>

            <h4 className="text-lg font-semibold text-foreground mb-4">Key Features</h4>
            <ul className="space-y-3 mb-6">
              {selectedProject.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
