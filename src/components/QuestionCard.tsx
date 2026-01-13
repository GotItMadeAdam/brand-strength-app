import { motion } from 'framer-motion';
import type { Question, Option } from '../data/questions';
import { twMerge } from 'tailwind-merge';

type QuestionCardProps = {
    question: Question;
    categoryTitle: string;
    onAnswer: (option: Option) => void;
    progress: number;
};

export function QuestionCard({ question, categoryTitle, onAnswer, progress }: QuestionCardProps) {
    return (
        <div className="w-full max-w-2xl mx-auto mt-12">
            <div className="mb-8">
                <div className="flex justify-between items-end mb-2">
                    <h2 className="text-brand-accent text-sm font-semibold tracking-wider uppercase">
                        {categoryTitle}
                    </h2>
                    <span className="text-gray-500 text-xs font-mono">
                        {Math.round(progress)}% Complete
                    </span>
                </div>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-brand-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            <motion.div
                key={question.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
            >
                <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                    {question.text}
                </h3>

                <div className="grid gap-4">
                    {question.options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => onAnswer(option)}
                            className={twMerge(
                                "group text-left p-6 rounded-xl bg-white/5 border border-white/10",
                                "hover:bg-brand-primary hover:border-brand-primary hover:text-white transition-all duration-200",
                                "active:bg-brand-accent active:border-brand-accent",
                                "focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
                            )}
                        >
                            <span className="text-lg font-medium opacity-90 group-hover:opacity-100">
                                {option.text}
                            </span>
                        </button>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
