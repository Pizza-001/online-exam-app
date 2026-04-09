import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NavBar, Tag } from 'react-vant';
import { ChevronLeft } from 'lucide-react';
import { getExamList, Exam } from '../api/exam';

const ExamList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(false);

  // 获取查询参数中的 categoryId
  const searchParams = new URLSearchParams(location.search);
  const categoryId = searchParams.get('categoryId');

  useEffect(() => {
    fetchExams();
  }, [categoryId]);

  const fetchExams = async () => {
    setLoading(true);
    try {
      const { rows } = await getExamList({ 
        pageSize: 50,
        categoryId: categoryId || undefined 
      });
      setExams(rows);
    } catch (error) {
      console.error('Failed to fetch exams:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="exam-list bg-gray-50 min-h-screen pb-6">
      <NavBar
        title={categoryId ? "分类练习" : "正式考试"}
        leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
        fixed
        placeholder
      />
      
      <div className="pt-2">
        {loading ? (
          <div className="text-center py-10 text-gray-400">加载中...</div>
        ) : exams.length > 0 ? (
          exams.map((exam) => (
            <div 
              key={exam.examId} 
              className="exam-card" 
              onClick={() => navigate(`/exam/${exam.examId}`)}
            >
              <div className="exam-header">
                <h3 className="exam-title">{exam.title}</h3>
                <div className="status-tag status-tag-pass">
                   可参加
                </div>
              </div>
              
              <p className="exam-duration">考试时长: {exam.time}小时</p>
              <div className="exam-divider" />
              
              <div className="exam-footer">
                <span>及格分: {exam.passScore}分</span>
                <span>总分: {exam.totalScore}分</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400">暂无考试数据</div>
        )}
      </div>
    </div>
  );
};

export default ExamList;
