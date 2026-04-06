import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Work } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { withBaseUrl } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedWorksProps {
  works: Work[];
  onWorkClick: (work: Work) => void;
}

export function FeaturedWorks({ works, onWorkClick }: FeaturedWorksProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );

      // Cards stagger animation
      const cards = trackRef.current?.querySelectorAll('.work-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 80%',
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, [works]);

  const checkScrollButtons = () => {
    if (trackRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (track) {
      track.addEventListener('scroll', checkScrollButtons, { passive: true });
      checkScrollButtons();
      return () => track.removeEventListener('scroll', checkScrollButtons);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (trackRef.current) {
      const scrollAmount = 400;
      trackRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (works.length === 0) return null;

  return (
    <section ref={sectionRef} className="py-20 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <h2
            ref={titleRef}
            className="font-display text-4xl sm:text-5xl md:text-6xl opacity-0"
          >
            精选作品
          </h2>

          {/* Navigation buttons */}
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border-2 border-black flex items-center justify-center transition-all ${
                canScrollLeft
                  ? 'hover:bg-black hover:text-white'
                  : 'opacity-30 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border-2 border-black flex items-center justify-center transition-all ${
                canScrollRight
                  ? 'hover:bg-black hover:text-white'
                  : 'opacity-30 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-6 pb-4"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {works.map((work) => (
          <div
            key={work.id}
            onClick={() => onWorkClick(work)}
            className="work-card flex-shrink-0 w-72 sm:w-80 cursor-pointer group"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]">
              <img
                src={withBaseUrl(work.image)}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <h3 className="font-display text-xl text-white mb-1">
                  {work.title}
                </h3>
                <p className="font-body text-sm text-white/70 line-clamp-2">
                  {work.description}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Spacer for scroll padding */}
        <div className="flex-shrink-0 w-6" />
      </div>
    </section>
  );
}
