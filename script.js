gsap.set(".hero-text", {
    opacity: 0,
    y: 40
});

gsap.set(".hero-visual", {
    opacity: 0,
    scale: 0.8,
    y: 40
});

gsap.set(".navbar", {
    opacity: 0,
    y: -30
});

const heroTl = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }

});

heroTl
    .to(".navbar", {
        opacity: 1,
        y: 0,
        duration: 0.8
    })

    .to(".hero-text", {
        opacity: 1,
        y: 0,
        duration: 1
    }, "-=0.4")

    .to(".hero-visual", {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2
    }, "-=0.8");

gsap.to(".orbit-ring-1", {
    rotation: "+=360",
    duration: 14,
    repeat: -1,
    ease: "none"
});

gsap.to(".orbit-ring-2", {
    rotation: "-=360",
    duration: 18,
    repeat: -1,
    ease: "none"
});

gsap.to(".orbit-ring-3", {
    rotation: "+=360",
    duration: 22,
    repeat: -1,
    ease: "none"
});

gsap.to(".orbit-ring-4", {
    rotation: "-=360",
    duration: 16,
    repeat: -1,
    ease: "none"
});

gsap.to(".orbit-ring-5", {
    rotation: "+=360",
    duration: 25,
    repeat: -1,
    ease: "none"
});

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".showcase",
        start: "top top",
        end: "+=1500",
        pin: true,
        scrub: 1
    }
});

tl.to(".image-box", {
    opacity: 1,
    x: 800,
    rotateZ: 360,
    scale: 1,
    duration: 1,
    ease: "none"
}, 0);

tl.to(".text-box", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "none"
}, 0.1);

gsap.to(".horizontal .scroll-1", {
    x: -1200,
    scrollTrigger: {
        trigger: ".horizontal",
        scroller: "body",
        start: "top top",
        end: "top -200%",
        scrub: 1,
        pin: true
    }
});