import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link 
              href="/"
              className="text-3xl font-display font-bold tracking-tighter inline-block"
            >
              pront<span className="text-primary">X</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Transformamos ideias complexas em experiências digitais de alta performance. O futuro da sua empresa começa aqui.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Menu</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors">Portfólio</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">Serviços</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">Sobre</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Serviços</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>Sites Profissionais</li>
              <li>Apps Mobile</li>
              <li>Automação de WhatsApp</li>
              <li>Sistemas Web</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>contato@prontx.com</li>
              <li>+55 (11) 99999-9999</li>
              <li>Av. Paulista, 1000 - SP</li>
            </ul>
            <div className="mt-6">
              <Link 
                href="/contact"
                className="inline-flex items-center text-primary font-medium hover:underline"
              >
                Iniciar Projeto <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>© 2024 prontX. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
