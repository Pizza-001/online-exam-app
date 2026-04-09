import React from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { NavBar } from 'react-vant';
import { ChevronLeft } from 'lucide-react';

const ExamResult = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();
    
    // 从路由状态中获取结果数据，如果没有则显示默认（用于展示图片效果）
    const result = location.state || {
        score: 55,
        totalCount: 15,
        correctCount: 10,
        examTitle: '数据库系统工程师',
        isPass: false
    };

    return (
        <div className="exam-result-page bg-[#f7f8fa] min-h-screen pb-10">
            <NavBar
                title="考试结果"
                leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
                fixed
                placeholder
                border={false}
            />

            <div className="exam-result-container">
                {/* Score Card */}
                <div className="result-score-card">
                    <div className="score-circle">
                        <span className="score-value">{result.score}</span>
                        <span className="score-label">得分</span>
                    </div>

                    <h2 className="result-exam-title">{result.examTitle}</h2>

                    <div className={`result-status-tag ${result.isPass ? 'status-pass' : 'status-fail'}`}>
                        {result.isPass ? '考试通过' : '考试未通过'}
                    </div>
                </div>

                {/* Stats Card */}
                <div className="result-stats-card">
                    <div className="stat-column">
                        <span className="stat-num">{result.totalCount}</span>
                        <span className="stat-text">题目总数</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat-column">
                        <span className="stat-num">{result.correctCount}</span>
                        <span className="stat-text">答对题数</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="result-btn-group">
                    <button 
                        className="result-btn"
                        onClick={() => navigate(`/analysis/${id}`)}
                    >
                        查看答案解析
                    </button>
                    <button 
                        className="result-btn"
                        onClick={() => navigate('/')}
                    >
                        返回首页
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExamResult;
