import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { 
  Lock, 
  Unlock, 
  Plus, 
  Trash2, 
  Edit2, 
  X, 
  Image as ImageIcon,
  Save,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { withBaseUrl } from '@/lib/utils';
import type { Work, Category } from '@/types';

interface AdminPanelProps {
  isAuthenticated: boolean;
  onLogin: (password: string) => boolean;
  onLogout: () => void;
  works: Work[];
  categories: Category[];
  onAddWork: (work: Omit<Work, 'id' | 'createdAt'>) => void;
  onUpdateWork: (id: string, work: Partial<Work>) => void;
  onDeleteWork: (id: string) => void;
  onClose: () => void;
}

export function AdminPanel({
  isAuthenticated,
  onLogin,
  onLogout,
  works,
  categories,
  onAddWork,
  onUpdateWork,
  onDeleteWork,
  onClose
}: AdminPanelProps) {
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingWork, setEditingWork] = useState<Work | null>(null);
  const [previewImage, setPreviewImage] = useState<string>('');
  
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: categories[0]?.id || '',
    image: '',
    featured: false
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      );
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', delay: 0.1 }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      y: 30,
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(password);
    if (!success) {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingWork) {
      onUpdateWork(editingWork.id, formData);
      setEditingWork(null);
    } else {
      onAddWork(formData);
    }
    setIsAdding(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      categoryId: categories[0]?.id || '',
      image: '',
      featured: false
    });
    setPreviewImage('');
  };

  const handleEdit = (work: Work) => {
    setEditingWork(work);
    setFormData({
      title: work.title,
      description: work.description,
      categoryId: work.categoryId,
      image: work.image,
      featured: work.featured || false
    });
    setPreviewImage(withBaseUrl(work.image));
    setIsAdding(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewImage(result);
        setFormData(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={handleClose}
        />
        <div
          ref={modalRef}
          className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl opacity-0"
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-yellow rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-black" />
            </div>
            <h2 className="font-display text-3xl mb-2">后台管理</h2>
            <p className="font-body text-gray-500 text-sm">
              请输入密码进入管理后台
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <Input
              type="password"
              placeholder="输入密码..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`mb-4 ${loginError ? 'border-red-500 animate-shake' : ''}`}
            />
            {loginError && (
              <p className="text-red-500 text-sm mb-4 text-center">
                密码错误，请重试
              </p>
            )}
            <Button
              type="submit"
              className="w-full bg-black text-white hover:bg-yellow hover:text-black transition-colors"
            >
              <Unlock className="w-4 h-4 mr-2" />
              登录
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden opacity-0 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow rounded-xl flex items-center justify-center">
              <Unlock className="w-5 h-5 text-black" />
            </div>
            <h2 className="font-display text-2xl">作品管理</h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="text-gray-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              退出
            </Button>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {!isAdding ? (
            <>
              {/* Add button */}
              <Button
                onClick={() => {
                  resetForm();
                  setIsAdding(true);
                }}
                className="mb-6 bg-black text-white hover:bg-yellow hover:text-black"
              >
                <Plus className="w-4 h-4 mr-2" />
                添加新作品
              </Button>

              {/* Works list */}
              <div className="space-y-3">
                {works.map((work) => {
                  const category = categories.find(c => c.id === work.categoryId);
                  return (
                    <div
                      key={work.id}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <img
                        src={withBaseUrl(work.image)}
                        alt={work.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-lg truncate">{work.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span 
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: category?.color }}
                          />
                          {category?.name}
                          {work.featured && (
                            <span className="text-yellow text-xs">★ 精选</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(work)}
                          className="hover:bg-white"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (confirm('确定要删除这个作品吗？')) {
                              onDeleteWork(work.id);
                            }
                          }}
                          className="hover:bg-white text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* Add/Edit Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title">作品名称</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="输入作品名称..."
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">作品描述</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="描述一下这个作品..."
                  rows={3}
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">分类</Label>
                <select
                  id="category"
                  value={formData.categoryId}
                  onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>作品图片</Label>
                <div className="mt-2">
                  <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-yellow hover:bg-yellow/5 transition-colors">
                    {previewImage ? (
                      <img
                        src={withBaseUrl(previewImage)}
                        alt="Preview"
                        className="w-full h-full object-contain p-4"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-gray-400">
                        <ImageIcon className="w-10 h-10 mb-2" />
                        <span className="text-sm">点击上传图片</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Switch
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
                />
                <Label htmlFor="featured" className="cursor-pointer">
                  设为精选作品
                </Label>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsAdding(false);
                    setEditingWork(null);
                    resetForm();
                  }}
                  className="flex-1"
                >
                  取消
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-black text-white hover:bg-yellow hover:text-black"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingWork ? '保存修改' : '添加作品'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}
