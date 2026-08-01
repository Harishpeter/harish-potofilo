import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BackgroundCanvas = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <div className="fixed inset-0 z-0 w-full h-full overflow-hidden bg-[#050505]">
      {/* Animated Mesh Gradient Layer */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen">
        <motion.div 
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ y: y1 }}
          className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-[#5B8CFF] rounded-full mix-blend-screen filter blur-[150px] opacity-30"
        />
        <motion.div 
          animate={{
            rotate: [360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ y: y2 }}
          className="absolute top-[40%] -right-[20%] w-[70vw] h-[70vw] bg-[#8B5CF6] rounded-full mix-blend-screen filter blur-[180px] opacity-20"
        />
        <motion.div 
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[20%] w-[50vw] h-[50vw] bg-[#00E5FF] rounded-full mix-blend-screen filter blur-[160px] opacity-20"
        />
      </div>

      {/* Floating Abstract Shapes */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotateZ: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[15%] w-64 h-64 border border-[rgba(255,255,255,0.05)] rounded-[3rem] rotate-12 backdrop-blur-3xl shadow-[0_0_40px_rgba(91,140,255,0.1)]"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            rotateZ: [0, -10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[10%] w-80 h-80 border border-[rgba(255,255,255,0.05)] rounded-full backdrop-blur-3xl shadow-[0_0_60px_rgba(139,92,246,0.1)]"
        />
      </div>

      {/* Grid overlay for texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </div>
  );
};

export default BackgroundCanvas;
