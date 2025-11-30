import React, { useState, useEffect } from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { generateProblem } from './mathUtils';
import { addPoints, getPoints } from '../../utils/storage';
import './MathGame.css';

const MathGame = () => {
    const { type, level, difficulty } = useParams();
    const [problem, setProblem] = useState({
        questionDisplay: { part1: 0, part2: 0, operator: '+' },
        answer: 0,
        options: [],
        type: 'calculation'
    });
    const [userAnswer, setUserAnswer] = useState('');
    const [score, setScore] = useState(getPoints());
    const [streak, setStreak] = useState(0);
    const [status, setStatus] = useState('idle'); // idle, correct, wrong
    const [message, setMessage] = useState('');

    const newProblem = () => {
        const p = generateProblem(type, level, difficulty);
        setProblem(p);
        setUserAnswer('');
        setStatus('idle');
        setMessage('');
    };

    useEffect(() => {
        newProblem();
    }, [type, level, difficulty]);

    useEffect(() => {
        const handlePointsUpdate = () => {
            setScore(getPoints());
        };
        window.addEventListener('pointsUpdated', handlePointsUpdate);
        return () => window.removeEventListener('pointsUpdated', handlePointsUpdate);
    }, []);

    const handleOptionClick = (selectedOption) => {
        if (status !== 'idle') return;

        setUserAnswer(selectedOption);

        if (selectedOption === problem.answer) {
            setStatus('correct');
            const newScore = addPoints(1);
            setScore(newScore);
            setStreak(streak + 1);
            setMessage('Giỏi quá! 🎉 +1 điểm');
            setTimeout(newProblem, 1500);
        } else {
            setStatus('wrong');
            setStreak(0);
            setMessage('Sai rồi, thử lại nhé! 😅');
            setTimeout(() => {
                setStatus('idle');
                setUserAnswer('');
                setMessage('');
            }, 1500);
        }
    };

    return (
        <div className="game-container">

            <div className="game-wrapper">
                <Link to={`/math/${type}/${level}`} className="back-link">
                    <ArrowLeft size={20} /> Quay lại
                </Link>

                <div className="card game-card animate-fade-in">
                    {/* Header Stats */}
                    <div className="stats-bar">
                        <div className="score-display">
                            <Trophy size={20} className="text-yellow-500" style={{ color: '#eab308' }} />
                            <span>Điểm: {score}</span>
                        </div>
                        <div className="streak-badge">
                            Chuỗi: {streak} 🔥
                        </div>
                    </div>

                    {/* Problem Display */}
                    <div className="problem-display">
                        <span>{problem.questionDisplay.part1}</span>
                        <span className="operator">{problem.questionDisplay.operator}</span>
                        <span>{problem.questionDisplay.part2}</span>
                        {problem.type === 'calculation' && <span>=</span>}
                        <div className="answer-box">
                            {status === 'correct' ? problem.answer : '?'}
                        </div>
                    </div>

                    {/* Multiple Choice Options */}
                    <div className={`options-grid ${problem.type === 'comparison' ? 'options-comparison' : ''}`}>
                        {problem.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleOptionClick(option)}
                                className={`option-btn ${status !== 'idle' && option === problem.answer
                                        ? 'option-correct'
                                        : status === 'wrong' && option === userAnswer
                                            ? 'option-wrong'
                                            : ''
                                    }`}
                                disabled={status !== 'idle'}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    {/* Feedback Message */}
                    <div className={`feedback-msg ${status === 'correct' ? 'feedback-correct' : status === 'wrong' ? 'feedback-wrong' : ''}`}>
                        {message}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MathGame;
