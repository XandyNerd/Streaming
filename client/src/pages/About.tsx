import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Users, Target, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Sobre a <span className="text-primary">prontX</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Somos uma agência digital focada em construir o futuro através de tecnologia, design e inteligência.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-display font-bold mb-6">Nossa História</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nascemos da necessidade de unir design de alta fidelidade com engenharia de software robusta. Percebemos que muitas agências focavam apenas em um dos lados: ou o site era bonito mas lento, ou rápido mas genérico.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A prontX surgiu para preencher essa lacuna. Criamos experiências digitais que não só impressionam visualmente, mas que também convertem, performam e escalam. Somos parceiros estratégicos de nossos clientes.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-video bg-muted rounded-2xl overflow-hidden relative"
          >
             <img 
               src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
               alt="Equipe trabalhando" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Users, title: "Equipe Expert", desc: "Desenvolvedores e designers sêniors dedicados ao seu projeto." },
            { icon: Target, title: "Foco em Resultado", desc: "Não entregamos apenas código, entregamos soluções que geram valor." },
            { icon: Lightbulb, title: "Inovação Constante", desc: "Sempre atualizados com as últimas tecnologias do mercado." }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 glass-card rounded-2xl"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
