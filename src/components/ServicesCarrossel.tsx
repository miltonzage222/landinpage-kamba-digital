import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import Slider from "react-slick";

const services = [
    {
        title: 'Social Media',
        description: 'Gestão completa das suas redes sociais com estratégias que aumentam engajamento e atraem clientes qualificados.',
        image: 'https://images.unsplash.com/photo-1683721003111-070bcc053d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZ3xlbnwxfHx8fDE3NzQzOTExNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        title: 'Design Gráfico',
        description: 'Criação de identidade visual impactante que posiciona sua marca com profissionalismo e destaca você da concorrência.',
        image: 'https://images.unsplash.com/photo-1622784043149-82f7c74f8678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxncmFwaGljJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzc0MzkxMTYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        title: 'Criação de Sites',
        description: 'Desenvolvimento de sites modernos e responsivos que convertem visitantes em clientes e fortalecem sua presença online.',
        image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGV2ZWxvcG1lbnQlMjBjb2Rpbmd8ZW58MXx8fHwxNzc0MzkxMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        title: 'Gestão de Conteúdo',
        description: 'Criação estratégica de conteúdo relevante que educa, engaja e transforma seu público em clientes fiéis.',
        image: 'https://images.unsplash.com/photo-1656907959288-f5aa29da7020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwY3JlYXRpb24lMjBkaWdpdGFsfGVufDF8fHx8MTc3NDM5MTE2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        title: 'Edição de Vídeos',
        description: 'Produção e edição profissional de vídeos que capturam atenção, contam histórias e geram resultados reais.',
        image: 'https://images.unsplash.com/photo-1598981095190-331171b91de0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc3NDM5MTE2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        title: 'Consultoria de Perfil',
        description: 'Análise completa e otimização do seu perfil digital com estratégias personalizadas para maximizar resultados.',
        image: 'https://images.unsplash.com/photo-1769798643630-194a0fcfa367?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjBzdHJhdGVneXxlbnwxfHx8fDE3NzQzOTExNjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },

];

export const ServicesCarrossel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsPerSlide = 3;

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % (services.length - itemsPerSlide + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + (services.length - itemsPerSlide + 1)) % (services.length - itemsPerSlide + 1));
    };

    const handleWhatsAppClick = () => {
        window.open('https://wa.me/5511980581959', '_blank');
    }

    const visibleServices = services.slice(currentIndex, currentIndex + itemsPerSlide);

    return (
        <section id="servicos" className="py-24 px-6 bg-gradient-to-b from-black to-zinc-900 relative overflow-hidden">
            <div className="absolute inset-8 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.1),transparent_50%)]" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-5xl mb-4 text-[#D4AF37]">Nossos Serviços</h2>
                    <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
                        Soluções completas para transformar seu negócio no digital. Estratégias personalizadas que geram resultados reais.
                    </p>
                </div>

                <div className="relative px-12">
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#D4AF37] hover:bg-[#C9A22E] rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/50"
                        aria-label="Previous"
                    >
                        <ChevronLeft className="w-6 h-6 text-black" />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300">
                        {visibleServices.map((service, index) => (
                            <div key={currentIndex + index} className="px-4">
                                <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-[#D4AF37] transition-all duration-300 group">
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                                    </div>

                                    <div className="p-8">
                                        <h3 className="text-2xl mb-4 text-[#D4AF37] group-hover:text-[#E6C255] transition-colors">
                                            {service.title}
                                        </h3>
                                        <p className="text-zinc-400 leading-relaxed mb-6">
                                            {service.description}
                                        </p>
                                        <button
                                            onClick={handleWhatsAppClick}
                                            className="w-full bg-[#D4AF37] hover:bg-[#C9A22E] text-black px-6 py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                                        >
                                            <MessageCircle className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
                                            Fale Conosco
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#D4AF37] hover:bg-[#C9A22E] rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/50"
                        aria-label="Next"
                    >
                        <ChevronRight className="w-6 h-6 text-black" />
                    </button>
                </div>

                <div className="flex justify-center gap-2 mt-8">
                    {Array.from({ length: services.length - itemsPerSlide + 1 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-[#D4AF37] w-6' : 'bg-zinc-600'}`}
                        />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button
                        onClick={handleWhatsAppClick}
                        className="inline-flex items-center gap-3 bg-[#D4AF37] hover:bg-[#C9A22E] text-black px-8 py-4 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/50 hover:scale-105"
                    >
                        <MessageCircle className="w-6 h-6" />
                        Entre em Contato Agora
                    </button>
                </div>
            </div>
        </section>
    );
};
export default ServicesCarrossel
