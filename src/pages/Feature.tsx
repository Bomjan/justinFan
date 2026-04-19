import { motion } from 'motion/react';

export function Feature() {
  return (
    <main className="min-h-screen pt-[120px] pb-32 flex flex-col items-center justify-center text-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full border border-muted bg-white p-16 relative"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-ink"></div>
        <span className="text-[10px] uppercase tracking-[2px] text-accent mb-[24px] block font-sans">Exclusive Content</span>
        <h1 className="font-serif text-[48px] md:text-[64px] leading-[1] text-ink mb-6">
          Coming Soon.
        </h1>
        <p className="text-[16px] md:text-[18px] text-[#555] font-serif leading-[1.6] max-w-md mx-auto mb-10">
          We're working on something special. Check back later for interactive tour maps, behind-the-scenes content, and exclusive merchandise drops.
        </p>

        <form className="flex mt-[15px] max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="NOTIFY ME" 
            className="flex-1 bg-transparent border-0 border-b border-ink px-0 py-[10px] text-[14px] focus:outline-none focus:border-accent transition-colors placeholder:text-ink/40 font-sans"
            required
          />
          <button 
            type="submit" 
            className="bg-transparent border-0 border-b border-ink text-ink text-[11px] uppercase font-bold tracking-[1.5px] pl-[20px] pb-[10px] hover:text-accent hover:border-accent transition-colors font-sans"
          >
            Submit
          </button>
        </form>
      </motion.div>
    </main>
  );
}
