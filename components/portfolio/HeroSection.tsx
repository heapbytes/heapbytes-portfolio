
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown, Shield, Terminal, Bug, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AiFillDiscord } from "react-icons/ai";
import { FaSquareXTwitter } from "react-icons/fa6";
import { SiGitbook } from "react-icons/si";

export default function HeroSection() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-6">
      <div className="max-w-4xl mx-auto text-center">
        <br />
        <br /> 
        <br />
        <br />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center space-x-6 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="glass p-4 rounded-2xl"
            >
              <Shield className="w-8 h-8 text-blue-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="glass p-4 rounded-2xl"
            >
              <Terminal className="w-8 h-8 text-blue-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="glass p-4 rounded-2xl"
            >
              <Bug className="w-8 h-8 text-blue-400" />
            </motion.div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-br from-white via-blue-200 to-blue-300 bg-clip-text text-transparent">
              Hello I'm Gourav Suram
            </span>
            <br />
            <span className="text-white">Security Professional</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-200 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Penetration Testing Specialist focused on 
            <span className="text-blue-300 font-semibold"> Web Applications </span>
            and 
            <span className="text-blue-200 font-semibold"> Mobile Security</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:shadow-lg hover:shadow-blue-500/25 text-white px-8 py-3 transition-all duration-300 border-0"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white text-gray-800 hover:bg-gray-100 px-8 py-3 border-white"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex justify-center space-x-4 mb-16"
          >
            <a
              href="https://github.com/heapbytes"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 text-white group-hover:text-blue-400" />
            </a>
            <a
              href="https://www.linkedin.com/in/gouravsuram/"
              className="glass p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group"
              aria-label="LinkedIn"
              target="_blank"
            >
              <Linkedin className="w-6 h-6 text-white group-hover:text-blue-400" />
            </a>
            <a
              href="mailto:hello@heapbytes.space"
              className="glass p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group"
              aria-label="Email"
              target="_blank"
            >
              <Mail className="w-6 h-6 text-white group-hover:text-blue-400" />
            </a>
            <a
              href="https://x.com/heapbytes"
              target="_blank"
              className="glass p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group"
              aria-label="Twitter"
            >
              <FaSquareXTwitter className="w-6 h-6 text-white group-hover:text-blue-400" />
            </a>
            <a
              href="https://discord.com/users/720625442662383688"
              className="glass p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group"
              aria-label="Discord"
              target="_blank"
            >
              <AiFillDiscord className="w-6 h-6 text-white group-hover:text-blue-400" />
            </a>
            <a
              href="https://heapbytes.gitbook.io/notes"
              className="glass p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group"
              aria-label="GitBook"
              target="_blank"
            >
              <SiGitbook className="w-6 h-6 text-white group-hover:text-blue-400" />
            </a>

          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={scrollToAbout}
        >
          <ChevronDown className="w-8 h-8 text-slate-300" />
        </motion.div>
      </div>
    </section>
  );
}
