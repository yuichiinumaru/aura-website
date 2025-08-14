import { Link } from "react-router-dom";
import { Leaf, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8" />
              <span className="font-bold text-xl font-sans">Aura Facilities</span>
            </Link>
            <p className="text-sm text-secondary-foreground/80">
              Transformando espaços em ecossistemas de bem-estar e produtividade.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider font-sans">Navegação</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/" className="text-sm hover:underline">Home</Link></li>
              <li><Link to="/solucoes" className="text-sm hover:underline">Soluções</Link></li>
              <li><Link to="/diferencial" className="text-sm hover:underline">Nosso Diferencial</Link></li>
              <li><Link to="/casos" className="text-sm hover:underline">Estudos de Caso</Link></li>
              <li><Link to="/blog" className="text-sm hover:underline">Blog</Link></li>
              <li><Link to="/contato" className="text-sm hover:underline">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider font-sans">Contato</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Niterói, RJ</li>
              <li><a href="mailto:contato@aurafacilities.com.br" className="hover:underline">contato@aurafacilities.com.br</a></li>
              <li><a href="https://wa.me/5521999998888" target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp: (21) 99999-8888</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider font-sans">Siga-nos</h3>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="hover:text-accent"><Instagram /></a>
              <a href="#" className="hover:text-accent"><Linkedin /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Aura Facilities. Todos os direitos reservados. | <Link to="/politica-de-privacidade" className="hover:underline">Política de Privacidade</Link></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;