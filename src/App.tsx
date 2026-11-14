import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// ==================== DATA ====================
const services = [
  {
    id: 1,
    title: 'Индивидуальная консультация',
    duration: '60 минут',
    price: '5 000 ₽',
    description: 'Персональная работа с вашим запросом в безопасном пространстве. Разберём корни проблемы и найдём путь к решению.',
    icon: '🧠',
    popular: true,
  },
  {
    id: 2,
    title: 'Семейная терапия',
    duration: '90 минут',
    price: '8 000 ₽',
    description: 'Восстановление гармонии в отношениях. Научитесь слышать друг друга и строить крепкую связь.',
    icon: '💑',
    popular: false,
  },
  {
    id: 3,
    title: 'Работа с тревогой',
    duration: '60 минут',
    price: '5 500 ₽',
    description: 'Программа из 8 сессий для освобождения от тревожных мыслей и панических атак. Верните себе спокойствие.',
    icon: '🌿',
    popular: false,
  },
  {
    id: 4,
    title: 'Коучинг-сессия',
    duration: '45 минут',
    price: '4 000 ₽',
    description: 'Определите свои истинные цели и создайте стратегию их достижения. Раскройте свой потенциал на 100%.',
    icon: '🎯',
    popular: false,
  },
  {
    id: 5,
    title: 'Групповая терапия',
    duration: '120 минут',
    price: '3 000 ₽',
    description: 'Поддержка единомышленников в безопасной группе. Сила сообщества в преодолении трудностей.',
    icon: '🤝',
    popular: false,
  },
];

const reviews = [
  {
    id: 1,
    name: 'Анна К.',
    age: 32,
    text: 'После 3 месяцев работы с Еленой я наконец-то перестала просыпаться с комом в горле. Тревога, которая мучила меня 5 лет, ушла. Я снова чувствую вкус жизни.',
    result: 'Избавление от тревожного расстройства за 12 сессий',
    rating: 5,
    avatar: 'А',
  },
  {
    id: 2,
    name: 'Михаил Д.',
    age: 41,
    text: 'Мы с женой были на грани развода. Елена помогла нам услышать друг друга. Сейчас наши отношения крепче, чем когда-либо. Спасибо за нашу спасённую семью!',
    result: 'Сохранение семьи и восстановление доверия',
    rating: 5,
    avatar: 'М',
  },
  {
    id: 3,
    name: 'Ольга С.',
    age: 28,
    text: 'Я пришла с полным выгоранием и ощущением бессмысленности жизни. За 2 месяца работы нашла своё призвание и сменила профессию. Теперь каждое утро с радостью!',
    result: 'Выход из выгорания и смена карьерного пути',
    rating: 5,
    avatar: 'О',
  },
  {
    id: 4,
    name: 'Дмитрий В.',
    age: 35,
    text: 'Панические атаки не давали мне жить нормально 3 года. Елена дала мне инструменты, которые работают. Прошёл год — ни одного приступа.',
    result: 'Полное избавление от панических атак',
    rating: 5,
    avatar: 'Д',
  },
  {
    id: 5,
    name: 'Екатерина Л.',
    age: 45,
    text: 'После потери близкого человека я не могла справиться с горем. Елена помогла мне прожить этот процесс и снова найти радость. Бесконечно благодарна.',
    result: 'Преодоление утраты и возвращение к полноценной жизни',
    rating: 5,
    avatar: 'Е',
  },
  {
    id: 6,
    name: 'Сергей Н.',
    age: 38,
    text: 'Я скептически относился к психологии, но жена уговорила. Результат превзошёл ожидания — наладил отношения с детьми, стал спокойнее, продуктивнее на работе.',
    result: 'Улучшение всех сфер жизни за 2 месяца',
    rating: 5,
    avatar: 'С',
  },
];

const results = [
  { number: '2000+', label: 'Довольных клиентов' },
  { number: '12', label: 'Лет практики' },
  { number: '98%', label: 'Рекомендуют друзьям' },
  { number: '15 000+', label: 'Проведённых сессий' },
];

