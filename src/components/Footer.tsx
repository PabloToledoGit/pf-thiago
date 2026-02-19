
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer id="contato" className="bg-[#050505] pt-32 pb-10 border-t border-white/5 relative overflow-hidden">
            {/* Footer Ambient Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-emerald-500/10 blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative bg-gradient-to-br from-slate-900 to-black rounded-[3rem] p-12 md:p-24 text-center border border-white/10 shadow-2xl overflow-hidden mb-24"
                >
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 animate-pulse"></div>

                    <div className="relative z-10 max-w-4xl mx-auto">
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight">
                            Pronto para transformar <br />
                            tráfego em <span className="text-emerald-500">vendas reais?</span>
                        </h2>
                        <p className="text-slate-400 text-xl md:text-2xl mb-12 font-light">
                            Não deixe dinheiro na mesa. Agende uma conversa estratégica agora e descubra como escalar seu negócio.
                        </p>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/5524998630345"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-emerald-500 text-white font-bold text-lg rounded-full shadow-[0_0_50px_-10px_rgba(16,185,129,0.5)] hover:bg-emerald-400 transition-colors"
                        >
                            <MessageCircle size={24} />
                            Quero Escalar Meu Negócio
                        </motion.a>
                    </div>
                </motion.div>

                {/* Footer Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
                    <div className="text-slate-500 text-sm font-medium">
                        © {new Date().getFullYear()} Thiago Toledo.
                        <span className="hidden md:inline mx-2">|</span>
                        <br className="md:hidden" />
                        Designed for Performance.
                    </div>

                    <div className="flex gap-6">
                        {[
                            { icon: Instagram, href: "https://www.instagram.com/othiago.mkt?igsh=cTlocm5teDdqN2lm&utm_source=qr" },
                            { icon: Linkedin, href: "https://www.linkedin.com/in/thiago-toledo-a948a6325/" },
                            { icon: MessageCircle, href: "https://wa.me/5524998630345" }
                        ].map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                className="group p-3 bg-white/5 rounded-full hover:bg-emerald-500 hover:text-white transition-all duration-300 text-slate-400 border border-white/5 hover:border-emerald-500"
                            >
                                <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
