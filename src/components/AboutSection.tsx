import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">// about</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold gradient-text">
            Who am I?
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="border border-border bg-card/30 backdrop-blur-sm p-8 sm:p-10 relative"
        >
          <div className="scanline absolute inset-0 pointer-events-none opacity-50" />
          <div className="relative z-10 space-y-6">
            <div className="font-mono text-sm text-muted-foreground">
              <span className="text-secondary">const</span> <span className="text-primary">developer</span> <span className="text-muted-foreground">=</span> {'{'}
            </div>
            <div className="pl-6 font-mono text-sm space-y-2">
              <p><span className="text-accent">name</span>: <span className="text-foreground">"CreativeDev"</span>,</p>
              <p><span className="text-accent">role</span>: <span className="text-foreground">"Full-Stack Web Developer"</span>,</p>
              <p><span className="text-accent">passion</span>: <span className="text-foreground">"Crafting immersive digital experiences"</span>,</p>
              <p><span className="text-accent">approach</span>: <span className="text-foreground">"Where code meets art"</span>,</p>
              <p><span className="text-accent">available</span>: <span className="text-primary">true</span>,</p>
            </div>
            <div className="font-mono text-sm text-muted-foreground">{'}'}</div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 font-mono text-sm text-muted-foreground leading-relaxed max-w-2xl"
        >
          I build websites and web applications that don't just work — they make people stop scrolling.
          Specializing in creative development, 3D experiences, and performant interfaces that leave lasting impressions.
        </motion.p>
      </div>
    </section>
  );
}
