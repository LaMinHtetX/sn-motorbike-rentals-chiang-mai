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
  Navigation,
  Phone,
  MessageCircle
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
    <div className="border-b border-zinc-800 py-5">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex justify-between items-center w-full text-left font-semibold text-lg text-white focus:outline-none group"
      >
        <span className="group-hover:text-amber-500 transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-zinc-800 group-hover:bg-amber-500/10 transition-colors ${isOpen ? 'bg-amber-500/20 text-amber-500' : 'text-zinc-400'}`}>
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
            <p className="pt-4 pb-2 text-zinc-400 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const googleMapsUrl = "https://www.google.com/maps/place/SN+Motorbike+Rentals+Chiang+Mai/data=!4m7!3m6!1s0x30da3bb1f19000b9:0x31034f1181fc111c!8m2!3d18.7986733!4d98.975576!16s%2Fg%2F11jz316d_c!19sChIJuQCQ8bE72jARHBH8gRFPAzE?authuser=0&hl=en&rclk=1";
  
  const phoneNumber = "+66625638068"; 
  const whatsappUrl = `https://wa.me/66625638068`;
  const lineUrl = "https://line.me/ti/p/~0625638068";

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-amber-500 selection:text-zinc-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-zinc-950/90 backdrop-blur-md z-50 border-b border-zinc-800 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 text-white font-black text-xl tracking-tight">
            <div className="w-10 h-10 bg-amber-500 text-zinc-950 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Bike className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="uppercase tracking-wider text-lg">SN Motorbike Rentals</span>
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase">Chiang Mai</span>
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 font-semibold text-sm text-zinc-400">
            <a href="#fleet" className="hover:text-amber-500 transition-colors">Our Fleet</a>
            <a href="#how-it-works" className="hover:text-amber-500 transition-colors">How it Works</a>
            <a href="#features" className="hover:text-amber-500 transition-colors">Why Us</a>
            <a href="#faq" className="hover:text-amber-500 transition-colors">FAQ</a>
          </div>
          
          <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-zinc-950 px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-amber-500 transition-colors shadow-md hidden md:flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Find Us
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 -mr-2 text-white hover:text-amber-500 transition-colors"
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
              className="md:hidden bg-zinc-950 border-b border-zinc-800 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-6 gap-4 font-semibold text-base text-white">
                <a href="#fleet" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-500 py-2 transition-colors border-b border-zinc-800 flex justify-between items-center">
                  Our Fleet <ArrowRight className="w-4 h-4 text-zinc-600" />
                </a>
                <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-500 py-2 transition-colors border-b border-zinc-800 flex justify-between items-center">
                  How it Works <ArrowRight className="w-4 h-4 text-zinc-600" />
                </a>
                <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-500 py-2 transition-colors border-b border-zinc-800 flex justify-between items-center">
                  Why Us <ArrowRight className="w-4 h-4 text-zinc-600" />
                </a>
                <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-500 py-2 transition-colors border-b border-zinc-800 flex justify-between items-center">
                  FAQ <ArrowRight className="w-4 h-4 text-zinc-600" />
                </a>
                
                <div className="flex flex-col gap-3 mt-4">
                  <a href={`tel:${phoneNumber}`} className="bg-white text-zinc-950 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-white/10 w-full text-center">
                    <Phone className="w-5 h-5" /> Call Us
                  </a>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-amber-500 text-zinc-950 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 w-full text-center">
                    <MessageCircle className="w-5 h-5" /> WhatsApp
                  </a>
                  <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="bg-[#00B900] text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#00B900]/20 w-full text-center">
                    <MessageCircle className="w-5 h-5" /> LINE
                  </a>
                  <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="bg-zinc-800 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-zinc-800/20 w-full text-center border border-zinc-700">
                    <MapPin className="w-5 h-5" /> Find Us on Map
                  </a>
                </div>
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
              <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 font-semibold px-4 py-2 rounded-full text-sm mb-8 border border-amber-500/20">
                <MapPin className="w-4 h-4" /> 18 Sermsuk Rd, Chiang Mai
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 text-white tracking-tight">
                Top Rated <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">Motorbike Rentals</span> <br/>
                in Chiang Mai.
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed font-medium">
                "The bikes are well maintained, shined and ready to ride." Join over 152 happy customers who rated us 4.9 stars on Google.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
                <a href={`tel:${phoneNumber}`} className="bg-white text-zinc-950 px-6 py-4 rounded-xl font-bold hover:bg-zinc-200 transition-all shadow-xl hover:shadow-white/20 flex items-center justify-center gap-2 text-lg group flex-1">
                  <Phone className="w-5 h-5" /> Call Now
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-amber-500 text-zinc-950 px-6 py-4 rounded-xl font-bold hover:bg-amber-400 transition-all shadow-xl hover:shadow-amber-500/20 flex items-center justify-center gap-2 text-lg group flex-1">
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </a>
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="bg-zinc-900 text-white border-2 border-zinc-800 px-6 py-4 rounded-xl font-bold hover:border-zinc-600 transition-colors flex items-center justify-center gap-2 text-lg group flex-1">
                  <MapPin className="w-5 h-5" /> Directions
                </a>
              </div>
              
              <div className="mt-12 flex items-center gap-6 pt-8 border-t border-zinc-800">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="Customer" className="w-12 h-12 rounded-full border-4 border-zinc-950 object-cover" />
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-400 mb-1 items-center gap-1">
                    <span className="text-white font-black text-lg mr-1">4.9</span>
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`w-4 h-4 ${i === 5 ? 'fill-amber-400/50' : 'fill-current'}`} />)}
                  </div>
                  <p className="text-sm font-semibold text-zinc-500">Based on 152 Google Reviews</p>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="relative lg:h-[600px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-yellow-500/10 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern motorcycle in city" 
                className="rounded-[2.5rem] relative z-10 object-cover w-full h-[400px] lg:h-full shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Element */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 md:bottom-12 md:-left-12 bg-zinc-900 p-5 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-zinc-800"
              >
                <div className="bg-amber-500 p-3 rounded-xl text-zinc-950">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="text-sm text-zinc-400 font-semibold">Top Rated Service</p>
                  <p className="text-white font-bold text-lg">152+ Happy Riders</p>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Fleet / Pricing */}
      <section id="fleet" className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Our Fleet</h2>
                <p className="text-zinc-400 text-lg font-medium">Choose the perfect ride for your Chiang Mai adventure. All rentals include 2 helmets and a phone mount.</p>
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-amber-400 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/20">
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
                desc: "Light, nimble, and perfect for navigating Chiang Mai traffic.", 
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
                <div className={`bg-zinc-900 rounded-[2rem] overflow-hidden border ${plan.popular ? 'border-amber-500 shadow-2xl shadow-amber-900/10 relative md:-translate-y-4' : 'border-zinc-800 shadow-sm'} h-full flex flex-col group`}>
                  {plan.popular && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-zinc-950 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider z-10 shadow-lg">
                      POPULAR
                    </div>
                  )}
                  
                  <div className="h-48 overflow-hidden relative bg-zinc-800">
                    <img src={plan.img} alt={plan.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-6 text-white">
                      <h3 className="text-xl font-black">{plan.name}</h3>
                      <p className="text-white/80 font-medium text-sm">{plan.model}</p>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="mb-6 flex items-end gap-1">
                      <span className="text-4xl font-black text-white tracking-tight">฿{plan.price}</span>
                      <span className="text-zinc-500 font-semibold mb-1">/ day</span>
                    </div>
                    
                    <p className="text-zinc-400 mb-8 font-medium text-sm leading-relaxed">{plan.desc}</p>
                    
                    <ul className="space-y-3 mb-8 flex-grow">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-3 text-zinc-300 font-medium text-sm">
                          <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 flex-shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`w-full py-4 rounded-xl font-bold transition-all text-center flex items-center justify-center gap-2 ${plan.popular ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20' : 'bg-zinc-800 text-white hover:bg-zinc-700'}`}>
                      <MessageCircle className="w-4 h-4" /> WhatsApp to Reserve
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </AutoScrollCarousel>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-zinc-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Simple Rental Process</h2>
              <p className="text-zinc-400 text-lg font-medium">We've streamlined our process so you can get on the road faster.</p>
            </div>
          </FadeIn>
          
          <div className="grid md:grid-cols-3 gap-12 relative max-w-5xl mx-auto">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 bg-zinc-800 z-0">
              <div className="absolute top-0 left-0 h-full bg-amber-500 w-1/2"></div>
            </div>
            
            {[
              { step: "1", title: "Contact Us", desc: "Message us on WhatsApp with your dates and preferred bike model." },
              { step: "2", title: "Confirm & Pay", desc: "We'll confirm availability. Pay a small deposit to secure your booking." },
              { step: "3", title: "Pick Up & Ride", desc: "Visit our shop, grab your keys and helmets, and explore!" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.2} className="relative z-10">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-zinc-900 rounded-2xl flex items-center justify-center text-2xl font-black text-white mb-8 border border-zinc-800 shadow-xl relative">
                    {i === 0 && <div className="absolute inset-0 bg-amber-500 rounded-2xl animate-pulse opacity-20"></div>}
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Why Choose SN Motorbike Rentals?</h2>
              <p className="text-zinc-400 text-lg font-medium mb-12">Located in the vibrant area, we provide top-tier motorcycles with unmatched customer service.</p>
              
              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Prime Location", desc: "Right in the heart of Chiang Mai, easy to find and convenient for starting your journey." },
                  { icon: ShieldCheck, title: "Well-Maintained", desc: "Our fleet is regularly serviced by professionals to ensure maximum safety and reliability." },
                  { icon: Headset, title: "Local Support", desc: "We're always just a message away if you need assistance, recommendations, or help." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-amber-500">
                      <feature.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                      <p className="text-zinc-400 font-medium leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&q=80&w=600" alt="Chiang Mai" className="rounded-3xl w-full h-64 object-cover mt-12" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=600" alt="Motorcycle details" className="rounded-3xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-zinc-950 p-6 rounded-2xl shadow-2xl text-center border border-zinc-800 w-48">
                <div className="text-4xl font-black text-amber-500 mb-1">4.9</div>
                <div className="flex justify-center text-amber-400 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`w-4 h-4 ${i === 5 ? 'fill-amber-400/50' : 'fill-current'}`} />)}
                </div>
                <p className="text-sm font-bold text-white">Google Rating</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="container mx-auto px-6 max-w-3xl">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Frequently Asked Questions</h2>
              <p className="text-zinc-400 text-lg font-medium">Got questions? We've got answers.</p>
            </div>
          </FadeIn>

          <div className="bg-zinc-900 rounded-3xl p-6 md:p-10 shadow-sm border border-zinc-800">
            {[
              { q: "What documents do I need to rent?", a: "You will need a valid passport (we take a photo) and a driving license. An International Driving Permit (IDP) is highly recommended for legal riding in Thailand." },
              { q: "Is a deposit required?", a: "Yes, we require a small cash deposit (usually 1,000 - 3,000 THB depending on the bike) which is fully refunded upon safe return of the vehicle." },
              { q: "Are helmets included?", a: "Yes, 2 clean and sanitized helmets are included with every rental free of charge." },
              { q: "Do you offer monthly rates?", a: "Absolutely! We offer significant discounts for weekly and monthly rentals. Please message us on WhatsApp for a custom quote." },
              { q: "What happens if the bike breaks down?", a: "Our bikes are very well maintained, but in the rare event of a breakdown, contact us immediately via WhatsApp or phone and we will assist you or replace the bike." }
            ].map((faq, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <FAQItem question={faq.q} answer={faq.a} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-zinc-900 rounded-[3rem] p-8 md:p-16 overflow-hidden relative border border-zinc-800">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <FadeIn>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Ready to Ride?</h2>
                <p className="text-zinc-300 text-lg mb-10 leading-relaxed font-medium">
                  Message us on WhatsApp or call to check availability and reserve your motorcycle today. We reply fast!
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-amber-500">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">18 Sermsuk Rd, Chiang Mai</p>
                      <p className="text-zinc-400 text-sm">Convenient pickup location</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-amber-500">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Open Daily until 7:00 PM</p>
                      <p className="text-zinc-400 text-sm">Message us anytime</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2} className="flex justify-center md:justify-end">
                <div className="bg-zinc-800 p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border border-zinc-700">
                  <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 mx-auto mb-6">
                    <Phone className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-3">Get in Touch</h3>
                  <p className="text-zinc-400 mb-8 font-medium">
                    Fastest way to secure your rental.
                  </p>
                  <div className="flex flex-col gap-3">
                    <a 
                      href={`tel:${phoneNumber}`}
                      className="w-full bg-white text-zinc-950 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all shadow-lg shadow-white/10 flex items-center justify-center gap-2"
                    >
                      <Phone className="w-5 h-5" /> Call {phoneNumber}
                    </a>
                    <a 
                      href={whatsappUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-amber-500 text-zinc-950 py-3 rounded-xl font-bold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" /> WhatsApp
                    </a>
                    <a 
                      href={lineUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-[#00B900] text-white py-3 rounded-xl font-bold hover:bg-[#00A000] transition-all shadow-lg shadow-[#00B900]/20 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" /> LINE
                    </a>
                    <a 
                      href={googleMapsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-zinc-900 text-white py-3 rounded-xl font-bold hover:bg-zinc-700 transition-all shadow-lg shadow-zinc-900/20 flex items-center justify-center gap-2 border border-zinc-700"
                    >
                      <MapPin className="w-5 h-5" /> Find Us on Map
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 pt-16 pb-8 border-t border-zinc-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-3 text-white font-black text-xl tracking-tight">
              <div className="w-10 h-10 bg-amber-500 text-zinc-950 rounded-xl flex items-center justify-center">
                <Bike className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="uppercase tracking-wider text-lg">SN Motorbike Rentals</span>
                <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Chiang Mai</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-zinc-900 text-zinc-400 rounded-full flex items-center justify-center hover:bg-amber-500 hover:text-zinc-950 transition-colors border border-zinc-800">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-medium text-zinc-500 text-sm">
            <p>&copy; {new Date().getFullYear()} SN Motorbike Rentals Chiang Mai. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
