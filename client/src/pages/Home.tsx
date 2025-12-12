import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, PenTool, Code2, TrendingUp, Monitor, Smartphone, Bot, Database } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import heroBg from "@assets/generated_images/futuristic_dark_3d_tech_background_with_blue_and_purple_neon_lines.png";
import cubeIcon from "@assets/generated_images/3d_glass_cube_with_blue_neon_glow.png";
import sphereIcon from "@assets/generated_images/3d_glass_sphere_with_purple_neon_glow.png";
import pyramidIcon from "@assets/generated_images/3d_glass_pyramid_with_gradient_glow.png";

// Tech Stack Logos (using text for now, but styled)
const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "AWS", "Docker", "Tailwind", "Figma", "Stripe", "PostgreSQL"
];

// Services Data for Interactive Section
const servicesData = [
  {
    id: "web",
    title: "Web Development",
    subtitle: "Sites & Plataformas",
    description: "Criação de experiências web imersivas e de alta performance. De landing pages que convertem a sistemas complexos, utilizamos as tecnologias mais modernas do mercado.",
    features: ["SPA & PWA", "SEO Técnico Avançado", "CMS Headless", "Design System"],
    icon: Monitor,
    image: cubeIcon,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    subtitle: "iOS & Android",
    description: "Aplicativos nativos e híbridos desenvolvidos para máxima fluidez e engajamento. Transforme sua ideia em um produto que seus usuários vão amar usar todos os dias.",
    features: ["React Native", "Flutter", "UX Mobile-First", "Integração Nativa"],
    icon: Smartphone,
    image: sphereIcon,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "automation",
    title: "Automação & IA",
    subtitle: "Bots & Workflows",
    description: "Otimize processos e escale seu atendimento com inteligência artificial. Chatbots, automações de marketing e integração de sistemas para reduzir custos operacionais.",
    features: ["WhatsApp API", "Chatbots AI", "n8n & Zapier", "ETL Pipelines"],
    icon: Bot,
    image: pyramidIcon,
    color: "from-emerald-500 to-green-500"
  },
  {
    id: "systems",
    title: "Sistemas Custom",
    subtitle: "SaaS & Dashboards",
    description: "Software sob medida para resolver dores específicas do seu negócio. Painéis administrativos, CRMs personalizados e ferramentas internas de gestão.",
    features: ["Cloud Architecture", "Real-time Data", "Secure Auth", "API Design"],
    icon: Database,
    image: cubeIcon, // Reusing cube for now as abstract rep
    color: "from-orange-500 to-red-500"
  }
];

