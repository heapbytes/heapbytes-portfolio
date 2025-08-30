import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { AiFillDiscord } from "react-icons/ai";
import { FaSquareXTwitter } from "react-icons/fa6";
import { SiGitbook } from "react-icons/si";


export default function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/heapbytes", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/gouravsuram", label: "LinkedIn" },
    { icon: Mail, href: "mailto:hello@heapbytes.com", label: "Email" },
    //discord and x icon links added
    { icon: AiFillDiscord, href: "https://discord.gg/heapbytes", label: "Discord" },
    { icon: FaSquareXTwitter, href: "https://twitter.com/heapbytes", label: "Twitter" },
    { icon: SiGitbook, href: "https://heapbytes.gitbook.io/notes", label: "GitBook" },
    { icon: FileText, href: "https://drive.google.com/drive/folders/14L-mczfhs2BjLLkxHRKagODtmV_JqNDP?usp=sharing", label: "Resume" }
  ];

  return (
    <footer className="relative z-10 mt-8">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="glass rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-300 text-center md:text-left">
            &copy; {new Date().getFullYear()} HeapBytes. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}