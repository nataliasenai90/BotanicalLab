/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Leaf, 
  Beaker, 
  Rabbit, 
  Droplets, 
  ShieldCheck, 
  Wind, 
  Sun, 
  Wrench, 
  CloudRain,
  Star,
  ShoppingCart,
  Menu,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 border-b transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md h-16' : 'bg-transparent h-20'
    } border-[#d9e8c4] flex items-center`}>
      <div className="flex justify-between items-center w-full px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-xl font-extrabold tracking-tighter text-primary">Botanical Lab</div>
        <div className="hidden md:flex gap-8 items-center">
          {['Shop', 'Ingredients', 'Usage', 'Reviews', 'Stockists'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-medium text-sm tracking-wide text-on-surface-variant hover:text-primary transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary-container text-on-primary px-6 py-2 rounded-lg font-bold text-sm shadow-sm"
        >
          Buy Now
        </motion.button>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 overflow-hidden bg-surface">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block">Clinical Purity</span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-on-surface mb-6 leading-tight tracking-tight">
          Nourishing & Hydrating <br/> 
          <span className="text-primary-container italic">Vegan Shampoo</span>
        </h1>
        <p className="text-lg text-on-surface-variant mb-8 max-w-lg leading-relaxed">
          Nourishing & Hydrating. Plant-based formula. Sulfate & Paraben free. Cruelty-free. Made in Brazil.
        </p>
        <div className="flex flex-wrap gap-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            className="bg-primary-container text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary-container/20"
          >
            Shop the Formula
            <ArrowRight size={20} />
          </motion.button>
          <button className="border border-primary-container text-primary-container px-8 py-4 rounded-xl font-bold hover:bg-primary-container/5 transition-all">
            View Ingredients
          </button>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative"
      >
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-surface-dim/30 rounded-full blur-3xl" />
        <div className="relative z-10">
          <img 
            alt="Botanical Lab Vegan Shampoo" 
            src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800"
            className="w-full h-auto rounded-3xl shadow-[0_32px_64px_-16px_rgba(48,107,9,0.25)] transform rotate-2 hover:rotate-0 transition-transform duration-700"
          />
        </div>
      </motion.div>
    </div>
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
      <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C49.1,15.46,113.1,29,170,47.12,223.71,64.24,272.15,67.54,321.39,56.44Z" fill="#d9e8c4" fillOpacity="0.3" />
      </svg>
    </div>
  </section>
);

const Badges = () => (
  <div className="bg-[#d9e8c4]/30 py-8">
    <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-10">
      {[
        { icon: ShieldCheck, label: 'Sulfate-Free' },
        { icon: Leaf, label: '100% Vegan' },
        { icon: Beaker, label: 'Dermatologically Tested' },
        { icon: Rabbit, label: 'No Animal Testing' },
      ].map((badge, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-3"
        >
          <badge.icon size={20} className="text-primary-container" />
          <span className="text-xs font-bold uppercase tracking-wider text-primary">{badge.label}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const Ingredients = () => (
  <section id="ingredients" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-on-surface">The Science of Botanical Restoration</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Precision-engineered with high-performance bio-actives to reverse chemical stress.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 bg-[#f8fff2] rounded-3xl p-8 border border-[#d9e8c4] flex flex-col md:flex-row gap-8 items-center overflow-hidden"
        >
          <div className="w-full md:w-1/2 overflow-hidden rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800" 
              alt="Premium Shampoo Bottle" 
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-700"
            />
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-xs font-bold uppercase text-primary mb-2 block">Key Ingredient</span>
            <h3 className="text-2xl font-bold mb-4">Bio-Fermented Pea Protein</h3>
            <p className="text-on-surface-variant mb-6 leading-relaxed">Mimics the hair's natural keratin structure to fill gaps in the cuticle caused by chemical processing.</p>
            <ul className="space-y-3">
              {['Strengthening', 'Smoothing'].map(skill => (
                <li key={skill} className="flex items-center gap-2 text-sm font-semibold text-secondary">
                  <CheckCircle2 size={16} className="text-primary" /> {skill}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-primary-container text-white rounded-3xl p-8 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-2xl font-bold mb-4">Ideal For</h3>
            <p className="opacity-90 leading-relaxed">Engineered specifically for fragile, porous strands that have undergone:</p>
          </div>
          <div className="space-y-3 mt-8">
            {['Color-Processed', 'Bleached & Toned', 'Chemically Straightened'].map(type => (
              <div key={type} className="bg-white/10 p-4 rounded-xl border border-white/20 font-bold backdrop-blur-sm">
                {type}
              </div>
            ))}
          </div>
        </motion.div>

        {[
          { icon: Droplets, title: 'Ceramide Complex', desc: "Locks moisture within the cortex, preventing 'straw-like' textures." },
          { icon: ShieldCheck, title: 'Arctic Algae', desc: "Antioxidants that protect against environmental stressors and fading." },
          { icon: Wind, title: 'Acidic pH 4.5', desc: "Balanced to seal the cuticle, ensuring maximum shine and longevity." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="bg-white rounded-3xl p-8 border border-[#d9e8c4] hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-surface-dim/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <item.icon className="text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ProtectionCore = () => (
  <section className="bg-surface-container-low py-24">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-primary-container">Innovation</span>
      <h2 className="text-4xl font-bold mt-2 mb-16">Advanced Protection Core</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
        {[
          { icon: CloudRain, title: 'Anti-Frizz', desc: 'Neutralizes static for 48h sleekness.' },
          { icon: Sun, title: 'UV Protection', desc: 'Prevents oxygen-induced color washing.' },
          { icon: Wrench, title: 'Deep Repair', desc: 'Reconnects broken molecular bonds.' },
          { icon: Droplets, title: 'Intensive Hydration', desc: 'Time-released suppleness all day.' }
        ].map((feat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#d9e8c4]">
              <feat.icon size={32} className="text-primary-container" />
            </div>
            <h4 className="font-bold text-lg mb-2">{feat.title}</h4>
            <p className="text-sm text-on-surface-variant leading-tight max-w-[150px]">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Ritual = () => (
  <section id="usage" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div className="relative group">
        <div className="organic-mask overflow-hidden rounded-3xl shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" 
            alt="Usage" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
        </div>
        <div className="absolute inset-0 bg-primary/10 transition-opacity group-hover:opacity-0" />
      </div>
      <div>
        <h2 className="text-4xl font-bold mb-10 leading-tight">Simple Ritual. <br/> Professional Results.</h2>
        <div className="space-y-10">
          {[
            { step: 1, title: 'Apply to Wet Hair', desc: 'Massage a small amount into the scalp, working into a creamy lather to activate bio-proteins.' },
            { step: 2, title: 'Let Science Work', desc: 'Leave for 2-3 minutes. This allows ceramides to penetrate the porous chemical gaps.' },
            { step: 3, title: 'Rinse Gently', desc: 'Rinse with cool water to seal the cuticle and lock in the active botanical compounds.' }
          ].map((item) => (
            <div key={item.step} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-container text-white flex items-center justify-center font-black text-xl shadow-md">
                {item.step}
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="reviews" className="bg-surface-container-low/50 py-24">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-bold mb-16">Trusted by Professionals</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { 
            name: 'Elena Rodriguez', 
            role: 'Verified Buyer', 
            quote: "After bleaching my hair for 10 years, I thought it was beyond repair. One month with Botanical Lab and my hair feels like silk again.",
            img: "https://i.pravatar.cc/150?u=elena"
          },
          { 
            name: 'Marcus Thorne', 
            role: 'Senior Hairstylist', 
            quote: "As a stylist, I've used every 'repair' shampoo. This formula is different—it doesn't just coat the hair; it actually changes the texture.",
            img: "https://i.pravatar.cc/150?u=marcus"
          },
          { 
            name: 'Sophia Chen', 
            role: 'Verified Buyer', 
            quote: "The reduction in frizz is miraculous. I live in a high-humidity area and my hair stays perfect all day. Highly recommend!",
            img: "https://i.pravatar.cc/150?u=sophia"
          }
        ].map((t, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="glass-card p-8 rounded-3xl text-left shadow-sm border border-[#d9e8c4]"
          >
            <div className="flex text-primary-container mb-6">
              {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
            </div>
            <p className="italic text-on-surface-variant mb-8 leading-relaxed">"{t.quote}"</p>
            <div className="flex items-center gap-4">
              <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-primary-container/20" />
              <div>
                <span className="block font-bold text-sm text-on-surface">{t.name}</span>
                <span className="text-xs text-primary font-semibold uppercase tracking-tighter">{t.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Shop = () => (
  <section id="shop" className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-primary shadow-2xl rounded-[40px] overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        <div className="md:w-1/2 relative">
          <img 
            src="https://images.unsplash.com/photo-1620916566398-39f1143af7be?auto=format&fit=crop&q=80&w=800" 
            alt="Botanical Lab Shampoo Set" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
        </div>
        <div className="md:w-1/2 p-14 text-white flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 italic tracking-tight">Experience the Transformation</h2>
          <p className="mb-10 text-lg opacity-80 leading-relaxed font-medium">
            Start your journey to healthier, more resilient hair today. Choose your restoration plan below.
          </p>
          <div className="space-y-4 mb-10">
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex justify-between items-center bg-white/10 p-5 rounded-2xl border border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
            >
              <span className="font-semibold text-lg">Single Bottle (250ml)</span>
              <div className="flex items-center gap-4">
                <span className="font-black text-xl">$28.00</span>
                <ShoppingCart size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex justify-between items-center bg-white/20 p-5 rounded-2xl border border-white/40 ring-2 ring-primary-container/40 cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="font-semibold text-lg">Restoration Bundle</span>
                <span className="text-[10px] bg-primary-container text-white px-2 py-1 rounded-full font-black uppercase tracking-widest">Best Value</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-black text-xl">$72.00</span>
                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              </div>
            </motion.div>
          </div>
          <button className="w-full bg-white text-primary py-5 rounded-2xl font-black text-xl hover:bg-surface transition-all shadow-xl shadow-black/10">
            Complete Your Order
          </button>
          <p className="text-center text-xs mt-8 opacity-60 font-semibold tracking-wide">
            Free Shipping on orders over $50. 30-Day Money Back Guarantee.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="w-full py-16 px-6 md:px-12 bg-surface-dim/20 border-t border-[#d9e8c4]">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-2xl font-black tracking-tighter text-primary">Botanical Lab</div>
        <div className="flex flex-wrap justify-center gap-10">
          {['Sustainability', 'Privacy Policy', 'Terms of Service', 'Contact'].map(link => (
            <a 
              key={link}
              href="#" 
              className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-all duration-300"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 text-center md:text-right">
          © 2024 Botanical Lab. <br/> Clinical Purity, Botanical Wellness.
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <Hero />
      <Badges />
      <Ingredients />
      <ProtectionCore />
      <Ritual />
      <Testimonials />
      <Shop />
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block">Sustainability</span>
            <h2 className="text-4xl font-bold mb-6">Conscious Luxury Packaging</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
              Our signature amber glass bottles aren't just for aesthetics. They protect our active botanical compounds from UV radiation while remaining 100% infinitely recyclable.
            </p>
            <div className="flex items-center gap-4 text-primary font-bold">
              <Leaf size={24} />
              <span>Reduced Plastic Impact by 85%</span>
            </div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1620917670397-dc711fc130df?auto=format&fit=crop&q=80&w=800"
              alt="Sustainable Shampoo Packaging"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
