import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Edit3, Lock, MessageSquare, Paintbrush } from 'lucide-react';
import { getCategoryList, Category } from '../api/category';

const HomePage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await getCategoryList();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickFunctions = [
    { 
        title: '在线练习', 
        icon: <Edit3 size={24} />, 
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', 
        path: '/practice' 
    },
    { 
        title: '正式考试', 
        icon: <Lock size={24} />, 
        gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', 
        path: '/exams' 
    },
    { 
        title: '考试记录', 
        icon: <MessageSquare size={24} />, 
        gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', 
        path: '/records' 
    },
    { 
        title: '学习指南', 
        icon: <Paintbrush size={24} />, 
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', 
        path: '/study' 
    },
  ];

  // 为不同的分类匹配预设颜色
  const getCategoryColor = (index: number) => {
    const colors = ['#e85f5f', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    return colors[index % colors.length];
  };

  return (
    <div className="home-page pb-20">
      {/* 1. Gradient Header Card */}
      <div className="header-card card-shadow">
        <div className="header-top">
          <div className="icon-wrapper">
            <div className="icon-inner">
              <Edit3 size={32} />
            </div>
          </div>
          <div className="header-text-group">
            <h1 className="header-title">欢迎使用</h1>
            <p className="header-subtitle">在线考试小程序</p>
          </div>
        </div>
        
        <div className="header-stats-row">
          <div className="stat-item">
            <div className="stat-value">2</div>
            <div className="stat-label">考试次数</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">1</div>
            <div className="stat-label">通过次数</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">50%</div>
            <div className="stat-label">通过率</div>
          </div>
        </div>
      </div>

      {/* 2. Quick Functions Title */}
      <div className="section-header">
        <h2 className="section-title">快捷功能</h2>
      </div>

      {/* 3. Quick Functions Grid Card */}
      <div className="content-box card-shadow">
        <div className="func-container">
            {quickFunctions.map((func, i) => (
                <div key={i} className="func-item" onClick={() => navigate(func.path)}>
                    <div 
                        className="func-icon-circle" 
                        style={{ background: func.gradient }}
                    >
                        {func.icon}
                    </div>
                    <span className="func-label text-nowrap">{func.title}</span>
                </div>
            ))}
        </div>
      </div>

      {/* 4. Category Section Header */}
      <div className="section-header">
        <h2 className="section-title">分类练习</h2>
        <span className="view-all" onClick={() => navigate('/practice')}>查看全部</span>
      </div>

      {/* 5. Category Item List */}
      <div className="category-list-container">
        {loading ? (
          <div className="px-5 py-4 text-gray-400 text-center">加载中...</div>
        ) : categories.length > 0 ? (
          categories.map((cat, i) => (
            <div 
              key={cat.categoryId} 
              className="category-item" 
              onClick={() => navigate('/practice')}
            >
              <div 
                className="category-dot" 
                style={{ backgroundColor: getCategoryColor(i) }} 
              />
              <span className="category-name">{cat.name}</span>
            </div>
          ))
        ) : (
          <div className="px-5 py-4 text-gray-400 text-center">暂无分类数据</div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
