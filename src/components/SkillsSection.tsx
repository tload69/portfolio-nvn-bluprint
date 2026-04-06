import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript'],
    accent: 'primary',
  },
  {
    title: 'Backend',
    skills: ['Python'],
    accent: 'secondary',
  },
];

const accentColors: Record<string, string> = {
  primary: 'border-primary/40 text-primary',
  secondary: 'border-secondary/40 text-secondary',
  accent: 'border-accent/40 text-accent',
};

const barColors: Record<string, string> = {
  primary: 'bg-primary/80',
  secondary: 'bg-secondary/80',
  accent: 'bg-accent/80',
};

export default function SkillsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">// capabilities</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
            Tech Stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.15 }}
              className="border border-border bg-card/30 backdrop-blur-sm p-6"
            >
              <h3 className={`font-display text-xl font-bold mb-6 ${accentColors[cat.accent].split(' ')[1]}`}>
                {'{'} {cat.title} {'}'}
              </h3>
              <div className="space-y-3">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.15 + si * 0.05 }}
                    className="group flex items-center gap-3"
                  >
                    <div className={`w-1.5 h-1.5 ${barColors[cat.accent]} group-hover:scale-150 transition-transform`} />
                    <span className="font-mono text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
