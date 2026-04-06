import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Heart, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image mask reveal animation
      gsap.fromTo(
        imageRef.current,
        { 
          opacity: 0,
          clipPath: 'circle(0% at 50% 50%)'
        },
        {
          opacity: 1,
          clipPath: 'circle(100% at 50% 50%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      );

      // Content slide in
      const contentElements = contentRef.current?.children;
      if (contentElements) {
        gsap.fromTo(
          contentElements,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div 
            ref={imageRef}
            className="relative opacity-0"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-yellow/20 to-yellow/5">
              {/* Placeholder for about image - using a colorful pattern */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 bg-yellow rounded-2xl flex items-center justify-center rotate-12">
                    <Sparkles className="w-16 h-16 text-black" />
                  </div>
                  <div className="flex justify-center gap-4">
                    <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center -rotate-6">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center rotate-6">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow rounded-full opacity-50 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-yellow/30 rounded-full blur-3xl" />
          </div>

          {/* Content side */}
          <div ref={contentRef} className="space-y-6">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl opacity-0">
              关于我
            </h2>
            
            <div className="space-y-4 font-body text-gray-600 leading-relaxed">
              <p className="opacity-0">
                大家好！我是一个7岁的积木爱好者，从小就对各种拼插积木充满热情。
                无论是乐高、布鲁可还是其他积木品牌，我都喜欢尝试和挑战。
              </p>
              <p className="opacity-0">
                每一块积木都是我想象力的延伸，通过拼搭，我可以创造出属于自己的世界。
                从简单的房屋到复杂的机器人，从可爱的动物到酷炫的跑车，
                每一件作品都记录着我的成长和进步。
              </p>
              <p className="opacity-0">
                希望我的作品能给你带来快乐和灵感！
              </p>
            </div>

            {/* Signature */}
            <div className="pt-6 opacity-0">
              <div className="inline-flex items-center gap-3 bg-yellow/10 rounded-full px-6 py-3">
                <div className="w-10 h-10 bg-yellow rounded-full flex items-center justify-center">
                  <span className="font-display text-lg">A</span>
                </div>
                <div>
                  <p className="font-display text-lg">Abel</p>
                  <p className="font-body text-xs text-gray-500">7岁 · 积木创作者</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
