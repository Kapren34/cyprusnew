
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Send, MessageCircle, ArrowRight, Star, 
  ChevronDown, Phone, ShieldCheck, CheckCircle, MapPin, Compass, Camera, HelpCircle, Users
} from 'lucide-react';
import { 
  PHONE_NUMBER, DISPLAY_PHONE, WHATSAPP_BASE_URL, 
  DEFAULT_WHATSAPP_MSG, SERVICES, FEATURES, 
  TESTIMONIALS, FAQS 
} from './constants';
import { ServiceType } from './types';

const ScrollReveal = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const LiveSocialProof = () => {
  const [liveCount, setLiveCount] = useState(() => Math.floor(Math.random() * 5) + 1);
  useEffect(() => {
    const t = setInterval(() => setLiveCount(Math.floor(Math.random() * 5) + 1), 45000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-8 sm:mt-10 text-sm sm:text-base">
      <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm px-4 py-2.5 rounded-full border border-white/10">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="text-gray-300 font-medium">
          Şu anda <span className="text-white font-bold">{liveCount}</span> kişi teklif alıyor
        </span>
      </div>
      <div className="inline-flex items-center space-x-2 text-gray-400">
        <Users size={16} className="text-orange-500/80" />
        <span>Son 24 saatte <span className="text-white font-bold">47</span> işlem tamamlandı</span>
      </div>
    </div>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'dark-glass py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 group cursor-pointer">
          <div className="bg-orange-600 p-1.5 rounded-lg shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-extrabold tracking-tighter text-white">
            CYPRUS<span className="text-orange-500">NEW</span>TOUR
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-xs font-bold tracking-widest uppercase">
          <a href="#hizmetler" className="text-gray-300 hover:text-orange-500 transition-colors">Hizmetlerimiz</a>
          <a href="#neden-biz" className="text-gray-300 hover:text-orange-500 transition-colors">Neden Biz?</a>
          <a href="#galeri" className="text-gray-300 hover:text-orange-500 transition-colors">Kıbrıs'ı Keşfet</a>
          <a href="#teklif-al" className="text-gray-300 hover:text-orange-500 transition-colors">Teklif Al</a>
          <a href="#sss" className="text-gray-300 hover:text-orange-500 transition-colors">SSS</a>
          <a 
            href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MSG)}`}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-all shadow-xl hover:shadow-orange-500/20"
          >
            <MessageCircle size={18} />
            <span>{DISPLAY_PHONE}</span>
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-t border-gray-800 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen shadow-2xl' : 'max-h-0'}`}>
        <div className="flex flex-col p-6 space-y-4">
          <a href="#hizmetler" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Hizmetlerimiz</a>
          <a href="#neden-biz" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Neden Biz?</a>
          <a href="#galeri" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Galeri</a>
          <a href="#teklif-al" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Teklif Al</a>
          <a href="#sss" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Sık Sorulan Sorular</a>
          <a 
            href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MSG)}`}
            className="bg-orange-600 text-center py-4 rounded-xl text-white font-bold text-lg"
          >
            WhatsApp'tan Hemen Yaz
          </a>
        </div>
      </div>
    </nav>
  );
};

const HERO_WORDS = ['Ayrıcalıklı', 'Güvenli', 'Hızlı', 'Kolay'];

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWordIndex((i) => (i + 1) % HERO_WORDS.length), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-[#050505] z-10"></div>
        <div className="absolute inset-0 overflow-hidden">
          <video
            className="w-full h-full object-cover scale-110"
            src="/videos/hero.mp4.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-20 text-center">
        <div className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-xl px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-6 sm:mb-8 border border-white/20">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
          </span>
          <span className="text-[10px] sm:text-xs md:text-sm font-black tracking-[0.2em] uppercase text-white">Akdeniz'in Yıldızı Kıbrıs'tasınız</span>
        </div>
        
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-6 sm:mb-8 leading-[1.1] tracking-tighter text-white">
          <span className="block">Cyprus New Tour ile Kıbrıs'ı</span>
          <span className="text-transparent bg-clip-text gold-gradient drop-shadow-2xl inline-block min-w-[5ch] sm:min-w-[6ch] md:min-w-[8ch] transition-all duration-500">
            {HERO_WORDS[wordIndex]}
          </span>
          <span className="block">Yaşayın</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-2xl lg:text-3xl text-gray-200 max-w-4xl mx-auto mb-10 sm:mb-12 md:mb-14 leading-relaxed font-light tracking-tight">
          Bilet ve Sigorta İşlemlerinizde <span className="font-bold border-b-2 border-orange-500">Resmi ve Hızlı</span> Çözüm Noktanız.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 md:space-x-8">
          <a 
            href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MSG)}`}
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white text-lg sm:text-xl font-black px-10 sm:px-14 py-5 sm:py-7 rounded-[2rem] flex items-center justify-center space-x-3 sm:space-x-4 transition-all transform hover:scale-105 shadow-[0_25px_60px_-15px_rgba(234,88,12,0.5)]"
          >
            <MessageCircle className="w-8 h-8" />
            <span>Anında WhatsApp Destek</span>
          </a>
          <a 
            href="#hizmetler"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white text-lg sm:text-xl font-bold px-10 sm:px-14 py-5 sm:py-7 rounded-[2rem] border border-white/20 backdrop-blur-xl transition-all flex items-center justify-center group"
          >
            <span>Hizmetlerimizi Keşfet</span>
            <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-3 transition-transform" />
          </a>
        </div>
        <LiveSocialProof />
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce hidden md:block opacity-40">
        <ChevronDown className="text-white w-12 h-12" />
      </div>
    </section>
  );
};

