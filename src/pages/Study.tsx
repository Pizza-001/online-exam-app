import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavBar } from 'react-vant';
import { getGuideList, Guide } from '../api/guide';
import dayjs from 'dayjs';

const StudyPage = () => {
    const navigate = useNavigate();
    const [guides, setGuides] = useState<Guide[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchGuides();
    }, []);

    const fetchGuides = async () => {
        setLoading(true);
        try {
            const { rows } = await getGuideList({ pageSize: 50 });
            setGuides(rows);
        } catch (error) {
            console.error('Failed to fetch guides:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="study-page bg-gray-50 min-h-screen pb-20">
            <NavBar title="学习指南" fixed placeholder />

            <div className="study-hero">
                <h1 className="study-hero-title">学习指南与技巧</h1>
                <p className="study-hero-subtitle">提升学习效率，掌握考试要点</p>
            </div>

            <h2 className="study-section-title">指南与技巧</h2>

            <div className="study-list">
                {loading ? (
                    <div className="text-center py-10 text-gray-400">加载中...</div>
                ) : guides.length > 0 ? (
                    guides.map((guide) => (
                        <div 
                            key={guide.guideId} 
                            className="study-card"
                            onClick={() => navigate(`/study/${guide.guideId}`)}
                        >
                            <div className="study-card-tag">{guide.type}</div>
                            <h3 className="study-card-title">{guide.title}</h3>
                            <p className="study-card-time">{dayjs(guide.createTime).format('YYYY-MM-DD HH:mm:ss')}</p>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10 text-gray-400">暂无指南数据</div>
                )}
            </div>
        </div>
    );
};

export default StudyPage;
