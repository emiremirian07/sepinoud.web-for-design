import { useState, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Sphere, Box, Cone, Torus, Text3D, Center, Float } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

// 3D Scene for Hero Section - Creative Workspace
function HeroScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Group>(null!)
  const orbitsRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = mousePosition.y * 0.2
      meshRef.current.rotation.y = mousePosition.x * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.3
    }
    
    if (orbitsRef.current) {
      orbitsRef.current.rotation.y = state.clock.elapsedTime * 0.6
      orbitsRef.current.rotation.z = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <group ref={meshRef}>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.7}>
        {/* Central Creative Core - DNA-like structure */}
        <group>
          {Array.from({ length: 12 }).map((_, i) => {
            const height = (i - 6) * 0.3
            const angle = (i / 12) * Math.PI * 4
            const radius = 0.8 + Math.sin(i * 0.5) * 0.2
            return (
              <Sphere key={i} args={[0.08]} position={[
                Math.cos(angle) * radius,
                height,
                Math.sin(angle) * radius
              ]}>
                <meshStandardMaterial 
                  color={['#ff4757', '#5352ed', '#2ed573', '#ffa502', '#ff6348', '#70a1ff'][i % 6]}
                  metalness={0.8}
                  roughness={0.2}
                />
              </Sphere>
            )
          })}
        </group>
        
        {/* Floating Creative Tools */}
        <group ref={orbitsRef}>
          {/* Magic Wand */}
          <group position={[2.5, 1, 0]} rotation={[0, 0, Math.PI/3]}>
            <Box args={[0.05, 1.2, 0.05]}>
              <meshStandardMaterial color="#8b4513" />
            </Box>
            <Sphere args={[0.1]} position={[0, 0.7, 0]}>
              <meshStandardMaterial color="#ffd700" emissive="#ffaa00" emissiveIntensity={0.5} />
            </Sphere>
          </group>
          
          {/* Floating Crystals */}
          <Cone args={[0.2, 0.8]} position={[-2.8, 0.5, 1]} rotation={[0, 0, Math.PI]}>
            <meshStandardMaterial 
              color="#a8e6cf" 
              transparent 
              opacity={0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </Cone>
          
          <Cone args={[0.15, 0.6]} position={[1.8, -2, -0.5]} rotation={[Math.PI/4, 0, 0]}>
            <meshStandardMaterial 
              color="#ff8a80" 
              transparent 
              opacity={0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </Cone>
          
          {/* Energy Orbs */}
          <Sphere args={[0.12]} position={[-1.5, 2.2, 0.8]}>
            <meshStandardMaterial 
              color="#81ecec" 
              emissive="#00cec9"
              emissiveIntensity={0.6}
            />
          </Sphere>
          
          <Sphere args={[0.1]} position={[3, -1.5, -1]}>
            <meshStandardMaterial 
              color="#fd79a8" 
              emissive="#e84393"
              emissiveIntensity={0.6}
            />
          </Sphere>
        </group>
        
        {/* Connecting Energy Lines */}
        <Torus args={[1.5, 0.02, 16, 100]} position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
          <meshBasicMaterial color="#00b894" transparent opacity={0.7} />
        </Torus>
        
        <Torus args={[2.2, 0.015, 16, 100]} position={[0, 0, 0]} rotation={[0, Math.PI/3, Math.PI/4]}>
          <meshBasicMaterial color="#6c5ce7" transparent opacity={0.5} />
        </Torus>
      </Float>
    </group>
  )
}

