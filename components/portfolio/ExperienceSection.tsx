import { motion } from "framer-motion";
import { Award, Calendar, MapPin } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Associate Cyber Security Analyst",
      company: "PTC",
      location: "Pune, India (Hybrid)",
      duration: "July 2025 - Present",
      description: "Part of Offsec team, conducting penetration tests and vulnerability assessments on web applications. Collaborating with development teams to remediate identified issues.",
      achievements: [
        "Identified 25+ vulnerabilities in 8+ applications",
        "Remediated 100% of reported vulnerabilities within SLA",
        "Upbringing AI-based automation tools to reduce manual testing time by 50%",
        "Building AI based automnous pentester bot"
      ]
    },
    {
      title: "Cyber Security Intern",
      company: "PTC",
      location: "Pune, India (Hybrid)",
      duration: "July 2024 - June 2025",
      description: "Part of SOC and Offsec team, monitoring and analyzing security events. Assisted in vulnerability assessments and incident response.",
      achievements: [
        "Identified 15+ vulnerabilities in 5+ applications",
        "Resolved 1400+ SOC security incidents",
        "Reduced human time spent on repetitive tasks by 80% through automation"
      ]
    }
  ];

  const certifications = [
    {
      name: "EJPTv2",
      issuer: "INE Security",
      year: "Dec 2023",
      verify: "https://certs.ine.com/7099069e-eca9-4cf0-a730-1d1ca7cf896f"
    }
    // {
    //   name: "OSCP",
    //   issuer: "Offensive Security",
    //   year: "2022"
    // }
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-br from-blue-200 to-blue-400 bg-clip-text text-transparent">
            Experience & Certifications
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            Professional journey and industry-recognized certifications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <Calendar className="w-6 h-6 text-blue-400 mr-3" />
              Professional Experience
            </h3>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-400 rounded-full" />
                  <div className="absolute left-0 top-4 bottom-0 w-px bg-gradient-to-b from-blue-400/50 to-transparent" />
                  
                  <div className="glass rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                      <span className="text-blue-300 text-sm font-medium">{exp.duration}</span>
                    </div>
                    
                    <div className="flex items-center text-slate-300 mb-3">
                      <span className="font-medium">{exp.company}</span>
                      <span className="mx-2">•</span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {exp.location}
                      </span>
                    </div>
                    
                    <p className="text-slate-200 mb-4">{exp.description}</p>
                    
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start text-sm text-slate-300">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <Award className="w-6 h-6 text-blue-400 mr-3" />
              Certifications
            </h3>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.verify}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="block glass p-4 rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className="font-semibold text-white text-sm mb-1">
                  {cert.name}
                </div>
                <div className="text-slate-300 text-sm">
                  {cert.issuer} • {cert.year}
                </div>
              </motion.a>

              ))}
            </div>

            <div className="mt-8 glass p-6 rounded-2xl hover:scale-105 transition-transform duration-300">
              <h4 className="text-lg font-bold text-white mb-4">Quick CTF/Hackathon Stats</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">CTFs Played</span>
                  <span className="text-blue-400 font-semibold">30+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">CTFs won</span>
                  <span className="text-blue-400 font-semibold">8+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Best CTF rank (International)</span>
                  <span className="text-blue-400 font-semibold">8th</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Best CTF rank (National)</span>
                  <span className="text-blue-400 font-semibold">2nd</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}