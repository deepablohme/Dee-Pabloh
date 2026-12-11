import { motion } from "motion/react";
import Scene3D from "./components/Scene3D";
import { 
  ArrowUpRight, 
  Code2, 
  TrendingUp, 
  Cpu, 
  Bitcoin,
  Bus,
  Terminal,
  ExternalLink,
  ChevronRight,
  Globe,
  Award,
  Newspaper,
  User,
  Users,
  Handshake,
  MessageSquare,
  History,
  BarChart3,
  Briefcase
} from "lucide-react";

const SKILLS = [
  {
    id: "forex",
    name: "Forex Trading",
    icon: <TrendingUp className="w-8 h-8 text-emerald-500" />,
    description: "Expert in market analysis and risk management, leveraging data-driven strategies to navigate global currency markets.",
    color: "from-emerald-500/20 to-transparent",
    details: ["Price Action", "Risk Matrix", "Strategy Design"]
  },
  {
    id: "crypto",
    name: "Cryptocurrency",
    icon: <Bitcoin className="w-8 h-8 text-orange-500" />,
    description: "Deep dive into blockchain technology and decentralized finance (DeFi), managing digital assets with precision.",
    color: "from-orange-500/20 to-transparent",
    details: ["Blockchain Logic", "Asset Security", "Market Analysis"]
  },
  {
    id: "it",
    name: "Information Tech",
    icon: <Cpu className="w-8 h-8 text-blue-500" />,
    description: "Architecting robust IT systems and infrastructure that scale with modern digital demands.",
    color: "from-blue-500/20 to-transparent",
    details: ["Cloud Systems", "Network Security", "Infrastructure"]
  },
  {
    id: "dev",
    name: "Software Dev",
    icon: <Code2 className="w-8 h-8 text-purple-500" />,
    description: "Building the digital future with clean code, modern frameworks, and user-centric software solutions.",
    color: "from-purple-500/20 to-transparent",
    details: ["Full Stack", "API Architecture", "UI Engineering"]
  }
];

const NEWS_UPDATES = [
  {
    date: "2024.05.01",
    title: "Deeflix Alpha v2.0 Deployment",
    category: "Infrastructure",
    description: "Core streaming engine optimized for 4K low-latency delivery across African nodes."
  },
  {
    date: "2024.04.15",
    title: "Forex Strategy Backtest Consensus",
    category: "Finance",
    description: "Achieved 78% win-rate on multi-pair liquidity sweep model during Q1 testing phase."
  },
  {
    date: "2024.03.20",
    title: "Street Intelligence Thesis Published",
    category: "Philosophy",
    description: "A framework for applying informal market psychology to formal technical systems."
  }
];

const TEAM = [
  {
    name: "Dee Pabloh",
    role: "Ecosystem Founder",
    quote: "Strategy is the engine of freedom.",
    icon: <User className="w-5 h-5" />
  },
  {
    name: "Mussa Shukuru",
    role: "Strategic Analyst",
    quote: "Data never lies, only interpretations do.",
    icon: <BarChart3 className="w-5 h-5" />
  },
  {
    name: "Amisa Ally",
    role: "Operations Manager",
    quote: "Efficiency is the bridge between vision and reality.",
    icon: <Briefcase className="w-5 h-5" />
  }
];

const PARTNERS = [
  {
    name: "Alpha Alliances",
    sector: "Venture Capital",
    focus: "Tech Equity"
  },
  {
    name: "Global Nodes",
    sector: "Infrastructure",
    focus: "Global Scalability"
  }
];

const TIMELINE = [
  {
    period: "Early Days",
    title: "Katorosia Secondary",
    type: "Foundations",
    description: "Where my academic journey began, building the core curiosity that leads my work today."
  },
  {
    period: "A-Level Heritage",
    title: "Kongwa High School",
    type: "Advanced Studies",
    description: "Deepening my intellectual commitment and discipline in higher education."
  },
  {
    period: "The Hustle",
    title: "Daladala Conductor",
    type: "Life Intelligence",
    description: "Navigating the streets taught me resilience, human psychology, and the fundamentals of market speed."
  },
  {
    period: "Modern Frontier",
    title: "The Visionary",
    type: "Professional",
    description: "Translating street grit into the precision of software development and global finance."
  }
];

