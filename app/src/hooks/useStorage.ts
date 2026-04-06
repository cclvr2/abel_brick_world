import { useState, useEffect, useCallback } from 'react';
import type { Work, Category } from '@/types';
import { DEFAULT_WORKS, CATEGORIES } from '@/types';

const WORKS_KEY = 'brickworld_works';
const CATEGORIES_KEY = 'brickworld_categories';

export function useWorks() {
  const [works, setWorks] = useState<Work[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(WORKS_KEY);
    if (stored) {
      setWorks(JSON.parse(stored));
    } else {
      setWorks(DEFAULT_WORKS);
      localStorage.setItem(WORKS_KEY, JSON.stringify(DEFAULT_WORKS));
    }
    setIsLoaded(true);
  }, []);

  const saveWorks = useCallback((newWorks: Work[]) => {
    setWorks(newWorks);
    localStorage.setItem(WORKS_KEY, JSON.stringify(newWorks));
  }, []);

  const addWork = useCallback((work: Omit<Work, 'id' | 'createdAt'>) => {
    const newWork: Work = {
      ...work,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    const updated = [...works, newWork];
    saveWorks(updated);
    return newWork;
  }, [works, saveWorks]);

  const updateWork = useCallback((id: string, updates: Partial<Work>) => {
    const updated = works.map(w => w.id === id ? { ...w, ...updates } : w);
    saveWorks(updated);
  }, [works, saveWorks]);

  const deleteWork = useCallback((id: string) => {
    const updated = works.filter(w => w.id !== id);
    saveWorks(updated);
  }, [works, saveWorks]);

  const getWorksByCategory = useCallback((categoryId: string) => {
    return works.filter(w => w.categoryId === categoryId);
  }, [works]);

  const getFeaturedWorks = useCallback(() => {
    return works.filter(w => w.featured);
  }, [works]);

  const getWorkById = useCallback((id: string) => {
    return works.find(w => w.id === id);
  }, [works]);

  return {
    works,
    isLoaded,
    addWork,
    updateWork,
    deleteWork,
    getWorksByCategory,
    getFeaturedWorks,
    getWorkById
  };
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CATEGORIES_KEY);
    if (stored) {
      setCategories(JSON.parse(stored));
    } else {
      setCategories(CATEGORIES);
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(CATEGORIES));
    }
    setIsLoaded(true);
  }, []);

  const updateCategoryCount = useCallback((categoryId: string, count: number) => {
    setCategories(prev => {
      const updated = prev.map(c => 
        c.id === categoryId ? { ...c, count } : c
      );
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getCategoryById = useCallback((id: string) => {
    return categories.find(c => c.id === id);
  }, [categories]);

  return {
    categories,
    isLoaded,
    updateCategoryCount,
    getCategoryById
  };
}

export function useAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const ADMIN_PASSWORD = 'brick2024'; // 简单密码保护

  const login = useCallback((password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('brickworld_admin', 'true');
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('brickworld_admin');
  }, []);

  const checkAuth = useCallback(() => {
    const auth = sessionStorage.getItem('brickworld_admin');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return {
    isAuthenticated,
    login,
    logout
  };
}
