import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  image?: string;
  liveUrl?: string;
  tags: string[];
  delay?: number;
}

export function ProjectCard({ title, category, image, liveUrl, tags, delay = 0 }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group relative rounded-xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => liveUrl && window.open(liveUrl, '_blank')}
    >
      <div className="aspect-[4/3] bg-muted relative overflow-hidden">
        {liveUrl ? (
          <div className="w-full h-full relative bg-background">
             {/* Use iframe as the "image" if liveUrl is present for maximum fidelity */}
             <iframe 
               src={liveUrl} 
               className="w-[400%] h-[400%] absolute top-0 left-0 origin-top-left scale-25 border-none pointer-events-none"
               tabIndex={-1}
               title={title}
             />
             {/* Overlay to catch clicks and prevent iframe interaction interfering with card click */}
             <div className="absolute inset-0 bg-transparent z-10" />
          </div>
        ) : (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity z-20" />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-30">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-primary text-sm font-medium mb-1">{category}</p>
            <h3 className="text-2xl font-display font-bold mb-3">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="bg-primary text-white p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
