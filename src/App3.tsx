import { useState, useEffect, useRef } from 'react'

// کامپوننت Hero Section
function HeroSection() {
  const [currentText, setCurrentText] = useState(0)
  const texts = [
    "طراحی حرفه‌ای",
    "تجربه کاربری بی‌نظیر", 
    "نوآوری در هر پیکسل"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-main">آینده طراحی</span>
          <span className="hero-title-sub">{texts[currentText]}</span>
        </h1>
        <p className="hero-description">
          ما تجربه‌های دیجیتال خارق‌العاده می‌سازیم که مرز بین تخیل و واقعیت را محو می‌کند
        </p>
        <div className="hero-cta">
          <button className="btn-primary">شروع پروژه</button>
          <button className="btn-secondary">مشاهده نمونه کارها</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="floating-card card-1">
          <div className="card-content">
            <div className="card-icon">🌐</div>
            <h3>وب دیزاین</h3>
          </div>
        </div>
        <div className="floating-card card-2">
          <div className="card-content">
            <div className="card-icon">📱</div>
            <h3>موبایل اپ</h3>
          </div>
        </div>
        <div className="floating-card card-3">
          <div className="card-content">
            <div className="card-icon">⚡</div>
            <h3>پلتفرم</h3>
          </div>
        </div>
      </div>
    </section>
  )
}

// کامپوننت Services
function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "طراحی وب‌سایت",
      description: "ساخت وب‌سایت‌های مدرن و واکنش‌گرا با بهترین تجربه کاربری",
      icon: "🌐",
      features: ["طراحی ریسپانسیو", "SEO بهینه", "سرعت بالا", "امنیت پیشرفته"]
    },
    {
      id: 2,
      title: "طراحی اپلیکیشن",
      description: "توسعه اپلیکیشن‌های موبایل و دسکتاپ با UI/UX حرفه‌ای",
      icon: "📱",
      features: ["Native Development", "Cross Platform", "Real-time Updates", "Cloud Integration"]
    },
    {
      id: 3,
      title: "طراحی پلتفرم",
      description: "ایجاد پلتفرم‌های مقیاس‌پذیر و سیستم‌های پیچیده",
      icon: "⚡",
      features: ["مایکروسرویس", "API Gateway", "Auto Scaling", "DevOps Pipeline"]
    }
  ]

  return (
    <section className="services">
      <div className="container">
        <div className="section-header">
          <h2>خدمات ما</h2>
          <p>راه‌حل‌های جامع برای نیازهای دیجیتال شما</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <button className="service-cta">شروع پروژه</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// کامپوننت Navigation
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav ${isScrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span>DESIGN STUDIO</span>
        </div>
        <div className="nav-menu">
          <a href="#services">خدمات</a>
          <a href="#portfolio">نمونه کارها</a>
          <a href="#about">درباره ما</a>
          <a href="#contact">تماس</a>
        </div>
        <button className="nav-cta">مشاوره رایگان</button>
      </div>
    </nav>
  )
}

// کامپوننت اصلی
function App() {
  return (
    <div className="app">
      <Navigation />
      <HeroSection />
      <ServicesSection />
    </div>
  )
}

export default App