'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { CONTACT, LANGUAGES, NAV_LINKS } from '@/content/site';
import { cn } from '@/lib/utils';

/* ── GLSL Shader ──────────────────────────────────────────────────── */
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uNoiseIntensity;
  uniform float uScale;

  // Classic 3D Perlin noise
  vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
  vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
  vec3 fade(vec3 t){ return t*t*t*(t*(t*6.0-15.0)+10.0); }

  float cnoise(vec3 P){
    vec3 Pi0 = floor(P);
    vec3 Pi1 = Pi0 + vec3(1.0);
    Pi0 = mod(Pi0, 289.0);
    Pi1 = mod(Pi1, 289.0);
    vec3 Pf0 = fract(P);
    vec3 Pf1 = Pf0 - vec3(1.0);
    vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
    vec4 iy = vec4(Pi0.yy, Pi1.yy);
    vec4 iz0 = Pi0.zzzz;
    vec4 iz1 = Pi1.zzzz;
    vec4 ixy = permute(permute(ix) + iy);
    vec4 ixy0 = permute(ixy + iz0);
    vec4 ixy1 = permute(ixy + iz1);
    vec4 gx0 = ixy0 / 7.0;
    vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
    gx0 = fract(gx0);
    vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
    vec4 sz0 = step(gz0, vec4(0.0));
    gx0 -= sz0 * (step(0.0, gx0) - 0.5);
    gy0 -= sz0 * (step(0.0, gy0) - 0.5);
    vec4 gx1 = ixy1 / 7.0;
    vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
    gx1 = fract(gx1);
    vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
    vec4 sz1 = step(gz1, vec4(0.0));
    gx1 -= sz1 * (step(0.0, gx1) - 0.5);
    gy1 -= sz1 * (step(0.0, gy1) - 0.5);
    vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
    vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
    vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
    vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
    vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
    vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
    vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
    vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);
    vec4 norm0 = taylorInvSqrt(vec4(dot(g000,g000), dot(g010,g010), dot(g100,g100), dot(g110,g110)));
    g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
    vec4 norm1 = taylorInvSqrt(vec4(dot(g001,g001), dot(g011,g011), dot(g101,g101), dot(g111,g111)));
    g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
    float n000 = dot(g000, Pf0);
    float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
    float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
    float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
    float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
    float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
    float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
    float n111 = dot(g111, Pf1);
    vec3 fade_xyz = fade(Pf0);
    vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
    vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
    float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
    return 2.2 * n_xyz;
  }

  varying float vNoise;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    float noise = cnoise(vec3(position.x * uScale, position.y * uScale, uTime * uSpeed));
    vNoise = noise;
    vec3 pos = position;
    pos.z += noise * uNoiseIntensity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vNoise;
  varying vec2 vUv;

  void main() {
    float brightness = smoothstep(-0.3, 0.8, vNoise);
    vec3 colorA = vec3(0.02, 0.02, 0.08);
    vec3 colorB = vec3(0.1, 0.2, 0.9);
    vec3 colorC = vec3(0.6, 0.8, 1.0);
    vec3 color = mix(colorA, colorB, brightness);
    color = mix(color, colorC, brightness * brightness * 0.4);
    float alpha = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
    alpha *= smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.95, vUv.y);
    gl_FragColor = vec4(color, alpha * 0.92);
  }
