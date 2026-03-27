import logo from '../../assets/logo.png';

const Header = () => {
    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[#D4AF37]/25 bg-black">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-24">

                    {/* Logo com destaque */}
                    <div className="flex items-center">
                        <div className="relative group p-1.5 rounded-xl border border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 transition-all duration-500">
                            {/* Glow atrás da logo */}
                            <div className="absolute inset-0 bg-[#D4AF37]/20 blur-xl scale-110 group-hover:bg-[#D4AF37]/35 transition-all duration-500 rounded-xl"></div>
                            {/* Logo */}
                            <img
                                src={logo}
                                alt="Kamba Digital"
                                className="h-16 w-auto drop-shadow-2xl relative z-10"
                                style={{ filter: 'drop-shadow(0 0 12px rgba(212,175,55,0.6))' }}
                            />
                        </div>
                    </div>

                    {/* Nav e Botão à direita */}
                    <div className="flex items-center gap-8">
                        <nav className="hidden md:flex items-center gap-8">
                            <button onClick={() => scrollToSection('hero')} className="text-white/80 hover:text-[#D4AF37] transition-colors duration-200">
                                Início
                            </button>
                            <button onClick={() => scrollToSection('services')} className="text-white/80 hover:text-[#D4AF37] transition-colors duration-200">
                                Serviços
                            </button>
                            <button onClick={() => scrollToSection('contact')} className="text-white/80 hover:text-[#D4AF37] transition-colors duration-200">
                                Contato
                            </button>
                        </nav>

                        <a
                            href="https://wa.me/5511980581959"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-lg bg-linear-to-r from-[#D4AF37] to-[#C47A2C] text-black hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all duration-300"
                        >
                            Fale Connosco
                        </a>
                    </div>
                </div>
            </div>
        </header>

    );
};
export default Header;