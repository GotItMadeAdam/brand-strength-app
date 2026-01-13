import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

type WelcomeScreenProps = {
    onStart: () => void;
};

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl"
            >
                <span className="text-brand-primary font-medium tracking-wide text-sm uppercase mb-4 block">
                    Free Evaluation
                </span>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
                    Is Your Brand <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                        Ready to Scale?
                    </span>
                </h1>
                <p className="text-lg text-gray-300 mb-12 max-w-xl mx-auto leading-relaxed">
                    Evaluate your business’s brand readiness across 5 key categories to reveal risks and growth opportunities in just 2 minutes.
                </p>

                <button
                    onClick={onStart}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-brand-primary text-white font-semibold rounded-full text-lg overflow-hidden transition-all hover:bg-brand-accent active:bg-brand-accent shadow-lg shadow-brand-primary/25"
                >
                    <span>Start Evaluation</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </motion.div>
        </div>
    );
}