// Website Design Scene - Holographic Interface Portal
function WebsiteScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null!)
  const portalRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = mousePosition.y * 0.1
      groupRef.current.rotation.y = mousePosition.x * 0.15
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.2
    }
    
    if (portalRef.current) {
      portalRef.current.rotation.z = state.clock.elapsedTime * 1.2
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.6}>
        {/* Portal Frame */}
        <Torus args={[2.5, 0.3, 16, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#2d3436"
            metalness={0.9}
            roughness={0.1}
          />
        </Torus>
        
        {/* Rotating Portal Energy */}
        <group ref={portalRef}>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const radius = 2.2
            return (
              <Sphere key={i} args={[0.06]} position={[
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                0
              ]}>
                <meshStandardMaterial 
                  color={['#00cec9', '#0984e3', '#6c5ce7', '#a29bfe'][i % 4]}
                  emissive={['#00cec9', '#0984e3', '#6c5ce7', '#a29bfe'][i % 4]}
                  emissiveIntensity={0.8}
                />
              </Sphere>
            )
          })}
        </group>
        
        {/* Holographic Web Elements */}
        <group position={[0, 0, 0.2]}>
          {/* Floating Wireframes */}
          {Array.from({ length: 5 }).map((_, i) => {
            const y = (i - 2) * 0.4
            return (
              <Box key={i} args={[1.8, 0.02, 0.02]} position={[0, y, 0]}>
                <meshBasicMaterial 
                  color="#00cec9" 
                  transparent 
                  opacity={0.8}
                />
              </Box>
            )
          })}
          
          {/* Vertical Grid Lines */}
          {Array.from({ length: 4 }).map((_, i) => {
            const x = (i - 1.5) * 0.6
            return (
              <Box key={i} args={[0.02, 1.6, 0.02]} position={[x, 0, 0]}>
                <meshBasicMaterial 
                  color="#0984e3" 
                  transparent 
                  opacity={0.6}
                />
              </Box>
            )
          })}
        </group>
        
        {/* Floating UI Components */}
        <Sphere args={[0.15]} position={[-3.5, 1.5, 0.5]}>
          <meshStandardMaterial 
            color="#fd79a8" 
            emissive="#e84393"
            emissiveIntensity={0.5}
          />
        </Sphere>
        
        <Box args={[0.2, 0.2, 0.2]} position={[3.2, -1.8, -0.3]} rotation={[0.5, 0.5, 0]}>
          <meshStandardMaterial 
            color="#fdcb6e" 
            emissive="#f39c12"
            emissiveIntensity={0.4}
          />
        </Box>
        
        <Torus args={[0.2, 0.05, 16, 32]} position={[-2.8, -2.2, 0.8]} rotation={[Math.PI/2, 0, 0]}>
          <meshStandardMaterial 
            color="#55a3ff" 
            emissive="#0984e3"
            emissiveIntensity={0.6}
          />
        </Torus>
        
        {/* Digital Rain Effect */}
        {Array.from({ length: 12 }).map((_, i) => (
          <Box key={i} args={[0.02, 0.3, 0.02]} position={[
            (Math.random() - 0.5) * 6,
            Math.random() * 4 - 2,
            (Math.random() - 0.5) * 2
          ]}>
            <meshBasicMaterial 
              color="#00b894" 
              transparent 
              opacity={0.7}
            />
          </Box>
        ))}
      </Float>
    </group>
  )
}

