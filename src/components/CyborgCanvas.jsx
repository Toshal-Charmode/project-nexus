import React, { Component, useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CyborgFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full bg-cyan/15 blur-[80px] animate-pulse-slow" />
      <svg viewBox="0 0 360 400" className="h-[85%] w-[85%] max-w-[380px] drop-shadow-[0_0_32px_rgba(0,229,255,0.2)]">
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="175" r="140" stroke="#00E5FF" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 6" fill="none" />
        <circle cx="180" cy="175" r="115" stroke="#94A3B8" strokeOpacity="0.18" strokeWidth="1" fill="none" />
        {/* Cyborg head silhouette */}
        <path
          d="M180 55 C235 55 262 98 258 165 L245 232 L212 270 L180 278 L148 270 L115 232 L102 165 C98 98 125 55 180 55 Z"
          fill="url(#metalGrad)"
          stroke="#475569"
          strokeWidth="1.5"
        />
        {/* Visor */}
        <path
          d="M118 148 L168 158 L192 158 L242 148 L238 170 L190 176 L170 176 L122 170 Z"
          fill="#020617"
          stroke="#00E5FF"
          strokeWidth="1.5"
        />
        <line x1="132" y1="161" x2="165" y2="165" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <line x1="195" y1="165" x2="228" y2="161" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        {/* Neck hydraulics */}
        <rect x="148" y="274" width="64" height="58" rx="8" fill="#0f172a" stroke="#334155" />
        <line x1="160" y1="280" x2="160" y2="330" stroke="#00E5FF" strokeOpacity="0.5" strokeWidth="2" />
        <line x1="200" y1="280" x2="200" y2="330" stroke="#00E5FF" strokeOpacity="0.5" strokeWidth="2" />
      </svg>
    </div>
  );
}

