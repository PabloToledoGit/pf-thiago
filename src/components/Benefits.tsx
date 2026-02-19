
import { Target, BarChart2, DollarSign, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

const Benefits = () => {
    const benefits = [
        {
            icon: Target,
            title: "Mais Clientes Previsíveis",
            description: "Acabe com a instabilidade. Tenha um fluxo constante de oportunidades de negócio chegando diariamente."
        },
        {
            icon: BarChart2,
            title: "Estratégia Baseada em Dados",
            description: "Nada de achismos. Todas as decisões são tomadas com base em métricas reais e KPIs de performance."
        },
        {
            icon: DollarSign,
            title: "Foco Total em Vendas",
            description: "Likes não pagam contas. Nossas campanhas são desenhadas para gerar conversão e dinheiro no caixa."
        },
        {
            icon: Rocket,
            title: "Crescimento Sustentável",
            description: "Escale suas operações com segurança, mantendo a qualidade e a rentabilidade do seu negócio."
        }
    ];

    return (
        <section id="beneficios" className="py-32 bg-[#050505] relative">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-emerald-500 font-bold tracking-[0.2em] text-sm uppercase mb-4 block"
                    >
                        Vantagem Competitiva
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        O Que Você <span className="text-emerald-500">Ganha</span>
                    </motion.h2>
                    <p className="text-slate-400 text-lg font-light">
                        Não é apenas sobre tráfego. É sobre construir um ativo digital que trabalha pelo seu negócio 24/7.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="flex items-start gap-6 bg-white/[0.02] p-8 rounded-2xl border border-white/5 hover:bg-white/[0.04] transition-all group"
                        >
                            <div className="bg-emerald-500/10 p-4 rounded-xl shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                                <benefit.icon className="text-emerald-400" size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{benefit.title}</h3>
                                <p className="text-slate-400 text-base leading-relaxed font-light">
                                    {benefit.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
