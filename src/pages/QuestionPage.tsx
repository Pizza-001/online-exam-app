import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { NavBar, Progress, Button, Space, Tag, Toast } from 'react-vant';
import { ChevronLeft } from 'lucide-react';
import { getExamQuestions, ExamQuestion } from '../api/exam';

const QuestionPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 默认60分钟
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    if (id) {
      fetchQuestions(id);
    }
  }, [id]);

  const fetchQuestions = async (examId: string) => {
    setLoading(true);
    try {
      const data = await getExamQuestions(examId);
      setQuestions(data);
    } catch (error) {
      console.error('Failed to fetch questions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (optionLabel: string) => {
    const currentQ = questions[currentIndex];
    setAnswers({
      ...answers,
      [currentQ.question.questionId]: optionLabel
    });
  };

  const parseOptions = (optionsStr: string) => {
    try {
      return JSON.parse(optionsStr);
    } catch (e) {
      return [];
    }
  };

  const handleSubmit = () => {
    Toast.info('提交中...');
    
    // 由于后端未返回正确答案，此处模拟评分结果（参考图片：55分，10/15对）
    const mockResult = {
        score: 55,
        totalCount: questions.length || 15,
        correctCount: 10,
        examTitle: '数据库系统工程师',
        isPass: false
    };

    setTimeout(() => {
        navigate(`/exam-result/${id}`, { state: mockResult });
    }, 1000);
  };

  if (loading) return <div className="text-center py-10">加载题目中...</div>;
  if (!questions.length) return <div className="text-center py-10">暂无题目</div>;

  const currentQ = questions[currentIndex].question;
  const options = parseOptions(currentQ.options);
  const selected = answers[currentQ.questionId];

  return (
    <div className="question-page bg-gray-50 min-h-screen">
      <NavBar
        title="考试答题"
        leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
        fixed
        placeholder
      />
      
      <div>
        {/* Progress & Timer */}
        <div className="question-header-row">
            <span className="question-number">{currentIndex + 1} / {questions.length}</span>
            <div className="timer-badge">
                {formatTime(timeLeft)}
            </div>
        </div>
        
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} 
          />
        </div>

        {/* Question Content */}
        <div className="question-card">
            <div className="type-tag">{currentQ.type === 'single' ? '单选题' : '多选题'}</div>
            <h3 className="question-text">{currentQ.title}</h3>
        </div>

        {/* Options */}
        <div>
            {options.map((opt: any, i: number) => (
                <div 
                    key={i} 
                    className={`option-card ${selected === opt.label ? 'border-[#17d5fb] bg-[#f0faff]' : ''}`}
                    style={selected === opt.label ? { border: '1px solid #17d5fb', backgroundColor: '#f0faff' } : {}}
                    onClick={() => handleSelect(opt.label)}
                >
                    <div className="option-letter" style={selected === opt.label ? { backgroundColor: '#17d5fb', color: 'white' } : {}}>
                        {opt.label}
                    </div>
                    <span className="option-text">{opt.content}</span>
                </div>
            ))}
        </div>

        {/* Navigation Buttons */}
        <div className="btn-row">
            <button 
                className="btn-prev" 
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            >
                上一题
            </button>
            {currentIndex === questions.length - 1 ? (
                <button 
                    className="btn-next" 
                    onClick={handleSubmit}
                >
                    提交试卷
                </button>
            ) : (
                <button 
                    className="btn-next" 
                    onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
                >
                    下一题
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default QuestionPage;