`;

/* ── Beam Mesh ────────────────────────────────────────────────────── */
const BEAM_COUNT = 15;

function BeamMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const mergedPositions: number[] = [];
    const mergedUVs: number[] = [];
    const mergedIndices: number[] = [];
    const segW = 1;
    const segH = 80;

    for (let b = 0; b < BEAM_COUNT; b++) {
      const xOffset = (b / (BEAM_COUNT - 1) - 0.5) * 8;
      const baseIndex = mergedPositions.length / 3;

      for (let j = 0; j <= segH; j++) {
        for (let i = 0; i <= segW; i++) {
          const x = (i / segW - 0.5) * 0.3 + xOffset;
          const y = (j / segH - 0.5) * 12;
          mergedPositions.push(x, y, 0);
          mergedUVs.push(i / segW, j / segH);
        }
      }

      for (let j = 0; j < segH; j++) {
        for (let i = 0; i < segW; i++) {
          const a = baseIndex + j * (segW + 1) + i;
          const b2 = a + 1;
          const c = baseIndex + (j + 1) * (segW + 1) + i;
          const d = c + 1;
          mergedIndices.push(a, b2, c, b2, d, c);
        }
      }
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(mergedPositions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(mergedUVs, 2));
    geo.setIndex(mergedIndices);
    geo.computeVertexNormals();

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSpeed: { value: 2.5 },
        uNoiseIntensity: { value: 2.0 },
        uScale: { value: 0.15 },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value += 0.1 * delta;
    }
  });

  const scale = Math.max(viewport.width / 8, viewport.height / 12);

  return (
    <mesh ref={meshRef} geometry={geometry} material={material} scale={[scale, scale, 1]} />
  );
}

/* ── Hero Overlay UI ──────────────────────────────────────────────── */
function LanguageSwitcher({ currentLang, onChangeLang }: { currentLang: string; onChangeLang: (l: string) => void }) {
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find((l) => l.code === currentLang);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors"
      >
        {current?.label}
        <svg className={cn('w-3 h-3 transition-transform', open && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-1 w-36 rounded-xl bg-[#141416] border border-white/10 shadow-2xl overflow-hidden z-50"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => { onChangeLang(lang.code); setOpen(false); }}
                className={cn(
                  'w-full px-4 py-2.5 text-left text-sm transition-colors flex items-center gap-2',
                  currentLang === lang.code
                    ? 'text-white bg-white/10'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                )}
              >
                <span className="font-medium">{lang.label}</span>
                <span className="text-white/40">{lang.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main Component ───────────────────────────────────────────────── */
export function EtherealBeamsHero() {
  const t = useTranslations('hero');
  const tNav = useTranslations('nav');
  const [lang, setLang] = useState('en');
  const [sloganIdx, setSloganIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const slogans = [t('slogans.0'), t('slogans.1'), t('slogans.2'), t('slogans.3')];

  useEffect(() => {
    const id = setInterval(() => setSloganIdx((i) => (i + 1) % slogans.length), 3600);
    return () => clearInterval(id);
  }, [slogans.length]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[600px] bg-black overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0, 5], fov: 60 }}
        >
          <BeamMesh />
        </Canvas>
      </div>

      {/* Dark gradient overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 pointer-events-none" />

      {/* Nav */}
      <nav
        className={cn(
          'absolute top-0 left-0 right-0 z-20 transition-all duration-300',
          scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
        )}
      >
        <div className="container-main flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-white font-bold text-lg tracking-tight">
            Mirai<span className="text-[#0066ff]">.</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {tNav(link.label)}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher currentLang={lang} onChangeLang={setLang} />
            <a
              href={CONTACT.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0066ff] hover:bg-[#0052cc] text-white text-sm font-medium transition-colors"
            >
              {tNav('cta')}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-white/70 font-medium tracking-wider uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff] animate-pulse" />
          Demo-first · No upfront costs
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl"
        >
          {t('tagline')}
        </motion.h1>

        {/* Rotating slogans */}
        <div className="mt-4 h-10 flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={sloganIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-xl md:text-2xl text-[#0066ff] font-semibold"
            >
              {slogans[sloganIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 text-base md:text-lg text-white/50 max-w-xl"
        >
          {t('sub')}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3"
        >
          <Link
            href="/work"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-sm transition-colors"
          >
            {t('cta_primary')}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/pricing"
            className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-semibold text-sm transition-colors"
          >
            {t('cta_secondary')}
          </Link>
        </motion.div>

        {/* Stat badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          <StatBadge label={t('stat_speed')} value={t('stat_speed_val')} />
          <StatBadge label={t('stat_mobile')} value="✓" />
          <StatBadge label={t('stat_launch')} value="⚡" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}

function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
      <span className="text-white font-bold">{value}</span>
      <span className="text-white/40">{label}</span>
    </div>
  );
}
