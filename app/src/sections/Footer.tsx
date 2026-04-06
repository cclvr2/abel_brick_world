import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Blocks, Heart } from 'lucide-react';
import type { ViewMode } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onViewChange: (view: ViewMode) => void;
}

export function Footer({ onViewChange }: FooterProps) {
  const footerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const links = linksRef.current?.children;
      if (links) {
        gsap.fromTo(
          links,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const links = [
    { label: '首页', view: 'home' as ViewMode },
    { label: '作品集', view: 'category' as ViewMode },
  ];

  return (
    <footer ref={footerRef} className="py-16 sm:py-24 px-6 bg-dark text-white">
      <div className="max-w-6xl mx-auto">
        {/* Logo and tagline */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow rounded-xl flex items-center justify-center">
              <Blocks className="w-7 h-7 text-black" />
            </div>
            <span className="font-display text-3xl tracking-wider">Abel的拼插世界</span>
          </div>
          <p className="font-body text-gray-400 text-sm">
            用积木搭建梦想，用创意点亮童年
          </p>
        </div>

        {/* Navigation links - Brick stack style */}
        <div 
          ref={linksRef}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {links.map((link) => (
            <button
              key={link.view}
              onClick={() => onViewChange(link.view)}
              className="px-6 py-3 bg-white/10 rounded-lg font-body text-sm hover:bg-yellow hover:text-black transition-all duration-300 hover:animate-wiggle"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-8" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-gray-500 font-body text-xs">
          <span>© 2024 Abel的拼插世界</span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1">
            用 <Heart className="w-3 h-3 text-red-500 fill-red-500" /> 搭建
          </span>
        </div>
      </div>

      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        .hover\\:animate-wiggle:hover {
          animation: wiggle 0.3s ease-in-out;
        }
      `}</style>
    </footer>
  );
}
