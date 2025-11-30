import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import './MathLevelSelect.css';

const MathLevelSelect = () => {
    const { type } = useParams();

    const getTitle = () => {
        return type === 'calculation' ? 'Phép Tính' : 'So Sánh';
    };

    const levels = [
        { id: 1, label: 'Lớp 1', range: 'Phạm vi 10', stars: 1 },
        { id: 2, label: 'Lớp 2', range: 'Phạm vi 20', stars: 2 },
        { id: 3, label: 'Lớp 3', range: 'Phạm vi 100', stars: 3 },
    ];

    return (
        <div className="level-select-container">
            <Link to="/math" className="back-link">
                <ArrowLeft size={20} /> Quay lại
            </Link>

            <h1 className="level-title">{getTitle()} - Chọn Cấp Độ</h1>

            <div className="levels-grid">
                {levels.map((level) => (
                    <Link key={level.id} to={`/math/${type}/${level.id}`} className="level-card">
                        <div className="stars-container">
                            {[...Array(level.stars)].map((_, i) => (
                                <Star key={i} size={32} fill="#eab308" className="text-yellow-500" />
                            ))}
                        </div>
                        <h2>{level.label}</h2>
                        <div className="level-label">{level.range}</div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MathLevelSelect;