function NeuralParticles({ count = 260 }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyanColor = new THREE.Color('#00E5FF');
    const silverColor = new THREE.Color('#94A3B8');

    for (let i = 0; i < count; i++) {
      const radius = 2.0 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const mix = Math.random() > 0.45 ? cyanColor : silverColor;
      col[i * 3] = mix.r;
      col[i * 3 + 1] = mix.g;
      col[i * 3 + 2] = mix.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.045;
    pointsRef.current.rotation.x = Math.sin(t * 0.2) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function CyborgSculpture({ pointerRef }) {
  const headGroupRef = useRef();
  const visorGlowRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const coreRef = useRef();
  const eyeLeftRef = useRef();
  const eyeRightRef = useRef();

  // Shared high-grade metallic & cybernetic materials
  const materials = useMemo(() => {
    return {
      titaniumDark: new THREE.MeshStandardMaterial({
        color: '#1b2029',
        metalness: 0.92,
        roughness: 0.24,
      }),
      titaniumSilver: new THREE.MeshStandardMaterial({
        color: '#8896ab',
        metalness: 0.95,
        roughness: 0.18,
      }),
      carbonMatte: new THREE.MeshStandardMaterial({
        color: '#090b0f',
        metalness: 0.55,
        roughness: 0.52,
      }),
      visorGlass: new THREE.MeshPhysicalMaterial({
        color: '#030812',
        metalness: 0.2,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.88,
      }),
      cyanEmissive: new THREE.MeshStandardMaterial({
        color: '#00E5FF',
        emissive: '#00E5FF',
        emissiveIntensity: 2.8,
        roughness: 0.15,
        metalness: 0.1,
      }),
      wireNeural: new THREE.MeshBasicMaterial({
        color: '#00E5FF',
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (headGroupRef.current) {
      const targetRotY = px * 0.36 + Math.sin(t * 0.55) * 0.1;
      const targetRotX = -py * 0.18 + Math.cos(t * 0.45) * 0.04;
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5)
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5)
      );
    }

    if (visorGlowRef.current) {
      visorGlowRef.current.material.emissiveIntensity = 2.4 + Math.sin(t * 2.5) * 0.6;
    }

    if (eyeLeftRef.current && eyeRightRef.current) {
      const eyeOffsetX = px * 0.05;
      const eyeOffsetY = py * 0.025;
      eyeLeftRef.current.position.x = -0.25 + eyeOffsetX;
      eyeLeftRef.current.position.y = 0.14 + eyeOffsetY;
      eyeRightRef.current.position.x = 0.25 + eyeOffsetX;
      eyeRightRef.current.position.y = 0.14 + eyeOffsetY;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.65;
      coreRef.current.rotation.z = t * 0.3;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.25;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
      ring2Ref.current.rotation.x = 1.15 + Math.sin(t * 0.3) * 0.08;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = t * 0.22;
    }
  });

  return (
    <group position={[0, -0.15, 0]}>
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.28}>
        <group ref={headGroupRef}>
          {/* === CRANIAL CORE & INNER LATTICE === */}
          <mesh position={[0, 0.22, -0.05]} material={materials.carbonMatte}>
            <sphereGeometry args={[0.72, 32, 32]} />
          </mesh>
          <mesh ref={coreRef} position={[0, 0.28, -0.05]} material={materials.wireNeural}>
            <icosahedronGeometry args={[0.76, 2]} />
          </mesh>

          {/* === SCULPTED TITANIUM SKULL PLATES === */}
          {/* Crown / Upper Cranium Dome */}
          <mesh position={[0, 0.45, -0.02]} scale={[0.92, 0.85, 1.02]} material={materials.titaniumDark}>
            <sphereGeometry args={[0.76, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
          </mesh>

          {/* Central Cranial Ridge Crest */}
          <mesh position={[0, 0.62, 0.04]} rotation={[0.18, 0, 0]} material={materials.titaniumSilver}>
            <boxGeometry args={[0.11, 0.56, 1.05]} />
          </mesh>
          {/* Glowing dorsal neural spine slit */}
          <mesh position={[0, 0.72, -0.12]} rotation={[0.25, 0, 0]} material={materials.cyanEmissive}>
            <boxGeometry args={[0.028, 0.38, 0.62]} />
          </mesh>

          {/* Brow Armor Shield */}
          <mesh position={[0, 0.31, 0.58]} rotation={[-0.22, 0, 0]} material={materials.titaniumDark}>
            <boxGeometry args={[0.98, 0.19, 0.34]} />
          </mesh>
          <mesh position={[0, 0.39, 0.54]} rotation={[-0.28, 0, 0]} material={materials.titaniumSilver}>
            <boxGeometry args={[0.88, 0.045, 0.28]} />
          </mesh>

          {/* === OPTICAL VISOR & DUAL CYBERNETIC EYES === */}
          <mesh position={[0, 0.14, 0.61]} material={materials.visorGlass}>
            <boxGeometry args={[0.92, 0.22, 0.22]} />
          </mesh>
          {/* Glowing Cyan Visor Scan Strip */}
          <mesh ref={visorGlowRef} position={[0, 0.14, 0.68]} material={materials.cyanEmissive}>
            <boxGeometry args={[0.82, 0.028, 0.05]} />
          </mesh>
          {/* Dual Optical Sensors */}
          <mesh ref={eyeLeftRef} position={[-0.25, 0.14, 0.66]} material={materials.cyanEmissive}>
            <sphereGeometry args={[0.052, 16, 16]} />
          </mesh>
          <mesh ref={eyeRightRef} position={[0.25, 0.14, 0.66]} material={materials.cyanEmissive}>
            <sphereGeometry args={[0.052, 16, 16]} />
          </mesh>

          {/* === CHEEK ARMOR & TEMPLE AUDIO MODULES === */}
          <mesh position={[-0.44, -0.08, 0.44]} rotation={[0.15, -0.52, -0.12]} material={materials.titaniumDark}>
            <boxGeometry args={[0.38, 0.36, 0.26]} />
          </mesh>
          <mesh position={[0.44, -0.08, 0.44]} rotation={[0.15, 0.52, 0.12]} material={materials.titaniumDark}>
            <boxGeometry args={[0.38, 0.36, 0.26]} />
          </mesh>

          {/* Temple Ear Transducers */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.74, 0.14, -0.02]} rotation={[0, 0, Math.PI / 2]}>
              <mesh material={materials.titaniumDark}>
                <cylinderGeometry args={[0.18, 0.21, 0.14, 24]} />
              </mesh>
              <mesh position={[0, side * 0.075, 0]} material={materials.titaniumSilver}>
                <torusGeometry args={[0.13, 0.018, 12, 24]} />
              </mesh>
              <mesh position={[0, side * 0.078, 0]} material={materials.cyanEmissive}>
                <cylinderGeometry args={[0.05, 0.05, 0.02, 16]} />
              </mesh>
            </group>
          ))}

          {/* === NOSE BRIDGE & SCULPTED JAW / CHIN ASSEMBLY === */}
          <mesh position={[0, -0.04, 0.67]} rotation={[0.15, 0, 0]} material={materials.titaniumSilver}>
            <boxGeometry args={[0.14, 0.28, 0.14]} />
          </mesh>
          {/* Lower Jawplate */}
          <mesh position={[0, -0.34, 0.44]} rotation={[0.22, 0, 0]} material={materials.titaniumDark}>
            <cylinderGeometry args={[0.38, 0.25, 0.38, 8]} />
          </mesh>
          {/* Chin Guard Accent */}
          <mesh position={[0, -0.49, 0.53]} rotation={[0.3, 0, 0]} material={materials.titaniumSilver}>
            <boxGeometry args={[0.28, 0.1, 0.16]} />
          </mesh>
          {/* Jaw Vent Micro-slits */}
          <mesh position={[0, -0.31, 0.64]} material={materials.cyanEmissive}>
            <boxGeometry args={[0.24, 0.014, 0.04]} />
          </mesh>

          {/* === CERVICAL SPINE, HYDRAULICS & SHOULDER COLLAR === */}
          <mesh position={[0, -0.82, -0.06]} material={materials.carbonMatte}>
            <cylinderGeometry args={[0.3, 0.36, 0.78, 24]} />
          </mesh>

          {/* Neck Ribbed Metallic Rings */}
          {[-0.58, -0.72, -0.86, -1.0].map((yPos, idx) => (
            <mesh key={idx} position={[0, yPos, -0.06]} rotation={[Math.PI / 2, 0, 0]} material={materials.titaniumDark}>
              <torusGeometry args={[0.33 + idx * 0.02, 0.036, 12, 28]} />
            </mesh>
          ))}

          {/* Twin Hydraulic Pistons */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.34, -0.85, 0.12]} rotation={[0.15, 0, side * -0.18]}>
              <mesh material={materials.titaniumSilver}>
                <cylinderGeometry args={[0.045, 0.055, 0.68, 16]} />
              </mesh>
              <mesh position={[0, 0.12, 0]} material={materials.cyanEmissive}>
                <cylinderGeometry args={[0.05, 0.05, 0.04, 16]} />
              </mesh>
            </group>
          ))}

          {/* Armored Thoracic Collar */}
          <mesh position={[0, -1.25, 0.02]} rotation={[0.18, 0, 0]} material={materials.titaniumDark}>
            <cylinderGeometry args={[0.62, 1.08, 0.38, 12]} />
          </mesh>
          <mesh position={[0, -1.16, 0.42]} rotation={[0.45, 0, 0]} material={materials.cyanEmissive}>
            <boxGeometry args={[0.46, 0.025, 0.05]} />
          </mesh>
        </group>
      </Float>

      {/* === HOLOGRAPHIC ORBITAL TELEMETRY RINGS === */}
      <mesh ref={ring1Ref} position={[0, 0.05, 0]} rotation={[1.25, 0.25, 0]}>
        <torusGeometry args={[1.65, 0.008, 12, 96]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.05, 0]} rotation={[1.15, -0.4, 0]}>
        <torusGeometry args={[1.95, 0.006, 12, 96]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.28} />
      </mesh>
      <mesh ref={ring3Ref} position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0.15, 0]}>
        <torusGeometry args={[1.42, 0.009, 12, 80]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.26} />
      </mesh>

      <NeuralParticles count={240} />
    </group>
  );
}

export default function CyborgCanvas() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x, y };
  };

  if (!webglSupported) {
    return <CyborgFallbackVisual />;
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
    >
      <WebGLErrorBoundary fallback={<CyborgFallbackVisual />}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.25, 4.35], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          {/* Studio Three-Point + Rim Lighting (100% self-contained, zero network HDRI) */}
          <ambientLight intensity={0.45} color="#cbd5e1" />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#e2e8f0" />
          <directionalLight position={[-4.5, 2, -3]} intensity={2.4} color="#00E5FF" />
          <pointLight position={[0, 0.2, 2.6]} intensity={2.8} distance={7} color="#00E5FF" />
          <pointLight position={[2.2, -1.8, 1.5]} intensity={1.4} distance={6} color="#94A3B8" />
          <spotLight position={[0, 5, -2]} angle={0.6} penumbra={0.8} intensity={3.0} color="#38BDF8" />

          <CyborgSculpture pointerRef={pointerRef} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 2.6}
            maxPolarAngle={Math.PI / 1.7}
            rotateSpeed={0.55}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
