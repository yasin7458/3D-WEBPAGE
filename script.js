/* =========================================================
   GSAP PLUGINS
========================================================= */

gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    MotionPathPlugin,
    TextPlugin
);


/* =========================================================
   GLOBAL SETTINGS
========================================================= */

gsap.config({
    nullTargetWarn: false
});


/* =========================================================
   LOADER
========================================================= */

function initLoader() {

    const loader = document.querySelector(".loader");

    if (!loader) {
        startHomeAnimation();
        return;
    }

    const loaderTitle = document.querySelector(".loader-title");

    let loaderSplit = null;

    if (loaderTitle) {

        loaderSplit = SplitText.create(loaderTitle, {
            type: "chars"
        });

        gsap.set(loaderSplit.chars, {
            yPercent: 120,
            opacity: 0
        });

    }


    const loaderTimeline = gsap.timeline({
        onComplete: () => {

            startHomeAnimation();

        }
    });


    /* ---------------------------------------------------------
       Loader title entrance
    --------------------------------------------------------- */

    if (loaderSplit) {

        loaderTimeline.to(loaderSplit.chars, {

            yPercent: 0,
            opacity: 1,

            duration: 1,

            stagger: 0.035,

            ease: "power4.out"

        });

    }


    /* ---------------------------------------------------------
       Progress
    --------------------------------------------------------- */

    loaderTimeline.to(".loader-line-progress", {

        width: "100%",

        duration: 2.2,

        ease: "power3.inOut"

    }, "-=0.55");


    /* ---------------------------------------------------------
       Percentage
    --------------------------------------------------------- */

    loaderTimeline.to(".loader-percent", {

        textContent: "100",

        duration: 2.2,

        ease: "none",

        snap: {
            textContent: 1
        }

    }, "<");


    /* ---------------------------------------------------------
       Loader bottom information
    --------------------------------------------------------- */

    loaderTimeline.to(".loader-loading-text", {

        y: -10,

        opacity: 0.7,

        duration: 0.5,

        ease: "power2.out"

    }, "-=0.4");


    /* ---------------------------------------------------------
       Loader title exit
    --------------------------------------------------------- */

    if (loaderSplit) {

        loaderTimeline.to(loaderSplit.chars, {

            yPercent: -110,

            opacity: 0,

            duration: 0.75,

            stagger: 0.025,

            ease: "power4.in"

        }, "-=0.15");

    }


    /* ---------------------------------------------------------
       Loader disappears
    --------------------------------------------------------- */

    loaderTimeline.to(loader, {

        yPercent: -100,

        duration: 1.25,

        ease: "power4.inOut"

    }, "-=0.35");

}


/* =========================================================
   HOME / HERO ANIMATION
========================================================= */

