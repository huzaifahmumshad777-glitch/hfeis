/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Users, 
  Sparkles, 
  Trophy, 
  Star, 
  Phone, 
  MapPin, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Review {
  id: number;
  text: string;
  author: string;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

// --- Data ---
const REVIEWS: Review[] = [
  { id: 1, text: "Best place to workout with trained trainers and quality equipment.", author: "Devender Rao" },
  { id: 2, text: "Amazing environment and professional coaching.", author: "Nani Yadav" },
  { id: 3, text: "Top-notch equipment and great atmosphere.", author: "Akshaj Iruvanti" },
  { id: 4, text: "Very motivating trainers and clean gym.", author: "Rahul" },
  { id: 5, text: "Helped me achieve my fitness goals.", author: "Srikanth" },
  { id: 6, text: "Best gym in the area with modern equipment.", author: "Kiran" },
  { id: 7, text: "Friendly staff and great support.", author: "Suresh" },
  { id: 8, text: "Worth every rupee. Highly recommended.", author: "Imran" },
  { id: 9, text: "Perfect place for weight loss and strength.", author: "Arjun" },
  { id: 10, text: "Clean, spacious, and motivating vibe.", author: "Vamsi" },
];

const GALLERY_IMAGES = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHaIdTcw9Yd3DVWfYyqt67wNwD5KEBSj0C9LplMdbE4ZZzVBWf5DWKT08d308PHEk_oe0SfXzkCsrMYghDRHiZ9L92GJCvOAjNwdKcTeUtzwjnlH3Xdo8QUo7cbssAagmICqNbP",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFkgfnQGpfnFEkf2Ew_BaUPX6Rb4thI_dNrDxxSZSMLKyRP63JLIELc41p_Ou9An5YFUAiPVXmODw3K32OmMyr3xIfQ5iRA8Q-dmqbmI0DSY7syrvQlZlHrRhgPzdj9YAvtzNbj",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFkgfnQGpfnFEkf2Ew_BaUPX6Rb4thI_dNrDxxSZSMLKyRP63JLIELc41p_Ou9An5YFUAiPVXmODw3K32OmMyr3xIfQ5iRA8Q-dmqbmI0DSY7syrvQlZlHrRhgPzdj9YAvtzNbj",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHwg6NkU00KWG0EIwIvjt_rDpzxKzu-7ngo5GxDd-BPned7bElH35kyFM55W6J37pUL29aRJK-kgLcOeJjJRwd6stc54orQq-K40akedc3a9JzkHRvE0MaQ_QqhTQb9exSNlFG1",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFA7fu7Alu3ROb0o88A1cJPUDz3vl8njVnLogCrnsWE22zR9uVWBNj-uD3HLfifo4hoXpBBzyozEkENbNhbuEOhYDTxm4DM4Ci0fPzQxoBi-E1bXqdDTbUe7A-vzOOX5VvVwFeF1Q"
];

const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Basic Plan",
    price: "₹1,499",
    period: "per month",
    features: [
      "Access to all basic gym equipment",
      "Locker room facility",
      "General fitness assessment",
      "Valid for 6 AM - 10 PM"
    ]
  },
  {
    name: "Personal Training",
    price: "₹4,999",
    period: "per month",
    recommended: true,
    features: [
      "Everything in Basic Plan",
      "Personalized workout regime",
      "Customized diet planning",
      "1-on-1 coaching sessions",
      "Weekly progress tracking"
    ]
  },
  {
    name: "Premium Plan",
    price: "₹7,999",
    period: "for 3 months",
    features: [
      "Everything in Basic Plan",
      "Free personal training (2 calls/mo)",
      "Advance supplement consultation",
      "Bring a friend (2 days/week)",
      "Priority customer support"
    ]
  },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,46,147,0.5)] group-hover:scale-110 transition-transform">
            <Dumbbell size={24} />
          </div>
          <span className="font-display font-black text-2xl tracking-tighter uppercase italic">
            Velocity <span className="text-brand">Fitness</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white/70 hover:text-brand font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#pricing" 
            className="bg-brand text-white px-6 py-2 rounded-full font-bold hover:shadow-[0_0_20px_rgba(255,46,147,0.4)] hover:-translate-y-0.5 transition-all"
          >
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg/95 border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-bold text-white hover:text-brand transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#pricing"
                onClick={() => setIsOpen(false)}
                className="bg-brand text-white text-center py-4 rounded-xl font-bold"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="text-center mb-16 px-6">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-display font-black uppercase italic mb-4 tracking-tight"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-white/60 max-w-2xl mx-auto text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1.5 bg-brand mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(255,46,147,0.5)]"></div>
  </div>
);

