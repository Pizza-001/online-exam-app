import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { NavBar } from 'react-vant';
import { ChevronLeft } from 'lucide-react';
import { getGuideDetail, Guide } from '../api/guide';

const StudyDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [guide, setGuide] = useState<Guide | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            fetchGuideDetail(id);
        }
    }, [id]);

    const fetchGuideDetail = async (guideId: string) => {
        setLoading(true);
        try {
            const data = await getGuideDetail(guideId);
            setGuide(data);
        } catch (error) {
            console.error('Failed to fetch guide detail:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-10">加载中...</div>;
    if (!guide) return <div className="text-center py-10">未找到指南内容</div>;

    return (
        <div className="study-detail bg-gray-50 min-h-screen">
            <NavBar 
                title="指南详情" 
                leftText={<ChevronLeft size={24} color="#333" onClick={() => navigate(-1)} />}
                fixed 
                placeholder 
            />

            <div className="guide-detail-card card-shadow">
                <div className="study-card-tag">{guide.type}</div>
                <h1 className="guide-detail-title">{guide.title}</h1>
                
                <div className="guide-detail-body whitespace-pre-wrap">
                    {guide.content}
                </div>

                <div className="summary-box summary-box-blue">
                    <span className="summary-box-title">要点总结：</span>
                    <p>{guide.summary}</p>
                </div>

                <div className="summary-box summary-box-yellow">
                    <span className="summary-box-title">实用技巧：</span>
                    <p>{guide.tips}</p>
                </div>
            </div>
        </div>
    );
};

export default StudyDetail;
