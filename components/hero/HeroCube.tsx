'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCube() {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cubeRef = useRef<THREE.Mesh | null>(null)
  const particlesRef = useRef<THREE.Points | null>(null)
  const animationIdRef = useRef<number | null>(null)
  const timeRef = useRef(0)
  const isDisintegratedRef = useRef(false)

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    })
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    rendererRef.current = renderer
    mountRef.current.appendChild(renderer.domElement)

    // Cube geometry and material
    const geometry = new THREE.BoxGeometry(2, 2, 2)
    const material = new THREE.MeshPhongMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.9,
      shininess: 100,
    })

    // Create cube
    const cube = new THREE.Mesh(geometry, material)
    cube.castShadow = true
    cube.receiveShadow = true
    scene.add(cube)
    cubeRef.current = cube

    // Create particles for disintegration effect
    const particleGeometry = new THREE.BufferGeometry()
    const particleCount = 1000
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4

      colors[i * 3] = 0.4 + Math.random() * 0.6 // Blue to purple range
      colors[i * 3 + 1] = 0.2 + Math.random() * 0.4
      colors[i * 3 + 2] = 0.8 + Math.random() * 0.2
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)
    particlesRef.current = particles

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3)
    scene.add(ambientLight)

    // Spotlight 1
    const spotLight1 = new THREE.SpotLight(0x0ea5e9, 1, 100, Math.PI / 6, 0.5)
    spotLight1.position.set(5, 5, 5)
    spotLight1.castShadow = true
    spotLight1.shadow.mapSize.width = 1024
    spotLight1.shadow.mapSize.height = 1024
    scene.add(spotLight1)

    // Spotlight 2
    const spotLight2 = new THREE.SpotLight(0x8b5cf6, 0.8, 100, Math.PI / 6, 0.5)
    spotLight2.position.set(-5, -5, 5)
    spotLight2.castShadow = true
    scene.add(spotLight2)

    // Animation function
    const animate = () => {
      timeRef.current += 0.016 // ~60fps

      // Rotate cube continuously
      if (cubeRef.current && !isDisintegratedRef.current) {
        cubeRef.current.rotation.x += 0.01
        cubeRef.current.rotation.y += 0.01
        cubeRef.current.rotation.z += 0.005
      }

      // Rotate particles when disintegrated
      if (particlesRef.current && isDisintegratedRef.current) {
        particlesRef.current.rotation.x += 0.005
        particlesRef.current.rotation.y += 0.005
      }

      // Move spotlights
      spotLight1.position.x = Math.sin(timeRef.current * 0.5) * 8
      spotLight1.position.y = Math.cos(timeRef.current * 0.3) * 8
      spotLight2.position.x = Math.sin(timeRef.current * 0.7 + Math.PI) * 8
      spotLight2.position.y = Math.cos(timeRef.current * 0.4 + Math.PI) * 8

      // Disintegration effect every 8 seconds
      if (Math.floor(timeRef.current) % 8 === 0 && !isDisintegratedRef.current) {
        isDisintegratedRef.current = true
        
        // Hide cube
        if (cubeRef.current) {
          cubeRef.current.visible = false
        }

        // Show particles
        if (particlesRef.current) {
          (particlesRef.current.material as THREE.PointsMaterial).opacity = 1
        }

        // Reassemble after 2 seconds
        setTimeout(() => {
          isDisintegratedRef.current = false
          
          if (cubeRef.current) {
            cubeRef.current.visible = true
          }
          
          if (particlesRef.current) {
            (particlesRef.current.material as THREE.PointsMaterial).opacity = 0
          }
        }, 2000)
      }

      renderer.render(scene, camera)
      animationIdRef.current = requestAnimationFrame(animate)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current) return
      
      const width = mountRef.current.clientWidth
      const height = mountRef.current.clientHeight
      
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      rendererRef.current.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement)
      }
      rendererRef.current?.dispose()
    }
  }, [])

  return (
    <div 
      ref={mountRef} 
      className="w-full h-full min-h-[400px] relative"
      style={{ background: 'transparent' }}
    />
  )
}


