import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, BookOpen, Music, Palette, Gift } from 'lucide-react';
import { getPoints } from '../utils/storage';
import './Home.css';

const Home = () => {
    const [points, setPoints] = useState(getPoints());

    useEffect(() => {
        const handlePointsUpdate = () => {
            setPoints(getPoints());
        };
        window.addEventListener('pointsUpdated', handlePointsUpdate);
        return () => window.removeEventListener('pointsUpdated', handlePointsUpdate);
    }, []);

    return (
        <div className="home-container">
            <div className="hero-section animate-fade-in">
                <h1 className="app-title">Học Tập Vui Vẻ</h1>
                <p className="app-subtitle">
                    Khám phá thế giới kiến thức qua các trò chơi thú vị.
                    Hãy chọn một môn học để bắt đầu!
                </p>
                <div className="points-display">
                    <span className="points-label">Điểm của bạn:</span>
                    <span className="points-value">{points} ⭐</span>
                </div>
            </div>

            <div className="subjects-grid animate-fade-in">
                <Link to="/math" className="subject-card">
                    <div className="subject-icon">
                        <Calculator size={40} />
                    </div>
                    <h2 className="subject-title">Toán Học</h2>
                    <p className="subject-desc">Luyện tập cộng trừ và tư duy logic.</p>
                </Link>

                <Link to="/stickers" className="subject-card sticker-special">
                    <div className="subject-icon">
                        <Gift size={40} />
                    </div>
                    <h2 className="subject-title">Bộ Sưu Tập</h2>
                    <p className="subject-desc">Mở khóa sticker siêu nhân!</p>
                </Link>

                <div className="subject-card coming-soon">
                    <div className="subject-icon">
                        <BookOpen size={40} />
                    </div>
                    <h2 className="subject-title">Tiếng Việt</h2>
                    <p className="subject-desc">Sắp ra mắt...</p>
                </div>

                <div className="subject-card coming-soon">
                    <div className="subject-icon">
                        <Music size={40} />
                    </div>
                    <h2 className="subject-title">Âm Nhạc</h2>
                    <p className="subject-desc">Sắp ra mắt...</p>
                </div>

                <div className="subject-card coming-soon">
                    <div className="subject-icon">
                        <Palette size={40} />
                    </div>
                    <h2 className="subject-title">Mỹ Thuật</h2>
                    <p className="subject-desc">Sắp ra mắt...</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
