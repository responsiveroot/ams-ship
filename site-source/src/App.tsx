import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, FileText, Ship, Globe, Users, ChevronDown, CheckCircle2, Anchor, Plane, Package, FileCheck, Truck, Warehouse, ClipboardList, Box, ShoppingCart, Settings, Mail, Phone, MapPin, Facebook, Instagram, Award, X, ZoomIn } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useParams, Navigate } from 'react-router-dom';

// --- DATA ---
const slides = [
  {
    title: "Welcome to\nAMS EVERGREEN SHIPPING LLC\nMoving Together to Success.....",
    img: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=1920&auto=format&fit=crop"
  },
  {
    title: "Airport to Airport Viable\nService & Solution",
    img: "https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=1920&auto=format&fit=crop"
  },
  {
    title: "Diverse Range of\nWarehouse & Distribution",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1920&auto=format&fit=crop"
  }
];

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-ams-evergreen-shipping-dubai' },
  { name: 'Our Team', path: '/logistics-management-team-dubai' },
];

const homeServices = [
  {
    title: 'SEA FREIGHT',
    desc: 'AMS Evergreen Shipping works as a non-vessel owner, common carrier and provides services to importers and exporters worldwide. Moreover, we also support them in their complete logistic solutions. AMSES offers a single-source solution to the complexities of ocean freight.',
    img: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=1024&auto=format&fit=crop',
    link: '/sea-freight-services-dubai-global'
  },
  {
    title: 'AIR FREIGHT',
    desc: 'For customers on a tight schedule, our airport-to-airport service is a viable solution. We provide services based on your needs factoring in your schedule. Air freight shipments are handled in the most professional, reliable and expeditious means that give you a head start over other air freight companies.',
    img: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=1024&auto=format&fit=crop',
    link: '/air-freight-solutions-dubai-international'
  },
  {
    title: 'LAND FREIGHT',
    desc: 'AMS Evergreen Shipping is among the leading companies providing international and local transportation solutions. The Land Transport department has been providing regular full loads and services within the GCC and Levant countries.',
    img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1024&auto=format&fit=crop',
    link: '/land-freight-transportation-uae-gcc'
  },
  {
    title: 'OUR LOGISTICS SERVICES',
    desc: 'Our service commitment to our clients and partners is maintained through high standards of communication. Our goal is to constantly improve upon our complex process while maintaining the cost efficiency.',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1024&auto=format&fit=crop',
    link: '/customs-clearance-brokerage-dubai'
  },
  {
    title: 'WAREHOUSE & DISTRIBUTION',
    desc: 'Our Distribution Centers cater to a diverse range of strategic needs in warehousing, distribution and international hubs. Managing the transportation & the flow of your goods, components and information to optimize productivity, whatever your industry sector.',
    img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1024&auto=format&fit=crop',
    link: '/warehouse-distribution-fulfillment-dubai'
  },
  {
    title: 'LCL CONSOLIDATION',
    desc: 'LCL consolidation is the ideal solution for businesses that do not have enough cargo to fill an entire container. Instead of paying for the full cost of a container, our customers can share the cost with other businesses and individuals who also need to transport small shipments.',
    img: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1024&auto=format&fit=crop',
    link: '/lcl-consolidation-services-dubai'
  }
];

const footerLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-ams-evergreen-shipping-dubai' },
  { name: 'Sea Freight', path: '/sea-freight-services-dubai-global' },
  { name: 'Air Freight', path: '/air-freight-solutions-dubai-international' },
  { name: 'LCL Consolidation', path: '/lcl-consolidation-services-dubai' },
  { name: 'Custom Clearance', path: '/customs-clearance-brokerage-dubai' },
  { name: 'Land Freight', path: '/land-freight-transportation-uae-gcc' },
  { name: 'Warehouse & Distribution', path: '/warehouse-distribution-fulfillment-dubai' },
  { name: 'Our Team', path: '/logistics-management-team-dubai' },
  { name: 'Terms & Conditions', path: '/shipping-terms-conditions-dubai' },
  { name: 'Contact', path: '/contact-ams-shipping-dubai' }
];

const teamData = {
  corporate: [
    { name: 'Raja Chelani', role: 'Managing Director', email: 'raja@ams-ship.com' },
    { name: 'Shivam  Sharma', role: 'General Manager', email: 'shivam@ams-ship.com' },
    { name: 'Anoop Mani', role: 'Director - Commercial', email: 'anoop@ams-ship.com' },
    { name: 'Vinod Mani', role: 'Commercial Manager Sales', email: 'vinod@ams-ship.com' },
    { name: 'Heena Bangia', role: 'Business Development Manager', email: 'heena@ams-ship.com' },
    { name: 'Yogesh Makhijani', role: 'Business Development Manager', email: 'yogesh@ams-ship.com' },
    { name: 'Mohammed Sabir Sayyed', role: 'Manager Documentation', email: 'cs3@ams-ship.com' },
    { name: 'Karan Chowdhry', role: 'Sr. Sales Freight & Console', email: 'sales6@ams-ship.com' },
    { name: 'Reema Gavandi', role: 'Sales Executive', email: 'sales1@ams-ship.com' },
    { name: 'Mukth Bahadur', role: 'Sales & Customer Service', email: 'cs5@ams-ship.com' },
    { name: 'Sheela Sudhir', role: 'Sr. Customer Service Executive', email: 'support6@ams-ship.com' },
    { name: 'Jatin Parwani', role: 'Customer Service Executive', email: 'support@ams-ship.com' },
    { name: 'Keerthy Sunil', role: 'Customer Service and Pricing - LCL', email: 'support1@ams-ship.com' },
    { name: 'Gopu Sreekumar', role: 'Customer Service and Pricing - LCL', email: 'support2@ams-ship.com' },
    { name: 'Sarath Cholakkal Sasikumar', role: 'Customer Service and Pricing - LCL', email: 'support5@ams-ship.com' },
    { name: 'Angel K Johnson', role: 'Import Documentation - LCL', email: 'support3@ams-ship.com' },
    { name: 'Mohammed Arshad', role: 'Import Documentation - LCL', email: 'cs10@ams-ship.com' },
    { name: 'Mohamed Imam Gazzali. M', role: 'Senior Accountant', email: 'invoicing@ams-ship.com' },
    { name: 'Dania Elpa', role: 'Accounts Assistant', email: 'accounts@ams-ship.com' },
    { name: 'Rubiesan Trinidad', role: 'Accounts Assistant', email: 'accounts1@ams-ship.com' },
    { name: 'Bharat Ramchandani', role: 'Warehouse Manager', email: 'bharat@ams-ship.com' },
    { name: 'Anmol Bangia', role: 'Manager- Warehouse & Ops', email: 'warehouse@ams-ship.com' },
    { name: 'Vinod Joachim Dcunha', role: 'Sr. Warehouse Executive', email: 'operations@ams-ship.com' },
    { name: 'Muhammad Farooq', role: 'Warehouse Supervisor', email: '' },
    { name: 'Mohsin Ashfaq', role: 'Warehouse Supervisor', email: '' },
    { name: 'Ishaq Abdul Ghaffar', role: 'Warehouse Supervisor', email: '' },
    { name: 'Rajab Ali Sikandar', role: 'Warehouse Incharge', email: '' },
    { name: 'Mohammed Latif', role: 'PRO', email: '' },
    { name: 'Sayed Jamal Ahmad', role: 'PRO', email: '' },
  ],
  dubai: [
    { name: 'Jahnvi Chelani', role: 'Commercial Manager', email: 'jahnvi@ams-ship.com' },
    { name: 'Sunny Ramchandani', role: 'Customer Service Manager', email: 'cs1@ams-ship.com' },
    { name: 'Karan Parwani', role: 'Assistant Manager Customer Service', email: 'cs2@ams-ship.com' },
    { name: 'Sonia Javaid', role: 'Sr. Sales Executive', email: 'sales8@ams-ship.com' },
    { name: 'Yushika Chelani', role: 'Customer Service Executive', email: 'yushika@ams-ship.com' },
    { name: 'Jahabar Sathik', role: 'Documentation Executive', email: 'docs@ams-ship.com' },
    { name: 'Deepa Babu', role: 'Import Documentation - LCL', email: 'impdocs@ams-ship.com' },
    { name: 'Aswathy Krishnan', role: 'Import Documentation - LCL', email: 'support4@ams-ship.com' },
    { name: 'Syamkumar', role: 'PRO', email: '' },
  ]
};

