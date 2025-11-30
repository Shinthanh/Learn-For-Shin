import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Zap, TrendingUp, Flame } from 'lucide-react';
import './MathDifficultySelect.css';

const MathDifficultySelect = () => {
    const { type, level } = useParams();

    const getTitle = () => {
        const typeText = type === 'calculation' ? 'Phép Tính' : 'So Sánh';
        return `${typeText} - Lớp ${level}`;
    };

    const difficulties = [
        { id: 'easy', label: 'Dễ', icon: Zap, color: '#22c55e', description: 'Phù hợp để bắt đầu' },
        { id: 'medium', label: 'Trung Bình', icon: TrendingUp, color: '#f59e0b', description: 'Thử thách vừa phải' },
        { id: 'hard', label: 'Khó', icon: Flame, color: '#ef4444', description: 'Dành cho cao thủ' },
    ];

    return (
        <div className="difficulty-select-container">
            <Link to={`/math/${type}`} className="back-link">
                <ArrowLeft size={20} /> Quay lại
            </Link>

            <h1 className="difficulty-title">{getTitle()} - Chọn Độ Khó</h1>

            <div className="difficulties-grid">
                {difficulties.map((diff) => {
                    const Icon = diff.icon;
                    return (
                        <Link
                            key={diff.id}
                            to={`/math/${type}/${level}/${diff.id}`}
                            className="difficulty-card"
                            style={{ borderColor: diff.color }}
                        >
                            <div className="difficulty-icon" style={{ backgroundColor: diff.color }}>
                                <Icon size={48} color="white" />
                            </div>
                            <h2>{diff.label}</h2>
                            <p className="difficulty-desc">{diff.description}</p>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default MathDifficultySelect;