const Services = () => {
  const serviceImages = [
    "https://i.pinimg.com/736x/ff/1f/38/ff1f385c14a39abe91cc3d314f5fc7a1.jpg", // Uçak
    "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=1200", // Gemi
    "https://www.sigortadunyasi.com.tr/wp-content/uploads/2025/04/trafik-banner.jpg"  // Sigorta
  ];

  return (
    <section id="hizmetler" className="py-20 sm:py-24 md:py-32 bg-[#050505]">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16 sm:mb-20 md:mb-24">
          <div className="inline-block p-4 bg-orange-600/10 rounded-3xl mb-6 text-orange-500">
            <Compass size={40} className="animate-[spin_4s_linear_infinite]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 sm:mb-8 tracking-tighter">İhtiyacınız Olan <span className="text-orange-500">Her Şey</span></h2>
          <p className="text-gray-500 text-base sm:text-lg md:text-xl font-light max-w-2xl mx-auto">Kıbrıs seyahatinizi sorunsuz, güvenli ve dijital bir deneyime dönüştürüyoruz.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {SERVICES.map((s, i) => (
            <div key={i} className="group relative bg-[#0f0f0f] rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] border border-gray-800/30 hover:border-orange-500/50 transition-all duration-700 overflow-hidden shadow-2xl min-h-[420px] sm:min-h-[480px] lg:min-h-[500px]">
              <div className="absolute inset-0 z-0">
                <img src={serviceImages[i]} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000" alt={s.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-transparent"></div>
              </div>
              
              <div className="relative z-10 p-8 sm:p-10 lg:p-14 h-full flex flex-col justify-between">
                <div>
                  <div className="mb-10 transform group-hover:-translate-y-2 transition-transform duration-500">
                    <div className="bg-orange-600/20 w-20 h-20 rounded-3xl flex items-center justify-center text-orange-500 shadow-xl group-hover:bg-orange-600 group-hover:text-white transition-all">
                      {s.icon}
                    </div>
                  </div>
                  <h4 className="text-3xl font-black text-white mb-6 group-hover:text-orange-500 transition-colors">{s.title}</h4>
                  <p className="text-gray-400 leading-relaxed text-lg font-light group-hover:text-gray-200 transition-colors">{s.description}</p>
                </div>
                
                <a 
                  href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(s.msg)}`}
                  className="mt-12 w-full bg-white/5 group-hover:bg-orange-600 text-white font-black py-6 rounded-3xl border border-white/10 group-hover:border-transparent transition-all flex items-center justify-center space-x-3 shadow-xl"
                >
                  <span>Teklif Al & Rezerve Et</span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

const GIRNE_SPECIAL_IMG = "https://blog.tatildukkani.com/wp-content/uploads/2023/01/girne-limani.jpg";
const BELLAPAIS_IMG = "https://kibris101.com/wp-content/uploads/bellapais-manastiri-girne.jpg";
const ALTINKUM_IMG = "https://kibris101.com/wp-content/uploads/Golden-Beach-Altinkum-Sahili-600x600.jpg";
const BESPARMAK_IMG = "https://www.visitncy.com/wp-content/uploads/2020/04/Besparmak-Mountains1.jpg";

const ImageDivider = () => (
  <ScrollReveal>
  <section className="relative h-[320px] sm:h-[420px] md:h-[600px] lg:h-[800px] overflow-hidden">
    <div className="absolute inset-0 bg-fixed bg-cover bg-center" style={{ backgroundImage: `url('${GIRNE_SPECIAL_IMG}')` }}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-8xl font-black text-white mb-8 leading-none tracking-tighter">Girne'nin <br/> Büyülü <span className="text-orange-500">Ruhunu</span> Keşfedin</h2>
            <p className="text-white/80 text-xl md:text-2xl font-light mb-10 leading-relaxed italic">"Denizin ve tarihin buluştuğu noktada, CyprusNewTour ile güvenli adımlar atın."</p>
            <div className="w-32 h-2 bg-orange-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  </ScrollReveal>
);

const Gallery = () => {
  const locations = [
    { 
      name: "Girne Yat Limanı", 
      img: GIRNE_SPECIAL_IMG 
    },
    { 
      name: "Bellapais Manastırı", 
      img: BELLAPAIS_IMG 
    },
    { 
      name: "Altın Kum Sahili", 
      img: ALTINKUM_IMG 
    },
    { 
      name: "Beşparmak Dağları", 
      img: BESPARMAK_IMG 
    }
  ];

  return (
    <section id="galeri" className="py-20 sm:py-24 md:py-32 bg-[#050505]">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 md:mb-20 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center space-x-3 text-orange-500 mb-6">
              <Camera size={24} />
              <span className="font-black uppercase tracking-[0.3em] text-sm">Görsel Tur</span>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black text-white">Adanın <span className="text-orange-500">En Şık</span> Köşeleri</h3>
          </div>
          <p className="text-gray-500 text-base sm:text-lg font-light md:max-w-xs italic md:text-right">
            Siz sadece anın tadını çıkarın, ulaşım ve güvenliğinizi biz hallederiz.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {locations.map((loc, i) => (
            <div key={i} className="group relative h-[320px] sm:h-[420px] md:h-[500px] rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden shadow-2xl cursor-pointer">
              <img src={loc.img} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000" alt={loc.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-10 left-10">
                <p className="text-white font-black text-2xl tracking-tight">{loc.name}</p>
                <div className="w-0 group-hover:w-full h-1 bg-orange-500 transition-all duration-500 mt-2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section id="neden-biz" className="py-20 sm:py-24 md:py-32 relative overflow-hidden bg-[#080808]">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="bg-[#0f0f0f] p-8 sm:p-12 md:p-20 lg:p-28 rounded-[3.5rem] sm:rounded-[4.5rem] lg:rounded-[5rem] border border-white/5 relative overflow-hidden shadow-3xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/10 blur-[180px] -z-10 rounded-full"></div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2">
              <span className="text-orange-500 font-black tracking-widest uppercase text-xs sm:text-sm mb-6 sm:mb-8 block">Neden Kıbrıs'ın Tercihiyiz?</span>
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 sm:mb-10 md:mb-12 leading-tight tracking-tighter">
                Yeni Nesil <br/> <span className="text-orange-600">Acente Deneyimi</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
                {FEATURES.map((f, i) => (
                  <div key={i} className="flex flex-col space-y-5 group">
                    <div className="bg-white/5 w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-orange-500 group-hover:bg-orange-600 group-hover:text-white group-hover:rotate-6 transition-all duration-300 shadow-lg">
                      {f.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-xl mb-3 tracking-tight">{f.title}</h5>
                      <p className="text-sm text-gray-500 leading-relaxed font-light">Resmi lisanslı hizmetimizle Kıbrıs'taki her adımınız güvence altında.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-10 bg-orange-600/15 blur-3xl rounded-full animate-pulse"></div>
              <img 
                src="https://turizmpress.com/wp-content/uploads/2020/01/seyahat-acentas%C4%B1-e1579003546576.jpg" 
                className="rounded-[4rem] relative z-10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/10 grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
                alt="Premium Travel Management"
              />
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: ServiceType.FLIGHT,
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = `Teklif Talebi:\nAd Soyad: ${formData.name}\nTelefon: ${formData.phone}\nHizmet: ${formData.service}\nTarih: ${formData.date}\nMesaj: ${formData.message}`;
    window.open(`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
  };

  return (
    <section id="teklif-al" className="py-20 sm:py-24 md:py-32 bg-[#050505]">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-white mb-8 sm:mb-10 tracking-tighter">Dakikalar <br/>İçinde <span className="text-orange-600 italic">Hazırız</span></h2>
            <p className="text-gray-400 text-base sm:text-lg md:text-2xl mb-10 sm:mb-12 md:mb-14 leading-relaxed font-light tracking-tight">
              Zamanınız değerli. Formu doldurun, saniyeler içinde WhatsApp üzerinden uzman ekibimiz en şeffaf fiyatları size sunsun.
            </p>
            
            <div className="grid grid-cols-2 gap-4 sm:gap-8 mb-10 sm:mb-12 md:mb-14">
              <div className="bg-white/5 p-5 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-white/10">
                <div className="text-orange-500 font-black text-4xl mb-2 tracking-tighter">10dk</div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Maksimum İşlem</p>
              </div>
              <div className="bg-white/5 p-5 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-white/10">
                <div className="text-green-500 font-black text-4xl mb-2 tracking-tighter">%100</div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Dijital Teslimat</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 sm:space-x-6 p-6 sm:p-8 bg-orange-600/5 rounded-[2.5rem] sm:rounded-[3rem] border border-orange-600/20">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-xl"><Phone size={28}/></div>
              <div>
                <div className="text-gray-500 font-black uppercase text-[10px] tracking-[0.3em] mb-1">Müşteri Hattı</div>
                <div className="text-white font-black text-3xl tracking-tighter">{DISPLAY_PHONE}</div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full bg-[#0f0f0f] p-8 sm:p-10 md:p-16 lg:p-20 rounded-[3.5rem] sm:rounded-[4.5rem] lg:rounded-[5rem] border border-gray-800 shadow-3xl relative overflow-hidden">
            <div className="absolute -top-32 -right-32 w-80 h-80 bg-orange-600/10 blur-[120px]"></div>
            <div className="relative z-10 mb-8">
              <LiveSocialProof />
            </div>
            <form onSubmit={handleSubmit} className="relative z-10 space-y-10">
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-4">Ad Soyad</label>
                  <input 
                    type="text" required
                    className="w-full bg-[#1a1a1a] border-2 border-gray-800 rounded-[2rem] px-8 py-6 text-white focus:border-orange-500 outline-none transition-all placeholder:text-gray-700 text-lg shadow-inner"
                    placeholder="Adınız"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-4">Telefon</label>
                  <input 
                    type="tel" required
                    className="w-full bg-[#1a1a1a] border-2 border-gray-800 rounded-[2rem] px-8 py-6 text-white focus:border-orange-500 outline-none transition-all placeholder:text-gray-700 text-lg shadow-inner"
                    placeholder="05XX XXX XX XX"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-4">Hizmet</label>
                  <select 
                    className="w-full bg-[#1a1a1a] border-2 border-gray-800 rounded-[2rem] px-8 py-6 text-white focus:border-orange-500 outline-none transition-all appearance-none text-lg shadow-inner"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value as ServiceType})}
                  >
                    {Object.values(ServiceType).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-4">Tarih</label>
                  <input 
                    type="date" required
                    className="w-full bg-[#1a1a1a] border-2 border-gray-800 rounded-[2rem] px-8 py-6 text-white focus:border-orange-500 outline-none transition-all text-lg shadow-inner"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black text-2xl py-8 rounded-[2.5rem] flex items-center justify-center space-x-4 transition-all transform hover:scale-[1.03] shadow-2xl shadow-orange-600/30 active:scale-95"
              >
                <Send className="w-8 h-8" />
                <span>Teklif Al & WhatsApp'a Geç</span>
              </button>
            </form>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 sm:py-24 md:py-32 bg-[#080808]">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16 sm:mb-20 md:mb-24">
          <span className="text-orange-500 font-black tracking-widest uppercase text-xs mb-6 block">Yolcularımızın Deneyimleri</span>
          <h3 className="text-3xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter">Bizi Tercih Edenler</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-[#121212] p-12 rounded-[4rem] border border-white/5 hover:bg-[#161616] hover:border-orange-500/30 transition-all flex flex-col justify-between group shadow-2xl h-full">
              <div>
                <div className="flex text-orange-500 mb-8 transform group-hover:scale-110 transition-transform origin-left">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-10 text-xl leading-relaxed font-light">“{t.comment}”</p>
              </div>
              <div className="flex items-center space-x-5 pt-10 border-t border-white/5">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-700 rounded-full flex items-center justify-center font-black text-white shadow-xl text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-bold text-lg tracking-tight">{t.name}</div>
                  <div className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Resmi Onaylı</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

type AnimatedStatProps = {
  target: number;
  suffix?: string;
  duration?: number;
  formatter?: (value: number) => string;
};

const AnimatedStat: React.FC<AnimatedStatProps> = ({ 
  target, 
  suffix = '', 
  duration = 1500,
  formatter,
}) => {
  const [value, setValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let frameId: number;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      const currentValue = target * eased;
      setValue(currentValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, target, duration]);

  const display = formatter ? formatter(value) : Math.round(value).toString();

  return (
    <div
      ref={ref}
      className="text-white font-black text-5xl tracking-tighter tabular-nums"
    >
      {display}
      {suffix}
    </div>
  );
};

const About = () => {
  return (
    <section id="hakkimizda" className="py-20 sm:py-24 md:py-32 bg-[#050505] overflow-hidden">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-28">
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-20 bg-orange-600/10 blur-[150px] rounded-full animate-pulse"></div>
            <img 
              src="https://www.yeniisfikirleri.net/wp-content/uploads/2013/11/seyahat-acentasi-kurmak.jpg" 
              className="rounded-[5rem] shadow-[0_50px_100px_rgba(0,0,0,0.6)] relative z-10 border border-white/10"
              alt="CyprusNewTour Uzman Kadrosu"
            />
            <div className="absolute -bottom-12 -right-12 bg-white p-12 rounded-[4rem] shadow-3xl z-20 hidden lg:block transform hover:-rotate-3 transition-transform duration-500">
              <div className="text-orange-600 font-black text-6xl tracking-tighter mb-2">7/24</div>
              <div className="text-gray-900 font-black text-[10px] uppercase tracking-[0.4em] opacity-40 leading-relaxed">
                Cyprusnewtour YANINIZDA
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <span className="text-orange-500 font-black tracking-widest uppercase mb-6 sm:mb-8 block text-xs sm:text-sm">Biz Kimiz?</span>
            <h3 className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-black text-white mb-8 sm:mb-10 md:mb-12 leading-[1] sm:leading-[0.9] tracking-tighter">Dijitalin Gücü, <br/> Adanın <span className="text-orange-600">Güveni</span></h3>
            <p className="text-gray-400 text-base sm:text-lg md:text-2xl leading-relaxed mb-10 sm:mb-12 font-light tracking-tight">
              CyprusNewTour, klasik acentecilik anlayışını bir kenara itip, hızı ve güveni odağına alan yeni nesil bir seyahat ağıdır. Adadaki her ihtiyacınızda teknoloji ve uzmanlığımızı birleştiriyoruz.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-2">
                <AnimatedStat 
                  target={15000} 
                  suffix="+"
                  formatter={(v) => Math.round(v).toLocaleString('tr-TR')}
                />
                <div className="text-gray-500 text-xs font-black uppercase tracking-widest">Başarılı İşlem</div>
              </div>
              <div className="space-y-2">
                <AnimatedStat 
                  target={5} 
                  suffix="dk"
                  formatter={(v) => Math.round(v).toString()}
                />
                <div className="text-gray-500 text-xs font-black uppercase tracking-widest">Hızlı Teslimat</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(null);
  return (
    <section id="sss" className="py-20 sm:py-24 md:py-32 bg-[#050505]">
      <ScrollReveal>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16 sm:mb-20 md:mb-24">
          <div className="inline-flex items-center justify-center space-x-3 text-orange-500 mb-6">
            <HelpCircle size={28} />
            <span className="font-black uppercase tracking-[0.3em] text-sm">Sık Sorulan Sorular</span>
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-6xl font-black text-white">Merak Ettikleriniz</h3>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-[#0f0f0f] rounded-[2rem] border border-gray-800/50 overflow-hidden transition-all hover:border-orange-500/30"
            >
              <button
                onClick={() => setOpenId(openId === i ? null : i)}
                className="w-full flex items-center justify-between p-6 sm:p-8 text-left"
              >
                <span className="font-bold text-white text-lg sm:text-xl pr-4">{faq.question}</span>
                <ChevronDown className={`flex-shrink-0 w-6 h-6 text-orange-500 transition-transform duration-300 ${openId === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-all duration-300 ease-out ${openId === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden min-h-0">
                  <p className="px-6 sm:px-8 pb-6 sm:pb-8 text-gray-400 text-base sm:text-lg leading-relaxed font-light border-t border-gray-800/50 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 border-t border-gray-900">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 lg:gap-20 mb-16 sm:mb-24 md:mb-28">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center space-x-3 mb-12">
              <div className="bg-orange-600 p-2.5 rounded-2xl shadow-xl">
                <ShieldCheck className="text-white w-8 h-8" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white uppercase">
                CYPRUS<span className="text-orange-500">NEW</span>TOUR
              </span>
            </div>
            <p className="text-gray-500 text-xl leading-relaxed font-light tracking-tight mb-10">
              Kıbrıs'ın dijital dönüşümüne liderlik eden, en hızlı bilet ve sigorta acentesi.
            </p>
            <div className="flex space-x-5">
            </div>
          </div>
          <div>
            <h6 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-12">Navigasyon</h6>
            <ul className="space-y-6 text-gray-500 font-bold text-lg">
              <li><a href="#hizmetler" className="hover:text-orange-500 transition-colors">Hizmetlerimiz</a></li>
              <li><a href="#neden-biz" className="hover:text-orange-500 transition-colors">Neden Biz?</a></li>
              <li><a href="#galeri" className="hover:text-orange-500 transition-colors">Galeri</a></li>
              <li><a href="#teklif-al" className="hover:text-orange-500 transition-colors">Teklif Al</a></li>
              <li><a href="#sss" className="hover:text-orange-500 transition-colors">Sık Sorulan Sorular</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-12">Hizmetlerimiz</h6>
            <ul className="space-y-6 text-gray-500 font-bold text-lg">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Araç Giriş Sigortası</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Ercan Uçak Bileti</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Girne Gemi Seferleri</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Öğrenci Özel Teklifleri</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-12">Bize Ulaşın</h6>
            <ul className="space-y-10">
              <li className="flex items-center space-x-6 group cursor-pointer">
                <div className="bg-white/5 p-5 rounded-2xl text-orange-500 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-xl">
                  <Phone size={24} />
                </div>
                <span className="text-white font-black text-2xl tracking-tighter">{DISPLAY_PHONE}</span>
              </li>
              <li className="flex items-center space-x-6 group cursor-pointer">
                <div className="bg-white/5 p-5 rounded-2xl text-orange-500 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-xl">
                  <MapPin size={24} />
                </div>
                <span className="text-gray-500 font-bold leading-tight">Salih miroğlu Caddesi özyalçın 38 dükkan no:3 Kyrenia, Cyprus
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-10 sm:pt-12 md:pt-16 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] font-black tracking-[0.4em] uppercase">
          <p className="mb-6 md:mb-0">&copy; {new Date().getFullYear()} CyprusNewTour. Premium Service Experience.</p>
          <div className="flex space-x-12">
            <a href="#" className="hover:text-white transition-colors">HIZLI</a>
            <a href="#" className="hover:text-white transition-colors">GÜVENLİ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppFloating = () => (
  <a 
    href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MSG)}`}
    className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-10 md:right-10 z-[100] bg-[#25D366] text-white p-4 sm:p-5 md:p-6 rounded-[1.5rem] sm:rounded-[2rem] shadow-[0_30px_70px_rgba(37,211,102,0.5)] animate-whatsapp-pulse hover:scale-110 active:scale-95 transition-all group flex items-center space-x-3 sm:space-x-4 max-w-[80vw]"
  >
    <div className="max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-500 whitespace-nowrap">
      <span className="font-black tracking-tight text-lg pr-2">Anında Mesaj Gönder</span>
    </div>
    <MessageCircle size={36} />
  </a>
);

export default function App() {
  return (
    <div className="antialiased text-gray-100 bg-[#050505] selection:bg-orange-600 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <ImageDivider />
        <WhyUs />
        <Gallery />
        <QuoteForm />
        <About />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
