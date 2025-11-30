export const generateProblem = (type, level, difficulty = 'easy') => {
    let num1, num2, operator, answer;
    let options = [];
    let questionDisplay = {};

    const getMaxNumber = (lvl) => {
        switch (parseInt(lvl)) {
            case 1: return 10;
            case 2: return 20;
            case 3: return 100;
            default: return 10;
        }
    };

    const max = getMaxNumber(level);

    // Adjust range based on difficulty
    const getRangeForDifficulty = () => {
        if (difficulty === 'easy') {
            return Math.floor(max * 0.5); // 50% of max
        } else if (difficulty === 'medium') {
            return Math.floor(max * 0.75); // 75% of max
        } else {
            return max; // 100% of max
        }
    };

    const effectiveMax = getRangeForDifficulty();

    if (type === 'calculation') {
        const operators = ['+', '-'];
        operator = operators[Math.floor(Math.random() * operators.length)];

        if (operator === '+') {
            num1 = Math.floor(Math.random() * (effectiveMax - 1)) + 1;
            num2 = Math.floor(Math.random() * (effectiveMax - num1)) + 1;
            answer = num1 + num2;
        } else {
            num1 = Math.floor(Math.random() * effectiveMax) + 1;
            num2 = Math.floor(Math.random() * num1) + 1;
            answer = num1 - num2;
        }

        // Generate options with difficulty-adjusted spread
        const wrongAnswers = new Set();
        const spread = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 5;

        while (wrongAnswers.size < 3) {
            const offset = Math.floor(Math.random() * spread) + 1;
            const sign = Math.random() < 0.5 ? 1 : -1;
            const wrong = answer + (offset * sign);
            if (wrong >= 0 && wrong !== answer) {
                wrongAnswers.add(wrong);
            }
        }
        options = [answer, ...Array.from(wrongAnswers)];

        questionDisplay = {
            part1: num1,
            part2: num2,
            operator: operator
        };

    } else if (type === 'comparison') {
        num1 = Math.floor(Math.random() * effectiveMax) + 1;
        num2 = Math.floor(Math.random() * effectiveMax) + 1;

        if (num1 > num2) answer = '>';
        else if (num1 < num2) answer = '<';
        else answer = '=';

        options = ['>', '=', '<'];

        questionDisplay = {
            part1: num1,
            part2: num2,
            operator: '?'
        };
    }

    // Shuffle options if not comparison
    if (type !== 'comparison') {
        for (let i = options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [options[i], options[j]] = [options[j], options[i]];
        }
    }

    return {
        questionDisplay,
        answer,
        options,
        type
    };
};
