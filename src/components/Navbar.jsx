import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-fixed transition-base border-b border-subtle ${
        scrolled ? 'bg-deep-space/95 backdrop-blur-sm' : 'bg-midnight-slate'
      }`}
      role="banner"
    >
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-center">
        <h1 className="text-sm font-sans font-normal text-starlight tracking-wide">
          Products Catalog
        </h1>
      </div>
    </motion.header>
  );
}