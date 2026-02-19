
import { Building2, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience = () => {
    const clients = [
        "Arthur Gehardt Marketing",
        "Centro Estética Terapia Capilar",
        "Nutrify – Sistema de Nutrição",
        "Grupo SELS",
        "Imobiliária Santos",
        "NutriCão",
        "Direito Odontológico"
    ];

    return (
        <section id="experiencia" className="py-32 bg-[#080808] border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <span className="text-emerald-500 font-bold tracking-[0.2em] text-sm uppercase mb-4 block">
                            Portfólio
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white max-w-xl leading-tight">
                            Parceiros que <br />
                            Confiam na <span className="text-gradient">Estratégia</span>
                        </h2>
                    </div>
                    <p className="text-slate-400 max-w-sm text-lg font-light pb-2 border-b border-emerald-500/20">
                        Marcas que já transformaram seus resultados através de uma gestão de tráfego inteligente.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {clients.map((client, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.03)" }}
                            className="group bg-white/[0.02] p-8 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-all cursor-default flex flex-col justify-between min-h-[160px]"
                        >
                            <div className="w-10 h-10 rounded-lg bg-emerald-500/5 group-hover:bg-emerald-500/10 flex items-center justify-center shrink-0 mb-4 transition-colors">
                                <Briefcase size={20} className="text-slate-500 group-hover:text-emerald-400 transition-colors" />
                            </div>
                            <span className="text-slate-300 font-medium text-lg leading-snug group-hover:text-white transition-colors">
                                {client}
                            </span>
                        </motion.div>
                    ))}

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: clients.length * 0.05 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-transparent p-8 rounded-xl border border-dashed border-emerald-500/30 hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-center items-center text-center group"
                    >
                        <Building2 size={32} className="text-emerald-500/50 group-hover:text-emerald-400 mb-4 transition-colors" />
                        <span className="font-bold text-emerald-400">Sua Empresa Aqui</span>
                        <span className="text-emerald-500/50 text-xs mt-2 uppercase tracking-wider">Vamos escalar?</span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
