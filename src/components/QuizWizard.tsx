import { useQuiz } from '../hooks/useQuiz';
import { QuestionCard } from './QuestionCard';
import { ResultsDashboard } from './ResultsDashboard';
import { WelcomeScreen } from './WelcomeScreen';

export function QuizWizard() {
    const {
        started,
        startQuiz,
        currentQuestion,
        currentCategory,
        handleAnswer,
        progress,
        isFinished,
        results
    } = useQuiz();

    if (!started) {
        return <WelcomeScreen onStart={startQuiz} />;
    }

    if (isFinished && results) {
        return (
            <ResultsDashboard
                totalScore={results.totalScore}
                tier={results.tier}
                categoryScores={results.categoryScores}
                onRestart={() => window.location.reload()} // Simple reload for now
            />
        );
    }

    return (
        <QuestionCard
            question={currentQuestion}
            categoryTitle={currentCategory.title}
            progress={progress}
            onAnswer={handleAnswer}
        />
    );
}
