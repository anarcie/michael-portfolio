import React, { useState, useEffect, useRef } from 'react';
import { 
  Database, 
  Server, 
  Code, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  ChevronDown,
  Cpu,
  Terminal,
  Globe,
  MessageSquare,
  Send,
  X,
  Sparkles,
  Loader,
  ShieldCheck,
  Cloud,
  Activity,
  Lock
} from 'lucide-react';

// --- Gemini API Utility ---

// Updated to read from Runtime Environment or Local Fallback
const getApiKey = () => {
  if (typeof window !== 'undefined' && window.env && window.env.GEMINI_API_KEY) {
    return window.env.GEMINI_API_KEY;
  }
  return ""; 
};

const apiKey = getApiKey(); 

const PORTFOLIO_CONTEXT = `
  You are the AI digital agent for Michael Fuccaro, a Senior Software & Data Engineer.
  Profile: Specialist in high-scale architecture, complex data management, and enterprise DevOps.
  
  Key Tech Stack:
  - Data: Google BigQuery, BigTable, Oracle DB, PL/SQL, MySQL, Tableau, Domo.
  - Code: Python, Java, C# .NET, Bash/Shell.
  - Ops: GCP Ecosystem, Linux System Admin (Ubuntu/RedHat), CI/CD, Disaster Recovery.

  Key Projects (Do not hallucinate others):
  1. Maximal Build Engine: A recursive CI pipeline that traverses commit trees to find viable build candidates.
  2. GCP Disaster Recovery: Full automated DR scripting for GCP projects.
  3. ML/AI Churn Pipeline: POC pipeline using Machine Learning to detect customer churn signals.
  4. Enterprise Triage System: Internal web app for tracking software/hardware issues.
  5. Agent Workflow Dispatch: Real-time call tracking and work distribution hub for agents.
  6. Cross-Project ETL Data Mesh: Secure ETL pipelines connecting isolated GCP environments.

  Tone: Senior, authoritative, concise, slightly "cyberpunk"/system-like.
  Goal: Impress technical directors and VPs of Engineering.
`;