export default function Home() {
  const [activeService, setActiveService] = useState(servicesData[0]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
              <span className="text-primary text-sm font-medium tracking-wide uppercase">Agência Digital Premium</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8">
              Transformamos <span className="text-gradient">Ideias</span> em Tecnologia Real
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Desenvolvemos sites, apps e automações com performance de elite e design futurista. Eleve sua marca ao próximo nível.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 text-lg">
                  Solicitar Orçamento <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 h-12 text-lg">
                  Ver Portfólio
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Tech Stack Marquee (New) */}
      <div className="py-10 bg-white/5 border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm text-muted-foreground mb-6 uppercase tracking-widest">Tecnologias que utilizamos</p>
          <div className="relative flex overflow-x-hidden group">
            <div className="animate-marquee whitespace-nowrap flex space-x-12 items-center">
              {techStack.map((tech) => (
                <span key={tech} className="text-xl font-display font-bold text-white/30 uppercase">{tech}</span>
              ))}
              {techStack.map((tech) => (
                <span key={`${tech}-2`} className="text-xl font-display font-bold text-white/30 uppercase">{tech}</span>
              ))}
              {techStack.map((tech) => (
                <span key={`${tech}-3`} className="text-xl font-display font-bold text-white/30 uppercase">{tech}</span>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
          </div>
        </div>
      </div>

      {/* Methodology / Process Section (Replaces Pillars) */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Metodologia Exclusiva</h2>
            <p className="text-muted-foreground text-lg">
              Nosso processo é desenhado para eliminar riscos e garantir entregas de alto nível para empresas exigentes.
            </p>
          </div>

          <div className="relative">
             {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { icon: Search, title: "Discovery", desc: "Mapeamento profundo das necessidades e objetivos do negócio." },
                { icon: PenTool, title: "Design & UX", desc: "Prototipagem de alta fidelidade focada na experiência do usuário." },
                { icon: Code2, title: "Desenvolvimento", desc: "Código limpo, escalável e seguro com tecnologias modernas." },
                { icon: TrendingUp, title: "Growth", desc: "Lançamento, monitoramento e otimização contínua." },
              ].map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="bg-card border border-white/5 p-8 rounded-2xl hover:border-primary/50 transition-colors relative z-10 h-full flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-background border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-[0_0_20px_-5px_rgba(0,0,0,0.5)] text-primary">
                      <step.icon size={28} />
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10 font-display font-bold text-4xl select-none">
                      0{index + 1}
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Redesigned Interactive */}
      <section className="py-32 relative overflow-hidden bg-card/20 border-y border-white/5">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/5 blur-[120px] -z-10" />
        
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left Column: Navigation */}
            <div className="w-full lg:w-1/3 space-y-2">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <div className="flex items-center space-x-2 text-primary mb-2">
                  <span className="w-8 h-[1px] bg-primary"></span>
                  <span className="uppercase tracking-widest text-xs font-bold">Expertise</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Soluções de <br/><span className="text-gradient">Elite</span></h2>
                <p className="text-muted-foreground">
                  Navegue por nossas especialidades e descubra como podemos impulsionar seu negócio.
                </p>
              </motion.div>

              <div className="space-y-4">
                {servicesData.map((service) => (
                  <div 
                    key={service.id}
                    onClick={() => setActiveService(service)}
                    className={cn(
                      "group cursor-pointer p-6 rounded-xl border transition-all duration-300 relative overflow-hidden",
                      activeService.id === service.id 
                        ? "bg-white/5 border-primary/50 shadow-[0_0_30px_-10px_rgba(41,108,255,0.2)]" 
                        : "bg-transparent border-transparent hover:bg-white/5 hover:border-white/10"
                    )}
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center space-x-4">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                          activeService.id === service.id ? "bg-primary text-white" : "bg-white/5 text-muted-foreground group-hover:bg-white/10 group-hover:text-foreground"
                        )}>
                          <service.icon size={20} />
                        </div>
                        <div>
                          <h3 className={cn(
                            "font-display font-bold text-lg transition-colors",
                            activeService.id === service.id ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                          )}>
                            {service.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">{service.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight className={cn(
                        "w-5 h-5 transition-all duration-300",
                        activeService.id === service.id ? "text-primary translate-x-0 opacity-100" : "text-muted-foreground -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      )} />
                    </div>
                    
                    {/* Progress Line for Active State */}
                    {activeService.id === service.id && (
                      <motion.div 
                        layoutId="active-glow"
                        className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-primary to-secondary"
                      />
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/5">
                <Link href="/services">
                  <Button variant="link" className="text-primary p-0 h-auto hover:no-underline group">
                    Ver catálogo completo de serviços 
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column: Display Area */}
            <div className="w-full lg:w-2/3 relative h-[600px] lg:h-[700px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <div className="relative h-full w-full rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl overflow-hidden group">
                    {/* Background Gradient */}
                    <div className={cn(
                      "absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br opacity-20 blur-[100px] rounded-full -mr-20 -mt-20 transition-colors duration-500",
                      activeService.color
                    )} />

                    <div className="p-8 md:p-12 h-full flex flex-col relative z-10">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-8">
                          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-medium uppercase tracking-wider">
                            <span className={cn("w-2 h-2 rounded-full bg-gradient-to-r", activeService.color)}></span>
                            <span>{activeService.subtitle}</span>
                          </div>
                          <div className="text-8xl font-display font-bold text-white/5 absolute top-8 right-8 select-none pointer-events-none">
                            0{servicesData.findIndex(s => s.id === activeService.id) + 1}
                          </div>
                        </div>

                        <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 max-w-lg">
                          {activeService.title}
                        </h3>
                        
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mb-10">
                          {activeService.description}
                        </p>

                        <div className="grid grid-cols-2 gap-4 max-w-md">
                          {activeService.features.map((feature, i) => (
                            <div key={i} className="flex items-center space-x-3 text-sm font-medium text-foreground/80">
                              <div className={cn("w-1.5 h-1.5 rounded-full bg-gradient-to-r", activeService.color)} />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3D Visual Floating at bottom right */}
                      <div className="absolute bottom-0 right-0 w-[60%] h-[60%] pointer-events-none">
                        <motion.img 
                          src={activeService.image} 
                          alt={activeService.title}
                          className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                          animate={{ 
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ 
                            y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                            rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" }
                          }}
                        />
                      </div>
                      
                      <div className="mt-auto relative z-20">
                         <Link href="/contact">
                          <Button className="rounded-full px-8 bg-white text-black hover:bg-white/90">
                            Iniciar Projeto
                          </Button>
                         </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Projetos Recentes</h2>
            <p className="text-muted-foreground text-lg">
              Conheça alguns dos trabalhos que entregamos com excelência.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCard 
              title="Helio Montagens" 
              category="Site Institucional"
              liveUrl="https://xandynerd.github.io/Helio-Montagens/"
              tags={["HTML", "CSS", "Animação"]}
              delay={0}
            />
            <ProjectCard 
              title="Barbearia Vida Nova" 
              category="Site Comercial"
              liveUrl="https://xandynerd.github.io/BARBEARIA-VIDA-NOVA--Estatica/index.html"
              tags={["Landing Page", "Design", "Responsivo"]}
              delay={0.2}
            />
          </div>
          
          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Ver Portfólio Completo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
            Pronto para o <span className="text-primary">Próximo Nível?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Não deixe sua ideia parada. Vamos construir algo extraordinário juntos.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-xl shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-shadow duration-300">
              Começar Agora
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
