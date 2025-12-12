import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { motion } from "framer-motion";

export default function Portfolio() {
  const projects = [
    {
      title: "Helio Montagens",
      category: "Site Institucional",
      liveUrl: "https://xandynerd.github.io/Helio-Montagens/",
      tags: ["HTML", "CSS", "Animação"]
    },
    {
      title: "Barbearia Vida Nova",
      category: "Site Comercial",
      liveUrl: "https://xandynerd.github.io/BARBEARIA-VIDA-NOVA--Estatica/index.html",
      tags: ["Landing Page", "Design", "Responsivo"]
    },
    {
      title: "Fintech Dashboard",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      tags: ["React", "Node.js", "Finance"]
    },
    {
      title: "Neon E-commerce",
      category: "Website",
      image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2070&auto=format&fit=crop",
      tags: ["Next.js", "Stripe", "3D"]
    },
    {
      title: "HealthTrack App",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
      tags: ["React Native", "Health", "AI"]
    },
    {
      title: "Crypto Exchange",
      category: "Web Platform",
      image: "https://images.unsplash.com/photo-1621504450168-38f64731a805?q=80&w=2070&auto=format&fit=crop",
      tags: ["Blockchain", "Real-time", "Security"]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Nosso <span className="text-primary">Portfólio</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Uma seleção de projetos que definem o padrão de qualidade e inovação da prontX.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              {...project}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