// Mobile App Development Scene - Floating App Ecosystem
function AppScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null!)
  const appsRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = mousePosition.x * 0.12
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.25
    }
    
    if (appsRef.current) {
      appsRef.current.rotation.y = state.clock.elapsedTime * 0.4
      appsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={2.2} rotationIntensity={0.7}>
        {/* Central Mobile Core - Abstract Phone Shape */}
        <group>
          {/* Main body as floating crystal */}
          <Box args={[0.8, 2.5, 0.3]} position={[0, 0, 0]}>
            <meshStandardMaterial 
              color="#2d3436"
              transparent
              opacity={0.1}
              metalness={1}
              roughness={0}
            />
          </Box>
          
          {/* Glowing outline */}
          <Box args={[0.82, 2.52, 0.02]} position={[0, 0, 0.16]}>
            <meshStandardMaterial 
              color="#00cec9"
              emissive="#00cec9"
              emissiveIntensity={0.8}
              transparent
              opacity={0.3}
            />
          </Box>
        </group>
        
        {/* Floating App Orbs in 3D Space */}
        <group ref={appsRef}>
          {[
            { pos: [2, 1.5, 1], color: '#ff6b6b', size: 0.2 },
            { pos: [-2.2, 0.8, -0.5], color: '#4ecdc4', size: 0.18 },
            { pos: [1.8, -1.2, 1.5], color: '#45b7d1', size: 0.22 },
            { pos: [-1.5, -1.8, 0.8], color: '#f9ca24', size: 0.19 },
            { pos: [2.5, 0, -1.2], color: '#6c5ce7', size: 0.21 },
            { pos: [-2.8, 1.2, 1], color: '#fd79a8', size: 0.17 },
            { pos: [0.5, 2.2, -1.5], color: '#00b894', size: 0.2 },
            { pos: [-1, 2.5, 0.5], color: '#fdcb6e', size: 0.16 }
          ].map((app, i) => (
            <Sphere key={i} args={[app.size]} position={[app.pos[0], app.pos[1], app.pos[2]]}>
              <meshStandardMaterial 
                color={app.color}
                emissive={app.color}
                emissiveIntensity={0.4}
                metalness={0.8}
                roughness={0.2}
              />
            </Sphere>
          ))}
        </group>
        
        {/* Connection Networks between Apps */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2
          const radius = 1.8 + Math.sin(i) * 0.3
          return (
            <Torus key={i} args={[radius, 0.01, 16, 64]} position={[0, 0, 0]} rotation={[
              Math.sin(i) * 0.5,
              angle,
              Math.cos(i) * 0.3
            ]}>
              <meshBasicMaterial 
                color={['#00cec9', '#6c5ce7', '#fd79a8'][i % 3]}
                transparent
                opacity={0.4}
              />
            </Torus>
          )
        })}
        
        {/* Data Streams */}
        {Array.from({ length: 15 }).map((_, i) => {
          const angle = (i / 15) * Math.PI * 2
          const radius = 3 + Math.sin(i * 0.8) * 0.5
          const height = Math.cos(i * 0.6) * 2
          return (
            <Box key={i} args={[0.02, 0.15, 0.02]} position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius
            ]}>
              <meshBasicMaterial 
                color="#74b9ff"
                transparent
                opacity={0.8}
              />
            </Box>
          )
        })}
        
        {/* Notification Bursts */}
        <Sphere args={[0.08]} position={[1.2, 1.8, 0.8]}>
          <meshStandardMaterial 
            color="#ff3838"
            emissive="#ff3838"
            emissiveIntensity={1}
          />
        </Sphere>
        
        <Sphere args={[0.06]} position={[-1.5, -2.1, -0.6]}>
          <meshStandardMaterial 
            color="#2ecc71"
            emissive="#2ecc71"
            emissiveIntensity={0.9}
          />
        </Sphere>
      </Float>
    </group>
  )
}

