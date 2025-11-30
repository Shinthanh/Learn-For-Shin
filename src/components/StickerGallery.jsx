import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { getPoints, subtractPoints, getUnlockedStickers, unlockSticker } from '../utils/storage';
import { STICKERS } from '../data/stickers';
import './StickerGallery.css';

const StickerGallery = () => {
    const [points, setPoints] = useState(getPoints());
    const [unlocked, setUnlocked] = useState(getUnlockedStickers());
    const [message, setMessage] = useState('');

    useEffect(() => {
        const handlePointsUpdate = () => {
            setPoints(getPoints());
        };
        window.addEventListener('pointsUpdated', handlePointsUpdate);
        return () => window.removeEventListener('pointsUpdated', handlePointsUpdate);
    }, []);

    const handleUnlock = (sticker) => {
        if (unlocked.includes(sticker.id)) return;

        if (points >= sticker.cost) {
            if (subtractPoints(sticker.cost)) {
                unlockSticker(sticker.id);
                setUnlocked(getUnlockedStickers());
                setMessage(`Đã mở khóa ${sticker.name}! 🎉`);
                setTimeout(() => setMessage(''), 3000);
            }
        } else {
            setMessage('Chưa đủ điểm rồi! Hãy làm thêm bài tập nhé 💪');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="gallery-container">
            <Link to="/" className="back-link">
                <ArrowLeft size={20} /> Quay lại
            </Link>

            <div className="gallery-header">
                <h1 className="gallery-title">Bộ Sưu Tập Siêu Nhân</h1>
                <div className="points-badge">
                    <Star fill="#eab308" className="text-yellow-500" />
                    <span>{points} Điểm</span>
                </div>
            </div>

            {message && <div className="message-toast">{message}</div>}

            <div className="stickers-grid">
                {STICKERS.map((sticker) => {
                    const isUnlocked = unlocked.includes(sticker.id);
                    return (
                        <div
                            key={sticker.id}
                            className={`sticker-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                            onClick={() => !isUnlocked && handleUnlock(sticker)}
                        >
                            <div className="sticker-image-wrapper">
                                <img
                                    src={`/stickers/${sticker.img}`}
                                    alt={sticker.name}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://via.placeholder.com/150?text=Siêu+Nhân';
                                    }}
                                    className={`sticker-img ${!isUnlocked ? 'sticker-locked' : ''}`}
                                />
                            </div>
                            <div className="sticker-info">
                                <h3>{sticker.name}</h3>
                                {!isUnlocked && (
                                    <div className="cost-tag">
                                        <Star size={16} fill="#eab308" />
                                        {sticker.cost}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StickerGallery;
