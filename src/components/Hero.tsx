import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import { useRef } from "react";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 0]);
  const orbOneY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const terminalY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Grid background with parallax */}
      <motion.div className="absolute inset-0 bg-grid" style={{ y: gridY, opacity: gridOpacity }} />

      {/* Glow orbs with parallax */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] animate-pulse-glow"
        style={{ y: orbOneY }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-[120px] animate-pulse-glow"
        style={{ y: orbTwoY, animationDelay: "1.5s" }}
      />

      <div className="container relative z-10 pt-24">
        <motion.div style={{ y: contentY, opacity: contentOpacity, scale }} className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-glow bg-secondary/50 px-4 py-1.5 text-xs font-mono text-primary mb-8">
              <Code2 size={14} />
              <span>Soluções digitais sob medida</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
          >
            Transformamos ideias em{" "}
            <span className="gradient-text">código de alta performance</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Desenvolvemos sites, sistemas e aplicações web sob medida para
            empresas que buscam inovação e resultados reais.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:box-glow hover:brightness-110"
            >
              Iniciar Projeto
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-8 py-3.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:text-primary"
            >
              Ver Serviços
            </a>
          </motion.div>

          {/* Terminal-style decoration with deeper parallax */}
          <motion.div
            style={{ y: terminalY }}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8, type: "spring", stiffness: 100 }}
            className="mt-16 mx-auto max-w-lg rounded-xl border border-border bg-card/50 backdrop-blur-sm p-4 text-left font-mono text-sm"
          >
            <div className="flex gap-1.5 mb-3">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="text-muted-foreground">
              <span className="text-primary">$</span> basecode init --projeto{" "}
              <span className="text-accent">seu-negocio</span>
            </div>
            <div className="text-muted-foreground mt-1">
              <span className="text-green-400">✓</span> Projeto criado com sucesso
            </div>
            <div className="text-muted-foreground mt-1">
              <span className="text-green-400">✓</span> Deploy em produção... <span className="text-primary animate-pulse-glow">●</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