function startHomeAnimation() {

    const hero = document.querySelector(".hero-section");

    if (!hero) {
        initScrollAnimations();
        return;
    }


    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power2.out"
        },

        onComplete: () => {

            initScrollAnimations();

            ScrollTrigger.refresh();

        }

    });


    /* ---------------------------------------------------------
       Hero intro
    --------------------------------------------------------- */

    heroTimeline.from(".hero-intro", {

        y: 35,

        opacity: 0,

        duration: 0.7

    });


    /* ---------------------------------------------------------
       Hero overline - SplitText
    --------------------------------------------------------- */

    const heroOverline =
        document.querySelector(".hero-overline");


    if (heroOverline) {

        const splitOverline = SplitText.create(
            heroOverline,
            {
                type: "chars"
            }
        );


        heroTimeline.from(splitOverline.chars, {

            y: 30,

            opacity: 0,

            stagger: 0.025,

            duration: 0.65,

            ease: "power3.out"

        }, "-=0.35");

    }


    /* ---------------------------------------------------------
       Hero title - SplitText chars
    --------------------------------------------------------- */

    const heroTitle =
        document.querySelector(".hero-title");


    if (heroTitle) {

        const splitTitle = SplitText.create(
            heroTitle,
            {
                type: "words,chars"
            }
        );


        heroTimeline.from(splitTitle.chars, {

            yPercent: 110,

            opacity: 0,

            stagger: 0.025,

            duration: 0.85,

            ease: "power4.out"

        }, "-=0.25");

    }


    /* ---------------------------------------------------------
       Hero description - SplitText lines
    --------------------------------------------------------- */

    const heroDescription =
        document.querySelector(".hero-description");


    if (heroDescription) {

        const splitDescription = SplitText.create(
            heroDescription,
            {
                type: "lines"
            }
        );


        heroTimeline.from(splitDescription.lines, {

            y: 25,

            opacity: 0,

            stagger: 0.08,

            duration: 0.7,

            ease: "power3.out"

        }, "-=0.35");

    }


    /* ---------------------------------------------------------
       Hero buttons
    --------------------------------------------------------- */

    heroTimeline.from(".hero-actions", {

        y: 30,

        opacity: 0,

        duration: 0.65

    }, "-=0.35");


    /* ---------------------------------------------------------
       Hero image reveal
    --------------------------------------------------------- */

    heroTimeline.from(".hero-image-frame", {

        clipPath: "inset(100% 0 0 0)",

        duration: 1.15,

        ease: "power4.inOut"

    }, "-=0.75");


    /* ---------------------------------------------------------
       Floating cards
    --------------------------------------------------------- */

    heroTimeline.from(".hero-floating-card", {

        scale: 0.75,

        opacity: 0,

        y: 25,

        stagger: 0.15,

        duration: 0.7,

        ease: "back.out(1.5)"

    }, "-=0.65");


    /* ---------------------------------------------------------
       Orbit
    --------------------------------------------------------- */

    heroTimeline.from(".hero-orbit", {

        scale: 0,

        opacity: 0,

        duration: 0.8,

        ease: "back.out(1.7)"

    }, "-=0.55");


    /* ---------------------------------------------------------
       Hero bottom
    --------------------------------------------------------- */

    heroTimeline.from(".hero-bottom", {

        y: 20,

        opacity: 0,

        duration: 0.6

    }, "-=0.35");


    /* ---------------------------------------------------------
       MotionPath
    --------------------------------------------------------- */

    const orbit = document.querySelector(".hero-orbit");

    if (orbit) {

        gsap.to(orbit, {

            motionPath: {

                path: [
                    {
                        x: 0,
                        y: 0
                    },

                    {
                        x: 12,
                        y: -12
                    },

                    {
                        x: -8,
                        y: 8
                    },

                    {
                        x: 0,
                        y: 0
                    }
                ]

            },

            duration: 7,

            repeat: -1,

            ease: "power1.inOut"

        });

    }

}


/* =========================================================
   REUSABLE SPLIT TEXT
========================================================= */

function splitTextReveal(
    selector,
    type = "words,chars"
) {

    const element =
        document.querySelector(selector);


    if (!element) {
        return;
    }


    const split = SplitText.create(
        element,
        {
            type: type
        }
    );


    gsap.from(split.chars || split.words, {

        yPercent: 100,

        opacity: 0,

        stagger: 0.025,

        duration: 0.8,

        ease: "power4.out",

        scrollTrigger: {

            trigger: element,

            start: "top 82%",

            end: "bottom 20%",

            toggleActions:
                "play reverse play reverse"

        }

    });

}


/* =========================================================
   SPLIT TEXT SECTION HEADINGS
========================================================= */

function initTextAnimations() {

    splitTextReveal(
        ".about-title",
        "words,chars"
    );


    splitTextReveal(
        ".skills-title",
        "words,chars"
    );


    splitTextReveal(
        ".services-title",
        "words,chars"
    );


    splitTextReveal(
        ".projects-title",
        "words,chars"
    );


    splitTextReveal(
        ".experience-title",
        "words,chars"
    );


    splitTextReveal(
        ".contact-title",
        "words,chars"
    );


    splitTextReveal(
        ".feedback-text",
        "lines,words,chars"
    );

}


/* =========================================================
   ABOUT
========================================================= */

function initAboutAnimation() {

    const section =
        document.querySelector(".about-section");


    if (!section) {
        return;
    }


    const content =
        section.querySelector(".about-copy");


    if (content) {

        const split =
            SplitText.create(content, {
                type: "lines"
            });


        gsap.from(split.lines, {

            y: 30,

            opacity: 0,

            stagger: 0.08,

            duration: 0.7,

            ease: "power3.out",

            scrollTrigger: {

                trigger: content,

                start: "top 82%",

                toggleActions:
                    "play reverse play reverse"

            }

        });

    }


    /* ---------------------------------------------------------
       Image reveal
    --------------------------------------------------------- */

    gsap.from(".about-image-wrap", {

        clipPath:
            "inset(100% 0 0 0)",

        duration: 1.2,

        ease: "power4.inOut",

        scrollTrigger: {

            trigger:
                ".about-image-wrap",

            start: "top 82%",

            toggleActions:
                "play reverse play reverse"

        }

    });


    /* ---------------------------------------------------------
       Stats
    --------------------------------------------------------- */

    gsap.from(".about-stat", {

        y: 40,

        opacity: 0,

        stagger: 0.12,

        duration: 0.7,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".about-stats",

            start: "top 85%",

            toggleActions:
                "play reverse play reverse"

        }

    });

}


