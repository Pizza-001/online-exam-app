import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { NavBar, Button, Space, Grid } from 'react-vant';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getExamDetail, Exam } from '../api/exam';

const ExamDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchExamDetail(id);
    }
  }, [id]);

  const fetchExamDetail = async (examId: string) => {
    setLoading(true);
    try {
      const data = await getExamDetail(examId);
      setExam(data);
    } catch (error) {
      console.error('Failed to fetch exam detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const rules = [
    `考试时长为 ${exam?.time || 1.5}小时，时间到自动提交`,
    '考试过程中请勿切换应用，否则可能影响成绩',
    '考试结束后将显示成绩和答案解析',
    '考试成绩将记录在个人档案中',
  ];

  if (loading) return <div className="text-center py-10">加载中...</div>;
  if (!exam) return <div className="text-center py-10">未找到考试信息</div>;

  return (
    <div className="exam-detail bg-gray-50 min-h-screen pb-24">
      <NavBar
        title="考试详情"
        leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
        fixed
        placeholder
      />
      
      <div>
        {/* Title Card */}
        <div className="detail-card">
          <h2 className="detail-value">{exam.title}</h2>
        </div>

        {/* Info Grid */}
        <div className="detail-card">
          <div className="detail-grid">
            <div className="detail-info-item">
              <span className="detail-label">考试时间</span>
              <span className="detail-value">{exam.time}小时</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-label">分类</span>
              <span className="detail-value">{exam.category?.name || '未分类'}</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-label">总分</span>
              <span className="detail-value">{exam.totalScore}分</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-label">及格分</span>
              <span className="detail-value">{exam.passScore}分</span>
            </div>
          </div>
        </div>

        {/* Rules Card */}
        <div className="detail-card">
          <h3 className="detail-rules-header">考试规则</h3>
          <div>
            {rules.map((rule, i) => (
              <div key={i} className="detail-rule-row">
                <ChevronRight size={18} color="#4ca9ff" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span className="detail-rule-text">{rule}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <div className="detail-btn-container">
          <button 
            className="detail-start-btn"
            onClick={() => navigate(`/question/${id}`)}
          >
            开始考试
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExamDetail;