const certificatesData = [
  {
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management System — System Certification Services',
    img: '/certificates/certificate-iso-9001.jpg',
  },
  {
    title: 'GLA Membership',
    subtitle: 'Global Logistics Alliance',
    img: '/certificates/certificate-gla-membership.jpg',
  },
  {
    title: 'OLO Guaranteed Membership',
    subtitle: 'Orange Logistics Organization — 4 Year Member',
    img: '/certificates/certificate-olo-membership.jpg',
  },
  {
    title: 'PPL Networks',
    subtitle: 'Certificate of Membership',
    img: '/certificates/certificate-ppl-networks.jpg',
  },
];

// --- SEO & METADATA ---
function usePageMetadata(title: string, description: string, keywords: string = "") {
  useEffect(() => {
    document.title = `${title} | AMS Evergreen Shipping LLC`;
    
    // Update Meta Description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
    
    // Update Meta Keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      const baseKeywords = "AMS Shipping, AMS Evergreen Shipping LLC, logistics company Dubai";
      metaKeywords.setAttribute('content', keywords ? `${keywords}, ${baseKeywords}` : baseKeywords);
    }
  }, [title, description, keywords]);
}

// --- COMPONENTS ---

function Logo({ className = "h-14" }: { className?: string }) {
  const [src, setSrc] = useState("/logo.png");
  const [errorHeader, setErrorHeader] = useState(false);

  // Recovery logic for different logo paths
  const handleError = () => {
    if (src === "/logo.png") {
      setSrc("/logo.webp");
    } else if (src === "/logo.webp") {
      setSrc("https://ams-ship.com/assets/images/ams-ship-dubai-logo.webp");
    } else {
      setErrorHeader(true);
    }
  };

  if (errorHeader) {
    return (
      <div className={`flex items-center gap-2 p-1.5 bg-white rounded-lg shadow-sm border border-slate-100 ${className}`}>
        <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-slate-50 rounded-full border border-blue-900/10 overflow-hidden shrink-0">
          <Ship className="w-5 h-5 md:w-6 md:h-6 text-red-600" />
          <div className="absolute inset-0 border-2 border-transparent border-t-blue-900 border-r-blue-900 rounded-full rotate-45 opacity-20"></div>
        </div>
        <div className="flex flex-col">
          <div className="text-red-700 font-black text-[10px] md:text-sm leading-none tracking-tight">AMS EVERGREEN</div>
          <div className="text-blue-900 font-bold text-[8px] md:text-[10px] leading-none tracking-widest mt-1">SHIPPING LLC</div>
          <div className="text-slate-500 text-[6px] md:text-[7px] font-medium italic leading-none mt-1">Moving together to success..</div>
        </div>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt="AMS Evergreen Shipping" 
      className={`object-contain ${className}`}
      onError={handleError}
      referrerPolicy="no-referrer"
      loading="eager"
    />
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const showWhiteBg = scrolled || !isHome || mobileMenuOpen;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-ams-evergreen-shipping-dubai' },
    { name: 'Our Team', path: '/logistics-management-team-dubai' },
  ];

  const services = [
    { name: 'Sea Freight', path: '/sea-freight-services-dubai-global' },
    { name: 'Air Freight', path: '/air-freight-solutions-dubai-international' },
    { name: 'LCL Consolidation', path: '/lcl-consolidation-services-dubai' },
    { name: 'Custom Clearance', path: '/customs-clearance-brokerage-dubai' },
    { name: 'Land Freight', path: '/land-freight-transportation-uae-gcc' },
    { name: 'Warehouse & Distribution', path: '/warehouse-distribution-fulfillment-dubai' },
  ];

  return (
    <>
      <header className={`fixed w-full z-50 top-0 transition-transform duration-500 ${scrolled && !mobileMenuOpen ? '-translate-y-12 md:-translate-y-10' : 'translate-y-0'}`}>
        <div className="bg-blue-950 text-white text-[10px] md:text-xs py-2 px-6 flex flex-col md:flex-row justify-between items-center border-b border-white/10 overflow-hidden whitespace-nowrap gap-2 md:gap-0">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 grow">
            <div className="font-medium tracking-wide">Corporate Office || Tel: +971 4 3243999 (Ext 100 to 116)</div>
            <div className="font-medium tracking-wide text-red-400">Warehouse & Branch Office || Tel: +971 4 3243999 (Ext 117 to 120)</div>
          </div>
          <div className="flex items-center gap-4 border-l border-white/10 pl-4 h-4 mt-2 md:mt-0">
            <a href="https://www.facebook.com/AMSevergreenshipping/" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">
              <Facebook size={14} />
            </a>
            <a href="https://www.instagram.com/amsevergreenshipping" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">
              <Instagram size={14} />
            </a>
          </div>
        </div>

        <nav className={`w-full transition-all duration-500 ${showWhiteBg ? 'bg-white/95 backdrop-blur-md shadow-xl py-4' : 'bg-transparent py-6'}`}>
          <div className="max-w-screen-2xl mx-auto px-6 flex justify-between items-center">
            <Link to="/" className="flex items-center bg-white p-2 rounded shadow-md shrink-0">
              <Logo className="h-8 md:h-12 object-contain" />
            </Link>

            <div className="hidden lg:flex items-center gap-8 font-bold text-sm tracking-widest uppercase">
              {navLinks.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`${showWhiteBg ? 'text-blue-950 hover:text-red-600' : 'text-white hover:text-red-400'} transition-colors`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="relative group">
                <Link to="/sea-freight-services-dubai-global" className={`${showWhiteBg ? 'text-blue-950 hover:text-red-600' : 'text-white hover:text-red-400'} transition-colors flex items-center gap-1 py-4`}>
                  Services <ChevronDown size={16} />
                </Link>
                <div className="absolute top-full left-0 mt-0 w-56 bg-white shadow-xl rounded-b-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border-t-4 border-red-600">
                  {services.map(s => (
                    <Link key={s.path} to={s.path} className="block px-6 py-4 text-sm font-bold text-blue-950 hover:bg-slate-50 hover:text-red-600 border-b border-slate-100 transition-colors">
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link to="/contact-ams-shipping-dubai" className={`px-6 py-3 border-2 ${showWhiteBg ? 'border-blue-950 text-blue-950 hover:bg-red-600 hover:border-red-600 hover:text-white' : 'border-white text-white hover:bg-red-600 hover:border-red-600'} transition-all`}>
                Connect
              </Link>
            </div>

            <button 
              className={`lg:hidden p-2 ${showWhiteBg ? 'text-blue-950' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="w-8 h-6 flex flex-col justify-between items-end">
                <span className={`h-1 bg-current transition-all duration-300 ${mobileMenuOpen ? 'w-8 rotate-45 translate-y-2.5' : 'w-8'}`} />
                <span className={`h-1 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'w-6'}`} />
                <span className={`h-1 bg-current transition-all duration-300 ${mobileMenuOpen ? 'w-8 -rotate-45 -translate-y-2.5' : 'w-4'}`} />
              </div>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-y-auto max-h-[85vh] shadow-2xl"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map(link => (
                  <Link key={link.path} to={link.path} className="text-xl font-bold text-blue-950 py-2 border-b border-slate-50">
                    {link.name}
                  </Link>
                ))}
                <div className="py-2">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Our Services</p>
                  <div className="grid grid-cols-1 gap-3">
                    {services.map(s => (
                      <Link key={s.path} to={s.path} className="text-sm font-bold text-slate-600 hover:text-red-600">
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link to="/contact" className="mt-4 bg-red-600 text-white px-6 py-4 text-center font-bold tracking-widest uppercase">
                  Connect
                </Link>

                <div className="flex items-center gap-6 mt-8 pt-8 border-t border-slate-100">
                  <a href="https://www.facebook.com/AMSevergreenshipping/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-blue-950 hover:bg-red-600 hover:text-white transition-all duration-300">
                    <Facebook size={24} />
                  </a>
                  <a href="https://www.instagram.com/amsevergreenshipping" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-blue-950 hover:bg-red-600 hover:text-white transition-all duration-300">
                    <Instagram size={24} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className={`h-0 ${!isHome ? 'h-32 md:h-24' : ''}`} />
    </>
  );
}

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] w-full bg-blue-950 overflow-hidden flex items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0"
        >
          <img src={slides[current].img} alt="Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-blue-950/50" />
        </motion.div>
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 h-full flex items-center">
        <motion.div 
          key={`text-${current}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-red-600/95 backdrop-blur-sm p-10 md:p-16 max-w-3xl border-l-[10px] border-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 text-white/80 text-xs font-black uppercase tracking-[0.3em] mb-6"
          >
            <div className="w-10 h-0.5 bg-white/40" />
            Global Logistics Leader
          </motion.div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-black text-white leading-[1.1] tracking-tight whitespace-pre-line mb-8 drop-shadow-lg">
            {slides[current].title}
          </h1>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="bg-white text-red-600 px-8 py-4 font-black tracking-widest uppercase text-sm hover:bg-blue-950 hover:text-white transition-all shadow-lg hover:shadow-red-600/20">
              Inquire Now
            </Link>
            <Link to="/services" className="text-white border-b-2 border-white/30 hover:border-white font-bold tracking-widest uppercase text-xs py-2 transition-all">
              Our Services
            </Link>
          </div>
        </motion.div>

        {/* Navigation Controls */}
        <div className="absolute bottom-12 right-6 md:right-12 flex items-center gap-2">
          <div className="flex flex-col items-end mr-6 space-y-1">
            <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Navigation</span>
            <div className="flex gap-1">
              {slides.map((_, idx) => (
                <div key={idx} className={`h-1 transition-all duration-500 rounded-full ${idx === current ? 'w-8 bg-red-600' : 'w-2 bg-white/20'}`} />
              ))}
            </div>
          </div>
          <button onClick={prev} className="bg-white/10 backdrop-blur-md text-white hover:bg-red-600 p-5 transition-all border border-white/20">
            <ArrowLeft size={20} />
          </button>
          <button onClick={next} className="bg-blue-950 text-white hover:bg-red-600 p-5 transition-all border border-white/10 shadow-xl">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Massive background text */}
      <div className="absolute top-10 left-[-5%] text-[12rem] md:text-[20rem] font-black text-slate-100 leading-none select-none z-0">
        ABOUT US
      </div>
      
      <div className="max-w-screen-2xl mx-auto px-6 relative z-10 flex justify-end">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-2/3 bg-blue-950 text-white p-10 md:p-20 shadow-2xl border-t-8 border-red-600"
        >
          <h2 className="text-red-500 font-bold tracking-widest uppercase mb-6 text-xl">About Us</h2>
          <div className="space-y-6 text-lg md:text-2xl font-display font-light leading-relaxed text-slate-200">
            <p>
              At AMS Evergreen Shipping we provide companies international transportation solutions. We enable trade as a leading service provider in shipping, freight forwarding, consolidation and distribution. AMS Evergreen Shipping is geared to provide all kind of services with several means of transportation worldwide.
            </p>
            <div className="pt-6">
              <Link to="/about" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 font-bold tracking-widest uppercase transition-colors">
                Read More <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="py-32 bg-slate-100 relative">
      <div className="max-w-screen-2xl mx-auto px-6 mb-24">
        <h2 className="text-6xl md:text-8xl font-display font-black text-blue-950 tracking-tighter">
          Our <span className="text-red-600">Services</span>
        </h2>
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 flex flex-col gap-32">
        {homeServices.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={index} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center relative`}>
              {/* Image Block */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full lg:w-3/5 relative z-0"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-4 border-white shadow-xl">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                {/* Decorative block */}
                <div className={`absolute -bottom-6 ${isEven ? '-right-6' : '-left-6'} w-32 h-32 bg-red-600 -z-10`}></div>
              </motion.div>

              {/* Text Block - Overlapping */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`w-full lg:w-1/2 bg-white p-10 md:p-16 shadow-2xl z-10 mt-[-10%] lg:mt-20 ${isEven ? 'lg:-ml-32' : 'lg:-mr-32'} border-l-8 border-blue-950`}
              >
                <h3 className="text-3xl md:text-5xl font-display font-black text-blue-950 mb-6 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                  {service.desc}
                </p>
                <Link to={service.link} className="group flex items-center gap-3 text-red-600 font-bold tracking-widest uppercase hover:text-blue-950 transition-colors">
                  READ MORE 
                  <span className="bg-red-100 group-hover:bg-blue-100 p-2 rounded-full transition-colors">
                    <ArrowRight size={20} />
                  </span>
                </Link>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Charges() {
  return (
    <section className="bg-red-600 py-24 border-y-8 border-blue-950">
      <div className="max-w-screen-2xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter max-w-2xl">
          Our Clearing & Handling Charges
        </h2>
        <a 
          href="https://ams-ship.com/clearing-handling-charges.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-blue-950 text-white hover:bg-white hover:text-red-600 px-10 py-6 text-xl font-bold tracking-widest uppercase flex items-center gap-4 transition-all border-4 border-blue-950 hover:border-white shadow-[8px_8px_0px_rgba(255,255,255,0.3)]"
        >
          <FileText size={28} />
          View Document
        </a>
      </div>
    </section>
  );
}

function Contact() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setNum1(Math.floor(Math.random() * 10) + 1);
    setNum2(Math.floor(Math.random() * 10) + 1);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (parseInt(captchaAnswer) !== num1 + num2) {
      setError('Incorrect math answer. Please try again.');
      setNum1(Math.floor(Math.random() * 10) + 1);
      setNum2(Math.floor(Math.random() * 10) + 1);
      setCaptchaAnswer('');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/info@ams-ship.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          _subject: `New AMS Website Inquiry from ${data.name}`,
          _template: 'table'
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        (e.target as HTMLFormElement).reset();
        setCaptchaAnswer('');
        setNum1(Math.floor(Math.random() * 10) + 1);
        setNum2(Math.floor(Math.random() * 10) + 1);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-blue-950 relative overflow-hidden">
      {/* Decorative vertical text */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 writing-vertical-rl transform rotate-180 text-[8rem] font-black text-blue-900/50 select-none hidden xl:block">
        CONNECT
      </div>

      <div className="max-w-screen-xl mx-auto px-6 relative z-10">
        <div className="bg-white p-10 md:p-20 shadow-2xl border-t-8 border-red-600 transform md:-rotate-1">
          <h2 className="text-5xl md:text-7xl font-display font-black text-blue-950 mb-12 transform md:rotate-1 tracking-tighter">
            Connect with Us
          </h2>
          
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-20 text-center transform md:rotate-1"
            >
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-4xl font-black text-blue-950 mb-4 uppercase tracking-tighter">Thank You!</h3>
              <p className="text-xl text-slate-600 mb-10">Your message has been sent successfully. We will get back to you shortly.</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="bg-blue-950 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-red-600 transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form className="transform md:rotate-1" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <input type="text" name="name" required placeholder="Name" className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors" />
                <input type="email" name="email" required placeholder="E-mail" className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors" />
                <input type="tel" name="phone" placeholder="Phone No." className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors" />
                <input type="text" name="company" placeholder="Company Name" className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors" />
                <input type="text" name="city" placeholder="City" className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors" />
                <input type="text" name="country" placeholder="Country" className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors" />
              </div>
              <textarea name="message" required placeholder="Your Message" rows={4} className="w-full border-b-4 border-slate-300 p-4 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-slate-50 transition-colors mb-8"></textarea>
              
              <div className="mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-slate-50 p-6 border-b-4 border-slate-300">
                <span className="text-xl font-bold text-blue-950 whitespace-nowrap">What is {num1} + {num2}?</span>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <input 
                    type="number" 
                    required
                    value={captchaAnswer}
                    onChange={(e) => setCaptchaAnswer(e.target.value)}
                    className="w-full sm:w-24 border-b-4 border-slate-300 p-2 text-xl font-bold text-blue-950 focus:border-red-600 focus:outline-none bg-white transition-colors" 
                  />
                  {error && <span className="text-red-600 font-bold text-sm">{error}</span>}
                </div>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-red-600 text-white text-2xl font-black tracking-widest uppercase w-full py-6 hover:bg-blue-950 transition-colors border-4 border-transparent hover:border-red-600 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-4"
              >
                {isSubmitting ? 'Sending...' : 'Submit Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t-8 border-red-600">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-8 bg-white p-3 rounded shadow-md">
              <Logo className="h-14 object-contain" />
            </Link>
            <div className="space-y-4 text-slate-300 font-medium">
              <p className="flex flex-col">
                <span className="text-red-500 font-bold uppercase tracking-wider text-sm mb-1">Corporate Office</span>
                Bur Dubai - U.A.E || Tel: +971 4 3243999 (Ext 100 to 116)
              </p>
              <p className="flex flex-col">
                <span className="text-red-500 font-bold uppercase tracking-wider text-sm mb-1">Branch Office</span>
                Jebel Ali - U.A.E || Tel: +971 4 3243999 (Ext 117 to 120)
              </p>
            </div>
            <div className="flex gap-4 pt-8">
              <a href="https://www.facebook.com/AMSevergreenshipping/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-red-600 hover:text-white transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/amsevergreenshipping" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-red-600 hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              {footerLinks.slice(0, 5).map(link => (
                <Link key={link.name} to={link.path} className="text-slate-400 hover:text-red-500 font-bold uppercase tracking-wider text-sm transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {footerLinks.slice(5).map(link => (
                <Link key={link.name} to={link.path} className="text-slate-400 hover:text-red-500 font-bold uppercase tracking-wider text-sm transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm font-medium">
          <p>© Copyright 2023 AMS E-SHIPPING LLC. All Rights Reserved.</p>
          <a 
            href="https://www.responsiveroot.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-red-500 transition-colors underline decoration-red-600/30 underline-offset-4"
          >
            Design, Developed & Maintained with Love by RR
          </a>
        </div>
      </div>
    </footer>
  );
}

function TeamPage() {
  usePageMetadata(
    'Our Team', 
    'Meet the experienced professionals behind AMS Evergreen Shipping who provide world-class logistics expertise since 2002.',
    'AMS shipping team, logistics experts Dubai, shipping professionals, management team'
  );
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20">
      {/* Header */}
      <div className="bg-blue-950 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop" 
            alt="Team Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-screen-xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Team</h1>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          <p className="mt-6 text-xl text-slate-300 max-w-2xl mx-auto">
            Meet the dedicated professionals behind AMS Evergreen Shipping who ensure your cargo reaches its destination safely and on time.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-16">
        {/* Corporate Office Section */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-display font-bold text-blue-950">Corporate Office & Logistics Center</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamData.corporate.map((member, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                <h3 className="text-xl font-bold text-blue-950 mb-1">{member.name}</h3>
                <p className="text-red-600 font-medium text-sm mb-4">{member.role}</p>
                {member.email && (
                  <a href={`mailto:${member.email}`} className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm">
                    <Mail size={16} />
                    {member.email}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Dubai Branch Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-display font-bold text-blue-950">Dubai Branch</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamData.dubai.map((member, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                <h3 className="text-xl font-bold text-blue-950 mb-1">{member.name}</h3>
                <p className="text-red-600 font-medium text-sm mb-4">{member.role}</p>
                {member.email && (
                  <a href={`mailto:${member.email}`} className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm">
                    <Mail size={16} />
                    {member.email}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  usePageMetadata(
    'About Us', 
    'Learn about AMS Evergreen Shipping - established in 2002, we are a leading logistics provider in Dubai with a commitment to high-standard communication and reliable service.',
    'AMS shipping history, about AMS evergreen shipping, logistics experience Dubai'
  );
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeCertificate, setActiveCertificate] = useState<{ title: string; img: string } | null>(null);

  return (
    <main className="bg-slate-50 min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1559297434-fae8a1916a79?q=80&w=1920&auto=format&fit=crop"
            alt="Shipping Port"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-950/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 text-center px-6 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-black text-white mb-4 tracking-tighter"
          >
            About <span className="text-red-600">Us</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-red-600 mx-auto"
          ></motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-screen-2xl mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-white shadow-2xl p-8 md:p-16 border-t-8 border-red-600 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-blue-950 leading-tight">
              International Transportation Solutions
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              At AMS Evergreen Shipping we provide companies international transportation solutions. We enable trade as a leading service provider in shipping, freight forwarding, consolidation and distribution. AMS Evergreen Shipping is geared to provide all kind of services with several means of transportation worldwide.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              The name itself provide you into the world of freight and logistics business which defines the company’s in-depth knowledge and an expertise in all facets of international shipping and logistics services, door-to-door transportation by ROAD, SEA & AIR, ranging from the smallest parcel of freight to huge consignments of infinite size and dimensions.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-lg overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=1000&auto=format&fit=crop" 
              alt="Cargo Ship" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border-4 border-red-600/20 m-4 rounded"></div>
          </motion.div>
        </div>
      </section>

      {/* Secondary Content & Stats */}
      <section className="max-w-screen-2xl mx-auto px-6 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 grid grid-cols-2 gap-6"
          >
            <div className="bg-blue-950 text-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-4xl md:text-5xl font-black text-red-500 mb-2">2016</div>
              <div className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-80">Established in Dubai</div>
            </div>
            <div className="bg-red-600 text-white p-8 rounded-lg shadow-lg text-center mt-8">
              <div className="text-4xl md:text-5xl font-black mb-2">30+</div>
              <div className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-80">Years Experience</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center border border-slate-100">
              <Globe className="w-10 h-10 md:w-12 md:h-12 text-blue-950 mx-auto mb-4" />
              <div className="text-xs md:text-sm font-bold tracking-widest uppercase text-slate-500">Global Reach</div>
            </div>
            <div className="bg-slate-100 p-8 rounded-lg shadow-inner text-center mt-8">
              <Users className="w-10 h-10 md:w-12 md:h-12 text-red-600 mx-auto mb-4" />
              <div className="text-xs md:text-sm font-bold tracking-widest uppercase text-slate-500">Expert Team</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-6"
          >
            <h3 className="text-red-600 font-bold tracking-widest uppercase text-sm">Your Extended Arm</h3>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-blue-950 leading-tight">
              Reliable Logistics Partner in the UAE
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Anyone looking for an efficient, reliable and quality logistics service provider who can act as your extended arm in the remote corners of the world? Then your search ends here. AMS Evergreen Shipping is just such a partner.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Incorporated in Dubai- UAE in 2016, as an international freight forwarder, AMS Evergreen Shipping is a Limited Liability Company registered under the UAE Company Laws and managed by directors who have cumulative experience of more than three decades in the shipping, transport, warehousing and logistic industry.
            </p>
            <div className="bg-white p-6 md:p-8 border-l-4 border-red-600 shadow-md relative">
              <div className="absolute top-4 left-4 text-slate-200 opacity-50">
                <FileText size={48} />
              </div>
              <p className="relative z-10 italic text-slate-700 font-medium leading-relaxed">
                "Our reputation is based on key elements of competent and enthusiastic personnel, each staff is trained to the highest standards of the trade and is handpicked based on strict parameters of experience and innovative information systems, ensuring the most efficient service to our customers."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications & Memberships */}
      <section id="certifications" className="max-w-screen-2xl mx-auto px-6 mt-24">
        <div className="text-center mb-16">
          <h3 className="text-red-600 font-bold tracking-widest uppercase text-sm mb-4">Accreditations</h3>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-blue-950">
            Certifications &amp; Memberships
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Our quality standards and global network affiliations are backed by internationally recognized certifications.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificatesData.map((cert, i) => (
            <motion.button
              key={cert.title}
              type="button"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setActiveCertificate({ title: cert.title, img: cert.img })}
              className="group bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden text-left hover:shadow-2xl transition-shadow"
            >
              <div className="relative aspect-[4/5] bg-slate-50 overflow-hidden">
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-full h-full object-contain p-4"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-blue-950/0 group-hover:bg-blue-950/40 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="p-5 flex items-start gap-3">
                <Award className="w-5 h-5 text-red-600 shrink-0 mt-1" />
                <div>
                  <div className="font-display font-bold text-blue-950 leading-snug">{cert.title}</div>
                  <div className="text-sm text-slate-500 mt-1">{cert.subtitle}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-blue-950/90 flex items-center justify-center p-6"
            onClick={() => setActiveCertificate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-3xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-md"
              >
                <X className="w-5 h-5 text-blue-950" />
              </button>
              <img src={activeCertificate.img} alt={activeCertificate.title} className="w-full max-h-[80vh] object-contain bg-slate-50" />
              <div className="p-4 text-center font-display font-bold text-blue-950 border-t border-slate-100">
                {activeCertificate.title}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

const servicesData: Record<string, any> = {
  'air-freight': {
    title: 'Air Freight',
    icon: Plane,
    image: '/air-freight-hero.png',
    content: (
      <div className="space-y-16">
        {/* Intro Section with Image */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-blue-950">Global Air Freight</h2>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              For customers on a tight schedule, our airport-to-airport service is a viable solution. We provide services based on your needs factoring in your schedule. Air freight shipments are handled in the most professional, reliable and expeditious means that give you a head start over other air freight companies.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="/air-freight-global.png" 
              alt="Air Freight" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none"></div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="bg-blue-950 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
            <Plane size={300} className="-mt-10 -mr-10" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-8 relative z-10">Our Air Freight Capabilities</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 relative z-10">
            {[
              "Air Freight services from all major airports export & import consolidation.",
              "Priority, Regular & deferred Services time up with leading airfreight forwarders in the region.",
              "Handling all types of cargo materials for exhibitions.",
              "Providing customers with on-time delivery for their inbound and outbound shipments.",
              "Offer customers time sensitive solution for their specific needs regardless of origin, destination and payload"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <span className="text-slate-200 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Inbound & Outbound - Image Left, Text Right */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="order-2 xl:order-1 relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="/air-freight-inbound.png" 
              alt="Inbound and Outbound Air Freight" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 bg-blue-950/20 mix-blend-multiply pointer-events-none"></div>
          </div>
          <div className="order-1 xl:order-2 space-y-6">
            <h3 className="text-3xl font-display font-bold text-blue-950">Inbound & Outbound</h3>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              We offer the best rates internationally, ranging from industrial goods and automobile components, to personal belongings and valuable electronic equipment. Our extensive schedule includes direct and consolidated shipments on all major trade lane routes, including trans-shipments.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founding principle of AMS Evergreen Shipping is to provide world–class services with a personal attention. We offer fast, safe and reliable service to almost all destinations globally. Service options beyond direct and consolidated services include Charters, Oversize shipments and On-forward distribution, Dangerous goods handling and Insurance.
            </p>
          </div>
        </div>
      </div>
    )
  },
  'sea-freight': {
    title: 'Sea Freight',
    icon: Anchor,
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=1920&auto=format&fit=crop',
    content: (
      <div className="space-y-16">
        {/* Intro Section with Image */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-blue-950">Global Ocean Freight</h2>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              AMS Evergreen Shipping works as a non-vessel owner, common carrier and provides services to importers and exporters worldwide. Moreover, we also support them in their complete logistic solutions. AMSES offers a single-source solution to the complexities of ocean freight.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our flexible range of ocean services meets the needs of any customer. We have an international freight forwarding network, which works closely with its local as well as international clients, and strives hard to maximize customer satisfaction.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1559297434-fae8a1916a79?q=80&w=1000&auto=format&fit=crop" 
              alt="Ocean Freight" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none"></div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="bg-blue-950 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
            <Anchor size={300} className="-mt-10 -mr-10" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-8 relative z-10">Our Sea Freight Capabilities</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 relative z-10">
            {[
              "FCL, LCL and Break Bulk booking services",
              "On-dock and Off-dock cargo stuffing facilities",
              "Confirmed space allocation with all major shipping lines",
              "Efficient staff at customs and port zone",
              "Strong links with local customers",
              "Highly skilled professionals in shipping industry at your service",
              "Licensed customs broker",
              "Export and import customs clearance"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <span className="text-slate-200 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Imports & Exports - Image Left, Text Right */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="order-2 xl:order-1 relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="/sea-freight-imports-exports.png" 
              alt="Imports and Exports" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 bg-blue-950/20 mix-blend-multiply pointer-events-none"></div>
          </div>
          <div className="order-1 xl:order-2 space-y-6">
            <h3 className="text-3xl font-display font-bold text-blue-950">Imports & Exports</h3>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Meanwhile, we leave no stone unturned to provide global standard shipping and logistics solutions. We provide regular LCL group age and full container service for our clients all over the world.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              AMS Evergreen Shipping has a well laid out network of offices and agents worldwide that allows you the opportunity to coordinate sea freight shipments around the globe in a safe, timely, seamless and cost effective manner. Combined with the road transport service that we have access to, we offer hassle free delivery anywhere in the world.
            </p>
          </div>
        </div>

        {/* Cross Trade - Banner Style */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0">
            <img 
              src="/sea-freight-cross-trade.png" 
              alt="Cross Trade" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/80 to-transparent"></div>
          </div>
          <div className="relative z-10 p-8 md:p-12 lg:p-16 text-white md:w-2/3">
            <h3 className="text-3xl font-display font-bold text-white mb-6">Cross Trade</h3>
            <div className="w-16 h-1 bg-red-600 mb-6"></div>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Make your Sea Cargo shipments hassle free with world class services. As a competent service provider with access to information, and, competitive rates your sea-faring cargo reaches the desired destinations safe and sound without any headaches, and, on time. We offer just what you need: economical rates, a choice of transit times and scheduled sailing options, along with the full range of services.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              With our long-term experience in international trade, coupled with our trusted constructive relationship with the container and steamer agents, we offer our LCL consolidation services in sea freight at very attractive rates. The cargo is handled with utmost safety.
            </p>
          </div>
        </div>
      </div>
    )
  },
  'lcl-consolidation': {
    title: 'LCL Consolidation',
    icon: Package,
    image: '/lcl-hero.png',
    content: (
      <div className="space-y-16">
        {/* Intro Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-blue-950">Cost-Effective Shipping</h2>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              At AMS Shipping LLC, we understand that shipping small amounts of cargo can be expensive and inefficient. That's why we offer LCL consolidation services, which allow businesses and individuals to transport their goods in a cost-effective and efficient way.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              LCL consolidation is the ideal solution for businesses that do not have enough cargo to fill an entire container. Instead of paying for the full cost of a container, our customers can share the cost with other businesses and individuals who also need to transport small shipments. This means that our customers can save money on shipping costs without compromising on the quality of our services.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="/lcl-shipping.png" 
              alt="LCL Consolidation Warehouse" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none"></div>
          </div>
        </div>

        {/* Global Network Grid */}
        <div className="bg-blue-950 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
            <Package size={300} className="-mt-10 -mr-10" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-8 relative z-10">Safe & Secure Transportation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-4">
              <p className="text-slate-300 leading-relaxed">
                We have a team of experienced logistics professionals who are committed to providing the highest quality LCL consolidation services. We operate consolidation centers in major ports around the world, which allows us to consolidate cargo from multiple customers into a single container. This helps us to optimize space utilization and reduce the overall cost of shipping.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-slate-300 leading-relaxed">
                Our LCL consolidation services are also designed to ensure that our customers' cargo is safe and secure during transportation. We use state-of-the-art equipment and technology to track and monitor the movement of cargo from the consolidation center to the final destination. We also have a team of trained professionals who handle the cargo with care and attention to detail to minimize the risk of damage or loss.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-3xl font-display font-bold text-blue-950 mb-4">Additional Services</h3>
            <div className="w-16 h-1 bg-red-600 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              We offer a wide range of additional services to complement our LCL consolidation services and provide our customers with a complete logistics solution.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Freight forwarding",
                desc: "We provide freight forwarding services for both ocean and air shipments, including customs clearance and documentation."
              },
              {
                title: "Warehousing",
                desc: "We have secure and reliable warehousing facilities that can accommodate a wide range of cargo types, including hazardous materials and perishable goods."
              },
              {
                title: "Distribution",
                desc: "We offer distribution services to help our customers manage their inventory and ensure timely delivery of their goods to their customers."
              },
              {
                title: "Insurance",
                desc: "We provide cargo insurance to protect our customers' goods against loss, damage, or theft during transportation."
              },
              {
                title: "Packaging and crating",
                desc: "We offer professional packaging and crating services to ensure that our customers' goods are properly protected during transportation."
              },
              {
                title: "Consultancy",
                desc: "Our team of logistics experts can provide consultancy services to help our customers optimize their supply chain and reduce their logistics costs."
              }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4 text-red-600 font-bold text-xl">
                  {i + 1}
                </div>
                <h4 className="text-xl font-bold text-blue-950 mb-3">{service.title}</h4>
                <p className="text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusion */}
        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
          <p className="text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto">
            We are committed to providing our customers with a comprehensive logistics solution that meets all their transportation and logistics needs. Our additional services are designed to complement our LCL consolidation services and provide our customers with a one-stop-shop for all their logistics requirements.
          </p>
        </div>
      </div>
    )
  },
  'custom-clearance': {
    title: 'Custom Clearance',
    icon: FileCheck,
    image: '/custom-clearance-hero.png',
    content: (
      <div className="space-y-16">
        {/* Intro Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-blue-950">Logistic Services</h2>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our service commitment to our clients and partners is maintained through high standards of communication. Our goal is to constantly improve upon our complex process while maintaining the cost efficiency. Be it Air Shipment or Sea Shipment. Imports or Exports, You get quick transportation right from one ton pickups, to various types of Trailers, Flatbeds, Box Trailers, and Forklifts for Loading / unloading we provide.
            </p>
            <h3 className="text-2xl font-display font-bold text-blue-950 pt-4">Custom Clearance</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              We are well-known for rendering effective solutions for Customs clearance to our clients.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="/custom-clearance-stamp.png" 
              alt="Custom Clearance" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none"></div>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="bg-blue-950 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
            <FileCheck size={300} className="-mt-10 -mr-10" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-8 relative z-10">Cleared and Delivered</h3>
          <div className="relative z-10">
            <p className="text-slate-300 leading-relaxed text-lg mb-8">
              Customer's goods arriving at Sea and Airports are promptly cleared on-time, and, delivered to the customers warehouse/site by the pre-determined time frame. This is the core of our business, and hence, have instilled maximum of our task force in this department. As we understand this is sensitive area that calls for special attention to satisfy each customer's individual requirements.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <FileText size={28} />
              </div>
              <h4 className="text-2xl font-display font-bold text-blue-950 mb-4">Certification of Documents</h4>
              <p className="text-slate-600 leading-relaxed">
                AMS Evergreen Shipping also acts as a broker providing custom house services concerning declaration, customs processing and customs clearing of the cargo. Upon your request we execute all the necessary documents, helping you to get through all the customs formalities. Oceanfront Shipping helps in providing all the necessary certificates and authorizations for the full execution of the documents for customs in case of goods import or export.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <Globe size={28} />
              </div>
              <h4 className="text-2xl font-display font-bold text-blue-950 mb-4">Door to Door</h4>
              <p className="text-slate-600 leading-relaxed">
                Impressed by our outstanding customs clearance services, we were buoyed to offer our clients a comprehensive door-to-door service, which resulted in our evolution as a Consolidation Agent. Indeed, this door-to-door service reduces the communication hassles and multi-agency interactions for the clients. This "one-umbrella solution" saves enormous cost and time for our prestigious clients.
              </p>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
          <h4 className="text-xl font-display font-bold text-blue-950 mb-3">Other Services</h4>
          <p className="text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto">
            AMS Evergreen Shipping performs the duties of the custom house broker and provides full range of services.
          </p>
        </div>
      </div>
    )
  },
  'land-freight': {
    title: 'Land Freight',
    icon: Truck,
    image: '/land-freight-hero.png',
    content: (
      <div className="space-y-16">
        {/* Intro Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-blue-950">Inland Transportation</h2>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              We provide inland transportation, and cross borders as well. We have a well-established cargo distribution network covering many locations. Hence, guaranteeing safe, cost effective and time bound transportation services to all our clients. Be it within the city of its operation or across the country, we undertake movement of any type of cargo, dimension or size, within time with utmost safety. Our service commitment to clients and partners are maintained through high standards of communication.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="/land-freight-truck.png" 
              alt="Land Freight Transportation" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none"></div>
          </div>
        </div>

        {/* Overland Trucking */}
        <div className="bg-blue-950 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
            <Truck size={300} className="-mt-10 -mr-10" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-8 relative z-10">Overland Trucking</h3>
          <div className="relative z-10 space-y-6">
            <p className="text-slate-300 leading-relaxed text-lg">
              AMS Evergreen Shipping is among the leading companies providing international and local transportation solutions. The Land Transport department has been providing regular full loads and services within the GCC and Levant countries.
            </p>
            <p className="text-slate-300 leading-relaxed text-lg">
              Our goal is to constantly improve upon complex processes while maintaining the cost efficiency. Be it air or sea shipments, imports or exports, you get quick transportation right from one ton pickups, to various types of trailers, flatbeds, box trailers, and forklifts for loading/unloading. We have solutions for all your transportation requirements.
            </p>
          </div>
        </div>
      </div>
    )
  },
  'warehouse-distribution': {
    title: 'Warehouse & Distribution',
    icon: Warehouse,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1920&auto=format&fit=crop',
    content: (
      <div className="space-y-16">
        {/* Intro Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-blue-950">Warehouse & Distribution Solutions</h2>
            <div className="w-16 h-1 bg-red-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              As a shipping company, AMS Shipping LLC understands the importance of efficient and effective warehouse and distribution services. Whether you are a small business looking for warehousing solutions or a large corporation seeking to streamline your supply chain, AMS Shipping LLC offers comprehensive solutions to meet your needs.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We offer a range of warehousing services including inventory management, cross-docking, pick and pack, and order fulfillment. Our team of warehouse experts is dedicated to ensuring that your goods are handled with care, and our sophisticated tracking systems ensure that your inventory is always up-to-date and readily accessible.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              In addition to our warehousing services, AMS Shipping LLC also offers comprehensive distribution solutions. Our experienced logistics team has the expertise to manage every aspect of your supply chain, from transportation to final delivery. We offer a range of distribution options including LTL (less than truckload), FTL (full truckload), and expedited shipping to ensure that your goods are delivered on time and in the most cost-effective manner. Whether you require long-term storage, short-term warehousing, or just-in-time delivery, our team is here to help. We pride ourselves on our ability to work closely with our clients to understand their needs and provide the best possible solutions.
            </p>
          </div>
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop" 
              alt="Warehouse Facility" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none"></div>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-3xl font-display font-bold text-blue-950 mb-4">Key Features of Warehouse and Distribution</h3>
            <p className="text-lg text-slate-600">
              Warehouse and distribution are critical components of any business's supply chain management. Effective management of these processes can help businesses streamline their operations, improve their productivity, and enhance their overall profitability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <ClipboardList size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-blue-950 mb-4">1. Inventory Management</h4>
              <p className="text-slate-600 leading-relaxed">
                This involves tracking and managing the flow of goods through the warehouse, including receiving, storing, and issuing products. Effective inventory management can help businesses optimize their stock levels, reduce the risk of stockouts, and improve their overall operational efficiency.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <Box size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-blue-950 mb-4">2. Storage and Handling</h4>
              <p className="text-slate-600 leading-relaxed">
                The proper storage and handling of goods is essential to maintaining their quality and ensuring that they are in good condition when they reach their destination. This includes proper packaging, labeling, and handling procedures to ensure that goods are not damaged or spoiled during storage and transportation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <ShoppingCart size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-blue-950 mb-4">3. Order Fulfillment</h4>
              <p className="text-slate-600 leading-relaxed">
                This involves picking, packing, and shipping products to customers in a timely and accurate manner. Order fulfillment is a critical component of the distribution process, and businesses that are able to fulfill orders quickly and accurately can improve customer satisfaction and loyalty.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <Truck size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-blue-950 mb-4">4. Transportation Management</h4>
              <p className="text-slate-600 leading-relaxed">
                This involves managing the movement of goods from the warehouse to their final destination, whether that is a retail store or directly to the end customer. Transportation management includes selecting the most appropriate mode of transportation, scheduling deliveries, and tracking shipments to ensure that they arrive on time and in good condition.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <Settings size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-blue-950 mb-4">5. Technology Integration</h4>
              <p className="text-slate-600 leading-relaxed">
                Warehouse and distribution processes can be complex, and the use of technology can help businesses streamline their operations and improve their efficiency. This includes the use of barcode scanning, automated inventory management systems, and other technologies that can help businesses manage their inventory and orders more effectively.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <Warehouse size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-blue-950 mb-4">6. Customization</h4>
              <p className="text-slate-600 leading-relaxed">
                Every business has unique requirements when it comes to warehouse and distribution, and the ability to customize processes to meet those requirements is essential. Whether a business requires specialized storage or handling procedures, customized packaging, or unique transportation arrangements, the ability to tailor processes to meet specific needs is key to success.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
};

function TermsPage() {
  usePageMetadata('Terms & Conditions', 'Read the official Terms & Conditions of AMS Evergreen Shipping LLC for general logistics and warehouse operations.', 'shipping terms, logistics conditions, AMS evergreen terms, cargo regulations');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const generalTerms = [
    "Rate will be changed without prior notice if any peak season or GRI is applicable.",
    "Any cancellation / roll on bookings / amendment / no-show charges will be applicable at actuals.",
    "All surcharges are subject to change and will apply actual costs valid at the time of shipment (Vatos).",
    "Rates are subject to both ends locals.",
    "Rates are subject to space and container availability.",
    "Rates are subject to any applicable additional charges of line detention / port storage / transport detention / inspection, etc., and will be charged at actual if applicable.",
    "Vessel / Flight schedules are subject to change with or without notice. We are not responsible for any vessel schedule changes.",
    "Any cleaning costs of the container are for the receiver's account.",
    "Dangerous cargo is subject to hazardous approval prior to accepting the booking.",
    "Free time for collection of OBL / Telex BL is 10 days from the vessel sailing date. Late BL fee will be applicable — First 10 days free / Next 7 days USD 200 / Thereafter till BL collection USD 250.",
    "Seaway Bill of Ladings can be issued subject to payment before ETD.",
    "Penalty is applicable for overweight containers exceeding the payload capacity.",
    "Penalty is applicable on hazardous shipments if found container without IMCO class and marine pollutant labels affixed on the container.",
    "AMS Evergreen Shipping LLC reserves the right to hold the booking party liable for all costs and consequences that may accrue due to failure on the part of the Consignee or Notify Party to clear the cargo within the specified period at the Port of Destination."
  ];

  const warehouseTerms = [
    "Overtime charges will be applicable if any vehicle / material comes after working hours.",
    "For offloading, loading, cross-stuffing, and repackaging we need information at least one day prior. Any urgent work is subject to space & workforce availability.",
    "For each and every lost cargo, palletization charge is mandatory.",
    "We are not responsible for any damaged cargo at the time of receiving from the vehicle / container. We will provide information upon confirmation — offloading / cross-stuffing will be done on additional charges applicable if repacking is done by AMSE.",
    "Payment has to be settled before final materials move out.",
    "AMS Evergreen Shipping LLC is not responsible for the content that is packed inside the cargo."
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[400px] overflow-hidden flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165833767-13a69342615?q=80&w=1920&auto=format&fit=crop" 
            alt="AMS Legal & Compliance" 
            className="w-full h-full object-cover scale-110 opacity-40 brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-blue-950/40 to-blue-950/80" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6 shadow-xl">
              <FileText size={14} />
              Compliance Documentation
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">Terms & <span className="text-red-600">Conditions</span></h1>
            <p className="text-blue-100 text-xl font-medium leading-relaxed">The high-standard rules and regulations ensuring reliability and excellence in every AMS Evergreen Shipping operation.</p>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 -mt-16 pb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Area */}
          <div className="lg:col-span-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[2rem] shadow-2xl p-8 md:p-16 border-2 border-white overflow-hidden relative"
            >
              {/* Decorative side accent */}
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-red-600" />
              
              <div className="space-y-16">
                {/* General Terms */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-16 h-16 bg-blue-950 rounded-2xl flex items-center justify-center text-white shadow-lg">
                      <Globe size={32} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-blue-950">General Operations</h2>
                      <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1 text-red-600">Global Shipping Protocols</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {generalTerms.map((term, index) => (
                      <div key={index} className="flex gap-4 p-6 rounded-2xl bg-slate-50 hover:bg-white border-2 border-transparent hover:border-red-600/10 hover:shadow-xl transition-all duration-300 group">
                        <div className="w-8 h-8 rounded-xl bg-blue-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <span className="text-xs font-black text-white">{index + 1}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed font-semibold text-sm">{term}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Warehouse Terms */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-16 h-16 bg-blue-950 rounded-2xl flex items-center justify-center text-white shadow-lg">
                      <Warehouse size={32} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-blue-950">AMS Warehouse</h2>
                      <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1 text-red-600">Storage & Handling Rules</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {warehouseTerms.map((term, index) => (
                      <div key={index} className="flex gap-4 p-6 rounded-2xl bg-blue-50/50 hover:bg-white border-2 border-transparent hover:border-red-600/10 hover:shadow-xl transition-all duration-300 group">
                        <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <span className="text-xs font-black text-white">{index + 1}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed font-semibold text-sm">{term}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Contact Banner */}
                <div className="mt-20 overflow-hidden rounded-3xl bg-blue-950 relative">
                  {/* Decorative background circle */}
                  <div className="absolute -right-20 -top-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl shrink-0" />
                  
                  <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="max-w-xl text-center md:text-left">
                      <h3 className="text-3xl font-black text-white mb-4">Questions about our legal terms?</h3>
                      <p className="text-blue-100 text-lg">Our expert compliance team is available to explain all operational and legal requirements for your specific needs.</p>
                    </div>
                    <Link to="/contact-ams-shipping-dubai" className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-xl font-black tracking-widest uppercase transition-all shadow-2xl flex items-center gap-3 shrink-0">
                      Inquire Now <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesPage({ forcedId }: { forcedId?: string }) {
  const { serviceId } = useParams();
  const id = forcedId || serviceId || 'sea-freight';
  const service = servicesData[id];

  usePageMetadata(
    service?.title || 'Services', 
    `Discover our professional ${service?.title || 'Logistics'} services - AMS Evergreen Shipping specializes in ${service?.title || 'specialized freight'}, logistics, and supply chain management in Dubai and globally.`,
    `${service?.title || 'Logistics'}, specialized freight Dubai, shipping solutions, global logistics, ${id}`
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return <Navigate to="/sea-freight-services-dubai-global" replace />;
  }

  return (
    <main className="bg-slate-50 min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-950/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 text-center px-6 mt-20">
          <motion.h1 
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-4 tracking-tighter"
          >
            {service.title}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-red-600 mx-auto"
          ></motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-screen-2xl mx-auto px-6 -mt-16 relative z-20">
        <motion.div 
          key={serviceId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white shadow-xl rounded-xl p-8 md:p-12 lg:p-16"
        >
          {service.content}
        </motion.div>
      </section>
    </main>
  );
}

function ContactPage() {
  usePageMetadata(
    'Contact Us', 
    'Get in touch with AMS Evergreen Shipping for all your logistics, freight forwarding, and warehousing inquiries globally.',
    'contact AMS shipping, logistics inquiry, shipping quotes Dubai, warehouse contact'
  );
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-slate-50 min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1920&auto=format&fit=crop" 
            alt="Contact Us" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-950/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 text-center px-6 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-4 tracking-tighter"
          >
            Contact <span className="text-red-600">Us</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-red-600 mx-auto"
          ></motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="max-w-screen-2xl mx-auto px-6 -mt-16 relative z-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Dubai Office */}
          <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-red-600 hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-blue-950 mb-2">AMS EVERGREEN SHIPPING LLC</h3>
            <p className="text-red-600 font-bold text-sm mb-4 uppercase tracking-wider">(Dubai Office)</p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Off.# - 706, Al Raffa B, Al Waleed Bldg. Rolla Street, Bur Dubai, P.O.Box: 120157, JAFZA - UAE
            </p>
            <div className="space-y-2 text-sm font-medium text-slate-700">
              <p className="flex items-center gap-2"><Mail size={16} className="text-red-600" /> info@ams-ship.com</p>
              <p className="flex items-center gap-2"><Globe size={16} className="text-red-600" /> www.ams-ship.com</p>
              <p className="flex items-center gap-2"><Phone size={16} className="text-red-600" /> +971 4 3243999</p>
            </div>
          </div>

          {/* Corporate Office */}
          <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-blue-950 hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-blue-950 mb-2">AMS EVERGREEN SHIPPING LLC</h3>
            <p className="text-blue-950 font-bold text-sm mb-4 uppercase tracking-wider">(Corporate Office & Logistics Center)</p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Building S311, Plot No. S31104, South Zone, JAFZA P.O.Box: 12057, Dubai - U.A.E.
            </p>
            <div className="space-y-2 text-sm font-medium text-slate-700">
              <p className="flex items-center gap-2"><Mail size={16} className="text-blue-950" /> operations@ams-ship.com</p>
              <p className="flex items-center gap-2"><Globe size={16} className="text-blue-950" /> www.ams-ship.com</p>
              <p className="flex items-center gap-2"><Phone size={16} className="text-blue-950" /> +971 4 3243999</p>
            </div>
          </div>

          {/* Logistics Centre */}
          <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-slate-400 hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-blue-950 mb-2">AMS EVERGREEN SHIPPING LLC</h3>
            <p className="text-slate-500 font-bold text-sm mb-4 uppercase tracking-wider">(Logistics Centre North Zone)</p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Db06 & 07M RA 08, Blue Shades, Near Gate No. 7, North Zone, P.O. Box: 120157, JAFZA - U.A.E.
            </p>
            <div className="space-y-2 text-sm font-medium text-slate-700">
              <p className="flex items-center gap-2"><Mail size={16} className="text-slate-500" /> warehouse@ams-ship.com</p>
              <p className="flex items-center gap-2"><Globe size={16} className="text-slate-500" /> www.ams-ship.com</p>
              <p className="flex items-center gap-2"><Phone size={16} className="text-slate-500" /> +971 4 3243999</p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration of Maps */}
      <section className="max-w-screen-2xl mx-auto px-6 mb-20">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-black text-blue-950 mb-4 uppercase tracking-tighter italic">Locate <span className="text-red-600">Our Offices</span></h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {/* Dubai Office Map */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 h-full flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-950 uppercase italic tracking-tighter">Dubai Office</h3>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-widest leading-none">Main Operations Center</p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-inner border border-slate-200 flex-grow">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9058.558729238934!2d55.285664000000004!3d25.257512!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43f73e3fbdc5%3A0xa7fb28ee8be432d5!2sAMS%20EVERGREEN%20SHIPPING%20LLC!5e1!3m2!1sen!2sin!4v1774033405738!5m2!1sen!2sin" 
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Corporate Office Map */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 h-full flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-900">
                  <Warehouse size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-950 uppercase italic tracking-tighter">Corporate Office</h3>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-widest leading-none">Logistics Center (JAFZA)</p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-inner border border-slate-200 flex-grow">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4539.857661970607!2d55.123048!3d24.972372!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f0d19cd8ce62f%3A0x522baee6697bc2be!2sAMS%20EVERGREEN%20SHIPPING%20LLC%20-%20JAFZA!5e1!3m2!1sen!2sus!4v1774033456118!5m2!1sen!2sus" 
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}

function TrustBadges() {
  return (
    <section className="bg-white border-y border-slate-100 py-12">
      <div className="max-w-screen-2xl mx-auto px-6">
        <Link
          to="/about-ams-evergreen-shipping-dubai#certifications"
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 group"
        >
          {certificatesData.map((cert) => (
            <div key={cert.title} className="flex items-center gap-3 text-slate-600 group-hover:text-blue-950 transition-colors">
              <Award className="w-6 h-6 text-red-600 shrink-0" />
              <span className="font-display font-bold tracking-tight text-sm md:text-base whitespace-nowrap">
                {cert.title}
              </span>
            </div>
          ))}
        </Link>
      </div>
    </section>
  );
}

const TRACKING_BASE_URL = 'https://logixclouderp.com/ams/Shipments/Tracking/82c4f107-8ad7-4df7-93f8-19cbc61ddff2';

function TrackShipment() {
  const [blNumber, setBlNumber] = useState('');
  const [trackingUrl, setTrackingUrl] = useState<string | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = blNumber.trim();
    if (!trimmed) return;
    const url = `${TRACKING_BASE_URL}?BlNo=${encodeURIComponent(trimmed)}&textColor=%23ffffff&theadColor=%23002473`;
    setTrackingUrl(url);
  };

  const handleClear = () => {
    setTrackingUrl(null);
    setBlNumber('');
  };

  return (
    <section className="relative py-14 bg-blue-950 overflow-hidden">
      <div className={`relative z-10 mx-auto px-6 transition-all duration-300 ${trackingUrl ? 'max-w-4xl' : 'max-w-2xl'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-white p-6 md:p-8 shadow-2xl border-t-8 border-red-600">
            <div className="flex items-center gap-3 mb-3 justify-center">
              <Package className="text-red-600 shrink-0" size={22} />
              <h2 className="text-xl md:text-2xl font-display font-black text-blue-950 tracking-tight">
                Trace &amp; Track Your Shipment
              </h2>
            </div>
            <p className="text-slate-600 text-sm mb-6 text-center">
              Enter your BL Number to get real-time updates on your cargo location and delivery status.
            </p>
            <form onSubmit={handleTrack} className="flex flex-row gap-3">
              <div className="relative flex-grow min-w-0">
                <Ship className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                <input
                  type="text"
                  value={blNumber}
                  onChange={(e) => setBlNumber(e.target.value)}
                  placeholder="Enter BL No"
                  className="w-full pl-9 pr-3 py-3 border-b-4 border-slate-300 text-sm md:text-base font-bold text-blue-950 placeholder-slate-400 bg-slate-50 focus:border-red-600 focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="bg-red-600 hover:bg-blue-950 text-white font-bold text-sm md:text-base px-5 md:px-8 py-3 uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shrink-0"
              >
                Track
              </button>
            </form>
            {trackingUrl && (
              <div className="mt-6 pt-6 md:mt-8 md:pt-8 border-t-4 border-slate-100">
                <div className="flex items-center justify-between mb-4 gap-3">
                  <h3 className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Tracking Result</h3>
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear tracking result"
                    className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-slate-500 hover:text-red-600 transition-colors shrink-0"
                  >
                    <X size={16} />
                    Clear
                  </button>
                </div>
                <div className="w-full overflow-x-auto">
                <iframe
                  src={trackingUrl}
                  width="100%"
                  height="600"
                  style={{ border: 'none', minWidth: '320px' }}
                  title="AMS Evergreen Shipping LLC"
                ></iframe>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Home() {
  usePageMetadata(
    'Home',
    'AMS Evergreen Shipping LLC - A leader in global logistics, sea freight, air freight, and JAFZA customs clearance solutions.',
    'global logistics, sea freight, air freight, customs clearance, warehousing, JAFZA, Dubai shipping'
  );

  return (
    <main>
      <HeroSlider />
      <TrackShipment />
      <About />
      <Services />
      <TrustBadges />
      <Charges />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-600 selection:text-white">
        <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-ams-evergreen-shipping-dubai" element={<AboutPage />} />
            <Route path="/logistics-management-team-dubai" element={<TeamPage />} />
            <Route path="/shipping-terms-conditions-dubai" element={<TermsPage />} />
            <Route path="/contact-ams-shipping-dubai" element={<ContactPage />} />
            
            {/* SEO Optimized Service Routes */}
            <Route path="/sea-freight-services-dubai-global" element={<ServicesPage forcedId="sea-freight" />} />
            <Route path="/air-freight-solutions-dubai-international" element={<ServicesPage forcedId="air-freight" />} />
            <Route path="/lcl-consolidation-services-dubai" element={<ServicesPage forcedId="lcl-consolidation" />} />
            <Route path="/customs-clearance-brokerage-dubai" element={<ServicesPage forcedId="custom-clearance" />} />
            <Route path="/land-freight-transportation-uae-gcc" element={<ServicesPage forcedId="land-freight" />} />
            <Route path="/warehouse-distribution-fulfillment-dubai" element={<ServicesPage forcedId="warehouse-distribution" />} />

            {/* Legacy Redirects for SEO Equity */}
            <Route path="/about" element={<Navigate to="/about-ams-evergreen-shipping-dubai" replace />} />
            <Route path="/team" element={<Navigate to="/logistics-management-team-dubai" replace />} />
            <Route path="/contact" element={<Navigate to="/contact-ams-shipping-dubai" replace />} />
            <Route path="/terms-conditions" element={<Navigate to="/shipping-terms-conditions-dubai" replace />} />
            <Route path="/services" element={<Navigate to="/sea-freight-services-dubai-global" replace />} />
            <Route path="/services/:id" element={<Navigate to="/sea-freight-services-dubai-global" replace />} />
            
            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
