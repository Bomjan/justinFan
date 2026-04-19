import { motion } from 'motion/react';
import { BIEBER_FACTS, TIMELINE, GALLERY_IMAGES, DISCOGRAPHY } from '../data';

export function About() {
  return (
    <main className="min-h-screen pt-[120px] pb-32">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-[60px] border-b border-muted mb-[60px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <span className="text-[10px] uppercase tracking-[2px] text-accent mb-[16px] block">About</span>
          <h1 className="font-serif text-[48px] md:text-[72px] leading-[0.9] text-ink mb-6">
            The Global <br className="hidden md:block"/> Phenomenon.
          </h1>
          <p className="text-[20px] text-[#333] font-serif leading-[1.6]">
            Justin Bieber is a Canadian singer recognized for his distinct vocals and global impact on pop and R&B music. Discovered on YouTube in 2007, he quickly became a teen idol and later a mature, multi-platinum artist.
          </p>
        </motion.div>
      </section>

      {/* Main Content Area: Bio & Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-[60px]">
          
          {/* Biography */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-lg max-w-none text-[#333]"
          >
            <p className="font-serif font-normal leading-[1.6] text-[18px] mb-[20px]">
              After being discovered by Scooter Braun, Justin Bieber released his debut EP, <i>My World</i>, in late 2009. Supported by his massive breakout hit "Baby," he quickly established himself as a teen idol. His ability to connect directly with fans through social media helped pioneer the modern relationship between artist and audience.
            </p>
            <p className="font-serif font-normal leading-[1.6] text-[18px] mb-[20px]">
              As he transitioned into adulthood, his sound evolved. His 2015 studio album, <i>Purpose</i>, marked a critical turning point. Embracing EDM features alongside deeply personal lyricism, he collaborated with producers like Skrillex and Diplo, delivering chart-toppers like "Sorry" and "What Do You Mean?".
            </p>
            <div className="border-t border-ink my-[40px] pt-[20px]">
              <h2 className="text-[24px] text-ink font-serif font-normal mb-6">The Journey Forward</h2>
            </div>
            <p className="font-serif font-normal leading-[1.6] text-[18px]">
              Throughout his career, Bieber has continually reinvented his musical style, moving fluidly between pure pop, R&B, and electronic music. With massive global tours and critical resilience, his legacy is one of endurance and undeniable talent, proving a child star could evolve into a lasting cultural tour de force.
            </p>
          </motion.div>

          {/* Quick Facts Sidebar */}
          <motion.aside 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-transparent border border-muted p-[40px] h-fit lg:sticky lg:top-[120px]"
          >
            <h3 className="font-serif text-[24px] font-normal mb-[30px] text-ink border-b border-muted pb-[10px]">Quick Facts</h3>
            
            <dl className="space-y-[24px]">
              <div>
                <dt className="text-[10px] uppercase tracking-[2px] text-accent mb-1">Born</dt>
                <dd className="font-medium text-[14px] text-ink">{BIEBER_FACTS.born}</dd>
              </div>
              <div className="border-t border-muted pt-[20px]">
                <dt className="text-[10px] uppercase tracking-[2px] text-accent mb-1">Years Active</dt>
                <dd className="font-medium text-[14px] text-ink">{BIEBER_FACTS.yearsActive}</dd>
              </div>
              <div className="border-t border-muted pt-[20px]">
                <dt className="text-[10px] uppercase tracking-[2px] text-accent mb-1">Instruments</dt>
                <dd className="font-medium text-[14px] text-ink">
                  <ul className="space-y-1">
                    {BIEBER_FACTS.instruments.map(instrument => (
                      <li key={instrument}>• {instrument}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-t border-muted pt-[20px]">
                <dt className="text-[10px] uppercase tracking-[2px] text-accent mb-[10px]">Genres</dt>
                <dd className="font-medium text-[14px] text-ink flex flex-wrap gap-2">
                  {BIEBER_FACTS.genres.map(genre => (
                    <span key={genre} className="border border-muted text-[11px] uppercase tracking-[1px] px-[10px] py-[4px] bg-white">
                      {genre}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="border-t border-muted pt-[20px]">
                <dt className="text-[10px] uppercase tracking-[2px] text-accent mb-1">Notable Awards</dt>
                <dd className="font-medium text-[14px] leading-relaxed text-ink">{BIEBER_FACTS.notableAwards}</dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-bg-base border-t border-muted py-32 mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] uppercase tracking-[2px] text-accent mb-[16px] block text-center">History</span>
          <h2 className="font-serif text-[42px] leading-[1.1] mb-16 text-center tracking-tight text-ink">Career Timeline</h2>
          
          <div className="space-y-[40px] relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-muted">
            {TIMELINE.map((item, index) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative flex flex-col md:flex-row items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                {/* Timeline Dot */}
                <div className="flex items-center justify-center w-[12px] h-[12px] rounded-full border border-ink bg-bg-base shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:bg-ink">
                </div>
                
                {/* Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-transparent border-t border-ink md:border-none md:p-6 transition-all pt-[15px] mt-[15px] md:mt-0">
                  <span className="font-sans text-[10px] uppercase tracking-[2px] text-accent mb-2 block">{item.year}</span>
                  <h3 className="text-[20px] font-serif text-ink mb-2">{item.title}</h3>
                  <p className="text-[#666] text-[14px] leading-[1.6]">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Discography Section */}
      <section className="bg-bg-base border-t border-muted pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] uppercase tracking-[2px] text-accent mb-[16px] block text-center">Discography</span>
          <h2 className="font-serif text-[42px] leading-[1.1] mb-16 text-center tracking-tight text-ink">Releases</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
            {DISCOGRAPHY.map((album, i) => (
              <motion.div 
                key={album.title}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col border border-muted p-[15px] bg-white group"
              >
                <div className="aspect-square bg-muted mb-[20px] overflow-hidden relative">
                  <img 
                    src={album.image} 
                    alt={album.title} 
                    className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-700 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-baseline border-b border-muted pb-2 mb-2">
                  <h3 className="font-serif text-[20px] text-ink">{album.title}</h3>
                  <span className="font-sans text-[11px] text-ink/50 tracking-[1px]">{album.year}</span>
                </div>
                <span className="font-sans text-[10px] tracking-[1.5px] uppercase text-accent">{album.type}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 border-t border-muted mt-32">
        <div className="mb-[40px]">
          <span className="text-[10px] uppercase tracking-[2px] text-accent mb-[16px] block">Visuals</span>
          <h2 className="font-serif text-[42px] leading-[1.1] tracking-tight text-ink">Archives</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px] auto-rows-[300px]">
          {GALLERY_IMAGES.map((url, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`overflow-hidden relative group border border-muted bg-white p-2 flex flex-col ${
                i === 0 ? 'lg:col-span-2 lg:row-span-2' : 
                i === 3 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="w-full h-full relative overflow-hidden bg-muted">
                <img 
                  src={url} 
                  alt="Archive aesthetic" 
                  className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-700 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