export default function App() {
  const phone = "083096 87010";
  const address = "Srinagar Colony, Hyderabad";

  return (
    <div className="font-sans overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={GALLERY_IMAGES[0]} 
            alt="Gym Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-bg to-transparent opacity-80"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 text-brand font-bold tracking-widest uppercase mb-4">
              <span className="w-12 h-[2px] bg-brand"></span>
              Welcome to Velocity
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase italic leading-[1] mb-6 tracking-tighter">
              Transform <br />
              <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '1px white' }}>Your Body</span> <br />
              <span className="text-brand">Build Power</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-xl font-light">
              Train with expert coaches and world-class equipment in the heart of Srinagar Colony.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#pricing" 
                className="bg-brand text-white px-10 py-5 rounded-full font-black uppercase text-center hover:shadow-[0_0_30px_rgba(255,46,147,0.5)] hover:scale-105 transition-all"
              >
                Join the cult
              </a>
              <a 
                href={`tel:${phone}`} 
                className="border-2 border-white/20 hover:border-brand/50 text-white px-10 py-5 rounded-full font-black uppercase text-center backdrop-blur-sm transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} className="text-brand" />
                Call Now
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map(i => <Star key={i} size={20} fill="#ff2e93" className="text-brand" />)}
                <Star size={20} fill="#ff2e93" className="text-brand" />
                <span className="ml-2 font-bold text-xl text-white">4.5</span>
              </div>
              <div className="h-8 w-[1px] bg-white/20"></div>
              <p className="text-white/60 font-medium tracking-wide font-display uppercase italic">108+ Reviews</p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-brand rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-bg relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Experience the ultimate fitness destination with results-driven environments.">
            Why Choose <span className="text-brand">Velocity?</span>
          </SectionHeading>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden group"
            >
              <img 
                src={GALLERY_IMAGES[1]} 
                alt="Gym Interior" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-8 left-8 bg-brand p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-black font-display leading-tight italic">
                  10+<br /><span className="text-lg font-bold uppercase opacity-80 tracking-tighter">Years of<br />Excellence</span>
                </p>
              </div>
            </motion.div>

            <div className="space-y-8">
              <p className="text-2xl font-light text-white/80 leading-relaxed italic">
                One of the best gyms in <span className="text-brand font-medium">Srinagar Colony</span> with top-notch equipment, expert trainers, and a motivating environment.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Users, title: "Expert Trainers", desc: "Certified professionals to guide your every move." },
                  { icon: Dumbbell, title: "Modern Gear", desc: "Latest high-end equipment for all muscle groups." },
                  { icon: Sparkles, title: "Ultra Clean", desc: "Superior hygiene standards maintained daily." },
                  { icon: Trophy, title: "Real Results", desc: "Proven track record of body transformations." },
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-brand/40 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand mb-4 group-hover:scale-110 transition-transform">
                      <item.icon size={24} />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-2 italic uppercase">{item.title}</h3>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Take a look at our world-class training floor and facilities.">
            Elite <span className="text-brand">Training Ground</span>
          </SectionHeading>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 p-2">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="mb-6 relative group overflow-hidden rounded-2xl"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${i}`} 
                  className="w-full rounded-2xl hover:scale-110 transition-transform duration-700 cursor-pointer shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 pointer-events-none">
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-lg">
                    <Sparkles className="text-white" size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section (Infinite Scroll) */}
      <section id="reviews" className="py-24 bg-bg overflow-hidden relative">
        <SectionHeading subtitle="What our elite community has to say about their journey.">
          Warriors' <span className="text-brand">Words</span>
        </SectionHeading>

        {/* Scroller Container */}
        <div className="flex w-fit animate-infinite-scroll">
          <div className="flex gap-6 pr-6">
            {REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          {/* Duplicate for infinite effect */}
          <div className="flex gap-6 pr-6">
            {REVIEWS.map((review) => (
              <ReviewCard key={`dup-${review.id}`} review={review} />
            ))}
          </div>
        </div>

        {/* Fade Edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none"></div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-black relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-brand/5 blur-[120px] rounded-full -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeading subtitle="Flexible membership options tailored to your commitment levels.">
            Invest in <span className="text-brand">Yourself</span>
          </SectionHeading>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-[2.5rem] border transition-all duration-500 flex flex-col ${
                  plan.recommended 
                  ? 'bg-gradient-to-b from-brand/20 to-brand/5 border-brand shadow-[0_0_40px_rgba(255,46,147,0.15)] ring-2 ring-brand/50 scale-105 z-10' 
                  : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {plan.recommended && (
                  <div className="bg-brand text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full w-fit mb-6 shadow-lg">
                    Most Chosen
                  </div>
                )}
                <h3 className="text-2xl font-display font-black uppercase italic mb-2 tracking-tighter">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black font-display italic">{plan.price}</span>
                  <span className="text-white/50 text-lg">{plan.period}</span>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map(feature => (
                    <div key={feature} className="flex items-start gap-4">
                      <CheckCircle2 className="text-brand flex-shrink-0 mt-1" size={20} />
                      <span className="text-white/80 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-5 rounded-2xl text-lg font-black uppercase italic tracking-wider transition-all ${
                  plan.recommended
                  ? 'bg-brand text-white hover:shadow-[0_0_30px_rgba(255,46,147,0.4)]'
                  : 'bg-white/10 text-white hover:bg-white/20'
                }`}>
                  Select Plan <ChevronRight className="inline-block ml-2" size={20} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Ready to start? Visit us or drop a message via WhatsApp.">
            Get <span className="text-brand">In Touch</span>
          </SectionHeading>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 space-y-8">
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h3 className="text-2xl font-display font-bold uppercase italic mb-6">Contact Info</h3>
                <div className="space-y-6">
                  <a href={`tel:${phone}`} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-all">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm uppercase font-bold tracking-widest">Phone</p>
                      <p className="text-xl font-display font-bold tracking-tight italic">{phone}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm uppercase font-bold tracking-widest">Address</p>
                      <p className="text-xl font-display font-bold tracking-tight italic leading-snug">{address}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex gap-4">
                  <a 
                    href={`https://wa.me/${phone.replace(/\s+/g, '')}?text=Hi! I want to join Velocity Fitness`}
                    target="_blank"
                    className="flex-1 bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all"
                  >
                    <MessageCircle size={24} />
                    WhatsApp
                  </a>
                  <a 
                    href={`tel:${phone}`}
                    className="flex-1 bg-brand text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(255,46,147,0.3)] transition-all"
                  >
                    <Phone size={24} />
                    Call
                  </a>
                </div>
              </div>

              <div className="p-8 bg-brand/10 border border-brand/20 rounded-3xl">
                <h4 className="font-display font-black uppercase mb-2 text-brand italic">Operation Hours</h4>
                <div className="flex justify-between text-white/70">
                  <span>Mon - Sat</span>
                  <span className="font-bold text-white">6:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between text-white/70 mt-2">
                  <span>Sunday</span>
                  <span className="font-bold text-white">Closed</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 h-full min-h-[400px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15228.6180373432!2d78.43577749002227!3d17.43265780362369!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb910f545f492b%3A0xc4af9e4e6b5a37f5!2sSrinagar%20Colony%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1714151234567!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center text-white">
                  <Dumbbell size={24} />
                </div>
                <span className="font-display font-black text-2xl tracking-tighter uppercase italic">
                  Velocity <span className="text-brand">Fitness</span>
                </span>
              </a>
              <p className="text-white/40 max-w-xs leading-relaxed">
                Empowering individuals in Hyderabad to reach their peak physical potential through science-backed training and a world-class environment.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/60 hover:text-brand hover:bg-brand/10 transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase mb-8 italic tracking-widest text-brand">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                {['Home', 'About Us', 'Classes', 'Pricing', 'Testimonials'].map(link => (
                  <li key={link}><a href="#" className="hover:text-brand transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase mb-8 italic tracking-widest text-brand">Programs</h4>
              <ul className="space-y-4 text-white/60">
                {['Weight Loss', 'Body Building', 'Yoga & Flex', 'Power Lifting', 'Cardio Burn'].map(link => (
                  <li key={link}><a href="#" className="hover:text-brand transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase mb-8 italic tracking-widest text-brand">Location</h4>
              <p className="text-white/60 leading-relaxed max-w-[200px]">
                Opp. Municipal Park,<br /> {address}, <br />Hyderabad - 500073
              </p>
              <p className="mt-4 text-white/80 font-bold">{phone}</p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6">
            <p className="text-white/30 text-sm tracking-wide uppercase font-medium">
              &copy; {new Date().getFullYear()} Velocity Fitness Studio. All rights reserved.
            </p>
            <div className="flex gap-8 text-xs font-bold text-white/40 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        href={`https://wa.me/${phone.replace(/\s+/g, '')}?text=Hi! I want to join Velocity Fitness`}
        target="_blank"
        className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center md:hidden"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => {
  return (
    <div className="w-[350px] md:w-[450px] flex-shrink-0 p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand transition-all duration-300 group flex flex-col justify-between shadow-xl">
      <div>
        <div className="flex items-center gap-1 mb-6">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="#ff2e93" className="text-brand" />)}
        </div>
        <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed italic mb-8">
          "{review.text}"
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-brand font-black italic">
          {review.author.charAt(0)}
        </div>
        <div>
          <h4 className="font-display font-bold uppercase italic tracking-wider">{review.author}</h4>
          <p className="text-brand text-xs uppercase font-black tracking-widest">Verified Member</p>
        </div>
      </div>
    </div>
  );
}
