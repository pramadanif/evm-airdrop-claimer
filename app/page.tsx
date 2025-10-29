"use client";

import WalletConnectButton from '@/components/WalletConnectButton';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useState, useEffect } from 'react';
import Image from 'next/image';

// ✨ LOGO PARTNER (ganti dengan komponen Image atau SVG asli)
const PARTNER_TO_URL: Record<string, string> = {
  'Binance Labs': 'https://cdn.simpleicons.org/binance/ffffff',
  'Polygon': 'https://cdn.simpleicons.org/polygon/ffffff',
  'Arbitrum': 'https://cdn.simpleicons.org/arbitrum/ffffff',
  'Optimism': 'https://cdn.simpleicons.org/optimism/ffffff',
  'zkSync': 'https://raw.githubusercontent.com/zkSync-Community-Hub/zkync-assets/master/logo.svg',
  'Avalanche': 'https://cdn.simpleicons.org/avalanche/ffffff',
  'Scroll': 'https://raw.githubusercontent.com/scroll-tech/brand-assets/main/logo/scroll-logo-white.svg',
};

const PartnerLogo = ({ name }: { name: string }) => {
  const src = PARTNER_TO_URL[name] ?? 'https://cdn.simpleicons.org/ethereum/ffffff';
  return (
    <div className="flex items-center justify-center w-32 h-16 md:w-40 md:h-20 opacity-80 hover:opacity-100 transition">
      <Image src={src} alt={name} width={160} height={60} className="object-contain w-28 h-10 md:w-40 md:h-12" />
    </div>
  );
};

// 3D Hero Background (tidak berubah banyak)
function Hero3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
        <Sphere args={[2, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#818cf8"
            distort={0.3}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </Sphere>
        {Array.from({ length: 20 }).map((_, i) => (
          <Sphere key={i} args={[0.1, 16, 16]} position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
          ]}>
            <MeshDistortMaterial
              color="#c084fc"
              distort={0.1}
              speed={1 + Math.random()}
              transparent={true}
              opacity={0.5}
            />
          </Sphere>
        ))}
      </Canvas>
    </div>
  );
}

// Enhanced Animated Text with Character-by-Character Animation (Inspired by React Bits)
function AnimatedText({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.h1 
      className={className}
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        filter: "blur(0px)",
        textShadow: "0 0 20px rgba(129, 140, 248, 0.5)"
      }}
      transition={{ 
        duration: 0.9, 
        delay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        textShadow: "0 0 30px rgba(192, 132, 252, 0.7), 0 0 50px rgba(129, 140, 248, 0.5)"
      }}
    >
      {children}
    </motion.h1>
  );
}

