import { useState, useMemo } from 'react';
import { categories } from '../data/questions';
import type { Option } from '../data/questions';

export type Answer = {
    questionId: string;
    categoryId: string;
    points: number;
};

export const useQuiz = () => {
    const [started, setStarted] = useState(false);
    const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [isFinished, setIsFinished] = useState(false);

    const currentCategory = categories[currentCategoryIndex];
    const currentQuestion = currentCategory?.questions[currentQuestionIndex];

    const totalQuestions = useMemo(() =>
        categories.reduce((acc, cat) => acc + cat.questions.length, 0),
        []);

    const startQuiz = () => setStarted(true);

    const handleAnswer = (option: Option) => {
        const newAnswer: Answer = {
            questionId: currentQuestion.id,
            categoryId: currentCategory.id,
            points: option.points
        };

        setAnswers(prev => [...prev, newAnswer]);

        // Move to next question or category
        if (currentQuestionIndex < currentCategory.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else if (currentCategoryIndex < categories.length - 1) {
            setCurrentCategoryIndex(prev => prev + 1);
            setCurrentQuestionIndex(0);
        } else {
            setIsFinished(true);
        }
    };

    const calculateScore = () => {
        const categoryScores = categories.map(cat => {
            const catAnswers = answers.filter(a => a.categoryId === cat.id);
            const score = catAnswers.reduce((sum, a) => sum + a.points, 0);
            return { categoryId: cat.id, title: cat.title, score, maxScore: 20 };
        });

        const totalScore = categoryScores.reduce((sum, cat) => sum + cat.score, 0);

        return {
            totalScore,
            categoryScores,
            tier: getBrandTier(totalScore)
        };
    };

    const getBrandTier = (score: number) => {
        if (score >= 80) return 'Scalable / Fleet-Ready Brand';
        if (score >= 60) return 'Established Brand';
        if (score >= 40) return 'Developing Brand';
        return 'Foundational Brand';
    };

    return {
        started,
        startQuiz,
        currentCategory,
        currentQuestion,
        handleAnswer,
        isFinished,
        progress: (answers.length / totalQuestions) * 100,
        results: isFinished ? calculateScore() : null
    };
};
