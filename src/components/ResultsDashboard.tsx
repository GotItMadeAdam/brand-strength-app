import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, AlertTriangle, AlertCircle, Trophy } from 'lucide-react';

type ResultProps = {
    totalScore: number;
    tier: string;
    categoryScores: {
        categoryId: string;
        title: string;
        score: number;
        maxScore: number;
    }[];
    onRestart: () => void;
};

export function ResultsDashboard({ totalScore, tier, categoryScores, onRestart }: ResultProps) {
    // Determine risk level based on score (simplified logic)
    const getRiskLevel = (score: number, maxScore: number) => {
        const percentage = (score / maxScore) * 100;
        if (percentage < 40) return { label: 'Crisis', color: 'text-red-500', bg: 'bg-red-500', icon: AlertCircle };
        if (percentage < 60) return { label: 'Weak', color: 'text-orange-500', bg: 'bg-orange-500', icon: AlertTriangle };
        if (percentage < 80) return { label: 'Moderate', color: 'text-yellow-500', bg: 'bg-yellow-500', icon: AlertTriangle };
        if (percentage < 100) return { label: 'Strong', color: 'text-green-500', bg: 'bg-green-500', icon: CheckCircle };
        return { label: 'Perfect', color: 'text-brand-primary', bg: 'bg-brand-primary', icon: Trophy };
    };

    const getCategoryFeedback = (score: number, maxScore: number) => {
        const percentage = (score / maxScore) * 100;
        if (percentage === 100) return "This area of your brand appears to be performing at a very high level and likely does not require action at this time. Maintain current standards as you grow.";
        if (percentage >= 80) return "This area of your brand appears to be performing very well. Minor refinements could further strengthen consistency and impact as you scale.";
        if (percentage >= 60) return "This area of your brand shows solid potential. There are likely several effective improvements that can be implemented with minimal effort to significantly increase performance.";
        if (percentage >= 40) return "This area of your brand might be underperforming and should be a priority for improvement. Addressing this could have a noticeable impact on overall brand strength.";
        return "This area of your brand might be receiving less attention than needed. Immediate attention is strongly recommended, as this weakness may be limiting growth and trust.";
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-10">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mb-16"
            >
                <h2 className="text-gray-400 text-sm uppercase tracking-widest mb-2">Evaluation Complete</h2>
                <div className="inline-flex flex-col items-center justify-center relative">
                    <span className="text-8xl font-bold tracking-tighter text-white">{totalScore}</span>
                    <span className="text-2xl text-gray-500 font-medium absolute -right-8 top-4">/100</span>
                </div>
                <div className="mt-4">
                    <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-accent">
                        {tier}
                    </h3>
                </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
                <div className="bg-white/5 rounded-2xl p-8 border border-white/10 md:col-span-2">
                    <h4 className="text-xl font-bold mb-6">Detailed Category Breakdown</h4>
                    <div className="space-y-8">
                        {categoryScores.map((cat, idx) => {
                            const risk = getRiskLevel(cat.score, cat.maxScore);
                            const feedback = getCategoryFeedback(cat.score, cat.maxScore);
                            const Icon = risk.icon;

                            return (
                                <motion.div
                                    key={cat.categoryId}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/5"
                                >
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-bold text-lg text-white">{cat.title}</span>
                                        <div className="flex items-center gap-2">
                                            <span className={`${risk.color} font-mono font-bold`}>{cat.score}/{cat.maxScore}</span>
                                            <Icon className={`w-5 h-5 ${risk.color}`} />
                                        </div>
                                    </div>

                                    <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(cat.score / cat.maxScore) * 100}%` }}
                                            transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                                            className={`h-full ${risk.bg}`}
                                        />
                                    </div>

                                    <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-3 mt-2">
                                        <span className={`${risk.color} font-semibold uppercase text-xs tracking-wider block mb-1`}>{risk.label} Performance</span>
                                        {feedback}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 rounded-2xl p-8 border border-white/10 mb-16 text-center">
                <h4 className="text-2xl font-bold mb-4">Ready to Level Up?</h4>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                    Get a professional audit and a custom roadmap to turn your fleet and brand into your most powerful marketing asset.
                </p>
                <a
                    href="https://gotitmadellc.com/contact/"
                    className="inline-flex items-center justify-center gap-2 bg-white text-brand-dark font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors shadow-lg shadow-white/10"
                >
                    Get Professional Help
                    <ArrowRight className="w-5 h-5" />
                </a>
            </div>

            <div className="text-center">
                <button
                    onClick={onRestart}
                    className="text-gray-500 hover:text-white underline text-sm transition-colors"
                >
                    Restart Evaluation
                </button>
            </div>
        </div>
    );
}
