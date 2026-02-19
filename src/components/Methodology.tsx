
import { Lightbulb, Target, Settings, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const Methodology = () => {
    const steps = [
        {
            icon: Lightbulb,
            title: "Diagnóstico",
            subtitle: "Estratégico",
            description: "Análise 360º do seu negócio para identificar oportunidades ocultas de escala."
        },
        {
            icon: Target,
            title: "Planejamento",
            subtitle: "Personalizado",
            description: "Criação de funis de vendas sob medida para atrair leads qualificados."
        },
        {
            icon: Settings,
            title: "Execução",
            subtitle: "Impecável",
            description: "Configuração avançada de campanhas com criativos de alta conversão."
        },
        {
            icon: BarChart3,
            title: "Otimização",
            subtitle: "Contínua",
            description: "Acompanhamento diário de métricas para maximizar seu ROI."
        }
    ];

    return (
        <section id="metodologia" className="py-32 bg-[#050505] relative">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-emerald-500 font-bold tracking-[0.2em] text-sm uppercase mb-4 block"
                    >
                        Processo Validado
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500 mb-6"
                    >
                        Metodologia <span className="text-white">Exclusiva</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-2xl mx-auto text-lg font-light"
                    >
                        Do planejamento à escala, cada etapa é desenhada para gerar previsibilidade.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all duration-300"
                        >
                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" />

                            <div className="mb-8 relative">
                                <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-emerald-500/20 group-hover:border-emerald-500/50">
                                    <step.icon size={28} className="text-emerald-400" />
                                </div>
                                <div className="absolute top-0 right-0 text-slate-700 font-bold text-5xl opacity-10 select-none">
                                    0{index + 1}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                                {step.title}
                            </h3>
                            <p className="text-slate-500 font-medium text-sm uppercase tracking-widest mb-4">
                                {step.subtitle}
                            </p>

                            <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Methodology;
