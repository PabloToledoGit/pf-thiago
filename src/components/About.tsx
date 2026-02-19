
import { motion, useScroll, useTransform } from 'framer-motion';
import profileImage from '../assets/profile-transparent.png';
import { CheckCircle2, Award, Users, TrendingUp } from 'lucide-react';
import { useRef } from 'react';

const About = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

    const highlights = [
        { text: "Crescimento Estratégico", icon: TrendingUp },
        { text: "Posicionamento Digital", icon: Award },
        { text: "Foco em Performance", icon: Users },
        { text: "Conversão Otimizada", icon: CheckCircle2 }
    ];

    return (
        <section id="sobre" ref={ref} className="py-32 bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-900/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Image / Visual Side */}
                    <div className="w-full lg:w-1/2 relative group">
                        <motion.div style={{ y, opacity }} className="relative z-10">
                            <div className="relative mx-auto max-w-md">
                                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-amber-500/20 rounded-[2rem] rotate-6 blur-2xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-105" />
                                <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 p-1 rounded-[2rem] shadow-2xl overflow-hidden border border-white/5">
                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                                    <img
                                        src={profileImage}
                                        alt="Thiago Toledo"
                                        className="w-full h-auto object-cover relative z-10 drop-shadow-2xl scale-100 transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Floating Badge */}
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl z-20"
                                    >
                                        <p className="text-emerald-400 font-bold text-2xl">+R$ 500k</p>
                                        <p className="text-slate-300 text-xs font-medium uppercase tracking-wider">Investidos</p>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="inline-block mb-4">
                            <span className="py-1 px-3 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest border border-emerald-500/20">
                                Sobre o Especialista
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white leading-tight">
                            Gestão de Tráfego com <br />
                            <span className="text-gradient">Inteligência de Dados</span>
                        </h2>

                        <p className="text-slate-400 text-lg mb-8 leading-relaxed font-light">
                            Não se trata apenas de cliques, mas de construir uma <span className="text-white font-medium">máquina de vendas previsível</span>.
                            Minha abordagem combina análise profunda de dados, criatividade estratégica e otimização contínua para garantir
                            que cada real investido retorne como lucro multiplicável.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                                >
                                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                                        <item.icon size={20} />
                                    </div>
                                    <span className="text-slate-200 font-medium">{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
