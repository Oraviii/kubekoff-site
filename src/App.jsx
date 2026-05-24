import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Send, Mail, Menu, X, Phone } from 'lucide-react';
import './index.css';
import avatar from '../assets/avatar.jpg';

// Компонент для 3D фона
const BlobBackground = () => {
  return (
    <Sphere args={[1, 96, 96]} scale={2.35}>
      <MeshDistortMaterial
        color="#3B82F6"
        emissive="#8B5CF6"
        emissiveIntensity={0.18}
        roughness={0.18}
        metalness={0.12}
        distort={0.46}
        speed={1.8}
      />
    </Sphere>
  );
};

const HeroLandscape = () => (
  <svg
    className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[30vh] min-h-[170px] w-full"
    viewBox="0 0 1440 360"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mountainBack" x1="720" y1="126" x2="720" y2="360" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" stopOpacity="0.24" />
        <stop offset="0.55" stopColor="#3B82F6" stopOpacity="0.14" />
        <stop offset="1" stopColor="#0D1630" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id="mountainMid" x1="720" y1="152" x2="720" y2="360" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5CF6" stopOpacity="0.32" />
        <stop offset="0.58" stopColor="#3B82F6" stopOpacity="0.2" />
        <stop offset="1" stopColor="#08111F" />
      </linearGradient>
      <linearGradient id="mountainFront" x1="720" y1="198" x2="720" y2="360" gradientUnits="userSpaceOnUse">
        <stop stopColor="#111E3A" />
        <stop offset="1" stopColor="#08111F" />
      </linearGradient>
      <linearGradient id="ridgeLine" x1="0" y1="190" x2="1440" y2="190" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" stopOpacity="0" />
        <stop offset="0.25" stopColor="#22D3EE" stopOpacity="0.7" />
        <stop offset="0.52" stopColor="#8B5CF6" stopOpacity="0.65" />
        <stop offset="0.82" stopColor="#3B82F6" stopOpacity="0.72" />
        <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
      </linearGradient>
      <filter id="landscapeGlow" x="-10%" y="-20%" width="120%" height="150%" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feColorMatrix
          in="blur"
          type="matrix"
          values="0 0 0 0 0.137 0 0 0 0 0.827 0 0 0 0 0.933 0 0 0 0.42 0"
        />
        <feBlend in="SourceGraphic" mode="screen" />
      </filter>
    </defs>

    <path
      d="M0 220L86 188L156 205L249 142L346 190L423 132L522 208L617 154L704 190L791 126L892 196L979 166L1088 207L1174 143L1264 194L1360 160L1440 206V360H0V220Z"
      fill="url(#mountainBack)"
    />
    <path
      d="M0 250L95 216L184 236L288 184L371 220L468 166L570 245L654 194L745 230L842 170L938 238L1034 200L1127 242L1228 186L1325 226L1440 198V360H0V250Z"
      fill="url(#mountainMid)"
      filter="url(#landscapeGlow)"
    />
    <path
      d="M0 278L112 240L225 264L329 214L444 274L548 228L665 288L776 232L895 272L1005 222L1122 284L1230 246L1338 278L1440 238V360H0V278Z"
      fill="url(#mountainFront)"
    />
    <path
      d="M0 250L95 216L184 236L288 184L371 220L468 166L570 245L654 194L745 230L842 170L938 238L1034 200L1127 242L1228 186L1325 226L1440 198"
      stroke="url(#ridgeLine)"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.85"
    />
    <path
      d="M132 284H312M676 304H920M1038 292H1268"
      stroke="#22D3EE"
      strokeOpacity="0.22"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

const HeroOrb = ({ className = '' }) => (
  <div className={className}>
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ambientLight intensity={0.58} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#22D3EE" />
      <pointLight position={[-8, -5, 6]} intensity={0.7} color="#8B5CF6" />
      <Suspense fallback={null}>
        <BlobBackground />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate speed={0.5} autoRotateSpeed={0.5} />
    </Canvas>
  </div>
);

// Простая стилизованная кнопка на Tailwind CSS
const CustomButton = ({ href, target, rel, variant = 'primary', className, children }) => (
  <a
    href={href}
    target={target}
    rel={rel}
    className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/10
                font-semibold text-white transition duration-300 ease-out
                hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(34,211,238,0.24)]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08111F]
                active:translate-y-0
                ${variant === 'hero'
                  ? 'min-h-11 border-white/15 bg-white/10 px-4 py-2.5 text-sm shadow-[0_14px_38px_rgba(0,0,0,0.22)] backdrop-blur-md hover:bg-white/15 md:min-h-12 md:border-white/10 md:bg-gradient-to-r md:from-[#3B82F6] md:via-[#8B5CF6] md:to-[#22D3EE] md:px-5 md:py-3 md:text-base md:shadow-[0_18px_45px_rgba(59,130,246,0.28)]'
                  : 'min-h-12 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] px-5 py-3 text-sm shadow-[0_18px_45px_rgba(59,130,246,0.28)]'}
                ${className ?? ''}`}
  >
    <span className="flex items-center justify-center gap-2 transition-transform duration-300 group-hover:scale-105">
      {children}
    </span>
  </a>
);

const VkIcon = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.785 17.241c-5.467 0-8.584-3.747-8.714-9.984h2.737c.09 4.577 2.108 6.515 3.706 6.915V7.257h2.578v3.947c1.578-.17 3.236-1.969 3.796-3.947h2.577c-.43 2.438-2.228 4.237-3.506 4.976 1.278.6 3.326 2.168 4.105 5.008h-2.837c-.61-1.899-2.128-3.368-4.131-3.568v3.568h-.307Z" />
  </svg>
);

// Простая стилизованная карточка на Tailwind CSS
const CustomCard = ({ title, description, footer, children, className }) => (
  <div
    className={`relative flex flex-col items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-6 text-center
                text-[#F8FAFC] shadow-[0_20px_70px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition duration-300
                hover:-translate-y-1 hover:border-[#22D3EE]/30 hover:bg-white/[0.075] ${className ?? ''}`}
  >
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/70 to-transparent" />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3B82F6]/10 to-transparent" />

    <div className="relative flex flex-col items-center p-0">
      <h3 className="text-xl font-semibold leading-tight text-[#F8FAFC] sm:text-2xl">
        {title}
      </h3>

      <div className="my-4 h-px w-16 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE]" />

      <p className="max-w-xl text-base leading-relaxed text-[#94A3B8]">
        {description}
      </p>
    </div>

    {children && <div className="relative p-0 pt-6">{children}</div>}
    {footer && <div className="relative mt-auto flex items-center justify-center p-0 pt-6">{footer}</div>}
  </div>
);

const App = () => {
  // Состояние для мобильного меню
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Обо мне', href: '#about' },
    { name: 'Почему AI?', href: '#why-ai' },
    { name: 'Примеры', href: '#examples' },
  ];

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#08111F] font-sans text-[#F8FAFC] antialiased selection:bg-[#3B82F6]/30">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(248,250,252,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(248,250,252,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />

      {/* ПЛАВАЮЩИЙ ХЕДЕР С НАВИГАЦИЕЙ */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#08111F]/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          {/* Логотип */}
          <a href="#" className="text-xl font-bold tracking-wider text-[#F8FAFC]">
            KUBEKOFF<span className="text-[#22D3EE]">.AI</span>
          </a>

          {/* Десктопное меню (скрыто на мобилках) */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Правый блок: Телефон и Бургер */}
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Телефон для десктопа */}
            <a
              href="tel:+79027389357"
              className="hidden items-center text-sm font-medium text-[#F8FAFC] transition-colors hover:text-[#22D3EE] md:flex"
            >
              <Phone size={16} className="mr-2 text-[#22D3EE]" />
              +7 (902) 738-93-57
            </a>

            {/* Телефон-иконка для мобилок (быстрый звонок) */}
            <a href="tel:+79027389357" className="text-[#94A3B8] transition-colors hover:text-[#22D3EE] md:hidden">
              <Phone size={22} />
            </a>

            {/* Кнопка бургера (только для мобилок) */}
            <button
              type="button"
              className="text-[#94A3B8] transition-colors hover:text-[#F8FAFC] md:hidden"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Выпадающее мобильное меню */}
        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-16 border-b border-white/10 bg-[#0D1630]/95 shadow-2xl backdrop-blur-xl md:hidden">
            <nav className="flex flex-col space-y-6 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="border-t border-white/10 pt-4">
                <a href="tel:+79027389357" className="flex items-center text-lg font-medium text-[#F8FAFC] hover:text-[#22D3EE]">
                  <Phone size={20} className="mr-3 text-[#22D3EE]" />
                  +7 (902) 738-93-57
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Главный экран (Hero) */}
      <section className="relative flex min-h-[100svh] items-start justify-center overflow-hidden px-4 pb-24 pt-28 text-center md:px-8 md:pb-28 md:pt-28 md:text-left lg:pt-24">
        <div className="absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(8,17,31,0)_0%,rgba(8,17,31,0.2)_50%,rgba(8,17,31,1)_100%)]" />

        {/* 3D Фон для мобильной композиции */}
        <HeroOrb className="pointer-events-none absolute left-1/2 top-[48%] z-[1] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-35 sm:h-[520px] sm:w-[520px] md:hidden" />

        <HeroLandscape />

        {/* Контент Hero */}
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[minmax(0,0.54fr)_minmax(0,0.46fr)] md:gap-10 lg:gap-14">
          <div className="mx-auto max-w-[660px] md:mx-0 md:max-w-none">
            <h1 className="mb-5 text-4xl font-bold leading-tight text-[#F8FAFC] drop-shadow-[0_18px_45px_rgba(0,0,0,0.45)] sm:text-5xl md:mb-6 md:text-5xl lg:text-6xl">
              Разработка IT-продуктов с помощью AI <br className="hidden md:block" /> Быстро. Выгодно.
            </h1>
            <p className="mx-auto mb-7 max-w-2xl text-lg font-light leading-relaxed text-[#94A3B8] sm:text-xl md:mx-0 md:mb-8 md:text-2xl">
              Михаил | Product Prompt Engineer
            </p>

            {/* Блок с контактами */}
            <div className="mx-auto mt-7 flex max-w-[296px] flex-col items-stretch justify-center gap-2.5 md:mx-0 md:mt-8 md:max-w-none md:flex-row md:flex-wrap md:items-center md:justify-start md:gap-4">
              <CustomButton href="https://t.me/kubekoff" target="_blank" rel="noopener noreferrer" variant="hero" className="w-full md:w-auto md:text-lg">
                <Send size={18} className="md:h-5 md:w-5" /> Telegram
              </CustomButton>
              <CustomButton href="https://vk.com/kubekoff" target="_blank" rel="noopener noreferrer" variant="hero" className="w-full md:w-auto md:text-lg">
                <VkIcon size={24} className="md:h-7 md:w-7" /> Вконтакте
              </CustomButton>
              <CustomButton href="mailto:kubekov997@gmail.com" variant="hero" className="w-full md:w-auto md:text-lg">
                <Mail size={18} className="md:h-5 md:w-5" /> Email
              </CustomButton>
            </div>
          </div>

          <div className="relative hidden min-h-[480px] items-center justify-center md:flex lg:min-h-[560px]">
            <div className="pointer-events-none absolute inset-8 rounded-full bg-[#22D3EE]/10 blur-3xl" />
            <HeroOrb className="relative h-[500px] w-full max-w-[500px] opacity-85 lg:h-[600px] lg:max-w-[600px]" />
          </div>
        </div>
      </section>

      {/* Блок "Обо мне" */}
      <section id="about" className="relative z-10 scroll-mt-16 border-t border-white/10 bg-[#0D1630] px-4 py-20 md:px-8 lg:px-16">
        <div className="container mx-auto flex max-w-5xl flex-col items-center gap-12 md:flex-row">
          {/* Фото профиля */}
          <div className="relative h-56 w-56 flex-shrink-0 rounded-full bg-gradient-to-br from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] p-1 shadow-[0_24px_80px_rgba(59,130,246,0.28)] sm:h-64 sm:w-64 md:h-80 md:w-80">
            <div className="relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-white/5 backdrop-blur-sm">
              <img
                src={avatar}
                alt="Михаил"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="mb-6 text-4xl font-bold text-[#F8FAFC]">Обо мне</h2>
            <p className="mb-4 text-lg leading-relaxed text-[#94A3B8]">
              7 лет в digital помогают мне видеть продукт целиком: от идеи и упаковки до запуска, продвижения и первых заявок.
            </p>
            <p className="text-lg leading-relaxed text-[#94A3B8]">
              Я объединяю опыт в SMM, рекламе, веб-дизайне и продакшене с AI-инструментами, чтобы быстро создавать сайты, MVP и digital-продукты, которые выглядят профессионально и решают бизнес-задачи.
            </p>
          </div>
        </div>
      </section>

      {/* Блок "Почему ИИ-разработка?" */}
      <section id="why-ai" className="relative z-10 scroll-mt-16 bg-[#08111F] px-4 py-20 md:px-8 lg:px-16">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="mb-12 text-4xl font-bold text-[#F8FAFC]">Почему ИИ-разработка?</h2>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
            <CustomCard
              title="Экономия бюджетов"
              description="Забудьте о дорогих проектах. AI сокращает расходы на разработку в разы."
              footer={null}
              className="h-full min-h-[250px] justify-start md:min-h-[280px]"
            />
            <CustomCard
              title="Сверхбыстрые гипотезы"
              description="Запускайте новые продукты и тестируйте идеи в 3 раза быстрее, чем конкуренты."
              footer={null}
              className="h-full min-h-[250px] justify-start md:min-h-[280px]"
            />
            <CustomCard
              title="Любой функционал"
              description="От простой визитки до сложного внутреннего приложения — всё пишется промптами."
              footer={null}
              className="h-full min-h-[250px] justify-start md:min-h-[280px]"
            />
          </div>
        </div>
      </section>

      {/* Блок "Примеры (Демо-продукты)" */}
      <section id="examples" className="relative z-10 scroll-mt-16 border-t border-white/10 bg-[#0D1630] px-4 py-20 md:px-8 lg:px-16">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="mb-10 text-4xl font-bold text-[#F8FAFC]">Примеры (Демо-продукты)</h2>
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
            <CustomCard
              title="Kvadrat Agency"
              description="Сайт цифрового агентства. Демонстрация быстрого запуска ИИ-лендинга для тестирования ниши и сбора заявок."
              footer={
                <CustomButton href="https://oraviii.github.io/kvadrat-agency/" target="_blank" rel="noopener noreferrer">
                  Посмотреть проект
                </CustomButton>
              }
            />

            <CustomCard
              title="Royal Kids"
              description="Сайт для доставки, с меню, корзиной и онлайн-заказами. Полный цикл сборки (от структуры до кода) с использованием генеративного подхода."
              footer={
                <CustomButton href="https://oraviii.github.io/royal-kids/" target="_blank" rel="noopener noreferrer">
                  Посмотреть проект
                </CustomButton>
              }
            />
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="relative z-10 border-t border-white/10 bg-[#08111F] px-4 py-10 md:px-8 lg:px-16">
        <div className="container mx-auto text-center text-[#94A3B8]">
          <p>&copy; 2026 Михаил | Product Prompt Engineer. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