const LogoEmblem = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#ee8a00" />
    {/* Stylized "dp" from the image */}
    <path 
      d="M50 20V80" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round" 
    />
    <path 
      d="M50 50C30 50 25 35 25 35C25 25 35 25 45 35C50 40 50 45 50 50ZM50 50C70 50 75 65 75 65C75 75 65 75 55 65C50 60 50 55 50 50Z" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
  </svg>
);

const LogoFull = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center space-x-3 ${className}`}>
    <LogoEmblem className="w-10 h-10 shrink-0" />
    <div className="flex flex-col -space-y-1">
      <span className="text-xl font-display font-black tracking-tighter lowercase text-[#006d32]">deepabloh</span>
      <span className="text-[7px] uppercase tracking-[0.4em] opacity-40 font-bold ml-0.5">Ecosystem Alpha</span>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white/20">
      <Scene3D />
      
      {/* HUD Elements */}
      <div className="fixed top-24 left-6 z-40 hidden lg:block">
        <div className="flex flex-col space-y-4">
          <div className="h-[1px] w-12 bg-white/10" />
          <span className="text-[8px] font-mono tracking-[0.5em] uppercase text-zinc-600 [writing-mode:vertical-rl] rotate-180">
            Lat. 6.7924 S / Long. 39.2083 E
          </span>
        </div>
      </div>

      <div className="fixed bottom-12 right-6 z-40 hidden lg:block">
        <div className="flex flex-col items-end space-y-4">
          <span className="text-[8px] font-mono tracking-[0.5em] uppercase text-zinc-600 [writing-mode:vertical-rl]">
            Systems Alpha v4.0.1
          </span>
          <div className="h-[1px] w-12 bg-white/10" />
        </div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <LogoFull />
          <div className="hidden md:flex items-center space-x-12">
            {[
              { id: "home", label: "Home" },
              { id: "who-am-i", label: "Who am I" },
              { id: "news", label: "News" },
              { id: "ventures", label: "Ventures" },
              { id: "team", label: "Team" },
              { id: "directory", label: "Directory" },
              { id: "contact", label: "Contact" }
            ].map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-[9px] tracking-[0.3em] uppercase opacity-50 hover:opacity-100 hover:tracking-[0.4em] transition-all duration-500 font-bold">
                {item.label}
              </a>
            ))}
          </div>
          <button className="px-6 py-2 border border-white/10 text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black hover:border-white transition-all duration-500 group">
            <span className="flex items-center gap-2">Connect <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" /></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-44 pb-32 px-6 overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
               <span className="text-[10px] px-4 py-1 border border-white/10 rounded-full tracking-[0.5em] uppercase text-zinc-500 font-bold bg-black/40 backdrop-blur-sm">
                 Digital Architect
               </span>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Core Active</span>
               </div>
            </div>
            
            <div className="space-y-0">
               <h1 className="text-7xl md:text-[11rem] font-display font-black tracking-tighter uppercase leading-[0.8] italic flex flex-col">
                  <span className="text-white">DEE</span>
                  <span className="text-zinc-800 hover:text-white transition-colors duration-1000 pl-12 md:pl-24">PABLOH</span>
               </h1>
            </div>

            <p className="max-w-lg text-xl text-zinc-400 font-light leading-relaxed border-l border-white/10 pl-6">
              Engineering the intersection of high-frequency finance and speculative tech. 
              Built on street intelligence, scaled through global systems.
            </p>

            <div className="flex items-center space-x-12 pt-8">
               <div className="space-y-1">
                  <div className="text-3xl font-black font-display tracking-tighter">4</div>
                  <div className="text-[8px] uppercase tracking-[0.3em] text-zinc-600 font-bold">Domani per Vision</div>
               </div>
               <div className="w-[1px] h-12 bg-white/5" />
               <div className="space-y-1">
                  <div className="text-3xl font-black font-display tracking-tighter">2022</div>
                  <div className="text-[8px] uppercase tracking-[0.3em] text-zinc-600 font-bold">Ecosystem Origin</div>
               </div>
            </div>
          </motion.div>

          <div className="relative aspect-square flex items-center justify-center pt-24 lg:pt-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(238,138,0,0.1),transparent_70%)]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-dashed border-white/5 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               className="absolute inset-[15%] border border-white/5 rounded-full"
            />
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative z-10 p-12 bg-white/[0.02] border border-white/10 rounded-full backdrop-blur-sm"
            >
              <LogoEmblem className="w-48 h-48 drop-shadow-[0_0_50px_rgba(238,138,0,0.15)]" />
            </motion.div>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 opacity-30">
          <span className="text-[8px] uppercase tracking-[0.5em]">Scroll to Decode</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Who Am I Section */}
      <section id="who-am-i" className="py-32 px-6 border-y border-white/5 bg-zinc-950/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12 order-2 lg:order-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-zinc-500">
                <User className="w-4 h-4" />
                <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold">The Identity</h3>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight uppercase tracking-tight">
                Architect of <span className="text-zinc-600 italic">SPECULATIVE FREEDOM</span>
              </h2>
            </div>
            <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
              <p>
                Naitwa <span className="text-white font-medium">Dee Pabloh</span>. Journey yangu imeanza kwenye changamoto za mtaani hadi kufika kwenye ulimwengu wa digital systems. 
                I believe that <span className="text-white">intelligence is adaptive</span>—the same way I managed passenger flow back in my conductor days is how I now manage liquidity flow in the charts.
              </p>
              <p>
                My philosophy is grounded in three pillars: <span className="text-emerald-500">Grit</span>, <span className="text-blue-500">Logic</span>, and <span className="text-orange-500">Empire</span>. 
                Everything I build, from software to trading algorithms, is a testament to the belief that anyone can bridge the gap between where they are and where they want to be.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-8 bg-black border border-white/5 group hover:border-white/20 transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-900/50 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform" />
                <Bus className="w-8 h-8 mb-6 text-zinc-600 group-hover:text-white transition-colors relative z-10" />
                <h4 className="text-xl font-bold uppercase tracking-tight mb-2 relative z-10">Street Smart</h4>
                <p className="text-sm text-zinc-500 leading-relaxed italic relative z-10">Maisha ya barabarani yalinifundisha kuvumilia na kuelewa watu.</p>
              </div>
              <div className="p-8 bg-black border border-white/5 group hover:border-white/20 transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-900/50 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform" />
                <Terminal className="w-8 h-8 mb-6 text-zinc-600 group-hover:text-white transition-colors relative z-10" />
                <h4 className="text-xl font-bold uppercase tracking-tight mb-2 relative z-10">Digital Precise</h4>
                <p className="text-sm text-zinc-500 leading-relaxed italic relative z-10">Precision found in lines of code and market entries.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-4">
            <div className="mb-8 pl-6 border-l border-white/10">
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.3em] block mb-2">Systems Log: Career Migration</span>
              <div className="h-[1px] w-full bg-white/5" />
            </div>
            {TIMELINE.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 border-l-2 border-white/10 hover:border-white transition-all group bg-white/[0.02] relative"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono text-zinc-400 tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">{item.period}</span>
                  <History className="w-3 h-3 opacity-10 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-xl font-bold uppercase group-hover:translate-x-2 transition-transform duration-500">{item.title}</h4>
                <p className="text-[10px] text-zinc-500 mt-2 uppercase tracking-tight font-mono leading-relaxed opacity-60">
                  <span className="text-white/40">TYPE[</span>{item.type}<span className="text-white/40">]</span> — {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News / Updates Section */}
      <section id="news" className="py-32 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-emerald-500">
                <Newspaper className="w-4 h-4" />
                <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold">The Feed</h3>
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter italic">Systems News</h2>
            </div>
            <div className="h-px flex-1 bg-white/5 mx-12 hidden lg:block" />
            <div className="text-right">
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Last Update: May 2026</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_UPDATES.map((news, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 border border-white/5 bg-zinc-950 hover:border-emerald-500/30 transition-all flex flex-col h-full group"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-mono text-zinc-500">{news.date}</span>
                  <span className="text-[8px] px-2 py-0.5 border border-white/10 rounded uppercase font-bold text-zinc-600 group-hover:text-emerald-500 transition-colors">{news.category}</span>
                </div>
                <h4 className="text-xl font-bold uppercase mb-4 leading-tight group-hover:text-emerald-500 transition-colors">{news.title}</h4>
                <p className="text-sm text-zinc-500 flex-1 mb-8 leading-relaxed italic">{news.description}</p>
                <button className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all group/btn">
                  Read Log <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deeflix Section */}
      <section id="ventures" className="py-32 px-6 overflow-hidden bg-black relative">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(220,38,38,0.05),transparent_50%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-6 bg-red-600 rounded-sm flex items-center justify-center">
                  <span className="text-[8px] font-black tracking-tighter">LIVE</span>
                </div>
                <h3 className="text-[10px] tracking-[0.5em] uppercase text-red-500 font-bold">Media Venture</h3>
              </div>
              <h2 className="text-6xl md:text-8xl font-display font-black leading-[0.8] uppercase tracking-tighter italic">
                DEE<span className="text-red-700">FLIX</span>
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-lg">
                The future of global entertainment. Deeflix ni brand ya stream and movie and series inayohudumia kila pembe ya dunia kwa ubora wa kipekee.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {["Movies", "Series", "Global Stream"].map((tag) => (
                  <span key={tag} className="px-4 py-2 border border-white/5 text-[10px] font-mono tracking-widest uppercase bg-zinc-900/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button className="flex items-center space-x-6 group">
              <div className="w-16 h-16 rounded-full border border-red-500/30 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
                <ArrowUpRight className="w-6 h-6 text-red-500 group-hover:text-white transition-colors" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] group-hover:translate-x-3 transition-transform duration-500">
                Watch the Vision
              </span>
            </button>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 relative">
             <div className="space-y-4">
                <div className="aspect-[2/3] bg-zinc-900 border border-white/5 rounded-lg overflow-hidden group relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                   <div className="absolute bottom-6 left-6 z-20 space-y-1">
                      <span className="text-[8px] font-mono uppercase text-red-500">Original</span>
                      <h4 className="text-sm font-bold uppercase tracking-tight">The Code Theory</h4>
                   </div>
                   <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop')] bg-cover bg-center" />
                </div>
                <div className="aspect-square bg-zinc-900 border border-white/5 rounded-lg overflow-hidden relative group">
                   <div className="absolute inset-0 bg-red-600/10 group-hover:bg-red-600/0 transition-all" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-black italic opacity-10">STREAM</span>
                   </div>
                </div>
             </div>
             <div className="space-y-4 pt-12">
                <div className="aspect-square bg-zinc-900 border border-white/5 rounded-lg overflow-hidden relative group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className="aspect-[2/3] bg-zinc-900 border border-white/5 rounded-lg overflow-hidden relative group">
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/50 to-transparent z-10" />
                   <div className="absolute bottom-6 left-6 z-20 space-y-1">
                      <span className="text-[8px] font-mono uppercase text-red-500">Series</span>
                      <h4 className="text-sm font-bold uppercase tracking-tight">Global Pulse</h4>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Team & Partner Section */}
      <section id="team" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
          {/* Family Team */}
          <div className="space-y-16">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-orange-500">
                <Users className="w-4 h-4" />
                <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold">Inner Circle</h3>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter italic">My Family Team</h2>
              <p className="text-zinc-500 text-sm italic font-light">The backbone of every system is loyalty and shared vision.</p>
            </div>
            
            <div className="space-y-4">
              {TEAM.map((member, i) => (
                <div key={i} className="flex items-center gap-6 p-6 border border-white/5 bg-zinc-950/50 group hover:border-white/20 transition-all">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                    {member.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold uppercase tracking-tight">{member.name}</h4>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono italic">{member.role}</span>
                  </div>
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] opacity-20 italic">"{member.quote}"</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Partners */}
          <div className="space-y-16">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-blue-500">
                <Handshake className="w-4 h-4" />
                <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold">Alliances</h3>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter italic">My Partner</h2>
              <p className="text-zinc-500 text-sm italic font-light">Scaling through strategic reach and operational depth.</p>
            </div>

            <div className="grid gap-4">
              {PARTNERS.map((partner, i) => (
                <div key={i} className="p-8 border border-white/5 bg-gradient-to-br from-zinc-900 to-black hover:border-blue-500/20 transition-all flex justify-between items-center group">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold uppercase tracking-tight group-hover:text-blue-400 transition-colors">{partner.name}</h4>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono">{partner.sector}</span>
                      <div className="w-1 h-1 bg-white/10 rounded-full" />
                      <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono">{partner.focus}</span>
                    </div>
                  </div>
                  <Globe className="w-10 h-10 opacity-5 group-hover:opacity-40 transition-opacity text-blue-500" />
                </div>
              ))}
            </div>
            
            <div className="p-8 border border-dashed border-white/5 text-center space-y-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 block">Expansion Protocol Active</span>
              <button className="text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">Apply for Alliance</button>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h3 className="text-[10px] tracking-[0.5em] uppercase text-zinc-500 font-bold">The Core</h3>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase">Technical & Financial Pillars</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILLS.map((skill) => (
              <div 
                key={skill.id}
                className="relative group p-10 border border-white/10 bg-zinc-950 transition-all duration-700 overflow-hidden hover:border-white/30 h-full flex flex-col items-start"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity blur-3xl`} />
                <div className="mb-8">{skill.icon}</div>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-4 group-hover:translate-x-2 transition-transform duration-500">{skill.name}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed mb-8 flex-1 group-hover:text-zinc-300 transition-colors">
                  {skill.description}
                </p>
                <div className="space-y-2 mb-10 w-full">
                  {skill.details.map((detail) => (
                    <div key={detail} className="flex items-center justify-between group/line">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-600 group-hover:text-white transition-colors">{detail}</span>
                      <div className="h-[1px] flex-1 mx-4 bg-white/5 group-hover/line:bg-white/20" />
                    </div>
                  ))}
                </div>
                <ArrowUpRight className="w-6 h-6 text-zinc-800 group-hover:text-white transition-colors self-end" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Directory Link Hub */}
      <section id="directory" className="py-32 px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
             <div className="space-y-4">
                <div className="flex items-center gap-3 text-orange-500">
                  <Globe className="w-4 h-4" />
                  <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold">The Hub</h3>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter italic">Digital Directory</h2>
             </div>
             <p className="max-w-xs text-[10px] uppercase tracking-widest leading-loose text-zinc-600 font-mono">
                Access every node in the ecosystem. Links are verified and secured through deepabloh protocols.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
             {[
               { 
                 title: "Core Pages", 
                 links: [
                   { name: "Systems Home", href: "#home", tag: "ROOT" },
                   { name: "Systems News", href: "#news", tag: "FEED" },
                   { name: "Who Am I", href: "#who-am-i", tag: "PROFILE" },
                   { name: "Family Team", href: "#team", tag: "BACKBONE" },
                 ]
               },
               { 
                 title: "Ventures & Nodes", 
                 links: [
                   { name: "Deeflix Media", href: "#ventures", tag: "ACTIVE" },
                   { name: "Forex Terminal", href: "#expertise", tag: "TRADING" },
                   { name: "Information Tech", href: "#expertise", tag: "SECURE" },
                   { name: "Partner Alliances", href: "#team", tag: "JOINT" },
                 ]
               },
               { 
                 title: "Global Reach", 
                 links: [
                   { name: "Instagram", href: "https://instagram.com", tag: "SOCIAL" },
                   { name: "WhatsApp Node", href: "https://wa.me", tag: "DIRECT" },
                   { name: "LinkedIn", href: "https://linkedin.com", tag: "NETWORK" },
                   { name: "GitHub Studio", href: "https://github.com", tag: "CODE" },
                 ]
               }
             ].map((column, i) => (
                <div key={i} className="bg-black p-10 space-y-8">
                   <h4 className="text-[10px] font-mono uppercase tracking-[0.5em] text-zinc-600 border-b border-white/5 pb-4">{column.title}</h4>
                   <div className="space-y-4">
                      {column.links.map((link, j) => (
                        <a 
                          key={j} 
                          href={link.href} 
                          className="flex items-center justify-between group py-2"
                        >
                           <div className="flex items-center gap-4">
                              <span className="text-xs font-bold uppercase tracking-widest group-hover:text-orange-500 transition-colors">{link.name}</span>
                              <span className="text-[7px] px-1.5 py-0.5 border border-white/10 text-zinc-600 rounded font-bold group-hover:border-orange-500/50 group-hover:text-orange-900 transition-all">{link.tag}</span>
                           </div>
                           <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-orange-500" />
                        </a>
                      ))}
                   </div>
                </div>
             ))}
          </div>

          <div className="mt-12 p-8 border border-white/5 flex items-center justify-between bg-zinc-900/30">
             <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Directory Synchronization: 100% Complete</span>
             </div>
             <div className="hidden sm:flex items-center gap-8">
                <span className="text-[10px] font-mono text-zinc-700">SRV: AMS-01</span>
                <span className="text-[10px] font-mono text-zinc-700">SEC: LEVEL_4</span>
             </div>
          </div>
        </div>
      </section>

      {/* Footer / Connect */}
      <footer id="contact" className="py-24 border-t border-white/10 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
          <div className="space-y-12">
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-600">Open for Engagement</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-display font-black uppercase leading-[0.85] tracking-tighter italic">
                TRANSFORM <br/> THE GRIT
              </h2>
            </div>
            <div className="flex flex-col space-y-6">
              <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-bold">Direct Communication Node</span>
              <a href="mailto:hello@deepabloh.com" className="text-2xl md:text-5xl font-light hover:text-zinc-500 transition-all flex items-center gap-6 group mb-12">
                hello@deepabloh.com <ArrowUpRight className="w-8 h-8 opacity-20 group-hover:opacity-100 group-hover:translate-x-2 group-hover:-translate-y-2 transition-all" />
              </a>

              <form 
                id="contact-form" 
                className="space-y-6 max-w-xl"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message intercepted. Protocol: Transmission successful.");
                }}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-[8px] uppercase tracking-[0.3em] font-bold text-zinc-600 block pl-1">Identity / Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      placeholder="e.g. John Doe"
                      className="w-full bg-zinc-950 border border-white/5 rounded-none p-4 text-xs font-mono focus:border-emerald-500/50 focus:outline-none transition-all placeholder:opacity-20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-[8px] uppercase tracking-[0.3em] font-bold text-zinc-600 block pl-1">Signal / Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      placeholder="e.g. john@matrix.com"
                      className="w-full bg-zinc-950 border border-white/5 rounded-none p-4 text-xs font-mono focus:border-emerald-500/50 focus:outline-none transition-all placeholder:opacity-20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-[8px] uppercase tracking-[0.3em] font-bold text-zinc-600 block pl-1">Transmission / Message</label>
                  <textarea 
                    id="message" 
                    required
                    rows={4}
                    placeholder="Enter your system inquiry here..."
                    className="w-full bg-zinc-950 border border-white/5 rounded-none p-4 text-xs font-mono focus:border-emerald-500/50 focus:outline-none transition-all placeholder:opacity-20 resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full md:w-fit px-12 py-4 bg-white text-black text-[10px] uppercase font-black tracking-[0.3em] hover:bg-emerald-500 transition-all duration-500 active:scale-95"
                >
                  Send Transmission
                </button>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-600">Global Connectivity</div>
              <div className="flex flex-col space-y-3 text-xs font-bold uppercase tracking-widest">
                <a href="#ventures" className="hover:text-red-500 transition-colors">Deeflix Network</a>
                <a href="#" className="hover:text-emerald-500 transition-colors">Forex Terminal</a>
                <a href="#" className="hover:text-orange-500 transition-colors">Blockchain Node</a>
                <a href="#" className="hover:text-purple-500 transition-colors">GitHub Repository</a>
              </div>
            </div>
            <div className="space-y-6">
              <div className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-600">Academic Roots</div>
              <div className="flex flex-col space-y-3 text-xs font-bold uppercase tracking-widest opacity-40">
                <span>Katorosia Sec.</span>
                <span>Kongwa High Sch.</span>
                <span>Dar es Salaam</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
          <span className="text-[10px] tracking-[0.4em] uppercase font-bold">© 2026 deepabloh — ALL SYSTEMS STABILIZED</span>
          <div className="flex items-center space-x-8 text-[10px] font-mono tracking-tighter">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>MARKETS: ACTIVE</span>
            </div>
            <span>PING: 14MS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
