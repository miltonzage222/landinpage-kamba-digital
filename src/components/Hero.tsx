import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";

const Hero = () => {
    const scrollToServices = () => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    };

    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const [particles, setParticles] = useState<{ id: number; angle: number; radius: number; speed: number; size: number }[]>([]);
    const animRef = useRef<number>(0);
    const anglesRef = useRef<number[]>([]);

    useEffect(() => {
        const count = 10;
        const initial = Array.from({ length: count }, (_, i) => ({
            id: i,
            angle: (i / count) * 360,
            radius: 130 + (i % 3) * 28,
            speed: 0.4 + (i % 4) * 0.15,
            size: 2 + (i % 3),
        }));

        setParticles(initial);
        anglesRef.current = initial.map(p => p.angle);

        const animate = () => {
            anglesRef.current = anglesRef.current.map((a, i) => (a + initial[i].speed) % 360);
            setParticles(prev =>
                prev.map((p, i) => ({ ...p, angle: anglesRef.current[i] }))
            );
            animRef.current = requestAnimationFrame(animate);
        };

        animRef.current = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animRef.current);
    }, []);


    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        setTilt({ x: dy * -18, y: dx * 18 });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
    };

    return (
        <section
            id="hero"
            className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-black via-[#0B0B0B] to-[#121212] pt-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(196,122,44,0.08),transparent_50%)]"></div>

            <div className="max-w-screen-2xl mx-auto px-6 sm:px-10 lg:px-12 py-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <h1 className="text-5xl lg:text-6xl text-white leading-tight">
                            Transformamos o seu perfil em uma{' '}
                            <span className="bg-linear-to-r from-[#D4AF37] to-[#C47A2C] bg-clip-text text-transparent">
                                máquina de atrair clientes
                            </span>
                        </h1>

                        <p className="text-xl text-white/70 leading-relaxed">
                            Estratégias, conteúdo e posicionamento para fazer o seu negócio crescer no digital com consistência.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://wa.me/5511980581959"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-gradient-to-br from-[#D4AF37] to-[#C47A2C] text-black px-8 py-4 rounded-lg hover:shadow-xl hover:shadow-[#D4AF37]/50 transition-all duration-300 text-center">
                                Entrar em Contato
                            </a>

                            <button
                                onClick={scrollToServices}
                                className="inline-block border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-lg hover:bg-[#D4AF37] hover:text-black transition-all duration-300 text-center"
                            >
                                Ver serviços
                            </button>
                        </div>
                    </div>

                    {/* Interactive Logo */}
                    <div className="flex items-center justify-center">
                        <div
                            ref={cardRef}
                            onMouseMove={handleMouseMove}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={handleMouseLeave}
                            className="relative w-80 h-80 cursor-pointer select-none"
                            style={{ perspective: '900px' }}
                        >
                            {/* Outer glow pulse rings */}
                            <div className={`absolute inset-0 rounded-full border border-[#D4AF37]/15 transition-all duration-700 ${isHovered ? 'scale-110 border-[#D4AF37]/35' : 'scale-100'}`} style={{ animation: 'ping 3s cubic-bezier(0,0,0.2,1) infinite', animationDelay: '0s' }} />

                            <div className={`absolute inset-0 rounded-full border border-[#C47A2C]/10 transition-all duration-700 ${isHovered ? 'scale-125' : 'scale-115'}`}
                                style={{ animation: 'ping 3s cubic-bezier(0,0,0.2,1) infinite', animationDelay: '1s' }} />


                            {/* Orbiting particles */}
                            <div className="absolute inset-0 pointer-events-none">
                                {particles.map(p => {
                                    const rad = (p.angle * Math.PI) / 180;
                                    const x = 50 + (p.radius / 160) * 50 * Math.cos(rad);
                                    const y = 50 + (p.radius / 160) * 50 * Math.sin(rad);
                                    const opacity = isHovered ? 0.9 : 0.5;
                                    const color = p.id % 2 === 0 ? '#D4AF37' : '#C47A2C';
                                    return (
                                        <div
                                            key={p.id}
                                            className="absolute rounded-full transition-opacity duration-500"
                                            style={{
                                                width: p.size,
                                                height: p.size,
                                                left: `${x}%`,
                                                top: `${y}%`,
                                                transform: 'translate(-50%, -50%)',
                                                background: color,
                                                opacity,
                                                boxShadow: `0 0 ${p.size * 3}px ${color}`,
                                            }}
                                        />
                                    );
                                })}

                            </div>

                            {/* 3D tilt card */}
                            <div
                                className="absolute inset-8 rounded-3xl flex items-center justify-center transition-transform duration-150 ease-out"
                                style={{
                                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                                    background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.12), rgba(0,0,0,0.6))',
                                    border: `1px solid rgba(212,175,55,${isHovered ? 0.6 : 0.25})`,
                                    boxShadow: isHovered
                                        ? '0 0 60px rgba(212,175,55,0.35), 0 0 120px rgba(212,175,55,0.15), inset 0 0 40px rgba(212,175,55,0.08)'
                                        : '0 0 30px rgba(212,175,55,0.15), inset 0 0 20px rgba(212,175,55,0.04)',
                                    backdropFilter: 'blur(12px)',
                                }}
                            >

                                {/* Inner glow spot that follows tilt */}
                                <div
                                    className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
                                    style={{
                                        opacity: isHovered ? 1 : 0,
                                        background: `radial-gradient(circle at ${50 + tilt.y * 1.5}% ${50 + tilt.x * 1.5}%, rgba(212,175,55,0.2), transparent 70%)`,
                                    }}
                                />

                                <img
                                    src={logo}
                                    alt="Kamba Digital"
                                    className="w-44 h-auto relative z-10 transition-all duration-300"
                                    style={{
                                        filter: isHovered
                                            ? 'drop-shadow(0 0 24px rgba(212,175,55,0.9)) drop-shadow(0 0 48px rgba(212,175,55,0.4))'
                                            : 'drop-shadow(0 0 12px rgba(212,175,55,0.5))',
                                        transform: `translateZ(${isHovered ? 20 : 0}px) scale(${isHovered ? 1.06 : 1})`,
                                        transition: 'filter 0.4s ease, transform 0.3s ease',
                                    }}
                                />

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};
export default Hero;

