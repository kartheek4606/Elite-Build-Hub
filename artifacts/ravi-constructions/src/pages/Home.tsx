import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Paintbrush, 
  Wrench, 
  MapPin, 
  Hammer, 
  Building2,
  Phone, 
  Mail, 
  ArrowRight,
  Star,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import heroBgPath from '@assets/generated_images/hero-bg.jpg';
import textureBgPath from '@assets/generated_images/texture-bg.jpg';
import triveniLogoPath from '@assets/triveni_logo.png';
import residentialImg from '@assets/residential-building.jpeg';
import farmhouse1 from '@assets/farmhouse-1.jpeg';
import farmhouse2 from '@assets/farmhouse-2.jpeg';
import farmhouse3 from '@assets/farmhouse-3.jpeg';
import farmhouse4 from '@assets/farmhouse-4.jpeg';
import farmhouse5 from '@assets/farmhouse-5.jpeg';
import farmhouse6 from '@assets/farmhouse-6.jpeg';
import schoolImg from '@assets/school-challenger.jpeg';

const WHATSAPP_NUMBER = "917842216361";
const COMPANY_NAME = "Triveni Constructions";
const COMPANY_EMAIL = "ravicontractor89@gmail.com";
const COMPANY_ADDRESS = "Moinabad, Rangareddy District, Hyderabad – 501504, Telangana, India";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const openWhatsApp = (text: string) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
};

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-primary">
      <div className="texture-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-40 glass-panel border-b border-border transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div className="h-12 w-12 rounded-md overflow-hidden bg-white flex items-center justify-center shrink-0">
              <img src={triveniLogoPath} alt="Triveni Constructions Logo" className="h-11 w-11 object-contain" />
            </div>
            <span className="font-serif font-bold tracking-widest uppercase leading-tight text-foreground">
              <span className="text-primary text-lg block">Triveni</span>
              <span className="text-xs tracking-[0.25em] text-muted-foreground">Constructions</span>
            </span>
          </div>
          
          <button 
            className="text-foreground p-2 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Full-screen Nav Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-background/97 backdrop-blur-lg flex flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-5 text-center">
            <button onClick={() => scrollTo('services')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Services</button>
            <button onClick={() => scrollTo('why-us')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Why Us</button>
            <button onClick={() => scrollTo('reviews')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Reviews</button>
            <button onClick={() => scrollTo('projects-residential')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Residential</button>
            <button onClick={() => scrollTo('projects-farmhouse')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Farmhouse</button>
            <button onClick={() => scrollTo('projects-school')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">School</button>
            <button onClick={() => scrollTo('contact')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Contact</button>
            <button onClick={() => scrollTo('location')} className="text-2xl font-serif hover:text-primary transition-colors tracking-wide">Our Location</button>
          </div>
          <button
            onClick={() => scrollTo('quote')}
            className="mt-4 bg-primary text-primary-foreground px-10 py-4 text-lg font-serif hover:bg-primary/90 transition-all uppercase tracking-widest"
          >
            Get Quote
          </button>
        </div>
      )}

      {/* 1. Hero Section */}
      <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBgPath} 
            alt="Luxury modern mansion under construction at twilight" 
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">Moinabad, Hyderabad</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold font-serif leading-[1.1] mb-6">
              Building <span className="text-gold-gradient">Dreams</span> <br/>
              Into Reality.
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
              We design and construct luxury homes, commercial spaces, and premium farmhouses for clients who demand nothing but absolute excellence.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={() => scrollTo('quote')}
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-wider overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative flex items-center justify-center gap-2">
                  Request a Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button 
                onClick={() => openWhatsApp("Hi Triveni Constructions, I'd like to discuss a project.")}
                className="px-8 py-4 border-2 border-primary text-foreground font-semibold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-primary" /> WhatsApp Us
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Services Section */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20 text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Our <span className="text-primary">Expertise</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              From conception to completion, we deliver uncompromising quality across all our specialized construction domains.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Home, title: "Residential Homes", desc: "Bespoke luxury villas and modern homes built with precision engineering and high-end materials." },
              { icon: Building2, title: "Commercial Buildings", desc: "Striking commercial spaces designed for functionality, durability, and a powerful business presence." },
              { icon: Paintbrush, title: "Interior Design", desc: "Curated interior spaces that blend aesthetic brilliance with comfort and everyday usability." },
              { icon: Wrench, title: "Renovations & Remodeling", desc: "Transformative upgrades for existing structures, breathing new life into outdated architectures." },
              { icon: MapPin, title: "Farmhouses", desc: "Sprawling, luxurious countryside retreats crafted for relaxation and sophisticated living." },
              { icon: Hammer, title: "Turnkey Construction", desc: "End-to-end project execution where we handle everything—from blueprints to the final handover." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                variants={fadeUp}
                className="group relative p-8 bg-card border border-card-border hover:border-primary/50 transition-colors duration-500"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
                <service.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                <h3 className="text-2xl font-serif font-semibold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section id="why-us" className="py-32 bg-card/60 relative overflow-hidden border-y border-border">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${textureBgPath})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                The Foundation of <br/><span className="text-primary">Our Legacy</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-md">
                We don't just build structures; we build trust. Every project is a testament to our unwavering commitment to craftsmanship and structural integrity.
              </motion.p>
              <motion.ul variants={staggerContainer} className="space-y-4">
                {[
                  "Premium Quality Materials",
                  "Transparent Pricing & Process",
                  "Architectural Excellence",
                  "Dedicated Project Managers"
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeUp} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                    <span className="text-lg font-medium">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: "15+", label: "Years Experience" },
                { number: "500+", label: "Projects Completed" },
                { number: "100%", label: "Licensed & Insured" },
                { number: "On-Time", label: "Project Delivery" }
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeUp}
                  className="glass-panel p-8 text-center flex flex-col items-center justify-center gap-2 hover:-translate-y-2 transition-transform duration-500"
                >
                  <span className="text-4xl md:text-5xl font-serif font-bold text-primary">{stat.number}</span>
                  <span className="text-sm uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Client Reviews */}
      <section id="reviews" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Client <span className="text-primary">Testimonials</span>
            </motion.h2>
          </motion.div>

          <div className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory scrollbar-hide">
            {[
              { name: "Rajesh Reddy", text: "Triveni Constructions delivered our farmhouse in Moinabad perfectly on schedule. The attention to detail in the stonework and interior finishes is unmatched. Highly recommended." },
              { name: "Priya Sharma", text: "We hired them for a turnkey commercial project. They handled everything from approvals to final handover with extreme professionalism. A premium experience throughout." },
              { name: "Mohammed Irfan", text: "The quality of materials used and the structural integrity is exactly what we paid for. No compromises. They are truly the best luxury builders in Hyderabad." },
              { name: "Sunita Naidu", text: "Remodeling our 20-year-old home felt daunting until we met their team. They preserved the original charm while giving it a spectacular modern luxury feel." },
              { name: "Venkatesh Rao", text: "From the first meeting, we knew we were in good hands. Transparent pricing, regular updates, and a breathtaking final result. Our dream home is now a reality." }
            ].map((review, i) => (
              <div 
                key={i}
                className="min-w-[320px] md:min-w-[400px] snap-center bg-card border border-card-border p-8 shrink-0 hover:border-primary/30 transition-colors"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-primary text-primary" />)}
                </div>
                <p className="text-muted-foreground text-lg italic mb-8 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-border pt-6">
                  <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center font-serif font-bold text-xl text-primary">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{review.name}</h4>
                    <span className="text-sm text-muted-foreground">Hyderabad Client</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Residential Building Section */}
      <section id="projects-residential" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-12">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-10 bg-primary" />
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">Our Work</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold mb-3">
              Residential <span className="text-primary">Building</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm tracking-wide">Moinabad, Hyderabad</span>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="relative overflow-hidden rounded-sm group">
              <img
                src={residentialImg}
                alt="Residential building — Moinabad, Hyderabad"
                className="w-full max-h-[620px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 flex items-start justify-between gap-4">
              <p className="text-muted-foreground max-w-xl leading-relaxed">
                A premium 3-storey residential home featuring signature terracotta jali façade, glass balcony railings, and bespoke wooden gate — crafted for modern luxury living.
              </p>
              <span className="shrink-0 text-xs tracking-[0.2em] uppercase text-primary border border-primary/30 px-3 py-1.5">Completed</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Farmhouse Section */}
      <section id="projects-farmhouse" className="py-24 bg-card/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-12">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-10 bg-primary" />
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">Our Work</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold mb-3">
              Luxury <span className="text-primary">Farmhouse</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm tracking-wide">Tolkatta, Hyderabad</span>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            {/* Large feature + side stack */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div className="md:col-span-2 overflow-hidden rounded-sm group relative">
                <img src={farmhouse3} alt="Farmhouse pool area" className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-sm group flex-1 relative">
                  <img src={farmhouse4} alt="Farmhouse glass pavilion" className="w-full h-full min-h-[200px] object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="overflow-hidden rounded-sm group flex-1 relative">
                  <img src={farmhouse5} alt="Farmhouse entrance exterior" className="w-full h-full min-h-[200px] object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </div>
            </div>
            {/* Bottom row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="overflow-hidden rounded-sm group">
                <img src={farmhouse1} alt="Farmhouse gate" className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="overflow-hidden rounded-sm group">
                <img src={farmhouse2} alt="Farmhouse exterior wall" className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="overflow-hidden rounded-sm group">
                <img src={farmhouse6} alt="Farmhouse pool landscape" className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
            <div className="mt-6 flex items-start justify-between gap-4">
              <p className="text-muted-foreground max-w-xl leading-relaxed">
                A sprawling luxury farmhouse retreat complete with a resort-style pool, lush tropical landscaping, terracotta jali walls, and a glass greenhouse pavilion — redefining open-air luxury.
              </p>
              <span className="shrink-0 text-xs tracking-[0.2em] uppercase text-primary border border-primary/30 px-3 py-1.5">Completed</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. School Section */}
      <section id="projects-school" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-12">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-10 bg-primary" />
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">Our Work</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold mb-1">
              Dr. Amina Karim <span className="text-primary">Educational Complex</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-sm mb-3">Challenger Group of Institutions — International School · Junior College · Degree College</motion.p>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm tracking-wide">Moinabad, Hyderabad</span>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="relative overflow-hidden rounded-sm group">
              <img
                src={schoolImg}
                alt="Dr. Amina Karim Educational Complex — Moinabad, Hyderabad"
                className="w-full max-h-[620px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-6 flex items-start justify-between gap-4">
              <p className="text-muted-foreground max-w-xl leading-relaxed">
                A landmark multi-storey educational campus built for the Challenger Group of Institutions, housing an international school, junior college, and degree college under one roof.
              </p>
              <span className="shrink-0 text-xs tracking-[0.2em] uppercase text-primary border border-primary/30 px-3 py-1.5">Completed</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Free Site Visit Banner */}
      <section className="py-16 bg-primary border-t border-primary">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
              <span className="text-primary-foreground font-semibold tracking-widest uppercase text-sm">100% Free · No Obligation</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-2">
              Book a Free Site Visit — On Us
            </motion.h2>
            <motion.p variants={fadeUp} className="text-primary-foreground/80 max-w-xl">
              Our expert team will visit your plot, assess requirements, and share a detailed plan — completely free, zero commitment.
            </motion.p>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => openWhatsApp("Hi Triveni Constructions, I'd like to book a FREE site visit. Please let me know the available slots.")}
            className="shrink-0 bg-primary-foreground text-primary font-bold uppercase tracking-widest px-10 py-4 hover:bg-primary-foreground/90 transition-all text-sm whitespace-nowrap"
          >
            Book Free Site Visit →
          </motion.button>
        </div>
      </section>

      {/* 8. & 9. Forms Section */}
      <section id="contact" className="py-32 bg-card/60 border-t border-border relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Ask Us Anything */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <div>
                <motion.h2 variants={fadeUp} className="text-4xl font-serif font-bold mb-4">Have <span className="text-primary">Questions?</span></motion.h2>
                <motion.p variants={fadeUp} className="text-muted-foreground">Drop us a message and we'll get back to you on WhatsApp instantly.</motion.p>
              </div>
              
              <AskForm />
              
              <motion.div variants={fadeUp} className="pt-12 border-t border-border space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">Call / WhatsApp</p>
                    <p className="font-serif text-xl">+91 7842216361</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">Email Us</p>
                    <p className="font-serif text-xl">{COMPANY_EMAIL}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">Headquarters</p>
                    <p className="font-serif text-lg leading-tight max-w-[250px]">{COMPANY_ADDRESS}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Request a Quote Form */}
            <motion.div 
              id="quote"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="glass-panel p-8 md:p-12 relative"
            >
              <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-primary/50 m-2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-primary/50 m-2" />
              
              <motion.h3 variants={fadeUp} className="text-3xl font-serif font-bold mb-8">Request a <span className="text-primary">Quote</span></motion.h3>
              <QuoteForm />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Office Location */}
      <section id="location" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-12">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-10 bg-primary" />
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">Find Us</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold">
              Our <span className="text-primary">Office Location</span>
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Address details */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-8">
              <motion.div variants={fadeUp} className="flex items-start gap-5">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Address</p>
                  <p className="font-serif text-xl leading-snug">Moinabad, Rangareddy District</p>
                  <p className="font-serif text-xl leading-snug">Hyderabad – 501504</p>
                  <p className="text-muted-foreground text-sm mt-1">Telangana, India</p>
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="flex items-start gap-5">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Call / WhatsApp</p>
                  <p className="font-serif text-xl">+91 7842216361</p>
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="flex items-start gap-5">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                  <p className="font-serif text-xl">{COMPANY_EMAIL}</p>
                </div>
              </motion.div>
              <motion.a
                variants={fadeUp}
                href="https://maps.app.goo.gl/32dwMFv6PQKw5VLy5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-semibold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
              >
                <MapPin className="w-4 h-4" /> Get Directions
              </motion.a>
            </motion.div>

            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-sm overflow-hidden border border-border shadow-sm"
            >
              <iframe
                src="https://maps.google.com/maps?q=Moinabad,+Rangareddy+District,+Hyderabad,+Telangana+501504&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Triveni Constructions Office Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-12 w-12 rounded-md overflow-hidden bg-white flex items-center justify-center shrink-0">
                <img src={triveniLogoPath} alt="Triveni Constructions Logo" className="h-11 w-11 object-contain" />
              </div>
              <span className="font-serif font-bold tracking-widest uppercase leading-tight">
                <span className="text-primary text-lg block">Triveni</span>
                <span className="text-xs tracking-[0.25em] text-muted-foreground">Constructions</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm">
              Premium construction and architectural services in {COMPANY_ADDRESS}.
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-2 text-sm text-muted-foreground">
            <button onClick={() => openWhatsApp("Hello Triveni Constructions")} className="hover:text-primary transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" /> +91 7842216361
            </button>
            <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-primary transition-colors flex items-center gap-2">
              <Mail className="w-4 h-4" /> {COMPANY_EMAIL}
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// Sub-components for forms to manage their own state
function AskForm() {
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if(!name || !question) return;
    const text = `Name: ${name}\nQuestion: ${question}`;
    openWhatsApp(text);
  };

  return (
    <motion.form variants={fadeUp} onSubmit={handleAsk} className="space-y-4 max-w-md">
      <div>
        <input 
          type="text" 
          placeholder="Your Name" 
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-card border border-border p-4 focus:border-primary outline-none transition-colors text-foreground placeholder:text-muted-foreground"
        />
      </div>
      <div>
        <textarea 
          placeholder="Your Question / Doubt" 
          required
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full bg-card border border-border p-4 focus:border-primary outline-none transition-colors resize-none text-foreground placeholder:text-muted-foreground"
        />
      </div>
      <button 
        type="submit"
        className="px-8 py-4 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors w-full uppercase tracking-wider flex items-center justify-center gap-2"
      >
        Send on WhatsApp <ArrowRight className="w-5 h-5" />
      </button>
    </motion.form>
  );
}

function QuoteForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");

  const handleQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if(!name || !phone || !service) return;
    const text = `QUOTE REQUEST\nName: ${name}\nPhone: ${phone}\nService: ${service}\nProject Details: ${details}`;
    openWhatsApp(text);
  };

  return (
    <motion.form variants={staggerContainer} onSubmit={handleQuote} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div variants={fadeUp}>
          <label className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">Full Name</label>
          <input 
            type="text" 
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-background border border-border p-4 focus:border-primary outline-none transition-colors text-foreground"
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <label className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">Phone Number</label>
          <input 
            type="tel" 
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-background border border-border p-4 focus:border-primary outline-none transition-colors text-foreground"
          />
        </motion.div>
      </div>
      
      <motion.div variants={fadeUp}>
        <label className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">Service Required</label>
        <div className="relative">
          <select 
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full bg-background border border-border p-4 focus:border-primary outline-none transition-colors text-foreground appearance-none cursor-pointer"
          >
            <option value="" disabled>Select a service...</option>
            <option value="Residential Homes">Residential Homes</option>
            <option value="Commercial Buildings">Commercial Buildings</option>
            <option value="Interior Design">Interior Design</option>
            <option value="Renovations & Remodeling">Renovations & Remodeling</option>
            <option value="Farmhouses">Farmhouses</option>
            <option value="Turnkey Construction">Turnkey Construction</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
            ▼
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <label className="block text-sm font-medium text-muted-foreground mb-2 uppercase tracking-widest">Project Details</label>
        <textarea 
          required
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full bg-background border border-border p-4 focus:border-primary outline-none transition-colors resize-none text-foreground placeholder:text-muted-foreground"
          placeholder="Briefly describe your requirements, timeline, or plot size..."
        />
      </motion.div>

      <motion.button 
        variants={fadeUp}
        type="submit"
        className="w-full py-5 bg-primary text-primary-foreground font-bold uppercase tracking-[0.2em] hover:bg-primary/90 transition-colors flex items-center justify-center gap-3"
      >
        Send Quote Request <Phone className="w-5 h-5" />
      </motion.button>
    </motion.form>
  );
}
