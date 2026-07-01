import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import WebGLShape from './components/WebGLShape';
import BehaviorTree from './components/BehaviorTree';
import Projects from './components/Projects';
import Skills from './components/Skills';
import perfilImg from '../media/Perfil.jpg';

function App() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-200 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-[#0b1120]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-[#38bdf8]/50 shadow-[0_0_10px_rgba(56,189,248,0.2)] flex-shrink-0">
            <img src={perfilImg} alt="Vasco Caldeira" className="w-full h-full object-cover" />
          </div>
          <span className="font-semibold text-white tracking-wide">Vasco Caldeira</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
          <a href="#experience" className="hover:text-white transition-colors">EXPERIENCE</a>
          <a href="#projects" className="hover:text-white transition-colors">PROJECTS</a>
          <a href="#skills" className="hover:text-white transition-colors">SKILLS</a>
          <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center px-8 md:px-24 overflow-hidden pt-20">

        {/* Static Abstract Background to avoid lag */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Main glowing orb */}
          <div
            className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-[#38bdf8]/20 to-blue-900/20 blur-[100px]"
          />
          {/* Secondary glowing orb */}
          <div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-900/10 blur-[80px]"
          />

          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50" />
        </div>

        {/* The 3D Computer Model background */}
        <WebGLShape />

        <div className="relative z-10 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[#38bdf8] tracking-[0.2em] text-sm font-semibold mb-6 uppercase"
          >
            AI Engineer & Software Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif text-white leading-tight mb-6"
          >
            Hi, I'm <br />
            <span className="text-[#38bdf8] italic">Vasco</span> Caldeira
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl font-light leading-relaxed"
          >
            MSc Student in AI & HCI. Bridging the gap between complex algorithms and tangible user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#experience" className="px-8 py-4 bg-transparent border border-[#38bdf8]/50 text-[#38bdf8] rounded-full font-medium hover:bg-[#38bdf8]/10 transition-colors backdrop-blur-sm">
              Explore Journey
            </a>
            <a href="https://www.linkedin.com/in/vasco-caldeira-bb00b8248/" target="_blank" className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-medium hover:bg-white/10 transition-colors backdrop-blur-sm">
              LinkedIn Profile
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest text-slate-500 uppercase">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-slate-500 to-transparent" />
        </motion.div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 px-8 md:px-24 max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <p className="text-[#38bdf8] tracking-[0.2em] text-sm font-semibold mb-4 uppercase">About Me</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
              Innovate in AI, <br />
              <span className="italic text-slate-300">architect for humans.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              I am passionate about creating systems that not only solve complex problems through Artificial Intelligence but also feel intuitive and seamless for human interaction.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My goal is to bridge the gap between advanced algorithms and tangible user experiences, ensuring that technology serves as a powerful, accessible tool.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl">
              <span className="text-3xl mb-2">🎓</span>
              <h3 className="text-2xl font-bold text-white mb-1">2+</h3>
              <p className="text-xs text-slate-400 tracking-wider uppercase">Degrees Completed</p>
            </div>
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl">
              <span className="text-3xl mb-2">💻</span>
              <h3 className="text-2xl font-bold text-[#38bdf8] mb-1">50+</h3>
              <p className="text-xs text-slate-400 tracking-wider uppercase">Projects Done</p>
            </div>
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl">
              <span className="text-3xl mb-2">🛠️</span>
              <h3 className="text-2xl font-bold text-white mb-1">Full-Stack</h3>
              <p className="text-xs text-slate-400 tracking-wider uppercase">Development</p>
            </div>
            <div className="bg-[#0f172a] p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl">
              <span className="text-3xl mb-2">🧠</span>
              <h3 className="text-2xl font-bold text-[#38bdf8] mb-1">AI/HCI</h3>
              <p className="text-xs text-slate-400 tracking-wider uppercase">Specialization</p>
            </div>
          </div>
        </motion.div>
      </section>



      {/* Experience Timeline */}
      <section id="experience" className="pb-24 pt-16">
        <BehaviorTree />
      </section>

      {/* Projects Grid */}
      <section id="projects" className="bg-[#0b1120]">
        <Projects />
      </section>

      {/* Skills Tab Section */}
      <section id="skills" className="bg-[#0b1120]">
        <Skills />
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="relative bg-[#0f172a] py-24 px-4 sm:px-8 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-[#38bdf8]/10 to-transparent pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">Let's Build Something.</h2>
          <p className="text-slate-400 mb-12 max-w-2xl mx-auto text-lg font-light">
            Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
          </p>

          <a
            href="mailto:vascomcaldeira@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#38bdf8] text-[#0b1120] rounded-full font-bold hover:bg-[#7dd3fc] transition-colors shadow-[0_0_20px_rgba(56,189,248,0.3)] mb-16"
          >
            <Mail className="w-5 h-5" />
            vascomcaldeira@gmail.com
          </a>

          <div className="flex justify-center gap-6 mb-8">
            <a href="https://github.com/VaquenyGuy17" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#38bdf8] hover:bg-[#38bdf8]/10 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/vasco-caldeira-bb00b8248/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#38bdf8] hover:bg-[#38bdf8]/10 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Vasco Caldeira. Designed & Built with React, Tailwind & Framer Motion.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;