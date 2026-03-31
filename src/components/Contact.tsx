import { Clock, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";


const Contact = () => {
    const [FormData, setFormData] = useState({
        name: '',
        phone: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const whatsappMessage = `Olá! Meu nome é ${FormData.name}. Telefone: ${FormData.phone}. Mensagem: ${FormData.message}`;
        const encodedMessage = encodeURIComponent(whatsappMessage);
        window.open(`https://wa.me/5511980581959?text=${encodedMessage}`, '_blank');
    };

    return (

        <section id="contact" className="py-24 bg-gradient-to-b from-black to-[#0B0B0B] relative overflow-hidden">

            <div className=" absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_70%)]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-5xl lg:text-5xl font-bold text-white mb-4">
                        Contato
                    </h2>
                    <p className="text-xl text-white/70">
                        Vamos conversar sobre seu projeto
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-br from-[#D4AF37]/20 to-[#C47A2C]/20 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-7 h-7 text-[#D4AF37]" />
                            </div>
                            <div>
                                <h3 className="text-xl text-white mb-2">Endereço</h3>
                                <p className="text-white/70">
                                    Av. rua jorge schneyder filho 11-05
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-br from-[#D4AF37]/20 to-[#C47A2C]/20 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Clock className="w-7 h-7 text-[#D4AF37]" />
                            </div>
                            <div>
                                <h3 className="text-white text-xl mb-2">Horário</h3>
                                <p className="text-white/70">Seg a Sáb: 09:00–19:00</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-br from-[#D4AF37]/20 to-[#C47A2C]/20 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                                <MessageCircle className="w-7 h-7 text-[#D4AF37]" />
                            </div>
                            <div>
                                <h3 className="text-white text-xl mb-2">WhatsApp</h3>
                                <p className="text-white/70">(11) 98058-1959</p>
                            </div>
                        </div>

                        <a
                            href="https://wa.me/5511980581959"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-gradient-to-r from-[#D4AF37] to-[#C47A2C] text-black px-8 py-4 rounded-lg hover:shadow-xl hover:shadow-[#D4AF37]/50 transition-all duration-300 w-full text-center"
                        >
                            Chamar no WhatsApp agora
                        </a>
                    </div>

                    <div className="bg-gradient-to-br from-[#121212] to-black p-8 rounded-2xl border border-[#D4AF37]/20">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-white mb-2">Nome</label>
                                <input
                                    type="text"
                                    required
                                    value={FormData.name}
                                    onChange={(e) => setFormData({ ...FormData, name: e.target.value })}
                                    className="w-full bg-black border border-[#D4AF37]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                                    placeholder="Seu nome"
                                />
                            </div>

                            <div>
                                <label className="block text-white mb-2">Telefone</label>
                                <input
                                    type="tel"
                                    required
                                    value={FormData.phone}
                                    onChange={(e) => setFormData({ ...FormData, phone: e.target.value })}
                                    className="w-full bg-black border border-[#D4AF37]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                                    placeholder="(11) 98765-4321"
                                />
                            </div>

                            <div>
                                <label className="block text-white mb-2">Mensagem</label>
                                <textarea
                                    required
                                    value={FormData.message}
                                    onChange={(e) => setFormData({ ...FormData, message: e.target.value })}
                                    rows={4}
                                    className="w-full bg-black border border-[#D4AF37]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                                    placeholder="Como podemos ajudar?"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C47A2C] text-black px-8 py-4 rounded-lg hover:shadow-xl hover:shadow-[#D4AF37]/50 transition-all duration-300"
                            >
                                Enviar
                            </button>

                        </form>
                    </div>

                </div>


            </div>

        </section>
    );
};

export default Contact;