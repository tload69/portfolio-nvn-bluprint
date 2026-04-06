import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Portfolio Site',
    description: 'A portfolio website built with HTML & CSS.',
    tech: ['HTML', 'CSS'],
    color: 'primary',
    github: '#',
  },
  {
    title: 'Heart Animation',
    description: 'A creative heart animation project built with pure JavaScript.',
    tech: ['JavaScript', 'CSS'],
    color: 'secondary',
    github: '#',
  },
  {
    title: 'Beautyyy',
    description: 'A beauty-themed web project with stunning visuals and responsive design.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    color: 'accent',
    github: '#',
  },
  {
    title: 'Kya Khoob',
    description: 'A creative web experience with unique design and animations.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    color: 'primary',
    github: '#',
  },
  {
    title: 'Janata Solar',
    description: 'A solar energy company website — clean and informative.',
    tech: ['HTML', 'CSS'],
    color: 'secondary',
    github: '#',
  },
  {
    title: 'Love Book',
    description: 'A digital love book app built with TypeScript.',
    tech: ['TypeScript', 'HTML', 'CSS'],
    color: 'accent',
    github: '#',
  },
];

const colorMap: Record<string, { border: string; text: string; glow: string }> = {
  primary: { border: 'border-primary/30 hover:border-primary/60', text: 'text-primary', glow: 'hover:box-glow' },
  secondary: { border: 'border-secondary/30 hover:border-secondary/60', text: 'text-secondary', glow: 'hover:box-glow-purple' },
  accent: { border: 'border-accent/30 hover:border-accent/60', text: 'text-accent', glow: 'hover:shadow-[0_0_15px_hsl(45_100%_58%/0.3)]' },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">// featured work</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
            Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const colors = colorMap[project.color];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative border ${colors.border} bg-card/50 backdrop-blur-sm p-6 sm:p-8 transition-all duration-500 ${colors.glow}`}
              >
                <div className="scanline absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className={`font-display text-2xl font-bold ${colors.text}`}>
                      {project.title}
                    </h3>
                    <div className="flex gap-3 text-muted-foreground">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 hover:text-foreground transition-colors cursor-pointer" />
                      </a>
                    </div>
                  </div>
                  
                  <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="font-mono text-xs px-3 py-1 border border-border text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
