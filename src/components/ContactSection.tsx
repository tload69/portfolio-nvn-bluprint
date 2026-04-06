import { motion } from 'framer-motion';
import { Mail, Github, Twitter, Linkedin } from 'lucide-react';

const socials = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Twitter, label: 'Twitter / X', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@example.com' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">// get in touch</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold gradient-text mb-6">
            Let's Build Together
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-lg mx-auto mb-12">
            Got a project in mind? Let's create something extraordinary. I'm always open to discussing new opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-6 mb-12"
        >
          {socials.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.2, y: -3 }}
              className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors animate-pulse-glow"
              title={social.label}
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="#"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          className="inline-block px-10 py-4 border border-primary/50 font-mono text-sm uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 box-glow"
        >
          Say Hello →
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-20 font-mono text-xs text-muted-foreground"
        >
          © {new Date().getFullYear()} Portfolio — Crafted with passion & code
        </motion.p>
      </div>
    </section>
  );
}