const callGeminiAPI = async (prompt, systemInstruction = PORTFOLIO_CONTEXT) => {
  const currentKey = getApiKey();
  if (!currentKey) {
    console.error("API Key is missing");
    return "Error: Neural Link Offline (API Key Missing via Environment)";
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${currentKey}`;
  
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] }
  };

  const delays = [1000, 2000, 4000, 8000, 16000];
  
  for (let i = 0; i <= delays.length; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Error: No data received from neural net.";
    } catch (error) {
      if (i === delays.length) return "Error: Connection to central mainframe timed out.";
      await new Promise(resolve => setTimeout(resolve, delays[i]));
    }
  }
};

// --- Visual Components ---

const Scanline = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-10">
    <div className="w-full h-[2px] bg-cyan-400 absolute animate-scanline shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
  </div>
);

const BackgroundGrid = () => (
  <div className="absolute inset-0 z-0">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
    <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/90 to-black"></div>
    
    {/* Animated Glow Orbs */}
    <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-900/20 rounded-full blur-[120px] animate-pulse-slow"></div>
    <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-900/10 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
  </div>
);

// --- Feature Components ---

const NeuralInterface = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', text: 'Neural Link established. Query me about system architecture or project history.' }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsThinking(true);

    const historyText = messages.map(m => `${m.role === 'user' ? 'User' : 'AI'}: ${m.text}`).join('\n');
    const prompt = `${historyText}\nUser: ${userMsg}\nAI:`;

    const response = await callGeminiAPI(prompt);
    
    setMessages(prev => [...prev, { role: 'ai', text: response }]);
    setIsThinking(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 group ${isOpen ? 'bg-red-500/80 rotate-45' : 'bg-cyan-600 hover:bg-cyan-500'}`}
      >
        {isOpen ? <X className="text-white" /> : <MessageSquare className="text-white" />}
        {!isOpen && (
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-gray-900 text-cyan-400 text-xs font-mono rounded border border-cyan-900/50 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Init Neural Link
          </span>
        )}
      </button>

      <div className={`fixed bottom-24 right-6 z-50 w-[90vw] md:w-96 bg-black/90 backdrop-blur-xl border border-cyan-500/30 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all duration-500 origin-bottom-right overflow-hidden flex flex-col ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        <div className="p-4 border-b border-cyan-900/50 bg-cyan-950/20 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="font-mono text-sm text-cyan-400 font-bold tracking-wider">MF_AGENT_V1.0</span>
          <Sparkles className="w-3 h-3 text-cyan-300 ml-auto" />
        </div>

        <div className="flex-1 h-80 overflow-y-auto p-4 space-y-4 font-mono text-sm custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-cyan-900/30 text-cyan-100 border border-cyan-800/50' 
                  : msg.role === 'system'
                    ? 'bg-gray-800/50 text-gray-400 text-xs text-center w-full border-none'
                    : 'bg-gray-900 text-gray-300 border border-gray-800'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start">
               <div className="bg-gray-900 p-3 rounded-lg border border-gray-800 flex items-center gap-2">
                 <Loader className="w-3 h-3 animate-spin text-cyan-500" />
                 <span className="text-gray-500 text-xs">Processing data...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="p-3 border-t border-cyan-900/50 bg-black/50 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Query database..."
            className="flex-1 bg-gray-900/50 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50 font-mono"
          />
          <button 
            type="submit" 
            disabled={isThinking || !input.trim()}
            className="p-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-800 disabled:text-gray-600 rounded transition-colors text-white"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </>
  );
};

const HiringPitchGenerator = () => {
  const [company, setCompany] = useState('');
  const [pitch, setPitch] = useState('');
  const [loading, setLoading] = useState(false);

  const generatePitch = async () => {
    if (!company) return;
    setLoading(true);
    setPitch('');
    
    const prompt = `Generate a 3-sentence "Why Hire Me" pitch for Michael Fuccaro (Senior Software & Data Engineer) applying to ${company}. Connect his skills in BigQuery, Enterprise CI/CD, and High-Availability Systems to the company. Tone: Confident, Senior, Professional.`;
    
    const result = await callGeminiAPI(prompt);
    setPitch(result);
    setLoading(false);
  };

  return (
    <div className="bg-gray-900/30 border border-gray-800 p-6 rounded-xl backdrop-blur-sm max-w-2xl mx-auto mt-12">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-yellow-400" />
        <h3 className="text-lg font-bold text-white font-mono">Hiring Protocol_Init</h3>
      </div>
      <p className="text-gray-400 text-sm mb-4">
        Enter your company name below. My AI agent will generate a custom elevator pitch explaining exactly why I'm the right Senior Engineer for your team.
      </p>
      
      <div className="flex gap-2 mb-4">
        <input 
          type="text" 
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Enter Company Name"
          className="flex-1 bg-black border border-gray-700 rounded px-4 py-2 text-white focus:border-cyan-500 focus:outline-none font-mono"
        />
        <button 
          onClick={generatePitch}
          disabled={loading || !company}
          className="bg-gray-800 hover:bg-cyan-900/50 text-cyan-400 border border-cyan-900/50 px-6 py-2 rounded font-mono text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? <Loader className="animate-spin w-4 h-4" /> : '✨ Analyze Fit'}
        </button>
      </div>

      {pitch && (
        <div className="bg-black/50 border-l-2 border-cyan-500 p-4 rounded-r text-gray-300 text-sm leading-relaxed italic">
          "{pitch}"
        </div>
      )}
    </div>
  );
};

// --- UI Components ---

const NavLink = ({ href, children }) => (
  <a 
    href={href} 
    className="relative text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm font-mono tracking-wide cursor-pointer group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-500 transition-all duration-300 group-hover:w-full"></span>
  </a>
);

const SkillCard = ({ icon: Icon, title, skills, delay }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`relative bg-gray-900/40 backdrop-blur-md border border-gray-800 p-6 rounded-xl overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all duration-500 group transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex items-center mb-6">
          <div className="p-3 bg-gray-800/80 rounded-lg group-hover:bg-cyan-950/50 border border-gray-700 group-hover:border-cyan-900/50 transition-colors shadow-lg">
            <Icon className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="ml-4 text-lg font-bold text-gray-100 font-mono tracking-tight">{title}</h3>
        </div>
        <ul className="space-y-3">
          {skills.map((skill, index) => (
            <li key={index} className="flex items-center text-gray-400 text-sm group-hover:text-gray-200 transition-colors">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-3 shadow-[0_0_5px_rgba(6,182,212,0.8)]"></span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ProjectCard = ({ title, type, description, tags }) => (
  <div className="group relative bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
    
    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

    <div className="p-8 relative z-10 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="inline-block px-2 py-1 rounded-sm bg-cyan-950/30 border border-cyan-900/50 text-cyan-400 font-mono text-[10px] tracking-wider uppercase mb-2">
            {type}
          </span>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">{title}</h3>
        </div>
        <div className="p-2 bg-gray-800 rounded-full group-hover:bg-cyan-900/20 transition-colors">
          <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
        </div>
      </div>
      
      <p className="text-gray-400 text-sm leading-relaxed mb-6 border-l-2 border-gray-800 pl-4 group-hover:border-cyan-900/50 transition-colors flex-grow">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag, i) => (
          <span key={i} className="px-3 py-1 bg-gray-800/50 text-gray-400 text-xs rounded-md font-mono border border-gray-700/50 group-hover:border-cyan-900/30 transition-colors">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const TerminalHero = () => {
  const [text, setText] = useState('');
  const fullText = "Initialize system... > Loading Michael_Fuccaro.profile...";
  const [showSub, setShowSub] = useState(false);

  useEffect(() => {
    let index = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      
      if (index > fullText.length) {
        clearInterval(typing);
        setTimeout(() => setShowSub(true), 500);
      }
    }, 40);
    return () => clearInterval(typing);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-16">
      <BackgroundGrid />
      <Scanline />

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-900/30 mb-6 backdrop-blur-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="font-mono text-xs text-cyan-400">System Online</span>
        </div>

        <div className="font-mono text-cyan-500 mb-4 text-sm md:text-base h-6 flex items-center">
          <span className="mr-2 text-gray-600">$</span>
          {text}
          <span className="animate-pulse inline-block w-2 h-5 bg-cyan-500 ml-1"></span>
        </div>

        {/* UPDATED HEADER: Tech Vibe with Monospace & Glow */}
        <div className={`relative mb-6 transition-all duration-1000 transform ${showSub ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-mono tracking-tighter text-white drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            Michael Fuccaro<span className="text-cyan-500 animate-pulse">_</span>
          </h1>
        </div>
        
        <h2 className={`text-xl md:text-3xl text-gray-400 max-w-2xl leading-relaxed mb-10 transition-all duration-1000 delay-300 transform ${showSub ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          Senior Software & Data Engineer specializing in <span className="text-cyan-100 border-b border-cyan-900/50 pb-0.5">enterprise architecture</span>, <span className="text-cyan-100 border-b border-cyan-900/50 pb-0.5">distributed systems</span>, and <span className="text-cyan-100 border-b border-cyan-900/50 pb-0.5">DevOps automation</span>.
        </h2>

        <div className={`flex flex-wrap gap-4 transition-all duration-1000 delay-500 transform ${showSub ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
           <button 
             onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
             className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:-translate-y-0.5"
           >
             Contact Me
           </button>
           <button 
             onClick={() => document.getElementById('expertise').scrollIntoView({ behavior: 'smooth' })}
             className="group px-8 py-3 bg-transparent border border-gray-700 hover:border-cyan-500/50 text-gray-300 hover:text-white font-bold rounded-md transition-all hover:bg-gray-900/50"
           >
             View Expertise
           </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-600">
        <ChevronDown size={24} />
      </div>
    </div>
  );
};

// --- Main Application ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black min-h-screen text-gray-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 relative">
      
      <NeuralInterface />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-gray-800 py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="font-mono font-bold text-xl text-white tracking-tighter flex items-center gap-2">
            <Terminal size={20} className="text-cyan-500" />
            MF<span className="text-cyan-500">.</span>DEV
          </div>
          <div className="hidden md:flex space-x-8">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#expertise">Expertise</NavLink>
            <NavLink href="#projects">Work</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
        </div>
      </nav>

      <TerminalHero />

      {/* Expertise Section */}
      <section id="expertise" className="py-24 relative bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950/50 to-black pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-4 mb-16 justify-center">
             <div className="h-px bg-gradient-to-r from-transparent to-gray-800 w-24"></div>
             <span className="text-cyan-500 font-mono text-sm uppercase tracking-[0.3em]">Technical Arsenal</span>
             <div className="h-px bg-gradient-to-l from-transparent to-gray-800 w-24"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillCard 
              title="Enterprise Data Strategy" 
              icon={Database}
              delay={0}
              skills={["Google BigQuery & BigTable", "Data Warehousing", "Tableau & Domo Analytics", "Data Governance", "Business Integration"]} 
            />
            <SkillCard 
              title="Backend Engineering" 
              icon={Code}
              delay={100}
              skills={["Python, Java, C# .NET", "Microservices", "API Design & Integration", "Distributed Systems", "Agile Methodologies"]} 
            />
            <SkillCard 
              title="Cloud Infrastructure (GCP)" 
              icon={Cloud}
              delay={200}
              skills={["Compute Engine", "GKE & Kubernetes", "VPC Networking", "Cloud Functions", "IAM & Security"]} 
            />
            <SkillCard 
              title="DevOps & Automation" 
              icon={Activity}
              delay={300}
              skills={["CI/CD Pipeline Engineering", "GitOps & Version Control", "Infrastructure as Code", "Bash/Shell Scripting", "Release Management"]} 
            />
             <SkillCard 
              title="Database Architecture" 
              icon={Server}
              delay={400}
              skills={["Oracle DB & PL/SQL", "MySQL Tuning", "High Availability", "Schema Design", "Disaster Recovery"]} 
            />
            <SkillCard 
              title="System Admin & Security" 
              icon={Lock}
              delay={500}
              skills={["Linux (Ubuntu/RHEL)", "Kernel Tuning & Hardening", "Secret Management", "Log Aggregation", "VM Lifecycle"]} 
            />
          </div>
        </div>
      </section>

      {/* Featured Work/Projects */}
      <section id="projects" className="py-24 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-white">Operational Highlights</h2>
             <div className="text-gray-500 font-mono text-sm mt-4 md:mt-0">
               <span className="text-cyan-500">06</span> PROJECTS_LOADED
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCard 
              title="Maximal Build Engine (CI/CD)"
              type="DevOps / Automation"
              description="Architected a high-availability CI pipeline that performs recursive reverse-tree traversal on git commits. The engine attempts builds until a viable candidate is found, automatically isolating breaking changes and dispatching detailed error logs to relevant committers."
              tags={["CI/CD", "Bash", "Git Ops", "Automation"]}
            />
            <ProjectCard 
              title="GCP Disaster Recovery Framework"
              type="Cloud Infrastructure"
              description="Engineered a zero-data-loss disaster recovery protocol for GCP projects. Implemented automated 2-hour interval snapshots and event-driven backups (boot/shutdown), fully version-controlled to ensure immediate restoration capability."
              tags={["GCP", "Shell Scripting", "Disaster Recovery", "SysAdmin"]}
            />
            <ProjectCard 
              title="Predictive ML/AI Churn Pipeline"
              type="Data Engineering"
              description="Developed a Proof-of-Concept Machine Learning pipeline to analyze behavioral data patterns. The system detects early indicators of customer churn and triggers automated alerts for retention teams, enabling proactive business intervention."
              tags={["Machine Learning", "Python", "BigQuery", "Analytics"]}
            />
            <ProjectCard 
              title="Enterprise Triage & Workflow Hub"
              type="Full Stack Architecture"
              description="Built a centralized mission-control web application for issue tracking and agent workflow. Features include automated severity flagging for hardware/software incidents and real-time stakeholder notification loops."
              tags={["Web Apps", "Workflow Logic", "Incident Mgmt", "Full Stack"]}
            />
             <ProjectCard 
              title="Distributed Call Workflow System"
              type="System Integration"
              description="Architected a real-time call tracking and dispatch hub for support agents. The system orchestrates work distribution, tracks disposition flags, and provides live operational visibility for management."
              tags={["Web Apps", "Call Tracking", "Real-time Systems", "Integration"]}
            />
             <ProjectCard 
              title="Cross-Organization Data Mesh"
              type="Data Engineering"
              description="Designed a robust ETL fabric connecting disparate GCP projects. Enabled secure, low-latency data sharing between isolated environments while maintaining strict governance and compliance boundaries."
              tags={["ETL", "GCP", "Data Security", "Python"]}
            />
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section id="about" className="py-24 relative overflow-hidden bg-gray-950">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-900/10 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
               <h2 className="text-3xl font-bold text-white mb-6">The Engineer Behind The Systems</h2>
               <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                 <p>
                   I don't just write code; I build engines that drive business logic. With a deep focus on <strong className="text-cyan-400">system stability, data integrity, and architectural efficiency</strong>, I bridge the gap between complex data requirements and operational software.
                 </p>
                 <p>
                   My background spans the full lifecycle of technical operations. From spinning up and hardening <span className="text-gray-200 font-mono text-sm px-2 py-1 bg-gray-800 rounded">Linux VMs</span> to writing complex <span className="text-gray-200 font-mono text-sm px-2 py-1 bg-gray-800 rounded">SQL</span> queries for multi-terabyte datasets, I thrive in environments where precision and performance are non-negotiable.
                 </p>
               </div>
            </div>
            <div className="flex-shrink-0 w-64 h-64 relative group">
               <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-full animate-spin-slow group-hover:border-cyan-500/50 transition-colors"></div>
               <div className="absolute inset-4 border border-gray-700 rounded-full group-hover:scale-95 transition-transform duration-500"></div>
               <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-full backdrop-blur-sm">
                 <Cpu className="w-24 h-24 text-cyan-500 group-hover:scale-110 transition-transform duration-300" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative border-t border-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-50"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl font-bold text-white mb-8">Ready to Optimize?</h2>
          <p className="text-gray-400 mb-6 max-w-lg mx-auto">
            Whether you need a robust data architecture, a streamlined DevOps pipeline, or a complete system overhaul, let's talk technical.
          </p>

          {/* NEW GEMINI FEATURE: Hiring Pitch Generator */}
          <HiringPitchGenerator />
          
          <div className="mt-12 flex flex-col md:flex-row justify-center gap-6">
            <a href="mailto:Contact@Fuccaro.com" className="flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-cyan-500/50 rounded-xl transition-all group hover:-translate-y-1 shadow-lg hover:shadow-cyan-900/20">
              <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="text-gray-300 font-mono group-hover:text-white">Contact@Fuccaro.com</span>
            </a>
            <a href="https://www.linkedin.com/in/michael-f-ba58b8130/" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/50 rounded-xl transition-all group hover:-translate-y-1 shadow-lg hover:shadow-blue-900/20">
              <Linkedin className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-gray-300 font-mono group-hover:text-white">LinkedIn</span>
            </a>
            <a href="https://github.com/anarcie" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-purple-500/50 rounded-xl transition-all group hover:-translate-y-1 shadow-lg hover:shadow-purple-900/20">
              <Github className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              <span className="text-gray-300 font-mono group-hover:text-white">GitHub</span>
            </a>
          </div>

          <div className="mt-24 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p>&copy; {new Date().getFullYear()} Michael Fuccaro. All Systems Operational.</p>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0 font-mono text-xs opacity-50">
              <span>REACT</span>
              <span>TAILWIND</span>
              <span>LUCIDE</span>
              <span>GEMINI AI</span>
            </div>
          </div>
        </div>
      </section>
      
      <style jsx global>{`
        @keyframes scanline {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #000;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #0891b2;
        }
      `}</style>
    </div>
  );
}
