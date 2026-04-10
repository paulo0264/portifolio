import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

const projects = [
  {
    name: "TechFlow ERP",
    category: "Sistema Web",
    description: "Sistema de gestão empresarial completo com dashboards em tempo real, controle financeiro e gestão de estoque.",
    tech: ["React", "Node.js", "PostgreSQL"],
    testimonial: "A BaseCode entregou um sistema que transformou nossa operação. Reduzimos 40% do tempo em processos manuais.",
    client: "Carlos Mendes",
    role: "CEO, TechFlow",
    stars: 5,
  },
  {
    name: "Vitrine Digital",
    category: "E-commerce",
    description: "Plataforma de e-commerce com catálogo inteligente, integração com gateways de pagamento e painel administrativo.",
    tech: ["Next.js", "Stripe", "Supabase"],
    testimonial: "Nosso faturamento online cresceu 3x nos primeiros 6 meses após o lançamento. Equipe incrível!",
    client: "Ana Beatriz",
    role: "Diretora, Vitrine Digital",
    stars: 5,
  },
  {
    name: "MedAgenda",
    category: "Aplicação Web",
    description: "Sistema de agendamento médico online com prontuário eletrônico, notificações e relatórios clínicos.",
    tech: ["React", "TypeScript", "Firebase"],
    testimonial: "Solução robusta e intuitiva. Nossos pacientes adoraram a facilidade de agendar consultas online.",
    client: "Dr. Ricardo Souza",
    role: "Diretor Clínico",
    stars: 5,
  },
  {
    name: "LogiTrack",
    category: "Dashboard",
    description: "Painel de rastreamento logístico com mapas interativos, alertas automáticos e integração com transportadoras.",
    tech: ["React", "Python", "AWS"],
    testimonial: "Visibilidade total da nossa cadeia logística. A BaseCode entendeu exatamente o que precisávamos.",
    client: "Fernanda Lima",
    role: "COO, LogiTrack",
    stars: 5,
  },
];

const Cases = () => {
  return (
    <section id="cases" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Portfólio</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Projetos que <span className="gradient-text">geraram resultados</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Conheça alguns dos projetos que desenvolvemos e o que nossos clientes dizem.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 flex flex-col transition-colors hover:border-glow hover:box-glow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold">{project.name}</h3>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono text-primary uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
                <ExternalLink size={16} className="shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-mono text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-border my-1 mb-5" />

              {/* Testimonial */}
              <blockquote className="flex-1 mb-4">
                <p className="text-sm text-muted-foreground italic leading-relaxed">"{project.testimonial}"</p>
              </blockquote>

              {/* Client info */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{project.client}</p>
                  <p className="text-xs text-muted-foreground">{project.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: project.stars }).map((_, si) => (
                    <Star key={si} size={14} className="fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
