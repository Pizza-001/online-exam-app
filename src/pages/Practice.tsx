import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavBar } from 'react-vant';
import { ChevronLeft } from 'lucide-react';
import { getCategoryList, Category } from '../api/category';

const PracticePage = () => {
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

  const getCategoryColor = (index: number) => {
    const colors = ['#ec5b5b', '#50e386', '#a360f2', '#e8c460', '#60c5e8', '#e45ba0', '#8b5cf6', '#ec4899'];
    return colors[index % colors.length];
  };

  return (
    <div className="practice-page bg-gray-50 min-h-screen pb-6">
      <NavBar
        title="在线练习"
        leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
        fixed
        placeholder
      />
      
      <div className="pt-4">
        {loading ? (
          <div className="text-center py-10 text-gray-400">加载中...</div>
        ) : categories.length > 0 ? (
          categories.map((cat, i) => (
            <div 
              key={cat.categoryId} 
              className="category-item"
              onClick={() => navigate(`/exams?categoryId=${cat.categoryId}`)}
            >
              <div 
                className="category-dot" 
                style={{ backgroundColor: getCategoryColor(i) }} 
              />
              <span className="category-name">{cat.name}</span>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400">暂无练习分类</div>
        )}
      </div>
    </div>
  );
};

export default PracticePage;
