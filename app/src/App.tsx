import { useState, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { CategoryGrid } from './sections/CategoryGrid';
import { FeaturedWorks } from './sections/FeaturedWorks';
import { Stats } from './sections/Stats';
import { About } from './sections/About';
import { Footer } from './sections/Footer';
import { CategoryDetail } from './sections/CategoryDetail';
import { WorkDetail } from './sections/WorkDetail';
import { AdminPanel } from './sections/AdminPanel';
import { useWorks, useCategories, useAdmin } from './hooks/useStorage';
import type { Category, Work, ViewMode } from './types';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);
  
  const { works, isLoaded: worksLoaded, addWork, updateWork, deleteWork, getWorksByCategory, getFeaturedWorks } = useWorks();
  const { categories, isLoaded: categoriesLoaded, getCategoryById } = useCategories();
  const { isAuthenticated, login, logout } = useAdmin();

  // Update category counts when works change
  useEffect(() => {
    if (worksLoaded && categoriesLoaded) {
      categories.forEach(cat => {
        const count = works.filter(w => w.categoryId === cat.id).length;
        // Update category count in storage
        const storedCats = JSON.parse(localStorage.getItem('brickworld_categories') || '[]');
        const updatedCats = storedCats.map((c: Category) => 
          c.id === cat.id ? { ...c, count } : c
        );
        localStorage.setItem('brickworld_categories', JSON.stringify(updatedCats));
      });
    }
  }, [works, categories, worksLoaded, categoriesLoaded]);

  const handleCategoryClick = useCallback((category: Category) => {
    setSelectedCategory(category);
    setCurrentView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleWorkClick = useCallback((work: Work) => {
    setSelectedWork(work);
    setCurrentView('work-detail');
  }, []);

  const handleBackToHome = useCallback(() => {
    setCurrentView('home');
    setSelectedCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExplore = useCallback(() => {
    const categoriesSection = document.getElementById('categories');
    if (categoriesSection) {
      categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const featuredWorks = getFeaturedWorks();

  // Loading state
  if (!worksLoaded || !categoriesLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-yellow rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="font-display text-2xl">B</span>
          </div>
          <p className="font-body text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar
        currentView={currentView}
        onViewChange={setCurrentView}
        onAdminClick={() => setShowAdmin(true)}
      />

      {/* Main Content */}
      {currentView === 'home' && (
        <main>
          <Hero onExplore={handleExplore} />
          
          <div id="categories">
            <CategoryGrid
              categories={categories}
              onCategoryClick={handleCategoryClick}
            />
          </div>

          <FeaturedWorks
            works={featuredWorks}
            onWorkClick={handleWorkClick}
          />

          <Stats
            worksCount={works.length}
            categoriesCount={categories.length}
          />

          <About />

          <Footer onViewChange={setCurrentView} />
        </main>
      )}

      {currentView === 'category' && selectedCategory && (
        <CategoryDetail
          category={selectedCategory}
          works={getWorksByCategory(selectedCategory.id)}
          onBack={handleBackToHome}
          onWorkClick={handleWorkClick}
        />
      )}

      {/* Work Detail Modal */}
      {currentView === 'work-detail' && selectedWork && (
        <WorkDetail
          work={selectedWork}
          category={getCategoryById(selectedWork.categoryId)}
          onClose={() => {
            if (selectedCategory) {
              setCurrentView('category');
            } else {
              setCurrentView('home');
            }
            setSelectedWork(null);
          }}
        />
      )}

      {/* Admin Panel */}
      {showAdmin && (
        <AdminPanel
          isAuthenticated={isAuthenticated}
          onLogin={login}
          onLogout={logout}
          works={works}
          categories={categories}
          onAddWork={addWork}
          onUpdateWork={updateWork}
          onDeleteWork={deleteWork}
          onClose={() => setShowAdmin(false)}
        />
      )}
    </div>
  );
}

export default App;
