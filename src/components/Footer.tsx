import { ArrowRight, Instagram, Disc, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-bg-base border-t border-muted pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <span className="text-[10px] uppercase tracking-[2px] text-accent mb-4 block">Stay Updated</span>
            <p className="text-ink/70 mb-6 text-[13px] max-w-md">
              Join the inner circle for exclusive early access to releases and tour news.
            </p>
            <form className="flex mt-[15px] max-w-md" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="flex-1 bg-transparent border-0 border-b border-ink px-0 py-[10px] text-[14px] focus:outline-none focus:border-accent transition-colors placeholder:text-ink/40"
                required
              />
              <button 
                type="submit" 
                className="bg-transparent border-0 border-b border-ink text-ink text-[11px] uppercase font-bold tracking-[1.5px] pl-[20px] pb-[10px] hover:text-accent hover:border-accent transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[2px] text-accent mb-4 block">Essentials</span>
            <ul className="space-y-3">
              <li><a href="#" className="text-[13px] text-ink hover:text-accent transition-colors uppercase tracking-[1px] font-medium">Discography</a></li>
              <li><a href="#" className="text-[13px] text-ink hover:text-accent transition-colors uppercase tracking-[1px] font-medium">Career Timeline</a></li>
              <li><a href="#" className="text-[13px] text-ink hover:text-accent transition-colors uppercase tracking-[1px] font-medium">Merch Store</a></li>
              <li><a href="#" className="text-[13px] text-ink hover:text-accent transition-colors uppercase tracking-[1px] font-medium">Photo Archives</a></li>
            </ul>
          </div>
          
          <div>
            <span className="text-[10px] uppercase tracking-[2px] text-accent mb-4 block">Connect</span>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-ink flex items-center justify-center hover:text-accent hover:border-accent transition-colors text-ink" aria-label="Spotify">
                <Disc size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-ink flex items-center justify-center hover:text-accent hover:border-accent transition-colors text-ink" aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-ink flex items-center justify-center hover:text-accent hover:border-accent transition-colors text-ink" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-ink flex items-center justify-center hover:text-accent hover:border-accent transition-colors text-ink" aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-muted flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-[24px] tracking-[-1px] text-ink">
              JUSTIN<span className="text-accent">BIEBER</span>
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-[1px] text-ink/50">
            © {new Date().getFullYear()} Fan Tribute. Non-commercial layout demo.
          </p>
        </div>
      </div>
    </footer>
  );
}
