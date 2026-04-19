import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-bg-base border-b border-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[80px]">
          {/* Brand */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-[24px] font-serif font-bold tracking-[-1px] text-ink">
              JUSTIN<span className="text-accent">BIEBER</span>
            </NavLink>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `text-[13px] uppercase tracking-[1.5px] font-medium transition-colors hover:text-accent ${isActive ? 'text-ink' : 'text-ink/60'}`
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `text-[13px] uppercase tracking-[1.5px] font-medium transition-colors hover:text-accent ${isActive ? 'text-ink' : 'text-ink/60'}`
              }
            >
              About & Discography
            </NavLink>
            <NavLink 
              to="/feature" 
              className={({ isActive }) => 
                `text-[13px] uppercase tracking-[1.5px] font-medium transition-colors hover:text-accent ${isActive ? 'text-ink' : 'text-ink/60'}`
              }
            >
              Feature
            </NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ink hover:text-accent p-2 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div 
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-bg-base border-b border-muted"
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `block px-3 py-3 text-[13px] uppercase tracking-[1.5px] font-medium ${isActive ? 'bg-muted/50 text-ink' : 'text-ink/60 hover:bg-muted/30 hover:text-ink'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `block px-3 py-3 text-[13px] uppercase tracking-[1.5px] font-medium ${isActive ? 'bg-muted/50 text-ink' : 'text-ink/60 hover:bg-muted/30 hover:text-ink'}`
            }
          >
            About & Discography
          </NavLink>
          <NavLink
            to="/feature"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `block px-3 py-3 text-[13px] uppercase tracking-[1.5px] font-medium ${isActive ? 'bg-muted/50 text-ink' : 'text-ink/60 hover:bg-muted/30 hover:text-ink'}`
            }
          >
            Feature
          </NavLink>
        </div>
      </motion.div>
    </header>
  );
}
