import { useState, useEffect } from 'react';
import { 
  Shield, 
  CheckCircle, 
  MessageSquare, 
  FileCheck, 
  FileText, 
  Megaphone, 
  ArrowRight, 
  PhoneCall, 
  Globe, 
  MapPin, 
  Facebook, 
  Video,
  ChevronRight,
  Menu,
  X,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'หน้าแรก', href: '#' },
    { name: 'เกี่ยวกับเรา', href: '#' },
    { name: 'E-Service', href: '#' },
    { name: 'ข่าวสาร', href: '#' },
    { name: 'ITA', href: '#' },
    { name: 'ติดต่อเรา', href: '#' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-police-dark/95 backdrop-blur-md shadow-lg" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Shield className="text-police-dark w-6 h-6" />
          </div>
          <span className="text-white font-bold text-xl tracking-tighter uppercase hidden sm:block">
            Nongprue Police
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white/80 hover:text-white font-medium transition-colors text-sm"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden lg:flex items-center gap-2 text-white/90 hover:text-white text-sm font-semibold">
            <Globe size={18} />
            TH/EN
          </button>
          <button className="bg-police-red text-white px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-police-red/20">
            <AlertTriangle size={16} />
            Emergency SOS
          </button>
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-police-dark p-6 md:hidden border-t border-white/10"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-white text-lg font-medium">
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[760px] flex items-center overflow-hidden bg-[#071634]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(232,168,0,0.18),transparent_32%),radial-gradient(circle_at_80%_18%,rgba(125,168,255,0.26),transparent_40%),linear-gradient(135deg,#0d2a5e_0%,#1a3a6b_45%,#2d5aa0_100%)]" />
      <div className="absolute -top-20 -left-16 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 right-10 w-96 h-96 rounded-full bg-police-gold/20 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10 [perspective:1600px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2rem] border border-white/20 bg-white/[0.06] backdrop-blur-xl shadow-[0_30px_90px_rgba(2,10,34,0.55)] p-6 md:p-10 lg:p-12 [transform-style:preserve-3d]"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(120deg,rgba(255,255,255,0.18),transparent_38%)] pointer-events-none" />
          <div className="grid lg:grid-cols-[220px_1fr] gap-8 items-center relative z-10">
            <div className="mx-auto w-44 h-44 md:w-52 md:h-52 rounded-[1.8rem] bg-gradient-to-b from-white/30 to-white/5 border border-white/35 shadow-[0_20px_45px_rgba(0,0,0,0.35)] flex items-center justify-center [transform:translateZ(48px)_rotateY(-10deg)] transition-transform duration-500 hover:[transform:translateZ(56px)_rotateY(-5deg)]">
              <img
                src="/logo-nongprue.png"
                alt="Nongprue Police logo"
                className="w-[90%] h-[90%] object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.4)]"
              />
            </div>

            <div className="[transform:translateZ(28px)]">
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-police-gold/25 text-police-gold text-xs font-bold tracking-[0.2em] uppercase mb-5 border border-police-gold/35">
                Royal Thai Police · Chonburi
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-4 tracking-tight">
                สถานีตำรวจภูธรหนองปรือ
              </h1>
              <p className="text-base md:text-xl text-white/85 max-w-3xl leading-relaxed mb-8">
                Nongprue Police Station | อ.บางละมุง จ.ชลบุรี | โทร. 038-197-007
              </p>

              <div className="flex flex-wrap gap-3 border-t border-white/20 pt-6">
                <span className="px-4 py-2 rounded-full bg-police-gold text-[#3d2200] text-xs font-bold">ITA ปีงบประมาณ พ.ศ. 2569</span>
                <span className="px-4 py-2 rounded-full bg-white/15 text-white/95 text-xs font-semibold border border-white/25">เปิดให้บริการ 24 ชั่วโมง</span>
                <span className="px-4 py-2 rounded-full bg-white/15 text-white/95 text-xs font-semibold border border-white/25">ภ.จว.ชลบุรี</span>
                <span className="px-4 py-2 rounded-full bg-white/15 text-white/95 text-xs font-semibold border border-white/25">สำนักงานตำรวจแห่งชาติ</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, linkText, colorClass }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group p-8 rounded-[2rem] bg-white border border-gray-100 hover:border-police-dark/20 transition-all duration-300 editorial-shadow"
  >
    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform", colorClass)}>
      <Icon size={32} />
    </div>
    <h3 className="text-2xl font-bold text-police-dark mb-3">{title}</h3>
    <p className="text-gray-500 mb-6 leading-relaxed">{description}</p>
    <a href="#" className="inline-flex items-center gap-2 font-bold text-gray-400 group-hover:text-police-dark transition-colors">
      {linkText} <ArrowRight size={18} />
    </a>
  </motion.div>
);

