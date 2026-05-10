import { ExternalLink, Sparkles } from "lucide-react";
import type { Key, ReactNode } from "react";


const portfolioItems = [
    {
        title: 'Campanha Social Media - Tech Startup',
        category: 'Social Media',
        description: 'Gestão completa de redes sociais que aumentou o engajamento em 300% em 3 meses.',
        image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZ3xlbnwxfHx8fDE3NzQzOTExNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        results: '+300% Engajamento',
    },
    {
        title: 'Identidade Visual - Restaurante Premium',
        category: 'Design Gráfico',
        description: 'Criação de identidade visual completa que posicionou a marca como referência no segmento.',
        image: 'https://images.unsplash.com/photo-1664520132859-727fc515fc8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxncmFwaGljJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzc0MzkxMTYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        results: 'Marca Premium',
    },
    {
        title: 'E-commerce de Moda',
        category: 'Desenvolvimento Web',
        description: 'Site responsivo com integração completa que dobrou as vendas online.',
        image: 'https://images.unsplash.com/photo-1489438497675-d1a8d6e0632e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3ZWJzaXRlJTIwZGV2ZWxvcG1lbnQlMjBjb2Rpbmd8ZW58MXx8fHwxNzc0MzkxMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        results: '+200% Vendas',
    },
    {
        title: 'Campanha de Vídeo Marketing',
        category: 'Produção de Vídeo',
        description: 'Série de vídeos institucionais que geraram mais de 1 milhão de visualizações.',
        image: 'https://images.unsplash.com/photo-1607112812619-182cb1c7bb61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx2aWRlbyUyMGVkaXRpbmclMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc3NDM5MTE2NHww&ixlib=rb-4.1.0&q=80&w=1080',
        results: '+1M Views',
    },
    {
        title: 'Estratégia de Conteúdo - Consultoria',
        category: 'Gestão de Conteúdo',
        description: 'Planejamento e criação de conteúdo que posicionou a marca como autoridade.',
        image: 'https://images.unsplash.com/photo-1762330467151-7f009206db90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb250ZW50JTIwY3JlYXRpb24lMjBkaWdpdGFsfGVufDF8fHx8MTc3NDM5MTE2NXww&ixlib=rb-4.1.0&q=80&w=1080',
        results: 'Autoridade no Nicho',
    },
    {
        title: 'Consultoria Digital - Coach',
        category: 'Consultoria',
        description: 'Transformação digital completa que triplicou a geração de leads qualificados.',
        image: 'https://images.unsplash.com/photo-1765438864227-288900d09d26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjBzdHJhdGVneXxlbnwxfHx8fDE3NzQzOTExNjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        results: '+300% Leads',
    },
];

const Portifolio = () => {

    return (
        <section id="portifolio" className="py-24 px-6 bg-black relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(212,175,55,0.1),transparent_50%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 rounded-full mb-6">
                            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                            <span className="text-[#D4AF37] text-sm uppercase tracking-wider">Nosso Trabalho</span>
                        </div>
                        <h2 className="text-5xl lg:text-5xl font-bold text-white mb-4">Projetos que transformam</h2>
                        <p className="text-xl text-zinc-400 max-w-3xl mx-auto">Resultados reais de clientes que confiaram na nossa expertise para crescer no digital.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {portfolioItems.map((item: {
                            description: ReactNode;
                            results: ReactNode;
                            category: ReactNode; image: any; title: any;
                        }, index: number) => (
                            <div
                                key={index}
                                className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-[#D4AF37] transition-all duration-300"
                            >
                                <div className="relative h-72 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/70 to-transparent" />

                                    <div className="absolute top-4 right-4 bg-[#D4AF37] text-black text-xs px-3 py-1 rounded-full uppercase tracking-wide">
                                        {item.category}
                                    </div>

                                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-[#D4AF37] text-sm px-3 py-1 rounded-full border border-[#D4AF37]/30">
                                        {item.results}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl mb-3 text-white group-hover:text-[#D4AF37] transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                                        {item.description}
                                    </p>

                                    <button className="flex items-center gap-2 text-[#D4AF37] hover:text-[#E6C255] transition-colors group/btn">
                                        <span className="text-sm">Ver projeto</span>
                                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <div className="inline-flex flex-col items-center gap-4">
                            <p>Pronto para ter resultados como estes?</p>
                            <button
                                onClick={() => window.open('https://wa.me/5511980581959', '_blank')}
                                className="bg-[#D4AF37] hover:bg-[#C9A22E] text-black px-8 py-4 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/50 hover:scale-105"
                            >
                                Iniciar Meu Projeto
                            </button>

                        </div>

                    </div>

            </div>
        </section>
    );
};

export default Portifolio;