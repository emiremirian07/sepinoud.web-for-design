import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Box, Sphere, Plane } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

// Professional minimalist 3D scenes
function DesignScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = mousePosition.x * 0.5 + state.clock.elapsedTime * 0.1
      meshRef.current.rotation.x = mousePosition.y * 0.3
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={meshRef}>
      {/* Logo-inspired 3D structure - "d" shape */}
      <group>
        {/* Main circular part of "d" */}
        <Sphere args={[1.2]} position={[-0.5, 0, 0]}>
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.05}
            wireframe={false}
          />
        </Sphere>
        
        {/* Vertical line of "d" */}
        <Box args={[0.3, 3, 0.3]} position={[1, 0, 0]}>
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.05}
          />
        </Box>
        
        {/* Inner circle cutout effect */}
        <Sphere args={[0.8]} position={[-0.5, 0, 0]}>
          <meshStandardMaterial 
            color="#000000"
            metalness={0.9}
            roughness={0.1}
          />
        </Sphere>
      </group>
      
      {/* Floating geometric elements around logo */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Box 
          key={i}
          args={[0.15, 0.15, 0.15]} 
          position={[
            Math.sin((i / 6) * Math.PI * 2) * 3,
            Math.cos((i / 6) * Math.PI * 2) * 0.8,
            Math.cos((i / 6) * Math.PI * 2) * 2
          ]}
        >
          <meshStandardMaterial 
            color="#f8f9fa"
            metalness={0.9}
            roughness={0.1}
          />
        </Box>
      ))}
    </group>
  )
}

function WebScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = mousePosition.x * 0.4 + state.clock.elapsedTime * 0.15
      meshRef.current.rotation.x = mousePosition.y * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <group ref={meshRef}>
      {/* Grid system */}
      <Plane args={[4, 4]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color="#e9ecef"
          wireframe={true}
          opacity={0.3}
          transparent
        />
      </Plane>
      
      {/* Central structure */}
      <Box args={[2, 0.1, 2]} position={[0, 0.5, 0]}>
        <meshStandardMaterial 
          color="#ffffff"
          metalness={0.1}
          roughness={0.1}
        />
      </Box>
      
      {/* Corner elements */}
      {Array.from({ length: 4 }).map((_, i) => (
        <Box 
          key={i}
          args={[0.3, 1, 0.3]}
          position={[
            i % 2 === 0 ? -1.5 : 1.5,
            0.5,
            i < 2 ? -1.5 : 1.5
          ]}
        >
          <meshStandardMaterial 
            color="#f8f9fa"
            metalness={0.8}
            roughness={0.2}
          />
        </Box>
      ))}
    </group>
  )
}

function MobileScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = mousePosition.x * 0.6 + state.clock.elapsedTime * 0.2
      meshRef.current.rotation.x = mousePosition.y * 0.3
      meshRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.3
    }
  })

  return (
    <group ref={meshRef}>
      {/* Mobile device representation */}
      <Box args={[1, 2, 0.1]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#ffffff"
          metalness={0.1}
          roughness={0.05}
        />
      </Box>
      
      {/* Screen */}
      <Box args={[0.8, 1.6, 0.11]} position={[0, 0, 0.01]}>
        <meshStandardMaterial 
          color="#000000"
          metalness={0.9}
          roughness={0.1}
        />
      </Box>
      
      {/* Floating app icons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Box 
          key={i}
          args={[0.15, 0.15, 0.05]}
          position={[
            (i % 3 - 1) * 0.4,
            (Math.floor(i / 3) - 0.5) * 0.4,
            0.5 + i * 0.1
          ]}
        >
          <meshStandardMaterial 
            color="#f8f9fa"
            metalness={0.8}
            roughness={0.2}
          />
        </Box>
      ))}
    </group>
  )
}

function DataScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 + mousePosition.x * 0.5
      meshRef.current.rotation.x = mousePosition.y * 0.4
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime) * 0.1)
    }
  })

  return (
    <group ref={meshRef}>
      {/* Data visualization bars */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Box 
          key={i}
          args={[0.2, 0.5 + Math.random() * 2, 0.2]}
          position={[
            (i - 3.5) * 0.5,
            (0.5 + Math.random() * 2) / 2 - 0.5,
            0
          ]}
        >
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.1}
            opacity={0.8}
            transparent
          />
        </Box>
      ))}
      
      {/* Base platform */}
      <Plane args={[5, 2]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <meshStandardMaterial 
          color="#e9ecef"
          metalness={0.9}
          roughness={0.1}
        />
      </Plane>
    </group>
  )
}

function InnovationScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = mousePosition.x * 0.7 + state.clock.elapsedTime * 0.3
      meshRef.current.rotation.x = mousePosition.y * 0.4
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.6) * 0.2
    }
  })

  return (
    <group ref={meshRef}>
      {/* Central sphere */}
      <Sphere args={[1]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#ffffff"
          metalness={0.1}
          roughness={0.05}
          transparent
          opacity={0.9}
        />
      </Sphere>
      
      {/* Orbital elements */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2
        const radius = 2
        return (
          <Sphere 
            key={i}
            args={[0.1]}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle * 0.5) * 0.5,
              Math.sin(angle) * radius
            ]}
          >
            <meshStandardMaterial 
              color="#f8f9fa"
              metalness={0.9}
              roughness={0.1}
            />
          </Sphere>
        )
      })}
    </group>
  )
}

function App() {
  const [currentSection, setCurrentSection] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.section')
    
    sections.forEach((section, index) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setCurrentSection(index),
        onEnterBack: () => setCurrentSection(index)
      })
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  const sections = [
    {
      title: "DESIGN STUDIO",
      description: "Strategic visual identity & premium branding solutions",
      scene: <DesignScene mousePosition={mousePosition} />,
      color: "#000000"
    },
    {
      title: "WEB",
      description: "Enterprise-grade web platforms & scalable solutions",
      scene: <WebScene mousePosition={mousePosition} />,
      color: "#1a1a1a"
    },
    {
      title: "APP",
      description: "Native applications & cross-platform development",
      scene: <MobileScene mousePosition={mousePosition} />,
      color: "#2d2d2d"
    },
    {
      title: "PLATFORM",
      description: "Advanced analytics & business intelligence platforms",
      scene: <DataScene mousePosition={mousePosition} />,
      color: "#1a1a1a"
    },
    {
      title: "INNOVATION LAB",
      description: "Research & development of emerging technologies",
      scene: <InnovationScene mousePosition={mousePosition} />,
      color: "#000000"
    }
  ]

  return (
    <div ref={containerRef} style={{ height: '500vh' }}>
      {/* Fixed 3D viewport */}
      <div 
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: sections[currentSection]?.color,
          transition: 'background 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 1
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={0.8} />
          <directionalLight position={[-10, -10, -5]} intensity={0.3} />
          
          {sections[currentSection]?.scene}
        </Canvas>

        {/* Content overlay */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: '#ffffff',
          zIndex: 10,
          pointerEvents: 'none'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 100,
            marginBottom: '1rem',
            letterSpacing: '0.05em',
            fontFamily: "'Helvetica Neue', 'Arial', sans-serif",
            textShadow: 'none'
          }}>
            {sections[currentSection]?.title}
          </h1>
          
          <p style={{
            fontSize: '1rem',
            opacity: 0.7,
            maxWidth: '500px',
            margin: '0 auto',
            fontWeight: 300,
            fontFamily: "'Helvetica Neue', 'Arial', sans-serif",
            lineHeight: 1.5,
            letterSpacing: '0.02em'
          }}>
            {sections[currentSection]?.description}
          </p>
        </div>

        {/* Minimal progress indicator */}
        <div style={{
          position: 'absolute',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          zIndex: 10
        }}>
          {sections.map((_, index) => (
            <div
              key={index}
              style={{
                width: '2px',
                height: '2rem',
                backgroundColor: index === currentSection ? '#ffffff' : 'rgba(255,255,255,0.3)',
                transition: 'backgroundColor 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* Scroll sections */}
      {sections.map((section, index) => (
        <div
          key={index}
          className="section"
          style={{
            height: '100vh',
            position: 'relative',
            zIndex: 2
          }}
        />
      ))}
    </div>
  )
}

export default App