const EServices = () => {
  const services = [
    {
      icon: Shield,
      title: 'แจ้งความออนไลน์',
      description: 'ยื่นเรื่องแจ้งความเบื้องต้นผ่านระบบดิจิทัล สะดวก รวดเร็ว ไม่ต้องรอนาน',
      linkText: 'ดำเนินการ',
      colorClass: 'bg-police-dark'
    },
    {
      icon: CheckCircle,
      title: 'ตรวจสอบสถานะคดี',
      description: 'ติดตามความคืบหน้าของคดีความของท่านแบบ Real-time ด้วยเลขรับเรื่อง',
      linkText: 'ตรวจสอบ',
      colorClass: 'bg-blue-600'
    },
    {
      icon: MessageSquare,
      title: 'ติดต่อสอบถาม',
      description: 'ช่องทางการสื่อสารโดยตรงกับเจ้าหน้าที่ประจำ สภ.หนองปรือ',
      linkText: 'แชทกับเจ้าหน้าที่',
      colorClass: 'bg-amber-700'
    },
    {
      icon: FileCheck,
      title: 'แบบประเมิน EIT/IIT',
      description: 'ประเมินความพึงพอใจและตรวจสอบความโปร่งใสของหน่วยงาน',
      linkText: 'ทำแบบประเมิน',
      colorClass: 'bg-indigo-500'
    },
    {
      icon: FileText,
      title: 'ดาวน์โหลดแบบฟอร์ม',
      description: 'เอกสารราชการและคำร้องต่างๆ ที่จำเป็นสำหรับประชาชน',
      linkText: 'ดาวน์โหลด',
      colorClass: 'bg-gray-400'
    },
    {
      icon: Megaphone,
      title: 'แจ้งเบาะแส',
      description: 'ร่วมเป็นส่วนหนึ่งในการป้องกันอาชญากรรม แจ้งเบาะแสโดยไม่เปิดเผยตัวตน',
      linkText: 'แจ้งเบาะแส',
      colorClass: 'bg-police-red'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold text-police-dark mb-4">E-Service Excellence</h2>
            <p className="text-gray-500 text-lg">เข้าถึงบริการงานตำรวจได้อย่างรวดเร็ว โปร่งใส และมีประสิทธิภาพผ่านระบบออนไลน์</p>
          </div>
          <div className="h-1 w-32 bg-police-gold hidden md:block" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => <ServiceCard key={i} {...s} />)}
        </div>
      </div>
    </section>
  );
};

