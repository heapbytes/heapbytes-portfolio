import { motion } from "framer-motion";
import { Code, Shield, Smartphone, Server, Brain, Globe } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      icon: Shield,
      title: "Security Testing",
      skills: ["Burp Suite", "OWASP ZAP", "Metasploit", "Nmap", "Wireshark", "Nikto"],
    },
    {
      icon: Globe,
      title: "Web Application Testing",
      skills: ["SQL Injection", "XSS", "CSRF", "Authentication Bypass", "Session Management", "IDOR", "RCE"],
    },
    {
      icon: Brain,
      title: "Artificial Intelligence",
      skills: ["Ollama", "RAG", "AI Jailbreaking", "AI in Cybersecurity", "Custom AI Models"],
    },
    {
      icon: Smartphone,
      title: "Mobile Security",
      skills: ["OWASP Mobile Top 10", "Android Security", "MobSF", "Frida", "Static and Dynamic Analysis"],
    },
    {
      icon: Code,
      title: "Programming Languages",
      skills: ["Python", "JavaScript", "PHP", "Java", "C", "Bash Scripting"],
    },
    {
      icon: Server,
      title: "Infrastructure",
      skills: ["Linux Administration", "Docker", "AWS Security", "Network Security", "Firewalls", "VPN"],
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-br from-blue-200 to-blue-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            Comprehensive expertise across security testing, programming, and infrastructure
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass p-6 rounded-2xl hover:scale-105 transition-transform duration-300 h-full">
                <div className="glass p-3 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="w-6 h-6 text-blue-400" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: (index * 0.1) + (skillIndex * 0.05) }}
                      className="bg-slate-800/80 px-3 py-1 text-slate-200 text-sm rounded-full border border-slate-700/50"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}