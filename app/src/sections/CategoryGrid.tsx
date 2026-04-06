import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/types';
import { withBaseUrl } from '@/lib/utils';

interface CategoryGridProps {
  categories: Category[];
  onCategoryClick: (category: Category) => void;
}

interface MagneticCardProps {
  category: Category;
  onClick: () => void;
  index: number;
}

function MagneticCard({ category, onClick, index }: MagneticCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);
      
      const maxMove = 20;
      const maxRotate = 15;
      
      setTransform({
        x: deltaX * maxMove,
        y: deltaY * maxMove,
        rotateX: -deltaY * maxRotate,
        rotateY: deltaX * maxRotate
      });
    };

    const handleMouseLeave = () => {
      setTransform({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      { opacity: 0, scale: 0 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.6, 
        delay: index * 0.1,
        ease: 'elastic.out(1, 0.5)'
      }
    );
  }, [index]);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className="magnetic-card shine-effect cursor-pointer group"
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={withBaseUrl(category.image)}
            alt={category.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Content overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Category info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div 
            className="w-12 h-1 rounded-full mb-3"
            style={{ backgroundColor: category.color }}
          />
          <h3 className="font-display text-2xl sm:text-3xl text-white mb-1">
            {category.name}
          </h3>
          <p className="font-body text-sm text-white/70 mb-3">
            {category.description}
          </p>
          <div className="flex items-center gap-2 text-white/90 font-body text-sm">
            <span>{category.count} 件作品</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </div>
        </div>

        {/* Corner accent */}
        <div 
          className="absolute top-4 right-4 w-3 h-3 rounded-full"
          style={{ backgroundColor: category.color }}
        />
      </div>
    </div>
  );
}

export function CategoryGrid({ categories, onCategoryClick }: CategoryGridProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-center mb-16 opacity-0"
        >
          作品分类
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <MagneticCard
              key={category.id}
              category={category}
              onClick={() => onCategoryClick(category)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