// New: Character-by-Character Animated Text for Hero (Interactive and Beautiful)
function CharacterAnimatedText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const characters = text.split('');
  return (
    <span className={className}>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 20, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: delay + i * 0.05,
            type: 'spring',
            stiffness: 200,
            damping: 20,
          }}
          whileHover={{
            scale: 1.2,
            color: '#c084fc', // Purple on hover for interactivity
            transition: { duration: 0.2 }
          }}
          style={{ display: 'inline-block', marginRight: char === ' ' ? '0.5em' : '0' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

// Enhanced Animated Words with Stagger and Hover Effects
const AnimatedWords = ({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block mr-2"
          initial={{ y: 20, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{
            delay: delay + 0.05 * i,
            type: 'spring',
            stiffness: 200,
            damping: 20
          }}
          whileHover={{
            y: -5,
            scale: 1.1,
            textShadow: "0 0 15px rgba(192, 132, 252, 0.8)"
          }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
};

// Glowing Button (diperhalus)
function GlowingButton({ children, delay = 0.6 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        filter: "blur(0px)",
        boxShadow: "0 0 30px rgba(129, 140, 248, 0.4)"
      }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 50px rgba(129, 140, 248, 0.7), 0 0 80px rgba(192, 132, 252, 0.5)"
      }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

// Floating Elements (lebih halus)
function FloatingElements() {
  const elements = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    size: Math.random() * 80 + 40,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 4 + Math.random() * 3
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute rounded-full bg-gradient-to-r from-indigo-400/5 to-purple-500/5 backdrop-blur-sm"
          style={{
            width: el.size,
            height: el.size,
            left: `${el.left}%`,
            top: `${el.top}%`,
          }}
          animate={{
            y: [0, -15, 0],
            x: [0, Math.sin(el.id) * 20, 0],
            rotate: [0, 120, 240],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleWalletConnect = (address: string): void => {
    console.log('Connected to:', address);
  };

  if (!isMounted) return null;

  const partners = ['Binance Labs', 'Polygon', 'Arbitrum', 'Optimism', 'zkSync', 'Avalanche', 'Scroll'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
      <FloatingElements />
      <Hero3D />
      
      {/* Overlay gelap untuk meningkatkan keterbacaan */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto">
          {/* Enhanced Hero Text with Character Animation */}
          <AnimatedText 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent leading-tight mb-4"
            delay={0.1}
          >
            <CharacterAnimatedText text="Spacie" delay={0.2} />
          </AnimatedText>
          
          <AnimatedText 
            className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6"
            delay={0.3}
          >
            <AnimatedWords text="Explore. Claim. Earn." delay={0.4} />
          </AnimatedText>
          
          <motion.p 
            className="text-base sm:text-lg text-indigo-200/90 mb-10 max-w-2xl mx-auto leading-relaxed px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            whileHover={{ textShadow: "0 0 12px rgba(192, 132, 252, 0.5)" }}
          >
            Powering on-chain rewards across EVM. Connect, discover and claim drops in seconds with a beautiful, immersive experience.
          </motion.p>
          
          <GlowingButton delay={0.7}>
            <WalletConnectButton 
              onConnect={handleWalletConnect} 
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            />
          </GlowingButton>
          
          {/* Features */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            {[
              { title: "Instant Eligibility", desc: "Real-time wallet verification" },
              { title: "Secure Claims", desc: "Audited flows, non-custodial" },
              { title: "Multi-Chain", desc: "Seamless across major EVM networks" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-xl p-5 border border-indigo-500/10 hover:border-indigo-400/30 transition-all duration-300"
                whileHover={{ 
                  y: -8,
                  boxShadow: "0 8px 24px rgba(129, 140, 248, 0.15)"
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
              >
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{feature.title}</h3>
                <p className="text-indigo-200 text-sm sm:text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* How It Works */}
      <section className="relative z-10 py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Connect', desc: 'Link your wallet securely', icon: '🔗' },
              { title: 'Check', desc: 'We verify eligibility instantly', icon: '✅' },
              { title: 'Claim', desc: 'Receive rewards in seconds', icon: '⚡️' }
            ].map((step, i) => (
              <motion.div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl mb-3">{step.icon}</div>
                <h3 className="text-white font-semibold text-lg md:text-xl mb-1">{step.title}</h3>
                <p className="text-indigo-200 text-sm md:text-base">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners with Real Logos */}
      <section className="relative z-10 py-12">
        <div className="overflow-hidden py-6 border-y border-white/10 bg-white/5 backdrop-blur-sm">
          <motion.div
            className="flex gap-12 whitespace-nowrap px-8"
            animate={{ x: ['-100%', '0%'] }}
            transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          >
            {[...partners, ...partners].map((name, idx) => (
              <PartnerLogo key={idx} name={name} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative z-10 py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-14" 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
          >
            Roadmap
          </motion.h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/30 via-purple-500/30 to-pink-500/30 transform -translate-x-1/2" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[ 
                {q: 'Q1', title: 'Launch', desc: 'Public beta and claim engine'},
                {q: 'Q2', title: 'Partners', desc: 'Aggregator + partner drops'},
                {q: 'Q3', title: 'Insights', desc: 'On-chain analytics dashboard'},
                {q: 'Q4', title: 'Expansion', desc: 'Cross-chain & ecosystem grants'}
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  className="relative flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: 0.1 * i }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 border-2 border-white/20 mb-4 z-10" />
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 w-full text-center">
                    <p className="text-sm text-white/60 mb-1">{item.q}</p>
                    <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-indigo-200 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-14" 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
          >
            Final CTA
          </motion.h2>
          <div className="text-center">
            <motion.p 
                    className="text-indigo-200 text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed px-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Ready to take your rewards to the next level? Connect your wallet and start exploring the world of on-chain rewards today.
            </motion.p>
            <GlowingButton delay={0.4}>
              <WalletConnectButton 
                onConnect={handleWalletConnect} 
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              />
            </GlowingButton>
          </div>
        </div>
      </section>
    </div>
  );
}
