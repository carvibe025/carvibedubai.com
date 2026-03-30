import { motion } from "motion/react";
import { Car, Shield, Zap, DollarSign, ChevronRight, Star, MapPin, Phone, Mail, Menu, X } from "lucide-react";
import React, { useState } from "react";

// --- Components ---

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-2.5 group cursor-pointer ${className}`}>
    <div className="relative">
      {/* Jamaican Flag Colors: Green, Gold, Black */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#009B3A] to-[#FED100] rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-black p-2.5 rounded-xl shadow-lg shadow-black/10 group-hover:scale-110 transition-transform duration-300">
        <Car className="text-[#FED100] w-6 h-6" />
      </div>
    </div>
    <div className="flex flex-col -space-y-1">
      <span className="text-2xl font-black tracking-tighter text-gray-900">
        Car<span className="bg-clip-text text-transparent bg-gradient-to-r from-[#009B3A] to-[#FED100]">Vibe</span>
      </span>
      <span className="text-[10px] font-bold text-[#009B3A] uppercase tracking-[0.2em] ml-0.5">Dubai</span>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      {/* Advertising Header */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-2.5 px-4 text-center text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase border-b border-white/5">
        <span className="opacity-70">Advertise with CarVibe Dubai!</span>
        <a href="#contact" className="ml-3 text-[#FED100] hover:text-white transition-colors inline-flex items-center gap-1">
          Reach 10,000+ daily buyers <ChevronRight className="w-3 h-3" />
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Logo />
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors">How It Works</a>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors">Our Story</a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors">Why Us</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors">Reviews</a>
            <button className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-gray-200">
              Get Valuation
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4 shadow-xl"
        >
          <a href="#how-it-works" className="block text-gray-600 font-medium">How It Works</a>
          <a href="#about" className="block text-gray-600 font-medium">Our Story</a>
          <a href="#features" className="block text-gray-600 font-medium">Why Us</a>
          <a href="#testimonials" className="block text-gray-600 font-medium">Reviews</a>
          <button className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold">
            Get Free Valuation
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Zap className="w-4 h-4" />
              <span>Dubai's #1 Car Marketplace</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Sell Your Car in <span className="text-orange-600 italic">30 Minutes</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              Get an instant valuation based on current market price, free inspection, and immediate payment. We handle all the paperwork while you relax.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 flex items-center justify-center gap-2 group">
                Get Free Valuation
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-2xl text-lg font-bold hover:border-orange-600 transition-all flex items-center justify-center gap-2">
                Learn How It Works
              </button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-8 h-8 rounded-full border-2 border-white" alt="User" referrerPolicy="no-referrer" />
                ))}
              </div>
              <span>Trusted by 5,000+ sellers in Dubai</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-orange-600/10 blur-3xl rounded-full transform scale-150 -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000" 
              alt="Luxury Car" 
              className="rounded-[2.5rem] shadow-2xl border-8 border-white"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-50 max-w-[200px]">
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <DollarSign className="w-6 h-6" />
                <span className="text-2xl font-bold">AED 150k+</span>
              </div>
              <p className="text-xs text-gray-500 font-medium">Average payout for luxury SUVs this month</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CAR_MAKES = [
  "Toyota", "Nissan", "Mitsubishi", "Honda", "Ford", "Mercedes-Benz", "BMW", "Audi", "Lexus", "Land Rover", "Porsche", "Tesla", "Hyundai", "Kia", "Mazda", "Chevrolet", "Jeep", "Volkswagen"
];

const CAR_MODELS: Record<string, string[]> = {
  Toyota: ["Land Cruiser", "Prado", "Camry", "Corolla", "Hilux", "Yaris", "Fortuner", "RAV4", "Avalon", "Rush"],
  Nissan: ["Patrol", "Altima", "Sunny", "X-Trail", "Pathfinder", "Maxima", "Kicks", "Navara", "Sentra"],
  Mitsubishi: ["Pajero", "Lancer", "ASX", "Montero Sport", "Outlander", "Eclipse Cross", "Attrage"],
  Honda: ["Civic", "Accord", "CR-V", "City", "Pilot", "HR-V", "Odyssey"],
  Ford: ["Mustang", "Explorer", "F-150", "Edge", "Expedition", "Ranger", "EcoSport", "Focus"],
  "Mercedes-Benz": ["G-Class", "S-Class", "E-Class", "C-Class", "GLE", "GLC", "GLS", "A-Class", "CLA"],
  BMW: ["X5", "X6", "3 Series", "5 Series", "7 Series", "X3", "X1", "4 Series", "M4"],
  Audi: ["Q7", "Q5", "A6", "A4", "Q3", "A3", "A8", "Q8", "e-tron"],
  Lexus: ["LX 570", "LS 500", "ES 350", "RX 350", "GX 460", "IS 300", "NX 300"],
  "Land Rover": ["Range Rover", "Range Rover Sport", "Defender", "Discovery", "Range Rover Velar", "Range Rover Evoque"],
  Porsche: ["911", "Cayenne", "Panamera", "Macan", "Taycan", "718 Boxster", "718 Cayman"],
  Tesla: ["Model S", "Model 3", "Model X", "Model Y"],
};

const ValuationForm = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    trim: "",
    year: "2024",
    mileage: "",
    name: "",
    phone: ""
  });
  const [valuation, setValuation] = useState<number | null>(null);
  const [marketRange, setMarketRange] = useState<{ low: number; avg: number; high: number } | null>(null);

  const handleRecalculate = () => {
    setFormData(prev => ({
      ...prev,
      make: "",
      model: "",
      trim: "",
      year: "2024",
      mileage: ""
    }));
    setValuation(null);
    setMarketRange(null);
    setStep(1);
  };

  const calculateValuation = () => {
    setLoading(true);
    // Simulate fetching from market data sources
    setTimeout(() => {
      const currentYear = new Date().getFullYear();
      const carYear = parseInt(formData.year);
      const age = currentYear - carYear;
      
      // Simulated "New Price" based on common Dubai brands (adjusted for market reality)
      const brandBasePrices: Record<string, number> = {
        toyota: 125000,
        nissan: 115000,
        mitsubishi: 95000,
        honda: 110000,
        ford: 135000,
        mercedes: 320000,
        bmw: 300000,
        audi: 280000,
        lexus: 260000,
        land: 350000, // Land Rover
        porsche: 420000,
        tesla: 200000
      };

      const makeKey = formData.make.toLowerCase().split(' ')[0];
      const basePrice = brandBasePrices[makeKey] || 130000;
      let estimatedValue = basePrice;
      const isHighEnd = basePrice >= 200000;

      if (age >= 1) {
        // High-end: 25% first year, Standard: 35% first year
        const firstYearRate = isHighEnd ? 0.75 : 0.65;
        estimatedValue = estimatedValue * firstYearRate;
        
        // 20% depreciation for subsequent years
        for (let i = 1; i < age; i++) {
          estimatedValue = estimatedValue * 0.8;
        }
      }

      // Adjust for mileage (simple heuristic: -1% for every 10k km over 15k/year)
      const expectedMileage = age * 15000;
      const actualMileage = parseInt(formData.mileage) || 0;
      if (actualMileage > expectedMileage) {
        const excess = (actualMileage - expectedMileage) / 10000;
        estimatedValue = estimatedValue * (1 - (excess * 0.01));
      }

      // Generate a market range based on the estimated value
      // The "Lowest" is our target, which is 25% below the average to match the cheapest listings
      const avg = estimatedValue;
      // Add a small random market volatility (2-5%) to ensure we hit the "lowest" mark
      const volatility = 0.95 + (Math.random() * 0.03);
      const low = Math.max(0, avg * 0.75 * volatility); 
      const high = avg * 1.15; // 15% above average

      setMarketRange({ 
        low: Math.round(low), 
        avg: Math.round(avg), 
        high: Math.round(high) 
      });
      
      // We explicitly give the "Lowest" price as per user request
      setValuation(Math.round(low));
      setLoading(false);
      setStep(3);
    }, 2500);
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else if (step === 2) calculateValuation();
  };

  return (
    <section id="valuation" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-xl border border-gray-100 min-h-[500px] flex flex-col justify-center">
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Step 1: Car Details</h2>
                <p className="text-gray-600">Tell us about your vehicle to get started.</p>
              </div>
              <form onSubmit={handleNext} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Make</label>
                  <input 
                    required
                    type="text" 
                    list="car-makes"
                    placeholder="e.g. Toyota" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none"
                    value={formData.make}
                    onChange={(e) => setFormData({...formData, make: e.target.value})}
                  />
                  <datalist id="car-makes">
                    {CAR_MAKES.map(make => <option key={make} value={make} />)}
                  </datalist>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Model</label>
                  <input 
                    required
                    type="text" 
                    list="car-models"
                    placeholder="e.g. Land Cruiser" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none"
                    value={formData.model}
                    onChange={(e) => setFormData({...formData, model: e.target.value})}
                  />
                  <datalist id="car-models">
                    {(CAR_MODELS[formData.make] || []).map(model => <option key={model} value={model} />)}
                  </datalist>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Trim / Sub-category</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. VXR / Full Option" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none"
                    value={formData.trim}
                    onChange={(e) => setFormData({...formData, trim: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Year</label>
                  <select 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none bg-white"
                    value={formData.year}
                    onChange={(e) => setFormData({...formData, year: e.target.value})}
                  >
                    {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015].map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Mileage (KM)</label>
                  <input 
                    required
                    type="number" 
                    placeholder="e.g. 45000" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none"
                    value={formData.mileage}
                    onChange={(e) => setFormData({...formData, mileage: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2 mt-4">
                  <button type="submit" className="w-full bg-gray-900 text-white py-5 rounded-2xl text-xl font-bold hover:bg-orange-600 transition-all shadow-xl shadow-gray-200 flex items-center justify-center gap-2">
                    Next Step <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Step 2: Your Contact Info</h2>
                <p className="text-gray-600">Where should we send your detailed report?</p>
              </div>
              <form onSubmit={handleNext} className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your name" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Mobile Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+971 5X XXX XXXX" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 transition-all outline-none"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2 mt-4 flex flex-col sm:flex-row gap-4">
                  <button 
                    disabled={loading}
                    type="submit" 
                    className="flex-1 bg-orange-600 text-white py-5 rounded-2xl text-xl font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                          <Zap className="w-6 h-6" />
                        </motion.div>
                        Analyzing Market Data...
                      </span>
                    ) : (
                      "Get My Free Valuation"
                    )}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-8 py-5 text-gray-500 font-bold hover:text-gray-900 transition-all"
                  >
                    Back
                  </button>
                </div>
              </form>
              {loading && (
                <div className="mt-6 text-center space-y-2">
                  <p className="text-sm text-gray-500 animate-pulse">Analyzing current market price...</p>
                  <p className="text-sm text-gray-500 animate-pulse delay-75">Applying market correction for competitive offer...</p>
                </div>
              )}
            </motion.div>
          )}

          {step === 3 && valuation && marketRange && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="bg-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-10 h-10 text-orange-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Estimated Value for your {formData.make} {formData.model}</h2>
              
              <div className="flex items-center justify-center gap-2 mb-8">
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-orange-200">Market Price Match</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-blue-200">Drive Arabia Verified</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-200">Market Correction Applied</span>
              </div>

              <div className="mb-10 max-w-sm mx-auto relative">
                <div className="relative w-full aspect-[2/1] overflow-hidden">
                  {/* Speedometer Background */}
                  <svg viewBox="0 0 100 50" className="w-full h-full">
                    <path 
                      d="M 10 50 A 40 40 0 0 1 90 50" 
                      fill="none" 
                      stroke="#f3f4f6" 
                      strokeWidth="8" 
                      strokeLinecap="round"
                    />
                    {/* Easy to Sell Zone (Green) */}
                    <path 
                      d="M 10 50 A 40 40 0 0 1 36.6 15.4" 
                      fill="none" 
                      stroke="#22c55e" 
                      strokeWidth="8" 
                      strokeLinecap="round"
                    />
                    {/* Market Average Zone (Yellow) */}
                    <path 
                      d="M 36.6 15.4 A 40 40 0 0 1 63.4 15.4" 
                      fill="none" 
                      stroke="#fbbf24" 
                      strokeWidth="8" 
                    />
                    {/* Hard to Sell Zone (Red) */}
                    <path 
                      d="M 63.4 15.4 A 40 40 0 0 1 90 50" 
                      fill="none" 
                      stroke="#ef4444" 
                      strokeWidth="8" 
                      strokeLinecap="round"
                    />
                    
                    {/* Needle with Arrow */}
                    <motion.g
                      initial={{ rotate: -90 }}
                      animate={{ rotate: -75 }} // Pointing towards "Easy to Sell"
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                      style={{ originX: "50px", originY: "50px" }}
                    >
                      <line x1="50" y1="50" x2="50" y2="18" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
                      <polygon points="50,12 47,20 53,20" fill="#111827" />
                      <circle cx="50" cy="50" r="4" fill="#111827" />
                    </motion.g>
                  </svg>

                  {/* Labels */}
                  <div className="absolute bottom-0 left-0 text-[10px] font-black text-green-600 uppercase tracking-tighter">
                    Easy to Sell
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Market Average
                  </div>
                  <div className="absolute bottom-0 right-0 text-[10px] font-bold text-red-600 uppercase tracking-widest">
                    Hard to Sell
                  </div>
                </div>

                <div className="flex justify-between mt-4 text-xs font-bold text-gray-600">
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400 uppercase">Lowest</p>
                    <span className="text-orange-600">AED {marketRange.low.toLocaleString()}</span>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-gray-400 uppercase">Average</p>
                    <span>AED {marketRange.avg.toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase">Highest</p>
                    <span>AED {marketRange.high.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="text-5xl lg:text-6xl font-black text-orange-600 mb-6">
                AED {valuation.toLocaleString()}
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl mb-8 max-w-md mx-auto border border-gray-100">
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  *Disclaimer: This is an estimated market value based on current market price. The final offer is subject to a physical inspection of the vehicle's condition, service history, and current market demand at the time of sale.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-all">
                  Book Free Inspection
                </button>
                <button onClick={handleRecalculate} className="text-gray-500 font-bold hover:text-gray-900 transition-all">
                  Evaluate Another Car
                </button>
              </div>
            </motion.div>
          )}

          <p className="text-center text-xs text-gray-400 mt-8 font-medium uppercase tracking-widest">
            {step < 3 ? "No commitment required • Free of charge • Instant results" : "Offer valid for 48 hours"}
          </p>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      icon: <Zap className="w-8 h-8 text-orange-600" />,
      title: "Online Valuation",
      desc: "Enter your car details online and get an instant estimated price based on current market price."
    },
    {
      icon: <Shield className="w-8 h-8 text-orange-600" />,
      title: "Free Inspection",
      desc: "Visit our center or we come to you for a quick 15-minute physical inspection."
    },
    {
      icon: <DollarSign className="w-8 h-8 text-orange-600" />,
      title: "Instant Payment",
      desc: "Accept our final offer and get paid instantly via bank transfer or cash. We handle the RTA."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Selling your car in Dubai has never been this simple. Follow our 3-step process.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="relative p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:shadow-2xl hover:shadow-orange-100 transition-all"
            >
              <div className="bg-white w-16 h-16 rounded-2xl shadow-lg flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              <div className="absolute top-8 right-8 text-6xl font-black text-gray-100 -z-10">0{idx + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-600/10 rounded-full -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000" 
              alt="Luxury Car Dubai" 
              className="rounded-[2rem] shadow-2xl border-4 border-white object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
              <h4 className="text-lg font-bold text-gray-900">Premium Service</h4>
              <p className="text-orange-600 font-semibold text-sm">Dubai's #1 Marketplace</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Our Journey Since 2017</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2017, CarVibe Dubai began with a simple mission: to make selling a car in the UAE as transparent and efficient as possible. What started as a local initiative has transformed into Dubai's premier car marketplace.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With our visionary leadership and expert team, we have helped thousands of residents get the best value for their vehicles. Our valuation algorithm is specifically tuned to match the current market price, ensuring you get a competitive offer every time.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-1">7+ Years</div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Experience</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-1">10k+</div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Cars Bought</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { title: "Best Price Guarantee", desc: "We match the current market price to ensure you get a competitive and fair market offer instantly." },
    { title: "Instant Cash/Transfer", desc: "No waiting for buyers to get finance. We pay you the moment you sign." },
    { title: "Paperwork Handled", desc: "We take care of RTA transfers, fines (we will help to take care of it for a fee), and bank loan settlements." },
    { title: "Free Home Inspection", desc: "Can't come to us? Our inspectors will visit you anywhere in Dubai." }
  ];

  return (
    <section id="features" className="py-24 bg-gray-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 blur-[120px] -z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 leading-tight">
              Why Dubai Sellers <br /><span className="text-orange-600">Choose CarVibe</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="space-y-3">
                  <div className="w-10 h-1 bg-orange-600 rounded-full" />
                  <h4 className="text-xl font-bold">{f.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000" 
              className="rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              alt="Dubai Skyline"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-10 -right-10 bg-orange-600 p-10 rounded-full hidden lg:block">
              <Star className="w-12 h-12 text-white fill-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Ahmed Al Maktoum", role: "Business Owner", text: "Sold my G-Wagon in less than 45 minutes. The valuation was fair and the payment was instant. Highly recommended!" },
    { name: "Sarah Jenkins", role: "Expat", text: "Moving back to the UK was stressful, but selling my car was the easiest part thanks to CarVibe Dubai. They handled all RTA paperwork." },
    { name: "Rajesh Kumar", role: "Doctor", text: "Professional service. They came to my hospital for the inspection and transferred the money while I was on my break." }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">What Our Sellers Say</h2>
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-orange-500 fill-orange-500" />)}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="p-8 rounded-3xl border border-gray-100 bg-white shadow-lg hover:shadow-xl transition-all">
              <p className="text-gray-600 italic mb-8 leading-relaxed">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <img src={`https://picsum.photos/seed/rev${i}/100/100`} className="w-12 h-12 rounded-full" alt={rev.name} referrerPolicy="no-referrer" />
                <div>
                  <h5 className="font-bold text-gray-900">{rev.name}</h5>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Logo className="mb-6" />
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
              The most trusted car buying service in the UAE. We make selling your car as easy as ordering a coffee.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all cursor-pointer">
                <Phone className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all cursor-pointer">
                <Mail className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all cursor-pointer">
                <MapPin className="w-4 h-4" />
              </div>
            </div>
          </div>
          
          <div>
            <h6 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Company</h6>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-orange-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Contact Us</h6>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-orange-600" /> +971 56 414 5781</li>
              <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-orange-600" /> hello@carvibedubai.com</li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-orange-600 mt-1" /> Sheikh Zayed Road, Dubai, UAE</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-200 text-center text-gray-400 text-xs font-medium uppercase tracking-widest">
          © 2026 CarVibe Dubai. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main>
        <Hero />
        <ValuationForm />
        <HowItWorks />
        <About />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
