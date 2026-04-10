import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, Smartphone, Database, Zap, Shield, Palette } from "lucide-react";
import { useRef } from "react";

const services = [
  {
    icon: Globe,
    title: "Sites Institucionais",
    description: "Landing pages e sites corporativos com design moderno, SEO otimizado e performance máxima.",
  },
  {
    icon: Smartphone,
    title: "Aplicações Web",
    description: "Sistemas web responsivos e PWAs que funcionam perfeitamente em qualquer dispositivo.",
  },
  {
    icon: Database,
    title: "Sistemas Sob Medida",
    description: "ERPs, CRMs e dashboards customizados para automatizar e escalar seu negócio.",
  },
  {
    icon: Zap,
    title: "APIs & Integrações",
    description: "Desenvolvimento de APIs robustas e integração com serviços de terceiros.",
  },
  {
    icon: Shield,
    title: "Manutenção & Suporte",
    description: "Monitoramento contínuo, atualizações de segurança e suporte técnico dedicado.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Interfaces intuitivas projetadas para converter visitantes em clientes fiéis.",
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section ref={sectionRef} id="servicos" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="container relative z-10">
        <motion.div className="text-center mb-16" style={{ y: headerY, opacity: headerOpacity }}>
          <span className="font-mono text-xs text-primary tracking-widest uppercase">O que fazemos</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Serviços que <span className="gradient-text">impulsionam</span> seu negócio
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Do conceito ao deploy, cuidamos de cada etapa do desenvolvimento.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.5, type: "spring", stiffness: 120 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 transition-colors hover:border-glow hover:box-glow"
            >
              <motion.div
                className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary/20"
                whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.4 } }}
              >
                <service.icon size={24} />
              </motion.div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
