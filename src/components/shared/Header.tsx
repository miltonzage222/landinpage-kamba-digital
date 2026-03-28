import { useState } from 'react';
import logo from '../../assets/logo.png';

const Header = () => {
    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const navLinks = [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Serviços', href: '#servicos' },
        { label: 'Contato', href: '#contato' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black border-b border-[#D4AF37]/20">

            <div className="max-w-screen-4xl mx-auto px-6 sm:px-10 lg:px-12">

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
                    <div className="flex items-center gap-4 md:gap-8">
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => scrollToSection(link.href.substring(1))}
                                    className="text-white/80 hover:text-[#D4AF37] transition-colors duration-200"
                                >
                                    {link.label}
                                </button>
                            ))}
                        </nav>

                        <button
                            type="button"
                            onClick={toggleMenu}
                            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/10 text-white/90 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-colors duration-200"
                            aria-label="Abrir menu"
                        >
                            {isMenuOpen ? '✕' : '☰'}
                        </button>

                        <a
                            href="https://wa.me/5511980581959"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#C47A2C] text-black hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all duration-300"
                        >
                            Fale Connosco
                        </a>
                    </div>
                </div>
            </div>

            <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-black border-b border-[#D4AF37]/15`}>
                <div className="max-w-screen-4xl mx-auto px-6 sm:px-10 lg:px-12 py-4">
                    <div className="flex flex-col gap-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => {
                                    closeMenu();
                                    scrollToSection(link.href.substring(1));
                                }}
                                className="text-left w-full text-white/80 hover:text-[#D4AF37] transition-colors duration-200 px-4 py-3 rounded-lg bg-white/5"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </header>

    );
};
export default Header;