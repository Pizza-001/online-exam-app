import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { NavBar, Loading } from 'react-vant';
import { ChevronLeft } from 'lucide-react';
import { getExamQuestions, ExamQuestion } from '../api/exam';

const ExamAnalysis = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [questions, setQuestions] = useState<ExamQuestion[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(false);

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

    const parseOptions = (optionsStr: string) => {
        try {
            return JSON.parse(optionsStr);
        } catch (e) {
            return [];
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loading type="spinner" vertical>加载中...</Loading>
            </div>
        );
    }

    if (!questions.length) {
        return (
            <div className="text-center py-20 text-gray-400">
                暂无解析数据
            </div>
        );
    }

    const currentData = questions[currentIndex];
    const { question } = currentData;
    const options = parseOptions(question.options);
    
    // 检查某个选项是否是正确答案
    const isCorrect = (label: string) => {
        return question.answer.toUpperCase().includes(label.toUpperCase());
    };

    return (
        <div className="bg-[#f7f8fa] min-h-screen pb-10">
            <NavBar
                title="答案解析"
                leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
                fixed
                placeholder
                border={false}
            />

            <div className="analysis-page">
                {/* Question Info Card */}
                <div className="analysis-question-card">
                    <div className="analysis-tag">
                        {currentIndex + 1}. {question.type === 'single' ? '单选题' : '多选题'}
                    </div>
                    
                    <h2 className="analysis-question-title">
                        {question.title}
                    </h2>

                    {/* Options */}
                    <div className="analysis-options-list">
                        {options.map((opt: any, i: number) => {
                            const correct = isCorrect(opt.label);
                            return (
                                <div 
                                    key={i} 
                                    className={`analysis-option ${correct ? 'option-green' : 'bg-white'}`}
                                    style={correct ? { borderColor: '#52c41a' } : { borderColor: '#f0f0f0' }}
                                >
                                    <div className="analysis-option-letter" style={correct ? { color: '#52c41a' } : {}}>
                                        {opt.label}
                                    </div>
                                    <div className="analysis-option-text">
                                        {opt.content}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Correct Answer Bar */}
                <div className="correct-answer-bar">
                    <span className="correct-answer-label">正确答案</span>
                    <span className="correct-answer-value">{question.answer}</span>
                </div>

                {/* Analysis Content */}
                <div className="analysis-content-box">
                    <div className="analysis-content-header">题目解析</div>
                    <div className="analysis-content-text">
                        {question.analysis || '暂无解析详情。'}
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="btn-row">
                    <button 
                        className="btn-prev" 
                        disabled={currentIndex === 0}
                        onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                        style={currentIndex === 0 ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                    >
                        上一题
                    </button>
                    <button 
                        className="btn-next"
                        disabled={currentIndex === questions.length - 1}
                        onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
                        style={currentIndex === questions.length - 1 ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                    >
                        {currentIndex === questions.length - 1 ? '最后一题' : '下一题'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExamAnalysis;
