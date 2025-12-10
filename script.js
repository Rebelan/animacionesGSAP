window.addEventListener("load", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Detectar dispositivo móvil y preferencia de movimiento
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // HERO TIMELINE
    const heroTl = gsap.timeline();
    
    if (!prefersReducedMotion) {
        heroTl
            .from(".title", { y: 30, opacity: 0, duration: 0.8 })
            .from(".subtitle", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
            .from(".cta", { scale: 0.9, opacity: 0, duration: 0.6 })
            .from(".mockup", { y: 40, opacity: 0, duration: 0.9 });
    } else {
        // En caso de preferencia de movimiento reducido, solo mostrar sin animación
        gsap.set([".title", ".subtitle", ".cta", ".mockup"], { opacity: 1, y: 0 });
    }

    // CARDS CON SCROLL - Optimizado para móvil
    gsap.utils.toArray(".card").forEach((card, i) => {
        const animationDistance = isMobile ? 60 : 120;
        const duration = isMobile ? 0.7 : 0.9;
        
        gsap.from(card, {
            x: i % 2 === 0 ? -animationDistance : animationDistance,
            opacity: 0,
            duration: duration,
            scrollTrigger: {
                trigger: card,
                start: "top 80%",
            }
        });
    });

    // FOOTER
    gsap.to(".footer", {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
            trigger: ".footer",
            start: "top 90%"
        }
    });

    // CTA INFINITO - Reducir en móvil para mejor rendimiento
    if (!isMobile && !prefersReducedMotion) {
        gsap.to("#cta", {
            scale: 1.06,
            repeat: -1,
            yoyo: true,
            duration: 1.2
        });

        gsap.to("#cta-2", {
            scale: 1.04,
            repeat: -1,
            yoyo: true,
            duration: 1.3
        });
    }

    // AÑO AUTOMÁTICO
    document.getElementById("year").textContent = new Date().getFullYear();
});

// Reinicializar ScrollTrigger cuando se redimensiona la ventana
window.addEventListener("resize", () => {
    ScrollTrigger.refresh();
});