// Enterprise Platform Scene - Data Crystal Matrix
function PlatformScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null!)
  const matrixRef = useRef<THREE.Group>(null!)
  const dataFlowRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.012
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.2
    }
    
    if (matrixRef.current) {
      matrixRef.current.rotation.x = state.clock.elapsedTime * 0.3
      matrixRef.current.rotation.z = state.clock.elapsedTime * 0.2
    }
    
    if (dataFlowRef.current) {
      dataFlowRef.current.rotation.y = -state.clock.elapsedTime * 0.8
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.5}>
        {/* Central Data Cube - Transparent Crystal */}
        <Box args={[1.5, 1.5, 1.5]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#74b9ff"
            transparent
            opacity={0.15}
            metalness={1}
            roughness={0}
          />
        </Box>
        
        {/* Inner Data Core */}
        <Sphere args={[0.6]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#00cec9"
            emissive="#00cec9"
            emissiveIntensity={0.8}
            transparent
            opacity={0.7}
          />
        </Sphere>
        
        {/* Rotating Data Matrix */}
        <group ref={matrixRef}>
          {Array.from({ length: 27 }).map((_, i) => {
            const x = (i % 3 - 1) * 1.2
            const y = (Math.floor(i / 3) % 3 - 1) * 1.2
            const z = (Math.floor(i / 9) - 1) * 1.2
            
            // Skip center cube
            if (x === 0 && y === 0 && z === 0) return null
            
            return (
              <Box key={i} args={[0.15, 0.15, 0.15]} position={[x, y, z]}>
                <meshStandardMaterial 
                  color={['#fd79a8', '#fdcb6e', '#e17055', '#00b894'][i % 4]}
                  emissive={['#fd79a8', '#fdcb6e', '#e17055', '#00b894'][i % 4]}
                  emissiveIntensity={0.3}
                  metalness={0.8}
                  roughness={0.2}
                />
              </Box>
            )
          })}
        </group>
        
        {/* Orbiting Data Nodes */}
        <group ref={dataFlowRef}>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const radius = 3.5
            const height = Math.sin(i * 0.7) * 1.5
            return (
              <group key={i} position={[
                Math.cos(angle) * radius,
                height,
                Math.sin(angle) * radius
              ]}>
                <Cone args={[0.2, 0.6]} rotation={[0, 0, 0]}>
                  <meshStandardMaterial 
                    color="#6c5ce7"
                    emissive="#6c5ce7"
                    emissiveIntensity={0.5}
                    metalness={0.9}
                    roughness={0.1}
                  />
                </Cone>
                
                {/* Connection beam to center */}
                <Box args={[0.01, radius, 0.01]} position={[-Math.cos(angle) * radius/2, -height/2, -Math.sin(angle) * radius/2]}>
                  <meshBasicMaterial 
                    color="#a29bfe"
                    transparent
                    opacity={0.6}
                  />
                </Box>
              </group>
            )
          })}
        </group>
        
        {/* Data Streams */}
        {Array.from({ length: 20 }).map((_, i) => {
          const angle = (i / 20) * Math.PI * 2
          const radius = 2.5 + Math.sin(i * 0.5) * 0.8
          const height = Math.cos(i * 0.3) * 2.5
          return (
            <Sphere key={i} args={[0.04]} position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius
            ]}>
              <meshBasicMaterial 
                color={['#55a3ff', '#ff7675', '#00b894', '#fdcb6e'][i % 4]}
                transparent
                opacity={0.9}
              />
            </Sphere>
          )
        })}
        
        {/* Outer Energy Ring */}
        <Torus args={[4.5, 0.08, 16, 100]} position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
          <meshStandardMaterial 
            color="#fd79a8"
            emissive="#fd79a8"
            emissiveIntensity={0.4}
            transparent
            opacity={0.8}
          />
        </Torus>
        
        {/* Security Barriers */}
        {Array.from({ length: 4 }).map((_, i) => {
          const angle = (i / 4) * Math.PI * 2
          return (
            <Box key={i} args={[0.05, 3, 0.05]} position={[
              Math.cos(angle) * 5,
              0,
              Math.sin(angle) * 5
            ]} rotation={[0, angle, 0]}>
              <meshStandardMaterial 
                color="#e17055"
                emissive="#e17055"
                emissiveIntensity={0.6}
              />
            </Box>
          )
        })}
      </Float>
    </group>
  )
}

