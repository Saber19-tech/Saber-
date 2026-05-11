/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Phone, Instagram, MessageCircle, Menu as MenuIcon, Fish, Pizza, Coffee, ChevronDown, X, ShoppingCart, MapPin, User, Send, Cake } from 'lucide-react';
import { DATA, MenuItem } from './data';
import { useState, useEffect } from 'react';

const CATEGORIES = [
  { id: 'seafood', name: 'مأكولات بحرية', icon: Fish, color: 'from-blue-500 to-cyan-600' },
  { id: 'pizza', name: 'بيتزا إيطالية', icon: Pizza, color: 'from-orange-500 to-red-600' },
  { id: 'juices', name: 'عصائر طبيعية', icon: Coffee, color: 'from-green-500 to-emerald-600' },
  { id: 'desserts', name: 'حلويات فاخرة', icon: Cake, color: 'from-pink-500 to-purple-600' },
] as const;

const GOVERNORATES = [
  'القاهرة', 'الجيزة', 'الإسكندرية', 'المنوفية', 'الغربية', 'الشرقية', 'الدقهلية', 'البحيرة', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'مرسى مطروح', 'بورسعيد', 'الإسماعيلية', 'السويس'
];

export default function App() {
  const [activeTab, setActiveTab] = useState<typeof DATA[0]['category']>('seafood');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    governorate: 'القاهرة'
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredItems = DATA.filter(item => item.category === activeTab);

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    const message = `طلب جديد من الموقع:
--------------------------
الوجبة: ${selectedItem.name}
السعر: ${selectedItem.price}
--------------------------
بيانات العميل:
الاسم: ${customerInfo.name}
رقم الهاتف: ${customerInfo.phone}
العنوان: ${customerInfo.address}
المحافظة: ${customerInfo.governorate}
--------------------------
شكراً لكم!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/20123456789?text=${encodedMessage}`, '_blank');
    setSelectedItem(null);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-linear-to-br from-[#0f172a] to-[#7c2d12] text-white font-sans selection:bg-orange-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter flex items-center gap-2"
          >
            <span className="bg-linear-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">بحر وقطمة</span>
            <Fish className="text-orange-500" size={28} />
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-2 py-1 transition-colors ${activeTab === cat.id ? 'text-orange-400' : 'text-gray-300 hover:text-white'}`}
              >
                {cat.name}
                {activeTab === cat.id && (
                  <motion.div layoutId="underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:+20123456789" className="p-2 bg-white/10 rounded-full hover:bg-orange-500 transition-colors">
              <Phone size={20} />
            </a>
            <a href="https://wa.me/20123456789" className="p-2 bg-white/10 rounded-full hover:bg-green-500 transition-colors">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1510629954389-c1e0da47d414?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover opacity-20 scale-105"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
              نكهة <span className="text-orange-500">البحر</span> <br /> 
              مع دلال <span className="text-red-500">العجين</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10">
              نقدم لكم أجود أنواع المأكولات البحرية الطازجة والبيتزا الإيطالية المطبخية في فرن الحطب.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-orange-900/40"
              onClick={() => {
                  const menu = document.getElementById('menu');
                  menu?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              تصفح القائمة الكاملة
            </motion.button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
        >
          <ChevronDown size={32} className="text-gray-400" />
        </motion.div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">قائمتنا المختارة</h2>
              <p className="text-gray-400 text-lg">اختر من بين مجموعتنا المتنوعة من الأطباق اللذيذة</p>
            </div>
            
            <div className="flex bg-white/5 p-1 rounded-2xl backdrop-blur-sm self-start md:self-auto border border-white/5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                    activeTab === cat.id 
                    ? `bg-linear-to-r ${cat.color} text-white shadow-lg shadow-black/40` 
                    : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <cat.icon size={20} />
                  <span className="font-bold">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10 max-w-4xl mx-auto">
            {filteredItems.map((item, index) => (
              <MenuCard 
                key={item.id} 
                item={item} 
                index={index} 
                onOrder={() => setSelectedItem(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={() => setSelectedItem(null)}
            />
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-[#1e293b] w-full max-w-lg rounded-3xl overflow-hidden relative z-10 border border-white/10 shadow-2xl"
            >
                <div className="p-6 md:p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold flex items-center gap-2">
                           <ShoppingCart className="text-orange-500" />
                           تأكيد الطلب
                        </h3>
                        <button onClick={() => setSelectedItem(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    <div className="flex bg-white/5 p-4 rounded-2xl mb-8 gap-4 border border-white/5">
                        <img src={selectedItem.image} className="w-20 h-20 rounded-xl object-cover" alt="" />
                        <div>
                            <h4 className="font-bold text-lg">{selectedItem.name}</h4>
                            <p className="text-orange-500 font-bold">{selectedItem.price}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSendOrder} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 block pr-2">الاسم بالكامل</label>
                            <div className="relative">
                                <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input 
                                    required
                                    type="text" 
                                    placeholder="مثال: أحمد محمد علي" 
                                    className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pr-11 pl-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all"
                                    value={customerInfo.name}
                                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 block pr-2">رقم الهاتف (واتساب)</label>
                            <div className="relative">
                                <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input 
                                    required
                                    type="tel" 
                                    placeholder="01xxxxxxxxx" 
                                    className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pr-11 pl-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-left"
                                    dir="ltr"
                                    value={customerInfo.phone}
                                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 block pr-2">المحافظة</label>
                                <select 
                                    className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 focus:border-orange-500 outline-none transition-all appearance-none"
                                    value={customerInfo.governorate}
                                    onChange={(e) => setCustomerInfo({...customerInfo, governorate: e.target.value})}
                                >
                                    {GOVERNORATES.map(gov => <option key={gov} value={gov} className="bg-[#1e293b]">{gov}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 block pr-2">العنوان بالتفصيل</label>
                                <div className="relative">
                                    <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input 
                                        required
                                        type="text" 
                                        placeholder="الشارع، رقم المبنى" 
                                        className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pr-11 pl-4 focus:border-orange-500 outline-none transition-all"
                                        value={customerInfo.address}
                                        onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-linear-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 rounded-xl mt-6 flex items-center justify-center gap-2 shadow-lg shadow-orange-900/40 transition-all active:scale-95"
                        >
                            <Send size={20} />
                            إرسال الطلب عبر واتساب
                        </button>
                    </form>
                </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 bg-black/40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-right">
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 justify-center md:justify-start">
                <Fish className="text-orange-500" />
                بحر وقطمة
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                وجهتكم الأولى لأشهى المأكولات البحرية والبيتزا الإيطالية. جودة نعتز بها وطعم لا يُنسى.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">روابط سريعة</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">عن المطعم</a></li>
                <li><a href="#menu" className="hover:text-orange-500 transition-colors">القائمة الكاملة</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">سياسة التوصيل</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">تواصل معنا</h4>
              <div className="flex flex-col gap-4 items-center md:items-start">
                <a href="tel:+20123456789" className="flex items-center gap-3 text-gray-300 hover:text-orange-500 transition-all text-lg">
                  <Phone size={20} />
                  <span dir="ltr">+20 123 456 789</span>
                </a>
                <a href="https://wa.me/20123456789" className="flex items-center gap-3 text-gray-300 hover:text-green-500 transition-all text-lg">
                  <MessageCircle size={20} />
                  <span>تواصل عبر واتساب</span>
                </a>
                <a href="https://instagram.com/sea_and_slice" className="flex items-center gap-3 text-gray-300 hover:text-pink-500 transition-all text-lg">
                  <Instagram size={20} />
                  <span>@sea_and_slice</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
            © ٢٠٢٤ بحر وقطمة. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}

function MenuCard({ item, index, onOrder }: { item: MenuItem; index: number; onOrder: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100, y: 100 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="group flex flex-col md:flex-row bg-white/5 rounded-3xl overflow-hidden backdrop-blur-md border border-white/10 hover:border-orange-500/30 transition-all hover:shadow-2xl hover:shadow-orange-950/20"
    >
      <div className="md:w-1/3 aspect-video md:aspect-square overflow-hidden relative">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent md:hidden" />
      </div>
      <div className="p-8 flex-1 flex flex-col justify-center">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold group-hover:text-orange-400 transition-colors tracking-tight">{item.name}</h3>
          <div className="bg-orange-500/20 px-4 py-1 rounded-full border border-orange-500/30">
            <span className="text-xl font-black text-orange-400">{item.price}</span>
          </div>
        </div>
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          {item.description}
        </p>
        <div className="flex items-center gap-4">
            <button 
                onClick={onOrder}
                className="bg-linear-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 rounded-2xl text-lg font-bold transition-all shadow-lg shadow-blue-500/0 hover:shadow-orange-500/20 flex items-center gap-2"
            >
                <ShoppingCart size={18} />
                اطلب الآن
            </button>
        </div>
      </div>
    </motion.div>
  );
}
