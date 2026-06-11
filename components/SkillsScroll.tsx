"use client";

import { motion } from "framer-motion";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";


export const skills = [
  { name: "React", category: "Frontend", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Next.js", category: "Frontend", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "TypeScript", category: "Language", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "TailwindCSS", category: "Styling", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Node.js", category: "Backend", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Python", category: "Language", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "PostgreSQL", category: "Database", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Prisma", category: "ORM", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Docker", category: "DevOps", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "AI Tools", category: "AI/ML", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "GraphQL", category: "API", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "AWS", category: "Cloud", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Framer Motion", category: "Animation", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Vercel", category: "Deployment", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "Git", category: "Version Control", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
  { name: "REST API", category: "API", img: "https://images.prismic.io/suburbia/Z1Nbn5bqstJ98Lhh_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
];


const SkillsScroll = () => {
  // Duplicate skills for infinite scroll effect
  const duplicatedSkills = [...skills, ...skills];

  return (
    <section className="py-20 overflow-hidden bg-violet-50 ">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Skills & Technologies
        </h2>
        <p className="text-muted-foreground text-lg">
          Hover over skills to learn more
        </p>
      </motion.div>

      <div className="space-y-8">
        {/* First row - scrolls left */}
        <div className="relative">
          <div className="flex gap-4 animate-scroll-left">
            {duplicatedSkills.map((skill, index) => (
              <Popover key={`left-${index}`}>
                <PopoverTrigger asChild>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="glass-card px-8 py-4 rounded-xl cursor-pointer transition-all flex-shrink-0"
                  >
                    <span className="text-lg font-semibold text-foreground whitespace-nowrap">
                      {skill.name}
                    </span>
                  </motion.div>
                </PopoverTrigger>
                <PopoverContent className="w-64 glass-card">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Skill #{(index % skills.length) + 1}
                      </span>
                      <Badge variant="secondary">{skill.category}</Badge>
                    </div>
                    <h4 className="font-bold text-lg">{skill.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Category: {skill.category}
                    </p>
                  </div>
                </PopoverContent>
              </Popover>
            ))}
          </div>
        </div>

        {/* Second row - scrolls right */}
        <div className="relative">
          <div className="flex gap-4 animate-scroll-right">
            {duplicatedSkills.map((skill, index) => (
              <Popover key={`right-${index}`}>
                <PopoverTrigger asChild>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="glass-card px-8 py-4 rounded-xl cursor-pointer transition-all flex-shrink-0"
                  >
                    <span className="text-lg font-semibold text-foreground whitespace-nowrap">
                      {skill.name}
                    </span>
                  </motion.div>
                </PopoverTrigger>
                <PopoverContent className="w-64 glass-card">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Skill #{(index % skills.length) + 1}
                      </span>
                      <Badge variant="secondary">{skill.category}</Badge>
                    </div>
                    <h4 className="font-bold text-lg">{skill.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Category: {skill.category}
                    </p>
                  </div>
                </PopoverContent>
              </Popover>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsScroll;
