import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Scale, ArrowLeft } from 'lucide-react';
import './MathMenu.css';

const MathMenu = () => {
    return (
        <div className="math-menu-container">
            <Link to="/" className="back-link">
                <ArrowLeft size={20} /> Quay lại
            </Link>

            <h1 className="menu-title">Chọn Bài Tập</h1>

            <div className="menu-grid">
                <Link to="/math/calculation" className="menu-card">
                    <div className="icon-wrapper bg-blue-100 text-blue-600">
                        <Calculator size={48} />
                    </div>
                    <h2>Phép Tính</h2>
                    <p>Cộng trừ trong phạm vi 10, 20, 100</p>
                </Link>

                <Link to="/math/comparison" className="menu-card">
                    <div className="icon-wrapper bg-green-100 text-green-600">
                        <Scale size={48} />
                    </div>
                    <h2>So Sánh</h2>
                    <p>Lớn hơn, nhỏ hơn hay bằng nhau?</p>
                </Link>
            </div>
        </div>
    );
};

export default MathMenu;
