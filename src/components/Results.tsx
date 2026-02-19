
import { TrendingUp, Banknote } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const CountUp = ({ end, duration = 2, prefix = "", suffix = "" }: { end: number, duration?: number, prefix?: string, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let startTime: number;
            let animationFrame: number;

            const animate = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

                setCount(Math.floor(progress * end));

                if (progress < 1) {
                    animationFrame = requestAnimationFrame(animate);
                }
            };

            animationFrame = requestAnimationFrame(animate);
            return () => cancelAnimationFrame(animationFrame);
        }
    }, [isInView, end, duration]);

    return (
        <span ref={ref}>
            {prefix}{count.toLocaleString('pt-BR')}{suffix}
        </span>
    );
};

const Results = () => {
    return (
        <section id="resultados" className="py-32 bg-[#050505] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-900 to-transparent"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-emerald-500 font-bold tracking-[0.2em] text-sm uppercase mb-4 block"
                    >
                        Performance Comprovada
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500 mb-6"
                    >
                        Resultados que <span className="text-white">Escalam Negócios</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Case 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="group relative bg-[#0a0a0a] rounded-3xl p-8 border border-white/5 hover:border-emerald-500/30 transition-all shadow-2xl overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div>
                                <h3 className="text-3xl font-bold text-white mb-2">Centro Estética Capilar</h3>
                                <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest border border-emerald-500/20 px-3 py-1 rounded-full bg-emerald-500/10">Alta Performance</span>
                            </div>
                            <div className="bg-emerald-500/10 p-4 rounded-2xl text-emerald-400 border border-emerald-500/20">
                                <TrendingUp size={32} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                            <div className="bg-white/5 p-6 rounded-2xl">
                                <p className="text-slate-400 text-xs uppercase tracking-widest mb-2 font-bold">Investimento</p>
                                <p className="text-2xl font-bold text-white">R$ 46,00</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl">
                                <p className="text-slate-400 text-xs uppercase tracking-widest mb-2 font-bold">Faturamento</p>
                                <p className="text-2xl font-bold text-emerald-400">R$ 300,00</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 p-6 rounded-2xl text-center relative z-10 shadow-lg shadow-emerald-900/50">
                            <p className="text-white/80 text-xs mb-2 uppercase tracking-widest font-bold">ROI (Retorno)</p>
                            <p className="text-5xl font-black text-white">
                                <CountUp end={6.4} duration={2} suffix="x" />
                            </p>
                        </div>
                    </motion.div>

                    {/* Case 2 */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="group relative bg-[#0a0a0a] rounded-3xl p-8 border border-white/5 hover:border-amber-500/30 transition-all shadow-2xl overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div>
                                <h3 className="text-3xl font-bold text-white mb-2">Nutrify</h3>
                                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest border border-amber-500/20 px-3 py-1 rounded-full bg-amber-500/10">Escala Massiva</span>
                            </div>
                            <div className="bg-amber-500/10 p-4 rounded-2xl text-amber-400 border border-amber-500/20">
                                <Banknote size={32} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                            <div className="bg-white/5 p-6 rounded-2xl">
                                <p className="text-slate-400 text-xs uppercase tracking-widest mb-2 font-bold">Faturamento</p>
                                <p className="text-2xl font-bold text-white">R$ 210k+</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl">
                                <p className="text-slate-400 text-xs uppercase tracking-widest mb-2 font-bold">Lucro Estimado</p>
                                <p className="text-2xl font-bold text-amber-400">R$ 60k+</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-amber-500 to-amber-700 p-6 rounded-2xl text-center relative z-10 shadow-lg shadow-amber-900/50">
                            <p className="text-white/90 text-xs mb-2 uppercase tracking-widest font-bold text-[#0a0a0a]">Lucro Total</p>
                            <p className="text-5xl font-black text-[#0a0a0a]">
                                R$ <CountUp end={60} duration={2} suffix="k+" />
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Results;
