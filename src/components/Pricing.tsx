import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";

const plans = [
  {
    name: "Starter",
    price: "Sob consulta",
    description: "Ideal para quem está começando e precisa de presença online.",
    features: [
      "Landing page responsiva",
      "Até 5 páginas",
      "SEO básico",
      "Formulário de contato",
      "Deploy e hospedagem",
    ],
    highlighted: false,
  },
  {
    name: "Business",
    price: "Sob consulta",
    description: "Para empresas que precisam de um sistema completo e robusto.",
    features: [
      "Tudo do plano Starter",
      "Painel administrativo",
      "Banco de dados customizado",
      "Suporte prioritário",
      "Relatórios e analytics",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    description: "Soluções completas e escaláveis para grandes operações.",
    features: [
      "Tudo do plano Business",
      "Arquitetura escalável",
      "Microsserviços",
      "CI/CD automatizado",
      "SLA garantido",
      "Equipe dedicada",
    ],
    highlighted: false,
  },
];

const Pricing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section ref={sectionRef} id="planos" className="py-24 relative">
      <div className="container relative z-10">
        <motion.div className="text-center mb-16" style={{ y: headerY, opacity: headerOpacity }}>
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Planos</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Escolha o plano <span className="gradient-text">ideal</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Soluções flexíveis que se adaptam ao tamanho do seu projeto.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.12, duration: 0.6, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`relative rounded-xl border p-6 flex flex-col ${
                plan.highlighted
                  ? "border-primary/50 bg-card box-glow"
                  : "border-border bg-card/50"
              }`}
              style={{ perspective: 800 }}
            >
              {plan.highlighted && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-0.5 text-xs font-semibold text-primary-foreground"
                >
                  Popular
                </motion.div>
              )}

              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">{plan.description}</p>
              <div className="text-2xl font-bold text-primary mb-6">{plan.price}</div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, fi) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + fi * 0.05 + 0.2, duration: 0.3 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <Check size={16} className="mt-0.5 text-primary shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <a
                href="#contato"
                className={`rounded-lg py-3 text-center text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:brightness-110 hover:box-glow"
                    : "border border-border text-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                Solicitar Orçamento
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
