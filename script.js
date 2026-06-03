// 1. Lenis Smooth Scroll Engine Lifecycle Setup
const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// 2. GSAP Presentation Orchestration
gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();
    tl.from(".dynamic-text", { opacity: 0, x: -30, duration: 0.8, ease: "power3.out" })
      .from("#hero-burger", { opacity: 0, scale: 0.85, rotation: -20, duration: 1, ease: "power2.out" }, "-=0.5");
});

// Scroll parallax rotation trigger for hero graphic
gsap.to("#hero-burger", {
    scrollTrigger: { 
        trigger: "#hero", 
        start: "top top", 
        end: "bottom top", 
        scrub: true 
    },
    y: 100, 
    rotation: 90, 
    scale: 0.9, 
    opacity: 0.4
});

// Grid staggered entrances
gsap.from(".feature-card", {
    scrollTrigger: { 
        trigger: "#features", 
        start: "top 80%" 
    },
    opacity: 0, 
    y: 30, 
    stagger: 0.1, 
    duration: 0.6, 
    ease: "power2.out"
});

// 3. Information Navigation Tab Switch Mechanics
function switchTab(tabId) {
    // Hide all tab components completely
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
    
    // Unhide current user chosen section
    document.getElementById(tabId).classList.remove('hidden');

    // Clean active styling states away from standard selectors
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-amber-500', 'text-stone-950');
        btn.classList.add('text-stone-400', 'hover:text-stone-100');
    });
    
    // Attach highlight styles back to correct control link
    const activeBtn = document.getElementById(`btn-${tabId}`);
    activeBtn.classList.remove('text-stone-400', 'hover:text-stone-100');
    activeBtn.classList.add('bg-amber-500', 'text-stone-950');
    
    // Request animation engine calculations adjustment due to DOM updates
    ScrollTrigger.refresh();
}