import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";

const formSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to submit form");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Mensagem enviada!",
        description: "Entraremos em contato em breve.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao enviar mensagem",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    contactMutation.mutate(values);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Entre em <span className="text-primary">Contato</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tem um projeto em mente? Vamos tomar um café (virtual ou presencial) e discutir como podemos ajudar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-3xl font-display font-bold mb-6">Informações</h2>
            
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Email</h3>
                <p className="text-muted-foreground">contato@prontx.com</p>
                <p className="text-muted-foreground">comercial@prontx.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Telefone / WhatsApp</h3>
                <p className="text-muted-foreground">+55 (11) 99999-9999</p>
                <p className="text-muted-foreground text-sm text-green-400">Atendimento Seg-Sex 9h às 18h</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Escritório</h3>
                <p className="text-muted-foreground">Av. Paulista, 1000 - Bela Vista</p>
                <p className="text-muted-foreground">São Paulo - SP</p>
              </div>
            </div>

            <div className="p-6 bg-secondary/10 rounded-xl border border-secondary/20 mt-8">
              <h4 className="font-bold text-secondary mb-2">FAQ Rápido</h4>
              <p className="text-sm text-muted-foreground">
                Respondemos a maioria dos orçamentos em até 24 horas úteis. Para projetos urgentes, recomendamos o contato via WhatsApp.
              </p>
            </div>
          </div>

          {/* Form */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-white/10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Seu nome completo" 
                          {...field} 
                          className="bg-background/50 border-white/10 focus:border-primary"
                          data-testid="input-name" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Corporativo</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="voce@empresa.com" 
                          {...field} 
                          className="bg-background/50 border-white/10 focus:border-primary"
                          data-testid="input-email" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sobre o Projeto</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Conte um pouco sobre o que você precisa..." 
                          className="min-h-[120px] bg-background/50 border-white/10 focus:border-primary"
                          {...field}
                          data-testid="input-message" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-lg h-12"
                  disabled={contactMutation.isPending}
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? "Enviando..." : "Enviar Mensagem"} 
                  <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
