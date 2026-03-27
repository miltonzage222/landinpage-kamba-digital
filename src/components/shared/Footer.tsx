import React from "react";
import { FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

const Footer: React.FC = () => {
    return (
        <footer className="bg-black border-t border-[#D4AF37]/20 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/70 text-center md:text-left">
                        &copy; {new Date().getFullYear()} Kamba Digital. Todos os direitos reservados.
                    </p>
                    <div className="flex items-center gap-6">
                        <a
                            href="https://instagram.com/kambadigital"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-white/70 hover:text-[#D4AF37] transition-colors"
                        >
                            <FaInstagram size={20} />
                            <span className="text-sm ml-2">Instagram</span>
                        </a>
                        <a
                            href="https://wa.me/5511980581959"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-white/70 hover:text-[#D4AF37] transition-colors"
                        >
                            <FaWhatsapp size={20} />
                            <span className="text-sm ml-2">WhatsApp</span>
                        </a>
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-white/70 hover:text-[#D4AF37] transition-colors"
                        >
                            <FaMapMarkerAlt size={20} />
                            <span className="text-sm ml-2">Localização</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;