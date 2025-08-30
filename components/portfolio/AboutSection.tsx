import { motion } from "framer-motion";
import { Github, Linkedin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiGitbook } from "react-icons/si";

export default function AboutSection() {
  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/heapbytes",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/gouravsuram/",
    },
    {
      icon: SiGitbook,
      label: "Security Journal blogs",
      href: "https://heapbytes.gitbook.io/notes",
    },
    {
      icon: FileText,
      label: "My Resume",
      href: "https://drive.google.com/drive/folders/14L-mczfhs2BjLLkxHRKagODtmV_JqNDP?usp=sharing",
    },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-br from-blue-200 to-blue-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Passionate cybersecurity professional specializing in penetration testing 
            and vulnerability assessment of web applications and mobile platforms.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass p-1.5 rounded-2xl hover:scale-105 transition-transform duration-300">
              <img
                src="src/assets/dp.jpeg"
                alt="Professional portrait of HeapBytes"
                className="rounded-xl w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="space-y-6">
              <div>
                <p className="text-lg text-slate-200 leading-relaxed mb-6">
                  With over 3 years in cybersecurity playground and 1 year of professional experience, I specialize in identifying 
                  vulnerabilities and security weaknesses in web applications and mobile platforms. 
                  My approach combines automated tools with manual testing techniques to provide 
                  comprehensive security assessments.
                </p>
                <p className="text-lg text-slate-200 leading-relaxed">
                  I'm passionate about staying ahead of emerging threats and continuously 
                  expanding my knowledge in the ever-evolving cybersecurity landscape. I am currently working on leveraging AI for penetration testing.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {socialLinks.map((link) => (
                  <Button
                    key={link.label}
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-white/5 text-white hover:bg-white/25 border-white/20 transition-all duration-300 justify-start"
                  >
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <link.icon className="w-5 h-5 mr-3 text-blue-400" />
                      {link.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}