/* =========================================================
   SKILL CARDS
========================================================= */

function initSkillsAnimation() {

    gsap.utils
        .toArray(".skill-card")
        .forEach((card, index) => {


            let xValue = 0;
            let yValue = 0;


            if (
                card.classList.contains(
                    "skill-from-left"
                )
            ) {

                xValue = -140;

            }


            if (
                card.classList.contains(
                    "skill-from-right"
                )
            ) {

                xValue = 140;

            }


            if (
                card.classList.contains(
                    "skill-from-top"
                )
            ) {

                yValue = -120;

            }


            if (
                card.classList.contains(
                    "skill-from-bottom"
                )
            ) {

                yValue = 120;

            }


            if (
                xValue === 0 &&
                yValue === 0
            ) {

                xValue =
                    index % 2 === 0
                        ? -100
                        : 100;

            }


            gsap.from(card, {

                x: xValue,

                y: yValue,

                opacity: 0,

                rotation:
                    index % 2 === 0
                        ? -3
                        : 3,

                duration: 0.9,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: card,

                    start: "top 87%",

                    toggleActions:
                        "play reverse play reverse"

                }

            });

        });

}


/* =========================================================
   SERVICES
========================================================= */

function initServicesAnimation() {

    gsap.utils
        .toArray(".service-item")
        .forEach((item, index) => {


            const direction =
                index % 2 === 0
                    ? -140
                    : 140;


            gsap.from(item, {

                x: direction,

                opacity: 0,

                duration: 0.9,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: item,

                    start: "top 86%",

                    toggleActions:
                        "play reverse play reverse"

                }

            });


            const heading =
                item.querySelector("h3");


            if (heading) {

                const split =
                    SplitText.create(
                        heading,
                        {
                            type: "chars"
                        }
                    );


                gsap.from(split.chars, {

                    yPercent: 100,

                    opacity: 0,

                    stagger: 0.025,

                    duration: 0.7,

                    ease: "power4.out",

                    scrollTrigger: {

                        trigger: item,

                        start: "top 82%",

                        toggleActions:
                            "play reverse play reverse"

                    }

                });

            }

        });

}


/* =========================================================
   PROJECTS
========================================================= */

function initProjectsAnimation() {

    gsap.utils
        .toArray(".project")
        .forEach((project, index) => {


            const direction =
                index % 2 === 0
                    ? -160
                    : 160;


            /* -------------------------------------------------
               Project wrapper
            ------------------------------------------------- */

            gsap.from(project, {

                x: direction,

                opacity: 0,

                duration: 1,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: project,

                    start: "top 83%",

                    toggleActions:
                        "play reverse play reverse"

                }

            });


            /* -------------------------------------------------
               Project image reveal
            ------------------------------------------------- */

            const image =
                project.querySelector(
                    ".project-image"
                );


            if (image) {

                gsap.from(image, {

                    clipPath:
                        index % 2 === 0
                            ? "inset(0 100% 0 0)"
                            : "inset(0 0 0 100%)",

                    duration: 1.15,

                    ease: "power4.inOut",

                    scrollTrigger: {

                        trigger: image,

                        start: "top 84%",

                        toggleActions:
                            "play reverse play reverse"

                    }

                });

            }


            /* -------------------------------------------------
               Project title
            ------------------------------------------------- */

            const title =
                project.querySelector(
                    ".project-info h3"
                );


            if (title) {

                const split =
                    SplitText.create(
                        title,
                        {
                            type: "words,chars"
                        }
                    );


                gsap.from(split.chars, {

                    yPercent: 100,

                    opacity: 0,

                    stagger: 0.03,

                    duration: 0.75,

                    ease: "power4.out",

                    scrollTrigger: {

                        trigger:
                            project.querySelector(
                                ".project-info"
                            ),

                        start: "top 88%",

                        toggleActions:
                            "play reverse play reverse"

                    }

                });

            }

        });

}


/* =========================================================
   EXPERIENCE
========================================================= */

function initExperienceAnimation() {

    gsap.utils
        .toArray(".experience-item")
        .forEach((item, index) => {


            const direction =
                index % 2 === 0
                    ? -120
                    : 120;


            gsap.from(item, {

                x: direction,

                opacity: 0,

                duration: 0.9,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: item,

                    start: "top 84%",

                    toggleActions:
                        "play reverse play reverse"

                }

            });


            const title =
                item.querySelector("h3");


            if (title) {

                const split =
                    SplitText.create(
                        title,
                        {
                            type: "words,chars"
                        }
                    );


                gsap.from(split.chars, {

                    yPercent: 100,

                    opacity: 0,

                    stagger: 0.025,

                    duration: 0.75,

                    ease: "power4.out",

                    scrollTrigger: {

                        trigger: title,

                        start: "top 88%",

                        toggleActions:
                            "play reverse play reverse"

                    }

                });

            }

        });

}