// ==================== COMPONENTS ====================

// Animated counter
function AnimatedCounter({ target, suffix = '' }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const numericTarget = parseInt(target.replace(/[^0-9]/g, ''));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = numericTarget / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= numericTarget) {
              setCount(numericTarget);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericTarget]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

// Calendar component
function Calendar({ selectedDate, onSelectDate }: { selectedDate: Date | null; onSelectDate: (date: Date) => void }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const days = [];
  for (let i = 0; i < adjustedFirstDay; i++) {
    days.push(<div key={`empty-${i}`} />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const isPast = date < today;
    const isWeekend = date.getDay() === 0;
    const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
    const isDisabled = isPast || isWeekend;

    days.push(
      <button
        key={day}
        onClick={() => !isDisabled && onSelectDate(date)}
        disabled={isDisabled}
        className={`calendar-day w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium
          ${isDisabled ? 'disabled' : 'cursor-pointer hover:bg-primary hover:text-white'}
          ${isSelected ? 'selected' : ''}
          ${!isDisabled && !isSelected ? 'bg-white shadow-sm' : ''}
        `}
      >
        {day}
      </button>
    );
  }

  const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
          className="p-2 rounded-full hover:bg-cream transition-colors"
        >
          <i className="fas fa-chevron-left text-primary" />
        </button>
        <h4 className="font-serif text-lg font-semibold text-text">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h4>
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
          className="p-2 rounded-full hover:bg-cream transition-colors"
        >
          <i className="fas fa-chevron-right text-primary" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => (
          <div key={day} className="text-center text-xs font-medium text-text-light py-1">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </div>
  );
}

// Time slots
function TimeSlots({ selectedTime, onSelectTime }: { selectedTime: string | null; onSelectTime: (time: string) => void }) {
  const slots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

  return (
    <div className="grid grid-cols-2 gap-2">
      {slots.map(slot => (
        <button
          key={slot}
          onClick={() => onSelectTime(slot)}
          className={`py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200
            ${selectedTime === slot
              ? 'bg-primary text-white shadow-md scale-105'
              : 'bg-white text-text hover:bg-primary-light hover:text-white shadow-sm'
            }`}
        >
          {slot}
        </button>
      ))}
    </div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Auto-rotate reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview(prev => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleBooking = () => {
    setShowBookingModal(true);
    setBookingStep(1);
    setBookingSuccess(false);
  };

  const handleBookingSubmit = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setShowBookingModal(false);
      setBookingSuccess(false);
      setBookingStep(1);
      setSelectedDate(null);
      setSelectedTime(null);
      setSelectedService(null);
      setFormData({ name: '', phone: '', email: '' });
    }, 3000);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* ==================== NAVIGATION ==================== */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 glass"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-serif text-2xl font-bold text-primary cursor-pointer"
              onClick={() => scrollToSection('hero')}
            >
              Елена Морозова
            </motion.div>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center gap-8">
              {['Обо мне', 'Услуги', 'Отзывы'].map((item, i) => (
                <motion.button
                  key={item}
                  whileHover={{ y: -2 }}
                  onClick={() => scrollToSection(['about', 'services', 'reviews'][i])}
                  className="text-text font-medium hover:text-primary transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBooking}
                className="btn-primary bg-primary text-white px-6 py-2.5 rounded-full font-medium shadow-lg"
              >
                Записаться
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-primary"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-lg border-t border-primary/10"
            >
              <div className="px-4 py-4 space-y-3">
                {['Обо мне', 'Услуги', 'Отзывы'].map((item, i) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(['about', 'services', 'reviews'][i])}
                    className="block w-full text-left py-2 text-text font-medium hover:text-primary transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={handleBooking}
                  className="w-full bg-primary text-white py-3 rounded-full font-medium"
                >
                  Записаться
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ==================== HERO SECTION ==================== */}
      <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="bg-shape w-96 h-96 bg-primary-light top-20 -left-48" />
          <div className="bg-shape w-80 h-80 bg-accent bottom-20 -right-40" />
          <div className="bg-shape w-64 h-64 bg-primary top-1/2 left-1/3" />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="order-2 lg:order-1">
              {/* Promo badge */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-4 py-2 mb-6"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-primary">🎁 Первая сессия со скидкой 30%</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              >
                <span className="text-gradient">Верните себе</span>
                <br />
                <span className="text-text">радость жизни</span>
                <br />
                <span className="text-gradient">уже сегодня</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="text-text-light text-lg mb-8 max-w-lg leading-relaxed"
              >
                Помогу справиться с тревогой, выгоранием и кризисами в отношениях. 
                Более 2000 клиентов уже нашли свой путь к гармонии. 
                Начните изменения — запишитесь на первую бесплатную диагностику.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBooking}
                  className="btn-primary animate-pulse-glow bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl"
                >
                  <i className="fas fa-calendar-check mr-2" />
                  Записаться бесплатно
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('about')}
                  className="border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
                >
                  Узнать больше
                </motion.button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="flex items-center gap-6 mt-8 pt-8 border-t border-primary/10"
              >
                <div className="flex -space-x-2">
                  {['bg-rose-300', 'bg-blue-300', 'bg-green-300', 'bg-amber-300'].map((color, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-xs font-bold text-white`}>
                      {['А', 'М', 'О', 'Д'][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <i key={i} className="fas fa-star text-amber-400 text-sm" />
                    ))}
                  </div>
                  <p className="text-sm text-text-light">2000+ довольных клиентов</p>
                </div>
              </motion.div>
            </div>

            {/* Right - Expert photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative animate-float">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-3 scale-105" />
                <img
                  src="https://image.qwenlm.ai/generated-images/bc14f934-bebc-470e-b49d-509d2ff7ac3a/_result.png"
                  alt="Психолог Елена Морозова"
                  className="relative rounded-3xl shadow-2xl w-full max-w-md mx-auto object-cover aspect-[4/5]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23F5EDE4"/><stop offset="100%" style="stop-color:%23C4A882"/></linearGradient></defs><rect fill="url(%23bg)" width="400" height="500" rx="24"/><circle cx="200" cy="170" r="70" fill="%238B6F4E" opacity="0.3"/><ellipse cx="200" cy="340" rx="90" ry="110" fill="%238B6F4E" opacity="0.2"/><text x="200" y="470" text-anchor="middle" fill="%235C4A34" font-size="18" font-family="serif" font-weight="bold">Елена Морозова</text><text x="200" y="495" text-anchor="middle" fill="%238B6F4E" font-size="12" font-family="sans-serif">Психолог</text></svg>');
                  }}
                />
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check-circle text-green-500 text-xl" />
                    </div>
                    <div>
                      <p className="font-bold text-text">12 лет опыта</p>
                      <p className="text-sm text-text-light">Сертифицированный специалист</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating badge 2 */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <p className="font-bold text-text text-sm">4.9 / 5.0</p>
                      <p className="text-xs text-text-light">Средняя оценка</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ==================== ABOUT SECTION ==================== */}
      <section id="about" className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="bg-shape w-72 h-72 bg-accent top-0 right-0" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Обо мне</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text">
              Ваш путь к <span className="text-gradient">внутренней гармонии</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image & Credentials */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl -rotate-2" />
                <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-2xl font-serif font-bold">
                      ЕМ
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-text">Елена Морозова</h3>
                      <p className="text-text-light">Клинический психолог, психотерапевт</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { icon: 'fa-graduation-cap', text: 'МГУ, факультет психологии (диплом с отличием)' },
                      { icon: 'fa-certificate', text: 'Сертификат КПТ (Институт Бека, США)' },
                      { icon: 'fa-book', text: 'Автор методики «Путь к себе»' },
                      { icon: 'fa-users', text: 'Член Российского психологического общества' },
                      { icon: 'fa-award', text: 'Лучший психолог года 2023 (Премия «Здоровье»)' },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <i className={`fas ${item.icon} text-primary text-sm`} />
                        </div>
                        <p className="text-text-light leading-relaxed">{item.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Story */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="font-serif text-2xl font-bold text-text mb-6">
                Почему клиенты выбирают именно меня?
              </h3>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  За 12 лет практики я помогла более чем 2000 людям обрести внутреннюю гармонию. 
                  Мой подход — это сочетание доказательной когнитивно-поведенческой терапии 
                  и глубокого эмпатического слушания.
                </p>
                <p>
                  Я не даю пустых советов. Мы вместе разбираемся в корнях вашей проблемы и 
                  находим <strong className="text-text">персональное решение, которое работает именно для вас</strong>.
                </p>
                <p>
                  Каждая сессия — это безопасное пространство, где вы можете быть собой. 
                  Без осуждения, без давления. Только поддержка и профессиональная помощь.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {results.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="bg-white rounded-2xl p-4 shadow-md text-center hover:shadow-lg transition-shadow"
                  >
                    <p className="font-serif text-2xl font-bold text-primary">
                      <AnimatedCounter target={item.number} />
                    </p>
                    <p className="text-sm text-text-light mt-1">{item.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBooking}
                className="btn-primary mt-8 bg-primary text-white px-8 py-3 rounded-full font-medium shadow-lg"
              >
                Начать свой путь к изменениям →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section id="services" className="py-20 lg:py-32 bg-white relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="bg-shape w-96 h-96 bg-primary-light -bottom-48 -left-48" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Услуги</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text">
              Выберите свой <span className="text-gradient">формат работы</span>
            </h2>
            <p className="text-text-light mt-4 max-w-2xl mx-auto">
              Каждая программа адаптируется под ваш запрос. Запишитесь онлайн — 
              выберите удобную дату и время за 30 секунд.
            </p>
          </motion.div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => {
                  setSelectedService(service);
                  setShowBookingModal(true);
                  setBookingStep(1);
                }}
                className={`relative bg-cream rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:shadow-xl border-2
                  ${selectedService?.id === service.id ? 'border-primary shadow-xl' : 'border-transparent shadow-md'}
                  ${service.popular ? 'ring-2 ring-primary ring-offset-2' : ''}
                `}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    Популярное
                  </div>
                )}
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-serif text-xl font-bold text-text mb-2">{service.title}</h3>
                <p className="text-text-light text-sm mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-primary/10">
                  <div>
                    <span className="text-primary font-bold text-lg">{service.price}</span>
                    <span className="text-text-light text-sm ml-2">/ {service.duration}</span>
                  </div>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center"
                  >
                    <i className="fas fa-arrow-right text-primary text-sm" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick booking CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-8 border border-primary/10">
              <h3 className="font-serif text-2xl font-bold text-text mb-3">Не знаете, что выбрать?</h3>
              <p className="text-text-light mb-6">Запишитесь на бесплатную 15-минутную диагностику — помогу определить оптимальный формат работы</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBooking}
                className="btn-primary bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-full font-semibold shadow-xl"
              >
                <i className="fas fa-phone mr-2" />
                Записаться на диагностику
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== REVIEWS SECTION ==================== */}
      <section id="reviews" className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="bg-shape w-80 h-80 bg-accent top-20 right-0" />
          <div className="bg-shape w-64 h-64 bg-primary-light bottom-20 left-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Отзывы</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text">
              Реальные истории <span className="text-gradient">реальных людей</span>
            </h2>
            <p className="text-text-light mt-4 max-w-2xl mx-auto">
              Каждый отзыв — это чья-то изменённая жизнь. Присоединяйтесь к тем, кто уже сделал первый шаг.
            </p>
          </motion.div>

          {/* Reviews carousel */}
          <div className="relative max-w-4xl mx-auto mb-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-xl font-serif font-bold">
                    {reviews[currentReview].avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-text">{reviews[currentReview].name}, {reviews[currentReview].age} лет</h4>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(i => (
                        <i key={i} className="fas fa-star text-amber-400 text-sm" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-text-light text-lg leading-relaxed mb-6 italic">
                  «{reviews[currentReview].text}»
                </p>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-trophy text-green-600" />
                    <span className="font-medium text-green-800">Результат:</span>
                  </div>
                  <p className="text-green-700 mt-1">{reviews[currentReview].result}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation dots */}
            <div className="flex justify-center gap-2 mt-8">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentReview(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentReview ? 'bg-primary w-8' : 'bg-primary/30 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Results from A to Z */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl"
          >
            <h3 className="font-serif text-2xl font-bold text-text text-center mb-8">
              Результаты от <span className="text-gradient">А до Я</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { letter: 'А', text: 'Антистресс-программа' },
                { letter: 'Б', text: 'Борьба с выгоранием' },
                { letter: 'В', text: 'Восстановление самооценки' },
                { letter: 'Г', text: 'Гармония в отношениях' },
                { letter: 'Д', text: 'Достижение целей' },
                { letter: 'Е', text: 'Естественная радость жизни' },
                { letter: 'Ж', text: 'Жизнь без тревоги' },
                { letter: 'З', text: 'Здоровые привычки мышления' },
                { letter: 'И', text: 'Исцеление от травм' },
                { letter: 'К', text: 'Крепкие отношения' },
                { letter: 'Л', text: 'Личностный рост' },
                { letter: 'М', text: 'Мотивация и энергия' },
                { letter: 'Н', text: 'Новое качество жизни' },
                { letter: 'О', text: 'Осознанность каждый день' },
                { letter: 'П', text: 'Преодоление страхов' },
                { letter: 'Р', text: 'Раскрытие потенциала' },
                { letter: 'С', text: 'Спокойствие и уверенность' },
                { letter: 'Т', text: 'Трансформация мышления' },
                { letter: 'У', text: 'Управление эмоциями' },
                { letter: 'Ф', text: 'Формирование новых паттернов' },
                { letter: 'Х', text: 'Хорошее самочувствие' },
                { letter: 'Ц', text: 'Целостность личности' },
                { letter: 'Ч', text: 'Чёткость мышления' },
                { letter: 'Ш', text: 'Широкий взгляд на жизнь' },
                { letter: 'Э', text: 'Эмоциональный интеллект' },
                { letter: 'Я', text: 'Яркая жизнь каждый день' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(139, 111, 78, 0.05)' }}
                  className="flex items-center gap-3 p-3 rounded-xl cursor-default transition-all"
                >
                  <span className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {item.letter}
                  </span>
                  <span className="text-text-light text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-primary-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-4">Елена Морозова</h3>
              <p className="text-white/70 leading-relaxed">
                Клинический психолог, психотерапевт. Помогаю людям обрести гармонию и радость жизни.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Контакты</h4>
              <div className="space-y-2 text-white/70">
                <p><i className="fas fa-phone mr-2" /> +7 (999) 123-45-67</p>
                <p><i className="fas fa-envelope mr-2" /> elena@psycholog.ru</p>
                <p><i className="fas fa-map-marker-alt mr-2" /> Москва, ул. Тверская, 15</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Социальные сети</h4>
              <div className="flex gap-4">
                {['fa-telegram', 'fa-instagram', 'fa-youtube', 'fa-vk'].map((icon, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ scale: 1.2, y: -3 }}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <i className={`fab ${icon}`} />
                  </motion.a>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBooking}
                className="mt-6 bg-white text-primary-dark px-6 py-2 rounded-full font-medium"
              >
                Записаться на приём
              </motion.button>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/50 text-sm">
            <p>© 2024 Елена Морозова. Все права защищены. Лицензия на осуществление психологической деятельности.</p>
          </div>
        </div>
      </footer>

      {/* ==================== BOOKING MODAL ==================== */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowBookingModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              {bookingSuccess ? (
                <div className="p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <i className="fas fa-check text-green-500 text-3xl" />
                  </motion.div>
                  <h3 className="font-serif text-2xl font-bold text-text mb-3">Вы записаны!</h3>
                  <p className="text-text-light">
                    Мы свяжемся с вами в течение 30 минут для подтверждения записи. 
                    Ждём вас на сессии! 🎉
                  </p>
                </div>
              ) : (
                <div className="p-6 md:p-8">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-2xl font-bold text-text">Онлайн-запись</h3>
                    <button
                      onClick={() => setShowBookingModal(false)}
                      className="w-8 h-8 rounded-full bg-cream flex items-center justify-center hover:bg-primary/10 transition-colors"
                    >
                      <i className="fas fa-times text-text-light" />
                    </button>
                  </div>

                  {/* Progress bar */}
                  <div className="flex gap-2 mb-8">
                    {[1, 2, 3].map(step => (
                      <div
                        key={step}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          step <= bookingStep ? 'bg-primary' : 'bg-cream-dark'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Step 1: Choose service */}
                  {bookingStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <h4 className="font-medium text-text mb-4">Выберите услугу:</h4>
                      <div className="space-y-3">
                        {services.map(service => (
                          <button
                            key={service.id}
                            onClick={() => setSelectedService(service)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                              selectedService?.id === service.id
                                ? 'border-primary bg-primary/5'
                                : 'border-cream-dark hover:border-primary/30'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{service.icon}</span>
                              <div className="flex-1">
                                <p className="font-medium text-text">{service.title}</p>
                                <p className="text-sm text-text-light">{service.duration} • {service.price}</p>
                              </div>
                              {selectedService?.id === service.id && (
                                <i className="fas fa-check-circle text-primary" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => selectedService && setBookingStep(2)}
                        disabled={!selectedService}
                        className="btn-primary w-full mt-6 bg-primary text-white py-3 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Далее — выбрать дату →
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Choose date & time */}
                  {bookingStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <h4 className="font-medium text-text mb-4">Выберите дату и время:</h4>
                      <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
                      
                      {selectedDate && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6"
                        >
                          <p className="font-medium text-text mb-3">Доступное время:</p>
                          <TimeSlots selectedTime={selectedTime} onSelectTime={setSelectedTime} />
                        </motion.div>
                      )}

                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={() => setBookingStep(1)}
                          className="flex-1 border-2 border-primary/20 text-primary py-3 rounded-full font-medium hover:bg-primary/5"
                        >
                          ← Назад
                        </button>
                        <button
                          onClick={() => selectedDate && selectedTime && setBookingStep(3)}
                          disabled={!selectedDate || !selectedTime}
                          className="flex-1 btn-primary bg-primary text-white py-3 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Далее →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Contact info */}
                  {bookingStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <h4 className="font-medium text-text mb-4">Ваши контактные данные:</h4>
                      
                      {/* Summary */}
                      <div className="bg-cream rounded-xl p-4 mb-6">
                        <div className="flex items-center gap-2 text-sm text-text-light">
                          <span className="text-xl">{selectedService?.icon}</span>
                          <span>{selectedService?.title}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-text-light mt-2">
                          <i className="fas fa-calendar text-primary" />
                          <span>{selectedDate?.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                          <span className="text-primary font-medium">в {selectedTime}</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-text mb-1 block">Ваше имя</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            placeholder="Как к вам обращаться?"
                            className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark focus:border-primary focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-text mb-1 block">Телефон</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="+7 (___) ___-__-__"
                            className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark focus:border-primary focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-text mb-1 block">Email (необязательно)</label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark focus:border-primary focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={() => setBookingStep(2)}
                          className="flex-1 border-2 border-primary/20 text-primary py-3 rounded-full font-medium hover:bg-primary/5"
                        >
                          ← Назад
                        </button>
                        <button
                          onClick={handleBookingSubmit}
                          disabled={!formData.name || !formData.phone}
                          className="flex-1 btn-primary bg-primary text-white py-3 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          ✓ Подтвердить запись
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== FLOATING CTA ==================== */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleBooking}
          className="w-14 h-14 bg-primary text-white rounded-full shadow-xl flex items-center justify-center animate-pulse-glow"
        >
          <i className="fas fa-calendar-plus text-xl" />
        </motion.button>
      </motion.div>
    </div>
  );
}
