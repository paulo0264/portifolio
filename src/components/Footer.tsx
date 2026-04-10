import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contato" className="border-t border-border bg-card/30 py-16">
      <div className="container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#hero" className="font-mono text-lg font-semibold tracking-tight">
              <span className="text-primary">&lt;</span>
              BaseCode
              <span className="text-primary">/&gt;</span>
            </a>
            <p className="text-sm text-muted-foreground mt-3 max-w-xs leading-relaxed">
              Soluções web e sistemas sob medida para empresas que buscam inovação e resultados.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Links Rápidos</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#hero" className="hover:text-primary transition-colors">Início</a></li>
              <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#planos" className="hover:text-primary transition-colors">Planos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                fagundes.dev@hotmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-primary" />
                (84) 99990-3968
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                Rodolfo Fernande - RN
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} BaseCode. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
