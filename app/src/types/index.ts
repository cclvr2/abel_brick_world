export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  color: string;
  count: number;
}

export interface Work {
  id: string;
  title: string;
  description: string;
  image: string;
  categoryId: string;
  createdAt: string;
  featured?: boolean;
}

export interface AdminState {
  isAuthenticated: boolean;
  password: string;
}

export type ViewMode = 'home' | 'category' | 'admin' | 'work-detail';

export const CATEGORIES: Category[] = [
  {
    id: 'lego',
    name: '乐高积木',
    description: '经典乐高创意拼搭作品',
    image: '/乐高分类.jpg',
    color: '#FEDB18',
    count: 0
  },
  {
    id: 'ultraman',
    name: '奥特曼积木人',
    description: '布鲁可奥特曼英雄系列',
    image: '/奥特曼分类.jpg',
    color: '#FF0000',
    count: 0
  },
  {
    id: 'gundam',
    name: '高达模型',
    description: '精致高达机甲模型',
    image: '/高达分类.jpg',
    color: '#0000FF',
    count: 0
  },
  {
    id: 'others',
    name: '其他作品',
    description: '创意无限的特别作品',
    image: '/其他分类.jpg',
    color: '#1D1D1D',
    count: 0
  }
];

export const DEFAULT_WORKS: Work[] = [
  {
    id: '1',
    title: '红色跑车',
    description: '用乐高拼搭的法拉利风格跑车，细节精致',
    image: '/乐高1.jpg',
    categoryId: 'lego',
    createdAt: '2024-01-15',
    featured: true
  },
  {
    id: '2',
    title: '魔法城堡',
    description: '中世纪风格的宏伟城堡，带有塔楼和城墙',
    image: '/乐高2.jpg',
    categoryId: 'lego',
    createdAt: '2024-01-20',
    featured: true
  },
  {
    id: '3',
    title: '奥特曼大战怪兽',
    description: '迪迦奥特曼与怪兽的激烈战斗场景',
    image: '/奥特曼1.jpg',
    categoryId: 'ultraman',
    createdAt: '2024-02-01',
    featured: true
  },
  {
    id: '4',
    title: 'RX-78元祖高达',
    description: '经典元祖高达模型，细节丰富',
    image: '/高达1.jpg',
    categoryId: 'gundam',
    createdAt: '2024-02-10',
    featured: true
  },
  {
    id: '5',
    title: '霸王龙',
    description: '栩栩如生的乐高霸王龙模型',
    image: '/霸王龙.jpg',
    categoryId: 'others',
    createdAt: '2024-02-15',
    featured: true
  },
  {
    id: '6',
    title: '波音客机',
    description: '精致的乐高飞机模型',
    image: '/波音客机.jpg',
    categoryId: 'others',
    createdAt: '2024-02-20',
    featured: true
  }
];
