'use client';
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Container } from "@tsparticles/engine";

const ParticlesBackground = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = async (container?: Container) => {
        console.log("Particles container loaded", container);
    };

    if (!init) {
        return null;
    }

    return (
        <Particles
            id="tsparticles"
            particlesLoaded={particlesLoaded}
            options={{
                // Настройки фона
                background: {
                    color: {
                        value: "#0d1117", // Темный фон как на GitHub
                    },
                },
                // Настройки частиц
                particles: {
                    color: {
                        value: "#ffffff", // Белые частицы
                    },
                    links: {
                        color: "#ffffff",
                        distance: 150,
                        enable: true,
                        opacity: 0.2,
                        width: 1,
                    },
                    move: {
                        enable: true,
                        speed: 1, // Медленное движение
                    },
                    number: {
                        value: 80, // Меньше частиц для лучшей производительности
                    },
                    opacity: {
                        value: 0.3, // Полупрозрачные частицы
                    },
                    shape: {
                        type: "circle",
                    },
                    size: {
                        value: { min: 1, max: 3 },
                    },
                },
                // Настройки интерактивности
                interactivity: {
                    events: {
                        onHover: {
                            enable: true,
                            mode: "grab",
                        },
                    },
                    modes: {
                        grab: {
                            distance: 140,
                            links: {
                                opacity: 0.5,
                            },
                        },
                    },
                },
                detectRetina: true,
            }}
            className="absolute top-0 left-0 w-full h-full -z-10"
        />
    );
};

export default ParticlesBackground; 