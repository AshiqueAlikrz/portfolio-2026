import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Globe, Rocket, Users } from "lucide-react";

const stats = [
  { icon: Code2, label: "Years Experience", value: "3.5+" },
  { icon: Globe, label: "Projects Delivered", value: "20+" },
  { icon: Users, label: "Clients Worked With", value: "10+" },
  { icon: Rocket, label: "Technologies", value: "15+" },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-30" />
      
      <div className="container-custom relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Passionate About{" "}
            <span className="text-gradient">Building Solutions</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Turning ideas into reality through code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <p className="text-lg text-foreground leading-relaxed">
                Passionate Software Developer with{" "}
                <span className="text-primary font-semibold">3.5 years of proven experience</span>{" "}
                in building efficient, scalable, and high-quality web applications.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Strong expertise in{" "}
                <span className="text-foreground font-medium">
                  React.js, Next.js, TypeScript, MongoDB, Express.js, and Node.js
                </span>
                . Committed to continuous learning and delivering innovative solutions in dynamic team environments.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-3 py-1 rounded-full bg-secondary text-sm font-medium">
                  🇮🇳 Indian
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary text-sm font-medium">
                  English
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary text-sm font-medium">
                  Hindi
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary text-sm font-medium">
                  Malayalam
                </span>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border card-glow hover:border-primary/30 transition-colors"
              >
                <stat.icon className="w-8 h-8 text-primary mb-4" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