// Final Scene - AI Creative Entity
function FinalScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null!)
  const brainRef = useRef<THREE.Group>(null!)
  const neuralRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.3
    }
    
    if (brainRef.current) {
      brainRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.2
      brainRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.6) * 0.15
    }
    
    if (neuralRef.current) {
      neuralRef.current.rotation.y = -state.clock.elapsedTime * 0.9
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={2.5} rotationIntensity={1}>
        {/* Central AI Brain Core */}
        <group ref={brainRef}>
          {/* Main brain structure - organic shape */}
          <Sphere args={[1.2]} position={[0, 0, 0]} scale={[1, 0.8, 1.1]}>
            <meshStandardMaterial 
              color="#e17055"
              emissive="#e17055"
              emissiveIntensity={0.3}
              transparent
              opacity={0.8}
              metalness={0.4}
              roughness={0.6}
            />
          </Sphere>
          
          {/* Brain hemispheres */}
          <Sphere args={[0.6]} position={[-0.3, 0.2, 0]}>
            <meshStandardMaterial 
              color="#fdcb6e"
              emissive="#fdcb6e"
              emissiveIntensity={0.4}
              transparent
              opacity={0.7}
            />
          </Sphere>
          
          <Sphere args={[0.6]} position={[0.3, 0.2, 0]}>
            <meshStandardMaterial 
              color="#fd79a8"
              emissive="#fd79a8"
              emissiveIntensity={0.4}
              transparent
              opacity={0.7}
            />
          </Sphere>
          
          {/* Neural pathways */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2
            const radius = 0.9
            return (
              <Box key={i} args={[0.02, 0.4, 0.02]} position={[
                Math.cos(angle) * radius,
                Math.sin(angle * 2) * 0.3,
                Math.sin(angle) * radius
              ]} rotation={[angle, 0, 0]}>
                <meshBasicMaterial 
                  color="#00cec9"
                  transparent
                  opacity={0.8}
                />
              </Box>
            )
          })}
        </group>
        
        {/* Neural Network Connections */}
        <group ref={neuralRef}>
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i / 16) * Math.PI * 2
            const radius = 2.8 + Math.sin(i * 0.5) * 0.5
            const height = Math.cos(i * 0.7) * 2
            return (
              <group key={i} position={[
                Math.cos(angle) * radius,
                height,
                Math.sin(angle) * radius
              ]}>
                {/* Neural node */}
                <Sphere args={[0.1]}>
                  <meshStandardMaterial 
                    color={['#6c5ce7', '#74b9ff', '#00b894', '#ffeaa7'][i % 4]}
                    emissive={['#6c5ce7', '#74b9ff', '#00b894', '#ffeaa7'][i % 4]}
                    emissiveIntensity={0.8}
                  />
                </Sphere>
                
                {/* Connection line to brain */}
                <Box args={[0.005, radius, 0.005]} position={[-Math.cos(angle) * radius/2, -height/2, -Math.sin(angle) * radius/2]} rotation={[0, 0, Math.atan2(height, radius)]}>
                  <meshBasicMaterial 
                    color="#55a3ff"
                    transparent
                    opacity={0.5}
                  />
                </Box>
              </group>
            )
          })}
        </group>
        
        {/* AI Eyes */}
        <Sphere args={[0.15]} position={[-0.25, 0.4, 1]}>
          <meshStandardMaterial 
            color="#74b9ff"
            emissive="#74b9ff"
            emissiveIntensity={1}
          />
        </Sphere>
        
        <Sphere args={[0.15]} position={[0.25, 0.4, 1]}>
          <meshStandardMaterial 
            color="#74b9ff"
            emissive="#74b9ff"
            emissiveIntensity={1}
          />
        </Sphere>
        
        {/* Creative Energy Spirals */}
        {Array.from({ length: 3 }).map((_, i) => (
          <Torus key={i} args={[2 + i * 0.8, 0.03, 16, 100]} position={[0, 0, 0]} rotation={[
            Math.PI/2 + (i * Math.PI/6),
            i * Math.PI/3,
            0
          ]}>
            <meshBasicMaterial 
              color={['#ff7675', '#fd79a8', '#fdcb6e'][i]}
              transparent
              opacity={0.6}
            />
          </Torus>
        ))}
        
        {/* Thought Bubbles */}
        {Array.from({ length: 10 }).map((_, i) => {
          const angle = (i / 10) * Math.PI * 2
          const radius = 4.5 + Math.sin(i * 0.8) * 0.8
          const height = Math.cos(i * 0.6) * 3
          return (
            <Sphere key={i} args={[0.05 + Math.random() * 0.05]} position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius
            ]}>
              <meshBasicMaterial 
                color={['#a29bfe', '#fd79a8', '#fdcb6e', '#00b894', '#ff7675'][i % 5]}
                transparent
                opacity={0.7}
              />
            </Sphere>
          )
        })}
        
        {/* Data Stream Particles */}
        {Array.from({ length: 25 }).map((_, i) => (
          <Box key={i} args={[0.01, 0.08, 0.01]} position={[
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 8
          ]} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}>
            <meshBasicMaterial 
              color={['#00cec9', '#6c5ce7', '#fd79a8', '#ffeaa7'][i % 4]}
              transparent
              opacity={0.8}
            />
          </Box>
        ))}
      </Float>
    </group>
  )
}

// Sound Manager
class SoundManager {
  private static instance: SoundManager
  private audioContext: AudioContext | null = null

  static getInstance() {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager()
    }
    return SoundManager.instance
  }

  async init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }

  playClick() {
    if (!this.audioContext) return
    
    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1)
    
    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.1)
  }

  playWhoosh() {
    if (!this.audioContext) return
    
    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()
    
    oscillator.connect(filter)
    filter.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.5)
    
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2000, this.audioContext.currentTime)
    filter.frequency.exponentialRampToValueAtTime(500, this.audioContext.currentTime + 0.5)
    
    gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5)
    
    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.5)
  }
}

