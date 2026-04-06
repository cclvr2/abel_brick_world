import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ArrowLeft, Grid3X3, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Category, Work } from '@/types';
import { withBaseUrl } from '@/lib/utils';

interface CategoryDetailProps {
  category: Category;
  works: Work[];
  onBack: () => void;
  onWorkClick: (work: Work) => void;
}

export function CategoryDetail({ category, works, onBack, onWorkClick }: CategoryDetailProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }
      );

      // Grid items stagger
      const items = gridRef.current?.children;
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'expo.out',
            delay: 0.2
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-10 opacity-0">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6 -ml-3 text-gray-600 hover:text-black hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回首页
          </Button>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
            <div 
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: category.color }}
            >
              <Grid3X3 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
            
            <div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl mb-2">
                {category.name}
              </h1>
              <p className="font-body text-gray-600">
                {category.description} · {works.length} 件作品
              </p>
            </div>
          </div>
        </div>

        {/* Works Grid */}
        {works.length > 0 ? (
          <div 
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {works.map((work) => (
              <div
                key={work.id}
                onClick={() => onWorkClick(work)}
                className="group cursor-pointer opacity-0"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3]">
                  <img
                    src={withBaseUrl(work.image)}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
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
          </div>
        ) : (
          <div className="text-center py-20">
            <LayoutGrid className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="font-display text-2xl text-gray-500 mb-2">
              暂无作品
            </h3>
            <p className="font-body text-gray-400">
              这个分类还没有添加作品，敬请期待！
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
