import { motion } from "framer-motion";
import { ExternalLink, Globe, Smartphone, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: "Vitunix (An Arch Linux based distro)",
      description:
        "Developed and maintained Vitunix, a secure Arch Linux-based distribution which ran on 250MB of RAM.",
      technologies: ["Linux", "Bash", "Linux Kernel", "C", "UI/UX"],
      image: "src/assets/vitunix.png",
      results: [
        "Secured Linux distro",
        "Window Manager ONLY themed",
        "Runs on 250MB RAM",
      ],
      icon: Globe,
      link: "https://github.com/vitunix",
    },
    {
      id: 2,
      title: "CTF Challenge Author",
      description:
        "Created and published multiple Capture The Flag (CTF) challenges for educational purposes.",
      technologies: ["Python", "JavaScript", "Docker", "CTF"],
      image:
        "https://pbs.twimg.com/profile_banners/1265220278101000192/1666191900/1080x360",
      results: [
        "CTF challenges used globally",
        "Authored challenges across web, crypto, linux",
        "Positive community feedback",
      ],
      icon: Smartphone,
      link: "https://github.com/heapbytes/my-ctf-challenges",
    },
    {
      id: 3,
      title: "PhishER Automation",
      description:
        "Automated phishing email analysis and response using PhishER, improving incident response times and reducing manual effort by 80%.",
      technologies: ["Python", "PhishER APIs", "HTML/CSS", "Automation"],
      image: "src/assets/phisher.png",
      results: [
        "80% time saved per incident",
        "Phishing detection rate improved",
        "Compliance requirements met",
      ],
      icon: Server,
      private: true, // 🚩 mark as private
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-br from-blue-200 to-blue-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto mb-8">
            Real-world security assessments and penetration testing projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 h-full flex flex-col">
                {/* Project Image + Icon */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4 glass p-2 rounded-lg">
                    <project.icon className="w-5 h-5 text-blue-400" />
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* ✅ Show ALL technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies?.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-slate-800/80 text-slate-200 border-slate-700/50 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Results */}
                  <div className="space-y-2 mb-5">
                    {project.results?.slice(0, 4).map((result, idx) => (
                      <div
                        key={idx}
                        className="flex items-center text-xs text-slate-300"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2 flex-shrink-0" />
                        {result}
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  {project.private ? (
                    <div className="relative w-full mt-auto">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled
                        className="w-full mt-auto bg-slate-700/40 text-slate-200 border-slate-600 cursor-not-allowed text-sm relative overflow-hidden"
                      >
                        <Server className="w-4 h-4 mr-2" />
                        Source code is Private
                      </Button>
                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
                    </div>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-auto"
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full mt-auto bg-white/10 text-white hover:bg-white/20 border-white/20 text-sm"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project Source
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
