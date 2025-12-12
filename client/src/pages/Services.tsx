import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import cubeIcon from "@assets/generated_images/3d_glass_cube_with_blue_neon_glow.png";
import sphereIcon from "@assets/generated_images/3d_glass_sphere_with_purple_neon_glow.png";
import pyramidIcon from "@assets/generated_images/3d_glass_pyramid_with_gradient_glow.png";

export default function Services() {
  const services = [
    {
      title: "Desenvolvimento Web",
      description: "Sites institucionais, Landing Pages de alta conversão e E-commerces robustos.",
      icon: cubeIcon,
      features: ["Design Responsivo", "SEO Otimizado", "Alta Performance", "CMS Gerenciável"]
    },
    {
      title: "Aplicativos Mobile",
      description: "Apps nativos para iOS e Android focados em experiência do usuário e retenção.",
      icon: sphereIcon,
      features: ["iOS & Android", "UI/UX Nativo", "Integração API", "Publicação nas Lojas"]
    },
    {
      title: "Sistemas & Automação",
      description: "Soluções personalizadas para automatizar processos e aumentar a produtividade.",
      icon: pyramidIcon,
      features: ["Dashboards", "APIs Customizadas", "Bots de WhatsApp", "Integração CRM"]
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
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Soluções <span className="text-gradient">Tecnológicas</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tecnologia de ponta aplicada para resolver problemas reais e escalar negócios.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12 rounded-3xl flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="w-full md:w-1/3 flex justify-center">
                <img src={service.icon} alt={service.title} className="w-40 h-40 object-contain drop-shadow-[0_0_20px_rgba(41,108,255,0.3)]" />
              </div>
              <div className="w-full md:w-2/3">
                <h3 className="text-3xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground text-lg mb-6">{service.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm">
                      <CheckCircle2 className="text-primary mr-2 w-5 h-5" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">Saiba Mais</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
