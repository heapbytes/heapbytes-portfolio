import { Github, Linkedin, Mail, BookOpen, FileText } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/heapbytes", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "mailto:contact@heapbytes.com", label: "Email" },
    { icon: BookOpen, href: "#", label: "GitBook" },
    { icon: FileText, href: "#", label: "Resume" }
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