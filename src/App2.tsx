import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { 
  Sphere, 
  Torus, 
  Octahedron, 
  Stars, 
  OrbitControls,
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles
} from '@react-three/drei'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import * as THREE from 'three'

// انیمیشن کره اصلی سه‌بعدی
function MainSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere
        ref={meshRef}
        args={[1.5, 64, 64]}
        scale={hovered ? 1.2 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MeshDistortMaterial
          color="#ff006e"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  )
}

// اشکال هندسی شناور
function FloatingGeometry() {
  const geometries = []
  
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2
    const radius = 4
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    
    geometries.push(
      <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.5} floatIntensity={1}>
        <Octahedron
          position={[x, Math.sin(i) * 2, z]}
          args={[0.3]}
          rotation={[i, i, i]}
        >
          <meshStandardMaterial
            color={`hsl(${(i * 45) % 360}, 80%, 60%)`}
            transparent
            opacity={0.8}
            emissive={`hsl(${(i * 45) % 360}, 50%, 30%)`}
          />
        </Octahedron>
      </Float>
    )
  }
  
  return <>{geometries}</>
}

// حلقه‌های چرخان
function RotatingRings() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += 0.01
    if (ring2Ref.current) ring2Ref.current.rotation.x += 0.015
    if (ring3Ref.current) ring3Ref.current.rotation.y += 0.02
  })

  return (
    <>
      <Torus ref={ring1Ref} args={[3, 0.1, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#00f5ff" transparent opacity={0.6} />
      </Torus>
      <Torus ref={ring2Ref} args={[3.5, 0.05, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ff3300" transparent opacity={0.4} />
      </Torus>
      <Torus ref={ring3Ref} args={[4, 0.08, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ffff00" transparent opacity={0.5} />
      </Torus>
    </>
  )
}

// صحنه سه‌بعدی اصلی
function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 75 }}
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff006e" />
      <spotLight position={[0, 10, 0]} intensity={0.8} color="#00f5ff" />

      <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={100} scale={10} size={3} speed={1} />

      <MainSphere />
      <FloatingGeometry />
      <RotatingRings />

      <Environment preset="night" />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  )
}

// دکمه‌های طراحی با انیمیشن GSAP
function DesignButton({ 
  title, 
  description, 
  icon, 
  color, 
  onClick, 
  delay 
}: {
  title: string
  description: string
  icon: string
  color: string
  onClick: () => void
  delay: number
}) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (buttonRef.current) {
      gsap.fromTo(buttonRef.current, 
        { 
          opacity: 0, 
          y: 100, 
          rotationX: -90,
          scale: 0.5 
        },
        { 
          opacity: 1, 
          y: 0, 
          rotationX: 0,
          scale: 1,
          duration: 1.2, 
          delay,
          ease: "elastic.out(1, 0.3)"
        }
      )
    }
  }, [delay])

  useEffect(() => {
    if (buttonRef.current && isHovered) {
      gsap.to(buttonRef.current, {
        scale: 1.05,
        rotationY: 5,
        duration: 0.3,
        ease: "power2.out"
      })
    } else if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 1,
        rotationY: 0,
        duration: 0.3,
        ease: "power2.out"
      })
    }
  }, [isHovered])

  return (
    <div
      ref={buttonRef}
      className="design-button-3d"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div 
        className="button-card"
        style={{
          background: `linear-gradient(135deg, ${color}22 0%, ${color}44 100%)`,
          borderColor: color
        }}
      >
        <div className="button-glow" style={{ background: color }}></div>
        <div className="button-content">
          <div className="button-icon" style={{ color }}>{icon}</div>
          <h3 className="button-title">{title}</h3>
          <p className="button-description">{description}</p>
          <div className="button-line" style={{ background: color }}></div>
        </div>
        <div className="button-reflection"></div>
      </div>
    </div>
  )
}

// کامپوننت اصلی
function App() {
  const [showButtons, setShowButtons] = useState(false)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // انیمیشن عنوان با GSAP
    if (titleRef.current) {
      gsap.fromTo(titleRef.current,
        { 
          opacity: 0, 
          y: -100,
          scale: 0.5 
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          duration: 2,
          delay: 2,
          ease: "back.out(1.7)"
        }
      )
    }

    // نمایش دکمه‌ها
    const timer = setTimeout(() => {
      setShowButtons(true)
    }, 4000)

    return () => clearTimeout(timer)
  }, [])

  const handleDesignChoice = (type: string) => {
    // انیمیشن خروج
    gsap.to('.design-button-3d', {
      opacity: 0,
      y: -50,
      stagger: 0.1,
      duration: 0.5,
      onComplete: () => {
        alert(`🚀 شما ${type} را انتخاب کردید!\n\nدر حال انتقال به بخش طراحی...`)
      }
    })
  }

  return (
    <div className="futuristic-app">
      {/* پس‌زمینه سه‌بعدی */}
      <Scene3D />

      {/* لایه محتوا */}
      <div className="content-overlay">
        {/* عنوان اصلی */}
        <motion.div
          ref={titleRef}
          className="main-title-container"
          initial={{ opacity: 0 }}
        >
          <h1 className="main-title">
            <span className="title-word">پلتفرم</span>
            <span className="title-word gradient-text">طراحی</span>
            <span className="title-word">آینده</span>
          </h1>
          <div className="subtitle">
            <span className="typing-effect">تکنولوژی پیشرفته برای خلاقیت بی‌حد</span>
          </div>
        </motion.div>

        {/* دکمه‌های انتخاب */}
        {showButtons && (
          <motion.div 
            className="buttons-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <DesignButton
              title="طراحی وب سایت"
              description="ساخت وب‌سایت‌های مدرن و تعاملی با تکنولوژی‌های پیشرفته"
              icon="🌐"
              color="#00f5ff"
              onClick={() => handleDesignChoice('طراحی وب سایت')}
              delay={0.5}
            />
            <DesignButton
              title="طراحی اپلیکیشن"
              description="توسعه اپلیکیشن‌های موبایل و دسکتاپ با UI/UX حرفه‌ای"
              icon="📱"
              color="#ff006e"
              onClick={() => handleDesignChoice('طراحی اپلیکیشن')}
              delay={0.7}
            />
            <DesignButton
              title="طراحی پلتفرم"
              description="ایجاد پلتفرم‌های مقیاس‌پذیر و سیستم‌های پیچیده"
              icon="⚡"
              color="#ffff00"
              onClick={() => handleDesignChoice('طراحی پلتفرم')}
              delay={0.9}
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default App