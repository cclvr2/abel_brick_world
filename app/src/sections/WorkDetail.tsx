import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, Calendar, Folder } from 'lucide-react';
import type { Work, Category } from '@/types';
import { Button } from '@/components/ui/button';
import { withBaseUrl } from '@/lib/utils';

interface WorkDetailProps {
  work: Work;
  category: Category | undefined;
  onClose: () => void;
}

export function WorkDetail({ work, category, onClose }: WorkDetailProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      );
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.9, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'expo.out', delay: 0.1 }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.9,
      y: 50,
      duration: 0.3,
      ease: 'expo.in'
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      onComplete: onClose
    });
  };

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl opacity-0"
      >
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image */}
          <div className="aspect-square lg:aspect-auto lg:h-full bg-gray-100">
            <img
              src={withBaseUrl(work.image)}
              alt={work.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 flex flex-col">
            <div className="flex-1">
              {/* Category badge */}
              {category && (
                <div 
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-body font-medium mb-4"
                  style={{ 
                    backgroundColor: `${category.color}20`,
                    color: category.color 
                  }}
                >
                  <Folder className="w-3 h-3" />
                  {category.name}
                </div>
              )}

              <h2 className="font-display text-3xl sm:text-4xl mb-4">
                {work.title}
              </h2>

              <p className="font-body text-gray-600 leading-relaxed mb-6">
                {work.description}
              </p>
            </div>

            {/* Footer info */}
            <div className="pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 text-gray-500 font-body text-sm">
                <Calendar className="w-4 h-4" />
                <span>创作于 {work.createdAt}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
