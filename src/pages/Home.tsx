import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HIGHLIGHTS } from '../data';

export function Home() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-32 flex flex-col justify-end border-b border-muted max-w-7xl mx-auto h-[calc(100vh-80px)] min-h-[600px] overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute top-[60px] left-[60px] right-[60px] bottom-[240px] bg-muted border border-muted flex items-center justify-center overflow-hidden z-0 hidden md:flex">
          <img 
            src="https://picsum.photos/seed/bieberstadium/2000/1200" 
            alt="Justin Bieber performance" 
            className="w-full h-full object-cover opacity-40 grayscale mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <span className="absolute text-[11px] tracking-[2px] text-ink/40 uppercase">JUSTIN BIEBER / STUDIO ARCHIVE</span>
        </div>

        {/* Mobile Background */}
        <div className="absolute inset-0 bg-muted/30 md:hidden z-0">
          <img 
            src="https://picsum.photos/seed/bieberstadium/2000/1200" 
            alt="Justin Bieber performance" 
            className="w-full h-full object-cover opacity-20 grayscale mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 w-full text-left max-w-5xl">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-6xl md:text-[96px] leading-[0.9] text-ink mb-6"
          >
            Justin<br />Bieber
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-[18px] text-ink/80 max-w-lg mb-10 font-serif leading-relaxed"
          >
            A tribute to the global pop icon. From YouTube sensation to one of the best-selling music artists of all time.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-start gap-[20px]"
          >
            <Link 
              to="/about"
              className="px-[28px] py-[14px] bg-ink text-white font-medium text-[11px] uppercase tracking-[1px] border border-ink hover:opacity-90 transition-opacity w-full sm:w-auto text-center"
            >
              Explore Their Legacy
            </Link>
            <button className="px-[28px] py-[14px] bg-transparent border border-ink text-ink font-medium text-[11px] uppercase tracking-[1px] hover:bg-ink/5 transition-colors w-full sm:w-auto text-center">
              Watch Tour
            </button>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 relative bg-bg-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
          <div className="mb-[40px]">
            <span className="text-[10px] uppercase tracking-[2px] text-accent mb-[16px] block">Archive</span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="font-serif text-[32px] md:text-[48px] leading-none mb-0 tracking-tight text-ink">The Eras</h2>
              <Link to="/about" className="hidden md:flex text-ink font-medium text-[11px] uppercase tracking-[1.5px] hover:text-accent transition-colors border-b border-ink/30 pb-1">
                Full Discography
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
            {HIGHLIGHTS.map((highlight, index) => (
              <motion.div 
                key={highlight.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative flex flex-col border-t border-ink pt-[15px]"
              >
                <div className="flex justify-between items-baseline mb-[8px]">
                  <h3 className="text-[18px] font-sans font-medium text-ink">{highlight.title}</h3>
                  <span className="text-ink/50 font-mono text-[11px] tracking-wider">{highlight.year}</span>
                </div>
                
                <p className="text-[#666] text-[14px] leading-[1.5] mb-6 flex-grow">
                  {highlight.description}
                </p>

                <div className="aspect-square overflow-hidden bg-muted mb-4 relative mt-auto border border-muted">
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-[40px] text-center md:hidden">
            <Link to="/about" className="inline-block text-ink font-medium text-[11px] uppercase tracking-[1.5px] hover:text-accent transition-colors border-b border-ink/30 pb-1">
              Full Discography
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
