import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bike, 
  MapPin, 
  ShieldCheck, 
  Headset, 
  Check, 
  ChevronDown, 
  ArrowRight,
  Facebook,
  Clock,
  Menu,
  X,
  Star,
  Navigation
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, key?: React.Key, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const AutoScrollCarousel = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInteracting = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current && !isInteracting.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        const isMobile = window.innerWidth < 768;
        
        if (!isMobile) return;

        const maxScroll = scrollWidth - clientWidth;
        
        if (scrollLeft >= maxScroll - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: clientWidth * 0.85, behavior: 'smooth' });
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      ref={scrollRef} 
      className={className}
      onTouchStart={() => isInteracting.current = true}
      onTouchEnd={() => {
        setTimeout(() => {
          isInteracting.current = false;
        }, 3000);
      }}
      onMouseEnter={() => isInteracting.current = true}
      onMouseLeave={() => isInteracting.current = false}
    >
      {children}
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-5">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex justify-between items-center w-full text-left font-semibold text-lg text-slate-900 focus:outline-none group"
      >
        <span className="group-hover:text-blue-600 transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 group-hover:bg-blue-50 transition-colors ${isOpen ? 'bg-blue-100 text-blue-600' : 'text-slate-500'}`}>
          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 pb-2 text-slate-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const facebookUrl = "https://www.facebook.com/Stayments-Scooter-Rentals-Nimmanhaemin-108999573879342";

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-slate-100 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 text-slate-900 font-black text-xl tracking-tight">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Bike className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="uppercase tracking-wider text-lg">Stayments</span>
              <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Nimmanhaemin</span>
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 font-semibold text-sm text-slate-600">
            <a href="#fleet" className="hover:text-blue-600 transition-colors">Our Fleet</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#features" className="hover:text-blue-600 transition-colors">Why Us</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </div>
          
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-blue-600 transition-colors shadow-md hidden md:flex items-center gap-2">
            <Facebook className="w-4 h-4" /> Book Now
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 -mr-2 text-slate-900 hover:text-blue-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-6 gap-4 font-semibold text-base text-slate-900">
                <a href="#fleet" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 py-2 transition-colors border-b border-slate-100 flex justify-between items-center">
                  Our Fleet <ArrowRight className="w-4 h-4 text-slate-300" />
                </a>
                <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 py-2 transition-colors border-b border-slate-100 flex justify-between items-center">
                  How it Works <ArrowRight className="w-4 h-4 text-slate-300" />
                </a>
                <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 py-2 transition-colors border-b border-slate-100 flex justify-between items-center">
                  Why Us <ArrowRight className="w-4 h-4 text-slate-300" />
                </a>
                <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 py-2 transition-colors border-b border-slate-100 flex justify-between items-center">
                  FAQ <ArrowRight className="w-4 h-4 text-slate-300" />
                </a>
                <a href={facebookUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="bg-blue-600 text-white px-6 py-4 mt-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 w-full text-center">
                  <Facebook className="w-5 h-5" /> Message to Book
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 font-semibold px-4 py-2 rounded-full text-sm mb-8 border border-blue-100">
                <MapPin className="w-4 h-4" /> Located in Nimmanhaemin
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 text-slate-900 tracking-tight">
                Explore <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Chiang Mai</span> <br/>
                On Two Wheels.
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                Premium scooter rentals in the heart of Nimman. Well-maintained fleet, transparent pricing, and exceptional service for your northern Thailand adventure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-xl hover:shadow-blue-600/20 flex items-center justify-center gap-2 text-lg group">
                  <Facebook className="w-5 h-5" /> Book via Facebook
                </a>
                <a href="#fleet" className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold hover:border-slate-900 transition-colors flex items-center justify-center text-lg">
                  View Fleet
                </a>
              </div>
              
              <div className="mt-12 flex items-center gap-6 pt-8 border-t border-slate-100">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" className="w-12 h-12 rounded-full border-4 border-white object-cover" />
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-sm font-semibold text-slate-700">Trusted by 1000+ riders</p>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="relative lg:h-[600px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern scooter in city" 
                className="rounded-[2.5rem] relative z-10 object-cover w-full h-[400px] lg:h-full shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Element */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 md:bottom-12 md:-left-12 bg-white p-5 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-slate-100"
              >
                <div className="bg-blue-600 p-3 rounded-xl text-white">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-semibold">Fully Insured</p>
                  <p className="text-slate-900 font-bold text-lg">Ride with Confidence</p>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Fleet / Pricing */}
      <section id="fleet" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Our Fleet</h2>
                <p className="text-slate-600 text-lg font-medium">Choose the perfect ride for your Chiang Mai adventure. All rentals include 2 helmets and a phone mount.</p>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
                <Check className="w-4 h-4" /> Daily & Monthly Rates Available
              </div>
            </div>
          </FadeIn>

          <AutoScrollCarousel className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-12 -mx-6 pl-6 after:content-[''] after:w-px after:shrink-0 md:mx-auto md:px-0 md:after:hidden md:grid md:grid-cols-3 md:gap-8 hide-scrollbar">
            {[
              { 
                name: "City Cruiser", 
                model: "Honda Click 125i", 
                price: "250", 
                img: "https://upload.wikimedia.org/wikipedia/commons/8/8c/2022_Honda_Click_160_ABS.jpg",
                desc: "Light, nimble, and perfect for navigating Nimman traffic.", 
                features: ["125cc Engine", "Automatic", "Under-seat Storage", "Great Fuel Economy"] 
              },
              { 
                name: "Comfort Touring", 
                model: "Yamaha NMAX 155", 
                price: "400", 
                popular: true, 
                img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Yamaha_nmax_cpd150_YCP.JPG/1280px-Yamaha_nmax_cpd150_YCP.JPG",
                desc: "Extra space and power for longer rides up Doi Suthep.", 
                features: ["155cc Engine", "ABS Brakes", "Large Storage", "USB Charging"] 
              },
              { 
                name: "Premium Explorer", 
                model: "Honda PCX 160", 
                price: "450", 
                img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Honda_PCX125_2011_Front.JPG/1280px-Honda_PCX125_2011_Front.JPG",
                desc: "Smooth, stylish, and incredibly comfortable for two.", 
                features: ["160cc Engine", "Smart Key", "Premium Comfort", "Digital Display"] 
              }
            ].map((plan, i) => (
              <FadeIn key={i} delay={i * 0.15} className="w-[85vw] shrink-0 snap-center md:w-auto md:shrink h-full">
                <div className={`bg-white rounded-[2rem] overflow-hidden border ${plan.popular ? 'border-blue-600 shadow-2xl shadow-blue-900/10 relative md:-translate-y-4' : 'border-slate-200 shadow-sm'} h-full flex flex-col group`}>
                  {plan.popular && (
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wider z-10 shadow-lg">
                      POPULAR
                    </div>
                  )}
                  
                  <div className="h-48 overflow-hidden relative bg-slate-100">
                    <img src={plan.img} alt={plan.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-6 text-white">
                      <h3 className="text-xl font-black">{plan.name}</h3>
                      <p className="text-white/80 font-medium text-sm">{plan.model}</p>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="mb-6 flex items-end gap-1">
                      <span className="text-4xl font-black text-slate-900 tracking-tight">฿{plan.price}</span>
                      <span className="text-slate-500 font-semibold mb-1">/ day</span>
                    </div>
                    
                    <p className="text-slate-600 mb-8 font-medium text-sm leading-relaxed">{plan.desc}</p>
                    
                    <ul className="space-y-3 mb-8 flex-grow">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                          <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className={`w-full py-4 rounded-xl font-bold transition-all text-center flex items-center justify-center gap-2 ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                      <Facebook className="w-4 h-4" /> Reserve Now
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </AutoScrollCarousel>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Simple Rental Process</h2>
              <p className="text-slate-400 text-lg font-medium">We've streamlined our process so you can get on the road faster.</p>
            </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-3 gap-12 relative max-w-5xl mx-auto">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 bg-slate-800 z-0">
              <div className="absolute top-0 left-0 h-full bg-blue-600 w-1/2"></div>
            </div>
            
            {[
              { step: "1", title: "Contact Us", desc: "Message us on Facebook with your dates and preferred bike model." },
              { step: "2", title: "Confirm & Pay", desc: "We'll confirm availability. Pay a small deposit to secure your booking." },
              { step: "3", title: "Pick Up & Ride", desc: "Visit our Nimman shop, grab your keys and helmets, and explore!" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.2} className="relative z-10">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl font-black text-white mb-8 border border-slate-700 shadow-xl relative">
                    {i === 0 && <div className="absolute inset-0 bg-blue-600 rounded-2xl animate-pulse opacity-20"></div>}
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Why Choose Stayments?</h2>
              <p className="text-slate-600 text-lg font-medium mb-12">Located in the vibrant Nimmanhaemin area, we provide top-tier scooters with unmatched customer service.</p>
              
              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Prime Location", desc: "Right in the heart of Nimman, easy to find and convenient for starting your journey." },
                  { icon: ShieldCheck, title: "Well-Maintained", desc: "Our fleet is regularly serviced by professionals to ensure maximum safety and reliability." },
                  { icon: Headset, title: "Local Support", desc: "We're always just a message away if you need assistance, recommendations, or help." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-blue-600">
                      <feature.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                      <p className="text-slate-600 font-medium leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&q=80&w=600" alt="Chiang Mai" className="rounded-3xl w-full h-64 object-cover mt-12" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=600" alt="Scooter details" className="rounded-3xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-2xl text-center border border-slate-100 w-48">
                <div className="text-4xl font-black text-blue-600 mb-1">5.0</div>
                <div className="flex justify-center text-yellow-400 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm font-bold text-slate-900">Facebook Rating</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6 max-w-3xl">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Frequently Asked Questions</h2>
              <p className="text-slate-600 text-lg font-medium">Got questions? We've got answers.</p>
            </div>
          </FadeIn>

          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200">
            {[
              { q: "What documents do I need to rent?", a: "You will need a valid passport (we take a photo) and a driving license. An International Driving Permit (IDP) is highly recommended for legal riding in Thailand." },
              { q: "Is a deposit required?", a: "Yes, we require a small cash deposit (usually 1,000 - 3,000 THB depending on the bike) which is fully refunded upon safe return of the vehicle." },
              { q: "Are helmets included?", a: "Yes, 2 clean and sanitized helmets are included with every rental free of charge." },
              { q: "Do you offer monthly rates?", a: "Absolutely! We offer significant discounts for weekly and monthly rentals. Please message us on Facebook for a custom quote." },
              { q: "What happens if the bike breaks down?", a: "Our bikes are very well maintained, but in the rare event of a breakdown, contact us immediately via Facebook or phone and we will assist you or replace the bike." }
            ].map((faq, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <FAQItem question={faq.q} answer={faq.a} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <FadeIn>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Ready to Ride?</h2>
                <p className="text-slate-300 text-lg mb-10 leading-relaxed font-medium">
                  Message us on Facebook to check availability and reserve your scooter today. We reply fast!
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-400">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Nimmanhaemin, Chiang Mai</p>
                      <p className="text-slate-400 text-sm">Convenient pickup location</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-blue-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Open Daily</p>
                      <p className="text-slate-400 text-sm">Message us anytime</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2} className="flex justify-center md:justify-end">
                <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                    <Facebook className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">Book via Facebook</h3>
                  <p className="text-slate-600 mb-8 font-medium">
                    Fastest way to secure your rental.
                  </p>
                  <a 
                    href={facebookUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                  >
                    <Facebook className="w-5 h-5" /> Send Message
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-16 pb-8 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-3 text-slate-900 font-black text-xl tracking-tight">
              <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                <Bike className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="uppercase tracking-wider text-lg">Stayments</span>
                <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Nimmanhaemin</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-medium text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Stayments Scooter Rentals. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
