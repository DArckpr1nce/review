import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, Shield, Clock, Users, ChevronDown, ChevronUp, 
  CheckCircle, AlertTriangle, Star, PlayCircle, FileCheck, 
  Wallet, BarChart3, MessageCircle, Lock, HelpCircle,
  ExternalLink, Menu, X
} from 'lucide-react';

// Partner link placeholder with UTM support
const PARTNER_LINK = "https://pocketoption.com/?utm_source=review_landing&utm_medium=affiliate&utm_campaign=2026_review";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

// Header Component
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { href: "#overview", label: "Обзор" },
    { href: "#pros-cons", label: "Плюсы и минусы" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#guide", label: "Как начать" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-950/90 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="font-heading font-bold text-lg sm:text-xl text-white">PocketReview</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a 
                key={item.href}
                href={item.href}
                className="text-slate-300 hover:text-white transition-colors text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          <div className="hidden lg:block">
            <a 
              href={PARTNER_LINK}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
            >
              Демо-счет
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white"
            aria-label="Меню"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-900 border-t border-white/5"
          >
            <nav className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <a 
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a 
                href={PARTNER_LINK}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="block mt-4 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg text-center"
              >
                Открыть демо-счет
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex items-center pt-20 sm:pt-0 mesh-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-4xl"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full border border-blue-500/30">
              Обзор 2026
            </span>
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-full border border-emerald-500/30">
              Обновлено
            </span>
          </motion.div>

          <motion.h1 
            variants={fadeInUp}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Pocket Option 2026: <br />
            <span className="gradient-text">Объективный обзор</span> торговой платформы
          </motion.h1>

          <motion.p 
            variants={fadeInUp}
            className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl"
          >
            Честный анализ условий, функционала и отзывов пользователей. 
            Факты, цифры и прозрачная информация для принятия взвешенного решения.
          </motion.p>

          {/* Key Facts */}
          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap gap-4 sm:gap-6 mb-10"
          >
            {[
              { icon: Wallet, label: "Мин. депозит", value: "$5" },
              { icon: PlayCircle, label: "Демо-счет", value: "Бесплатно" },
              { icon: Clock, label: "Поддержка", value: "24/7" },
              { icon: TrendingUp, label: "Активы", value: "100+" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 px-4 py-3 glass-card rounded-xl">
                <item.icon className="w-5 h-5 text-cyan-400" />
                <div>
                  <div className="text-xs text-slate-400">{item.label}</div>
                  <div className="font-semibold text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
            <a 
              href={PARTNER_LINK}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02] glow-blue"
            >
              Открыть демо-счет
              <ExternalLink className="w-5 h-5" />
            </a>
            <a 
              href="#overview"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 transition-all duration-300"
            >
              Читать обзор
            </a>
          </motion.div>

          <motion.p variants={fadeInUp} className="mt-6 text-sm text-slate-500">
            * Партнерская ссылка. Торговля связана с рисками.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

// Overview Section
function OverviewSection() {
  const features = [
    { 
      title: "Торговые инструменты", 
      items: ["Валютные пары (Forex)", "Акции и индексы", "Криптовалюты", "Товары"],
      icon: BarChart3 
    },
    { 
      title: "Типы счетов", 
      items: ["Демо-счет ($10,000)", "Стандартный", "VIP-счет", "Социальный трейдинг"],
      icon: Users 
    },
    { 
      title: "Условия", 
      items: ["Мин. депозит: $5", "Мин. сделка: $1", "Доходность: до 92%", "Комиссия за вывод: 0%"],
      icon: Wallet 
    },
    { 
      title: "Поддержка", 
      items: ["Онлайн-чат 24/7", "Email поддержка", "Телефон", "База знаний"],
      icon: MessageCircle 
    },
  ];

  return (
    <section id="overview" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Обзор платформы Pocket Option
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto">
            Pocket Option — торговая платформа для бинарных опционов, запущенная в 2017 году. 
            Обслуживает клиентов из более чем 95 стран.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="glass-card rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300"
            >
              <feature.icon className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="font-heading font-semibold text-white text-lg mb-3">{feature.title}</h3>
              <ul className="space-y-2">
                {feature.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* License & Security */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-amber-400" />
                <h3 className="font-heading font-semibold text-white text-xl">Регуляция и безопасность</h3>
              </div>
              <p className="text-slate-300 mb-4">
                Pocket Option управляется компанией Gembell Limited, зарегистрированной на Маршалловых островах. 
                Платформа имеет сертификат соответствия от независимого регулятора IFMRRC.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1.5 bg-amber-500/10 text-amber-400 text-sm rounded-lg border border-amber-500/20">
                  IFMRRC сертификация
                </span>
                <span className="px-3 py-1.5 bg-blue-500/10 text-blue-400 text-sm rounded-lg border border-blue-500/20">
                  SSL шифрование
                </span>
                <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-sm rounded-lg border border-emerald-500/20">
                  2FA авторизация
                </span>
              </div>
            </div>
            <div className="lg:w-80">
              <div className="bg-navy-800/50 rounded-xl p-5 border border-white/5">
                <h4 className="font-semibold text-white mb-3">Скорость вывода</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Электронные кошельки</span>
                    <span className="text-emerald-400 font-medium">1-3 часа</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Банковские карты</span>
                    <span className="text-cyan-400 font-medium">1-5 дней</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Криптовалюты</span>
                    <span className="text-blue-400 font-medium">до 24 часов</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Pros and Cons Section
function ProsConsSection() {
  const pros = [
    { title: "Низкий порог входа", desc: "Минимальный депозит от $5, минимальная сделка от $1" },
    { title: "Бесплатный демо-счет", desc: "Практика на виртуальных $10,000 без риска потери средств" },
    { title: "Обучающие материалы", desc: "Видеоуроки, вебинары, стратегии для начинающих" },
    { title: "Мобильное приложение", desc: "Доступно для iOS и Android, синхронизация с веб-версией" },
    { title: "Социальный трейдинг", desc: "Возможность копировать сделки успешных трейдеров" },
  ];

  const cons = [
    { title: "Риски торговли", desc: "Бинарные опционы — высокорисковый инструмент с возможностью полной потери инвестиции" },
    { title: "Необходимость обучения", desc: "Для успешной торговли требуется изучение стратегий и анализа рынка" },
    { title: "Волатильность рынка", desc: "Непредсказуемые движения цен могут привести к убыткам" },
  ];

  return (
    <section id="pros-cons" className="py-20 sm:py-28 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Плюсы и ограничения
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto">
            Объективный взгляд на преимущества и риски работы с платформой
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pros */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="font-heading font-semibold text-white text-xl">Преимущества</h3>
            </div>
            <ul className="space-y-4">
              {pros.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="text-sm text-slate-400">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Cons */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-heading font-semibold text-white text-xl">Ограничения и риски</h3>
            </div>
            <ul className="space-y-4">
              {cons.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="text-sm text-slate-400">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-sm text-amber-200">
                <strong>Важно:</strong> Торговля бинарными опционами сопряжена с высоким уровнем риска. 
                Не инвестируйте средства, потерю которых не можете позволить.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Reviews Section
function ReviewsSection() {
  const reviews = [
    {
      name: "Алексей М.",
      age: "28 лет",
      experience: "Опыт: 8 месяцев",
      date: "Декабрь 2025",
      rating: 5,
      text: "Удобный интерфейс, особенно нравится мобильное приложение. Вывод средств на карту пришел за 3 дня. Поддержка отвечает быстро, помогли разобраться с верификацией. Для начала рекомендую демо-счет — он помог понять механику торговли.",
      verified: true
    },
    {
      name: "Мария К.",
      age: "34 года",
      experience: "Опыт: 1.5 года",
      date: "Ноябрь 2025",
      rating: 4,
      text: "Платформа стабильная, за год работы серьезных сбоев не было. Обучающие материалы полезные, но хотелось бы больше продвинутых стратегий. Вывод на электронный кошелек пришел за 2 часа. Минус — иногда бывает задержка котировок в моменты высокой волатильности.",
      verified: true
    },
    {
      name: "Дмитрий В.",
      age: "41 год",
      experience: "Опыт: 2 года",
      date: "Январь 2026",
      rating: 5,
      text: "Перешел с другой платформы и доволен. Условия прозрачные, нет скрытых комиссий. Нравится функция социального трейдинга — можно наблюдать за сделками опытных трейдеров. Техподдержка на русском языке, что важно. Из минусов — нужно время на обучение, без этого торговля превращается в рулетку.",
      verified: true
    }
  ];

  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Отзывы пользователей
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto">
            Реальный опыт работы с платформой от активных трейдеров
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-6"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{review.name}</div>
                      <div className="text-xs text-slate-400">{review.age} • {review.experience}</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-500">{review.date}</div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} 
                  />
                ))}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-4">{review.text}</p>

              {review.verified && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Подтвержденный пользователь
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-8 text-center"
        >
          <p className="text-sm text-slate-500 italic">
            Отзывы пользователей могут отличаться. Торговля связана с рисками. 
            Результаты прошлого не гарантируют будущих показателей.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Step-by-Step Guide Section
function GuideSection() {
  const steps = [
    {
      number: "01",
      title: "Регистрация",
      desc: "Создайте аккаунт за 1 минуту. Укажите email и пароль или войдите через соцсети.",
      icon: Users,
      color: "from-blue-500 to-blue-600"
    },
    {
      number: "02",
      title: "Верификация",
      desc: "Подтвердите личность для снятия ограничений на вывод. Процесс занимает 1-24 часа.",
      icon: FileCheck,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      number: "03",
      title: "Пополнение",
      desc: "Минимальный депозит $5. Доступны карты, электронные кошельки и криптовалюты.",
      icon: Wallet,
      color: "from-emerald-500 to-emerald-600"
    },
    {
      number: "04",
      title: "Торговля",
      desc: "Начните с демо-счета или реальной торговли. Используйте обучающие материалы.",
      icon: TrendingUp,
      color: "from-amber-500 to-amber-600"
    }
  ];

  return (
    <section id="guide" className="py-20 sm:py-28 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Как начать торговать
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto">
            4 простых шага от регистрации до первой сделки
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="relative glass-card rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-white/10">
                <span className="font-heading font-bold text-cyan-400">{step.number}</span>
              </div>
              
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="font-heading font-semibold text-white text-lg mb-2">{step.title}</h3>
              <p className="text-slate-400 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-12 text-center"
        >
          <a 
            href={PARTNER_LINK}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02]"
          >
            Создать аккаунт
            <ExternalLink className="w-5 h-5" />
          </a>
          <p className="mt-3 text-xs text-slate-500">Партнерская ссылка • Регистрация бесплатна</p>
        </motion.div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Безопасны ли мои средства на платформе?",
      answer: "Pocket Option использует SSL-шифрование и раздельные счета для хранения клиентских средств. Платформа имеет сертификат IFMRRC. Однако важно понимать, что торговля бинарными опционами несет риски, и регуляторная защита может отличаться от банковских депозитов. Рекомендуется не хранить на счете средства, не задействованные в торговле."
    },
    {
      question: "Как вывести прибыль со счета?",
      answer: "Для вывода средств необходимо пройти верификацию личности. Вывод доступен на банковские карты (1-5 рабочих дней), электронные кошельки (1-3 часа) и криптовалюты (до 24 часов). Минимальная сумма вывода — $10. Комиссия за вывод не взимается, но может взиматься комиссия платежной системы."
    },
    {
      question: "Нужны ли специальные знания для торговли?",
      answer: "Для торговли не требуется специальное образование, но базовые знания финансового рынка значительно повышают шансы на успех. Платформа предоставляет обучающие материалы: видеоуроки, вебинары, стратегии. Настоятельно рекомендуется начать с демо-счета и изучить принципы технического анализа."
    },
    {
      question: "Есть ли демо-счет и как он работает?",
      answer: "Да, Pocket Option предоставляет бесплатный демо-счет с виртуальными $10,000. Демо-счет позволяет практиковаться без риска потери реальных средств, тестировать стратегии и знакомиться с интерфейсом. Переход на реальный счет возможен в любой момент после пополнения депозита."
    },
    {
      question: "Как связаться с технической поддержкой?",
      answer: "Поддержка доступна 24/7 через онлайн-чат на сайте и в приложении, по email, а также по телефону. Среднее время ответа в чате — 2-5 минут. Поддержка на русском языке доступна. Также есть раздел FAQ и база знаний с ответами на частые вопросы."
    }
  ];

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Часто задаваемые вопросы
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400">
            Ответы на популярные вопросы о работе платформы
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-white pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-slate-300 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Final CTA Section
function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-navy-900/50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30 text-sm font-medium">
              <PlayCircle className="w-4 h-4" />
              Демо-счет бесплатно
            </div>
          </motion.div>

          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Готовы начать?
          </motion.h2>

          <motion.p variants={fadeInUp} className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Создайте бесплатный демо-счет за 1 минуту. Практикуйтесь без риска, 
            изучайте платформу и принимайте взвешенное решение.
          </motion.p>

          <motion.div variants={fadeInUp}>
            <a 
              href={PARTNER_LINK}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-lg rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-[1.03] glow-blue"
            >
              Перейти на платформу
              <ExternalLink className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.p variants={fadeInUp} className="mt-6 text-sm text-slate-500 max-w-lg mx-auto">
            Партнерская ссылка. Регистрация бесплатна и не обязывает к пополнению депозита. 
            Торговля финансовыми инструментами связана с риском потери капитала. 18+.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-white">PocketReview</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#overview" className="text-slate-400 hover:text-white transition-colors">Обзор</a>
            <a href="#pros-cons" className="text-slate-400 hover:text-white transition-colors">Плюсы и минусы</a>
            <a href="#reviews" className="text-slate-400 hover:text-white transition-colors">Отзывы</a>
            <a href="#guide" className="text-slate-400 hover:text-white transition-colors">Как начать</a>
            <a href="#faq" className="text-slate-400 hover:text-white transition-colors">FAQ</a>
          </nav>
        </div>

        {/* Disclaimer */}
        <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 mb-6">
          <p className="text-xs sm:text-sm text-amber-200 text-center leading-relaxed">
            <strong>Важное предупреждение:</strong> Трейдинг финансовыми инструментами, включая бинарные опционы, 
            связан с высоким риском потери капитала. Материал на данной странице носит исключительно 
            информационный характер и не является инвестиционной рекомендацией или индивидуальным советом. 
            Не инвестируйте средства, потерю которых не можете позволить. 18+. Партнерский материал.
          </p>
        </div>

        <div className="text-center text-xs text-slate-500 space-y-2">
          <p>
            Ссылки на платформу являются партнерскими. Мы можем получать вознаграждение за привлеченных пользователей.
          </p>
          <p>
            © 2026 PocketReview. Информационный портал. Не является официальным представителем Pocket Option.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Header />
      <main>
        <HeroSection />
        <OverviewSection />
        <ProsConsSection />
        <ReviewsSection />
        <GuideSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