// Main App Component
function App() {
  const [currentSection, setCurrentSection] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null!)
  const soundManager = SoundManager.getInstance()

  useEffect(() => {
    soundManager.init()
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    // GSAP ScrollTrigger setup
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress
        const section = Math.floor(progress * 5)
        
        if (section !== currentSection) {
          setCurrentSection(section)
          soundManager.playWhoosh()
        }
      }
    })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [currentSection])

  const sections = [
    {
      title: "DESIGN STUDIO",
      description: "Premium visual identity & strategic branding",
      scene: <HeroScene mousePosition={mousePosition} />,
      color: "#000000"
    },
    {
      title: "DIGITAL ARCHITECTURE",
      description: "Enterprise web solutions & scalable platforms",
      scene: <WebsiteScene mousePosition={mousePosition} />,
      color: "#1a1a1a"
    },
    {
      title: "MOBILE ENGINEERING",
      description: "Native applications & cross-platform solutions",
      scene: <AppScene mousePosition={mousePosition} />,
      color: "#2a2a2a"
    },
    {
      title: "DESIGN STUDIO",
      description: "Premium visual identity & strategic branding",
      scene: <HeroScene mousePosition={mousePosition} />,
      color: "#000000"
    },
    {
      title: "DIGITAL ARCHITECTURE",
      description: "Enterprise web solutions & scalable platforms",
      scene: <WebsiteScene mousePosition={mousePosition} />,
      color: "#1a1a1a"
    },
    {
      title: "MOBILE ENGINEERING",
      description: "Native applications & cross-platform solutions",
      scene: <AppScene mousePosition={mousePosition} />,
      color: "#2a2a2a"
    },
    {
      title: "DATA INFRASTRUCTURE",
      description: "Analytics platforms & business intelligence",
      scene: <PlatformScene mousePosition={mousePosition} />,
      color: "#1a1a1a"
    },
    {
      title: "INNOVATION LAB", 
      description: "Research & development of emerging technologies",
      scene: <FinalScene mousePosition={mousePosition} />,
      color: "#000000"
    }
  ]

  return (
    <div ref={containerRef} style={{ height: '500vh' }}>
      <div 
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: sections[currentSection]?.color,
          transition: 'background 0.5s ease',
          zIndex: 1
        }}
      >
        {/* 3D Canvas */}
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ width: '100%', height: '100%' }}
          onClick={() => soundManager.playClick()}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
          
          {sections[currentSection]?.scene}
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate={currentSection === 0 || currentSection === 4}
            autoRotateSpeed={0.5}
          />
        </Canvas>

        {/* Content Overlay */}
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
            fontSize: 'clamp(2rem, 8vw, 5rem)',
            fontWeight: 700,
            marginBottom: '1rem',
            letterSpacing: '-0.01em',
            fontFamily: "'B Yekan', 'Vazir', 'Tahoma', sans-serif",
            textShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}>
            {sections[currentSection]?.title}
          </h1>
          
          <p style={{
            fontSize: '1.3rem',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto',
            fontWeight: 400,
            fontFamily: "'Vazir', 'B Yekan', 'Tahoma', sans-serif",
            lineHeight: 1.6,
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            {sections[currentSection]?.description}
          </p>
        </div>

        {/* Progress Indicator */}
        <div style={{
          position: 'absolute',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10
        }}>
          {sections.map((_, index) => (
            <div
              key={index}
              style={{
                width: '4px',
                height: '50px',
                backgroundColor: index === currentSection ? '#e74c3c' : 'rgba(44,62,80,0.3)',
                margin: '10px 0',
                borderRadius: '3px',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>

        {/* Instructions */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(44,62,80,0.7)',
          fontSize: '1rem',
          zIndex: 10,
          fontFamily: "'Vazir', 'B Yekan', 'Tahoma', sans-serif",
          fontWeight: 500
        }}>
          برای مشاهده مراحل توسعه اسکرول کنید
        </div>
      </div>
    </div>
  )
}

export default App