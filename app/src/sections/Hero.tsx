import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title flip animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, rotateX: 90 },
        { opacity: 1, rotateX: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' }
      );

      // Subtitle slide up
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'expo.out' }
      );

      // Description fade in
      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'expo.out' }
      );

      // Button scale in
      gsap.fromTo(
        btnRef.current,
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.6, delay: 0.7, ease: 'elastic.out(1, 0.5)' }
      );

      // Floating animation for container
      gsap.to(containerRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-yellow/10 to-white" />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-yellow/5 to-transparent rounded-full" />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div 
        ref={containerRef}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{ perspective: '1000px' }}
      >
        <h1
          ref={titleRef}
          className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-none mb-6 opacity-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          Abel的拼插世界
        </h1>

        <p
          ref={subtitleRef}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4 opacity-0 tracking-wide"
        >
          7岁拼插积木作品集
        </p>

        <p
          ref={descRef}
          className="font-body text-base sm:text-lg text-gray-600 max-w-xl mx-auto mb-10 opacity-0 leading-relaxed"
        >
          欢迎来到Abel的拼插世界！这里有我用乐高、布鲁可积木拼搭的各种作品，
          每一件都充满想象力和创造力。
        </p>

        <div ref={btnRef} className="opacity-0">
          <Button
            onClick={onExplore}
            className="bg-black text-white hover:bg-yellow hover:text-black transition-all duration-300 px-8 py-6 text-lg font-body rounded-full group"
          >
            探索作品
            <ChevronDown className="ml-2 w-5 h-5 transition-transform group-hover:translate-y-1" />
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-400" />
      </div>
    </section>
  );
}
