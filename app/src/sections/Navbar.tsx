import { useState, useEffect } from 'react';
import { Blocks, Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ViewMode } from '@/types';

interface NavbarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onAdminClick: () => void;
}

export function Navbar({ currentView, onViewChange, onAdminClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '首页', view: 'home' as ViewMode },
    { label: '作品集', view: 'category' as ViewMode },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3'
          : 'py-5'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ${
          isScrolled
            ? 'max-w-3xl px-6 py-3 glass rounded-full shadow-lg mx-4 sm:mx-auto'
            : 'max-w-7xl px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onViewChange('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-yellow rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
              <Blocks className="w-6 h-6 text-black" />
            </div>
            <span className="font-display text-2xl tracking-wider hidden sm:block">
              Abel的拼插世界
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => onViewChange(link.view)}
                className={`relative font-body text-sm font-medium transition-colors ${
                  currentView === link.view
                    ? 'text-black'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                {link.label}
                {currentView === link.view && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-yellow rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onAdminClick}
              className="hidden sm:flex hover:bg-yellow/20"
            >
              <Shield className="w-5 h-5" />
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200 animate-slide-up">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.view}
                  onClick={() => {
                    onViewChange(link.view);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 px-4 rounded-lg font-body text-sm font-medium transition-colors ${
                    currentView === link.view
                      ? 'bg-yellow text-black'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onAdminClick();
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-2 px-4 rounded-lg font-body text-sm font-medium text-gray-600 hover:bg-gray-100 flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                后台管理
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