const ITASection = () => {
  return (
    <section className="py-24 bg-[#f6f2f7] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-police-gold/10 rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop" 
              alt="No Gift Policy" 
              className="rounded-[3rem] shadow-2xl relative z-10 w-full aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
               <div className="bg-black/60 backdrop-blur-md p-8 rounded-3xl border border-white/20 text-center">
                  <div className="text-white font-black text-4xl mb-2">NO GIFT</div>
                  <div className="w-full h-1 bg-police-red my-4" />
                  <div className="text-white/80 font-bold tracking-widest">SAFE WORK</div>
               </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <span className="text-gray-500 font-bold tracking-widest uppercase text-sm mb-4 block">Transparency & Integrity</span>
            <h2 className="text-5xl font-extrabold text-police-dark mb-8 leading-tight">ITA & No Gift Policy</h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              สภ.หนองปรือ ยึดมั่นในนโยบายต่อต้านการทุจริตและประพฤติมิชอบ เรามุ่งเน้นการให้บริการที่โปร่งใส ตรวจสอบได้ และเป็นธรรมต่อประชาชนทุกคนตามมาตรฐาน ITA 2567
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
                <h4 className="font-bold text-police-dark mb-2 flex items-center gap-2">
                  <CheckCircle className="text-police-gold w-5 h-5" />
                  No Gift Policy
                </h4>
                <p className="text-sm text-gray-500">งดรับ ของขวัญและของกำนัลทุกชนิดจากการปฏิบัติหน้าที่</p>
              </div>
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
                <h4 className="font-bold text-police-dark mb-2 flex items-center gap-2">
                  <FileText className="text-police-gold w-5 h-5" />
                  การประเมิน ITA
                </h4>
                <p className="text-sm text-gray-500">ดูผลการประเมินคุณธรรมและความโปร่งใสประจำปี</p>
              </div>
            </div>
            <button className="mt-12 px-8 py-4 bg-police-dark text-white rounded-xl font-bold hover:bg-police-dark/90 transition-colors">
              ดูข้อมูลนโยบายโปร่งใสทั้งหมด
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const NewsCard = ({ image, category, date, title, excerpt }: any) => (
  <div className="group cursor-pointer">
    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4 px-3 py-1 bg-police-dark text-white text-xs font-bold rounded-full">
        {category}
      </div>
    </div>
    <p className="text-gray-400 text-sm font-semibold mb-2">{date}</p>
    <h3 className="text-xl font-bold text-police-dark mb-4 group-hover:text-police-gold transition-colors line-clamp-2">
      {title}
    </h3>
    <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
      {excerpt}
    </p>
  </div>
);

const NewsSection = () => {
  const news = [
    {
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=2068&auto=format&fit=crop',
      category: 'Community Safety',
      date: '12 ตุลาคม 2567',
      title: 'โครงการรณรงค์ความปลอดภัยในชุมชนหนองปรือ ประจำไตรมาสที่ 4',
      excerpt: 'สภ.หนองปรือ ลงพื้นที่เชิงรุก พบปะชาวบ้านเพื่อแนะนำแนวทางการป้องกันเหตุลักทรัพย์ในช่วงเทศกาล...'
    },
    {
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
      category: 'Innovation',
      date: '10 ตุลาคม 2567',
      title: 'อบรมการใช้งานระบบสืบสวนดิจิทัลเพื่อเพิ่มประสิทธิภาพการจับกุม',
      excerpt: 'เจ้าหน้าที่ชุดสืบสวนเข้ารับการฝึกอบรมการใช้ซอฟต์แวร์วิเคราะห์ข้อมูลขั้นสูงเพื่อเร่งรัดคดีสำคัญ...'
    },
    {
      image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=2070&auto=format&fit=crop',
      category: 'Traffic',
      date: '08 ตุลาคม 2567',
      title: 'มาตรการจัดระเบียบการจราจรบริเวณตลาดนัดชุมชนหนองปรือ',
      excerpt: 'การปรับปรุงจุดกลับรถและเพิ่มป้ายแจ้งเตือนเพื่อลดอุบัติเหตุบนท้องถนนในช่วงเวลาเร่งด่วน...'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl font-extrabold text-police-dark">ข่าวประชาสัมพันธ์ล่าสุด</h2>
          <a href="#" className="text-gray-500 font-bold hover:underline flex items-center gap-2">
            ดูข่าวทั้งหมด <ChevronRight size={20} />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {news.map((item, i) => <NewsCard key={i} {...item} />)}
        </div>
      </div>
    </section>
  );
};

const SocialHub = () => (
  <section className="py-24 bg-gray-50">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl font-extrabold text-police-dark mb-16">Connect With Us</h2>
      <div className="flex flex-wrap justify-center gap-8">
        <a href="#" className="group flex items-center gap-6 px-10 py-6 bg-white rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
          <div className="w-14 h-14 bg-[#1877F2] text-white rounded-full flex items-center justify-center">
            <Facebook size={28} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-xl text-police-dark">Facebook</h4>
            <p className="text-gray-400 text-sm">Official Page Updates</p>
          </div>
        </a>
        <a href="#" className="group flex items-center gap-6 px-10 py-6 bg-white rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
          <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center">
            <Video size={28} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-xl text-police-dark">TikTok</h4>
            <p className="text-gray-400 text-sm">Community Engagement</p>
          </div>
        </a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#f6f2f7] pt-24 pb-12 rounded-t-[3rem]">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1">
          <div className="text-xl font-bold text-police-dark mb-6">Nongprue Police Station</div>
          <p className="text-gray-500 mb-6 leading-relaxed">
            สถานีตำรวจภูธรหนองปรือ จังหวัดชลบุรี<br />
            พร้อมรับใช้ประชาชน ตลอด 24 ชั่วโมง
          </p>
          <div className="flex items-center gap-3 text-police-dark font-bold">
            <PhoneCall size={20} />
            038-xxx-xxxx
          </div>
        </div>
        <div>
          <h5 className="font-bold text-police-dark mb-6">Quick Links</h5>
          <ul className="space-y-4 text-gray-500">
            <li><a href="#" className="hover:text-police-dark transition-colors">E-Service</a></li>
            <li><a href="#" className="hover:text-police-dark transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-police-dark transition-colors">News Archive</a></li>
            <li><a href="#" className="hover:text-police-dark transition-colors">ITA Report</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-police-dark mb-6">Legal</h5>
          <ul className="space-y-4 text-gray-500">
            <li><a href="#" className="hover:text-police-dark transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-police-dark transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-police-dark transition-colors">Security Information</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-police-dark mb-6">Location</h5>
          <div className="rounded-2xl overflow-hidden h-32 bg-gray-200 flex items-center justify-center">
            <MapPin className="text-gray-400" size={32} />
          </div>
          <a href="#" className="mt-4 inline-block text-xs font-bold text-police-dark hover:underline">
            View on Google Maps
          </a>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-8 text-center text-gray-400 text-sm">
        © 2024 Nongprue Police Station. The Digital Guardian. All Rights Reserved.
      </div>
    </div>
  </footer>
);

const EmergencyFAB = () => (
  <button className="fixed bottom-8 right-8 z-50 w-20 h-20 bg-police-red text-white rounded-full flex flex-col items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group overflow-hidden">
    <PhoneCall className="mb-1 group-hover:animate-bounce" size={28} />
    <span className="text-[10px] font-black uppercase tracking-tighter">Emergency</span>
    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
  </button>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <EServices />
      <ITASection />
      <NewsSection />
      <SocialHub />
      <Footer />
      <EmergencyFAB />
    </div>
  );
}