/* =========================================================
   FEEDBACK
========================================================= */

function initFeedbackAnimation() {

    const feedback =
        document.querySelector(
            ".feedback-text"
        );


    if (!feedback) {
        return;
    }


    const split =
        SplitText.create(
            feedback,
            {
                type: "lines,words,chars"
            }
        );


    gsap.from(split.chars, {

        yPercent: 100,

        opacity: 0,

        stagger: 0.02,

        duration: 0.8,

        ease: "power4.out",

        scrollTrigger: {

            trigger: feedback,

            start: "top 82%",

            toggleActions:
                "play reverse play reverse"

        }

    });


    gsap.from(".feedback-bottom", {

        y: 25,

        opacity: 0,

        duration: 0.7,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".feedback-bottom",

            start: "top 88%",

            toggleActions:
                "play reverse play reverse"

        }

    });

}


/* =========================================================
   CONTACT
========================================================= */

function initContactAnimation() {

    const form =
        document.querySelector(
            ".contact-form"
        );


    if (form) {

        gsap.from(form, {

            x: 120,

            opacity: 0,

            duration: 1,

            ease: "power3.out",

            scrollTrigger: {

                trigger: form,

                start: "top 82%",

                toggleActions:
                    "play reverse play reverse"

            }

        });

    }


    gsap.from(".contact-description", {

        y: 30,

        opacity: 0,

        duration: 0.7,

        ease: "power3.out",

        scrollTrigger: {

            trigger:
                ".contact-description",

            start: "top 85%",

            toggleActions:
                "play reverse play reverse"

        }

    });


    gsap.from(".contact-email", {

        y: 25,

        opacity: 0,

        duration: 0.7,

        ease: "power3.out",

        scrollTrigger: {

            trigger:
                ".contact-email",

            start: "top 88%",

            toggleActions:
                "play reverse play reverse"

        }

    });


    /* ---------------------------------------------------------
       Form fields
    --------------------------------------------------------- */

    gsap.from(".form-field", {

        y: 25,

        opacity: 0,

        stagger: 0.1,

        duration: 0.65,

        ease: "power3.out",

        scrollTrigger: {

            trigger: form,

            start: "top 78%",

            toggleActions:
                "play reverse play reverse"

        }

    });


    gsap.from(".contact-submit", {

        y: 25,

        opacity: 0,

        duration: 0.65,

        ease: "power3.out",

        scrollTrigger: {

            trigger: form,

            start: "top 75%",

            toggleActions:
                "play reverse play reverse"

        }

    });

}


/* =========================================================
   FOOTER
========================================================= */

function initFooterAnimation() {

    gsap.from(".footer-brand", {

        x: -80,

        opacity: 0,

        duration: 0.8,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".footer",

            start: "top 88%",

            toggleActions:
                "play reverse play reverse"

        }

    });


    gsap.from(
        ".footer-links, .footer-socials",
        {

            x: 80,

            opacity: 0,

            stagger: 0.15,

            duration: 0.8,

            ease: "power3.out",

            scrollTrigger: {

                trigger: ".footer",

                start: "top 88%",

                toggleActions:
                    "play reverse play reverse"

            }

        }
    );


    gsap.from(".footer-bottom", {

        y: 20,

        opacity: 0,

        duration: 0.6,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".footer-bottom",

            start: "top 92%",

            toggleActions:
                "play reverse play reverse"

        }

    });

}


/* =========================================================
   ALL SCROLL ANIMATIONS
========================================================= */

function initScrollAnimations() {

    initTextAnimations();

    initAboutAnimation();

    initSkillsAnimation();

    initServicesAnimation();

    initProjectsAnimation();

    initExperienceAnimation();

    initFeedbackAnimation();

    initContactAnimation();

    initFooterAnimation();

    ScrollTrigger.refresh();

}


/* =========================================================
   INITIALIZE
========================================================= */

window.addEventListener(
    "load",
    () => {

        initLoader();

    }
);


/* =========================================================
   RESIZE
========================================================= */

let resizeTimer;

window.addEventListener(
    "resize",
    () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            ScrollTrigger.refresh();

        }, 250);

    }
);