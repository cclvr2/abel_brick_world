import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  delay: number;
}

function StatItem({ value, suffix = '', label, delay }: StatItemProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const itemRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: itemRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;

          // Animate the number counting
          gsap.to({}, {
            duration: 2,
            delay,
            ease: 'power2.out',
            onUpdate: function() {
              const progress = this.progress();
              setDisplayValue(Math.round(value * progress));
            }
          });

          // Animate the item
          gsap.fromTo(
            itemRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, delay, ease: 'expo.out' }
          );
        }
      });
    });

    return () => ctx.revert();
  }, [value, delay]);

  return (
    <div ref={itemRef} className="text-center opacity-0">
      <div className="relative inline-block">
        <span className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
          {displayValue}{suffix}
        </span>
        {/* Yellow accent circle */}
        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-yellow/30 rounded-full blur-2xl" />
      </div>
      <p className="font-body text-sm sm:text-base text-gray-600 mt-2 uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}

interface StatsProps {
  worksCount: number;
  categoriesCount: number;
}

export function Stats({ worksCount, categoriesCount }: StatsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={sectionRef} 
      className="py-20 sm:py-32 px-6 bg-gradient-to-b from-transparent via-yellow/5 to-transparent"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8">
          <StatItem 
            value={worksCount} 
            suffix="+" 
            label="积木作品" 
            delay={0} 
          />
          <StatItem 
            value={categoriesCount} 
            label="作品分类" 
            delay={0.2} 
          />
          <StatItem 
            value={7} 
            label="岁创作者" 
            delay={0.4} 
          />
        </div>
      </div>
    </section>
  );
}
