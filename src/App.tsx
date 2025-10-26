import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { 
  Sphere, 
  Torus, 
  Box, 
  Octahedron, 
  Stars, 
  Text, 
  OrbitControls,
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles
} from '@react-three/drei'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import * as THREE from 'three'

// انیمیشن‌های سه‌بعدی پیشرفته
function Advanced3DAnimation() {
  const [rotation, setRotation] = useState(0);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => prev + 2);
      setPulse(prev => prev + 0.1);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="scene-3d">
      <div className="floating-geometry">
        {/* کره اصلی */}
        <div 
          className="main-sphere"
          style={{
            transform: `rotateX(${rotation * 0.5}deg) rotateY(${rotation}deg) scale(${1 + Math.sin(pulse) * 0.2})`
          }}
        >
          <div className="sphere-inner"></div>
          <div className="sphere-ring"></div>
        </div>
        
        {/* اشکال هندسی شناور */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="floating-shape"
            style={{
              transform: `
                rotateX(${rotation + i * 30}deg) 
                rotateY(${rotation * 1.5 + i * 45}deg) 
                translateZ(${150 + Math.sin(pulse + i) * 50}px)
                scale(${0.8 + Math.sin(pulse + i * 0.5) * 0.3})
              `,
              animationDelay: `${i * 0.2}s`
            }}
          >
            <div className={`shape-${i % 4}`}></div>
          </div>
        ))}
        
        {/* ذرات نورانی */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="light-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

// دکمه‌های فوق‌العاده حرفه‌ای
function PremiumDesignButton({ title, icon, description, onClick, delay }: { 
  title: string; 
  icon: string; 
  description: string; 
  onClick: () => void; 
  delay: number 
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
    });
  };

  return (
    <div
      className="premium-button"
      style={{ animationDelay: `${delay}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={onClick}
    >
      <div 
        className="button-3d-card"
        style={{
          transform: `
            perspective(1000px) 
            rotateX(${mousePos.y}deg) 
            rotateY(${mousePos.x}deg) 
            scale(${isHovered ? 1.05 : 1})
          `
        }}
      >
        <div className="card-background"></div>
        <div className="card-glow"></div>
        <div className="card-content">
          <div className="icon-container">
            <div className="icon">{icon}</div>
            <div className="icon-glow"></div>
          </div>
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
          <div className="holographic-line"></div>
        </div>
        <div className="card-reflection"></div>
      </div>
    </div>
  );
}

// کامپوننت اصلی
function App() {
  const [showContent, setShowContent] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowContent(true), 1000);
    const timer2 = setTimeout(() => setIntroComplete(true), 3000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleSelection = (type: string) => {
    alert(`🚀 انتخاب شما: ${type}\n\nشما وارد دنیای جدید طراحی ${type} می‌شوید!`);
  };

  return (
    <div className="futuristic-app">
      <div className="cosmic-background"></div>
      
      {/* انیمیشن سه‌بعدی */}
      <div className="animation-layer">
        <Advanced3DAnimation />
      </div>

      {/* محتوای اصلی */}
      {showContent && (
        <div className={`main-content ${introComplete ? 'content-ready' : ''}`}>
          <div className="title-section">
            <h1 className="futuristic-title">
              <span className="title-line">پلتفرم طراحی</span>
              <span className="title-line gradient-text">آینده</span>
            </h1>
            <div className="subtitle">
              <span className="typing-text">انتخاب کنید و وارد دنیای جدید شوید</span>
            </div>
          </div>

          {introComplete && (
            <div className="design-cards">
              <PremiumDesignButton
                title="طراحی وب سایت"
                icon="🌐"
                description="ساخت وب‌سایت‌های مدرن و واکنش‌گرا"
                onClick={() => handleSelection('وب سایت')}
                delay={0.2}
              />
              <PremiumDesignButton
                title="طراحی اپلیکیشن"
                icon="📱"
                description="توسعه اپلیکیشن‌های موبایل حرفه‌ای"
                onClick={() => handleSelection('اپلیکیشن موبایل')}
                delay={0.4}
              />
              <PremiumDesignButton
                title="طراحی پلتفرم"
                icon="⚡"
                description="ایجاد پلتفرم‌های پیشرفته و مقیاس‌پذیر"
                onClick={() => handleSelection('پلتفرم')}
                delay={0.6}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;