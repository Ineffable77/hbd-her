// ===== PARTICLES BACKGROUND =====
(function initParticles() {
    const canvas = document.getElementById('particles-bg');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.8 + 0.4,
            alpha: Math.random() * 0.5 + 0.1,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
        };
    }

    for (let i = 0; i < 120; i++) particles.push(createParticle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,200,220,${p.alpha})`;
            ctx.fill();
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
})();


// ===== MUSIC PROMPT =====
window.addEventListener('load', () => {
    Swal.fire({
        title: 'Play background music? 🎵',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#ff69b4',
        cancelButtonColor: '#555',
        confirmButtonText: 'Yess!',
        cancelButtonText: 'No thanks',
        background: '#1a1a2e',
        color: '#fff',
    }).then((result) => {
        if (result.isConfirmed) {
            document.querySelector('.song').play();
        }
        animationTimeline();
    });
});


// ===== ANIMATION TIMELINE =====
const animationTimeline = () => {

    // Split chars for typed-out effects
    const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
    const hbd = document.getElementsByClassName("wish-hbd")[0];

    textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML
        .split("").join("</span><span>")}</span>`;

    hbd.innerHTML = `<span>${hbd.innerHTML
        .split("").join("</span><span>")}</span>`;

    const ideaTextTrans = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
    };

    const ideaTextTransLeave = {
        opacity: 0,
        y: 20,
        rotationY: 5,
        skewX: "-15deg"
    };

    const tl = new TimelineMax();

    // === Container reveal ===
    tl.to(".container", 0.6, { visibility: "visible" })

    // === Section 1: Greeting ===
    .from(".one", 0.7, { opacity: 0, y: 10 })
    .from(".two", 0.4, { opacity: 0, y: 10 })
    .from(".wave-emoji", 0.5, {
        rotation: -30,
        opacity: 0,
        transformOrigin: "bottom center"
    }, "-=0.2")
    .to(".wave-emoji", 0.8, {
        rotation: 20,
        yoyo: true,
        repeat: 3,
        ease: Power1.easeInOut
    }, "+=0.5")
    .to(".one", 0.7, { opacity: 0, y: 10 }, "+=2")
    .to(".two", 0.7, { opacity: 0, y: 10 }, "-=0.5")

    // === Section 2: "It's your birthday!" ===
    .from(".three", 0.7, { opacity: 0, y: 10 })
    .to(".three", 0.7, { opacity: 0, y: 10 }, "+=3")

    // === Section 3: Chat bubble ===
    .from(".four", 0.7, { scale: 0.2, opacity: 0 })
    .from(".fake-btn", 0.3, { scale: 0.2, opacity: 0 })
    .staggerTo(".hbd-chatbox span", 1.5, { visibility: "visible" }, 0.04)
    .to(".fake-btn", 0.1, { backgroundColor: "rgb(127,206,248)" }, "+=3.5")
    .to(".four", 0.5, { scale: 0.2, opacity: 0, y: -150 }, "+=1")

    // === Section 4: Transition phrases ===
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, {
        scale: 1.2, x: 10,
        backgroundColor: "rgb(21,161,237)", color: "#fff"
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-5", 0.7, {
        rotationX: 15, rotationZ: -10,
        skewY: "-5deg", y: 50, z: 10, opacity: 0
    }, "+=1.5")
    .to(".idea-5 span", 0.7, { rotation: 90, x: 8 }, "+=1.4")
    .to(".idea-5", 0.7, { scale: 0.2, opacity: 0 }, "+=2")
    .staggerFrom(".idea-6 span", 0.8, {
        scale: 3, opacity: 0, rotation: 15, ease: Expo.easeOut
    }, 0.2)
    .staggerTo(".idea-6 span", 0.8, {
        scale: 3, opacity: 0, rotation: -15, ease: Expo.easeOut
    }, 0.2, "+=1.5")

    // === Section 5: Balloons + Profile ===
    .staggerFromTo(".baloons img", 2.5,
        { opacity: 0.9, y: 1400 },
        { opacity: 1, y: -1000 },
        0.2
    )
    .from(".profile-picture", 0.5, {
        scale: 3.5, opacity: 0, x: 25, y: -25, rotationZ: -45
    }, "-=2")
    .from(".hat", 0.5, {
        x: -100, y: 350, rotation: -180, opacity: 0
    })
    .staggerFrom(".wish-hbd span", 0.7, {
        opacity: 0, y: -50, rotation: 150,
        skewX: "30deg", ease: Elastic.easeOut.config(1, 0.5)
    }, 0.1)
    .staggerFromTo(".wish-hbd span", 0.7,
        { scale: 1.4, rotationY: 150 },
        { scale: 1, rotationY: 0, color: "#ff69b4", ease: Expo.easeOut },
        0.1, "party"
    )
    .from(".wish h5", 0.5, { opacity: 0, y: 10, skewX: "-15deg" }, "party")
    .staggerTo(".eight svg", 1.5, {
        visibility: "visible", opacity: 0,
        scale: 80, repeat: 3, repeatDelay: 1.4
    }, 0.3)
    .to(".six", 0.5, { opacity: 0, y: 30, zIndex: "-1" })

    // ===== NEW: Section 6 - Memory Lane (Photo Gallery) =====
    .from(".ten", 0.6, { opacity: 0 })
    .from(".memory-intro", 0.8, { opacity: 0, y: 20 }, "-=0.2")

    // Photos appear one by one with zoom-out effect (scale 1.6 → 1, smooth)
    .to(".photo-card-1", 0.7, {
        opacity: 1,
        scale: 1,
        rotation: -3,
        ease: Power2.easeOut
    }, "+=0.4")
    .to(".photo-card-2", 0.7, {
        opacity: 1,
        scale: 1,
        rotation: 2,
        ease: Power2.easeOut
    }, "+=0.5")
    .to(".photo-card-3", 0.7, {
        opacity: 1,
        scale: 1,
        rotation: -1.5,
        ease: Power2.easeOut
    }, "+=0.5")
    .to(".photo-card-4", 0.7, {
        opacity: 1,
        scale: 1,
        rotation: 3,
        ease: Power2.easeOut
    }, "+=0.5")
    .to(".photo-card-5", 0.7, {
        opacity: 1,
        scale: 1,
        rotation: -2,
        ease: Power2.easeOut
    }, "+=0.5")

    // Slight collective "breathe" after all photos shown
    .to(".photo-gallery", 0.4, { scale: 1.03, ease: Power1.easeInOut }, "+=1")
    .to(".photo-gallery", 0.4, { scale: 1, ease: Power1.easeInOut })

    .to(".ten", 0.6, { opacity: 0, y: 30 }, "+=2.5")

    // ===== Section 7 - Closing =====
    .staggerFrom(".nine p", 1, ideaTextTrans, 1.2)
    .from(".closing-quote", 0.8, { opacity: 0, y: 15 }, "-=0.5")
    .to(".closing-quote", 0, { opacity: 1 })
    .to(".last-smile", 0.5, { rotation: 90 }, "+=1");


    // ===== Restart button =====
    const replyBtn = document.getElementById("replay");
    replyBtn.addEventListener("click", () => {
        // Reset photo cards before replay
        gsap.set(".photo-card-1", { opacity: 0, scale: 1.6, rotation: -3 });
        gsap.set(".photo-card-2", { opacity: 0, scale: 1.6, rotation: 2 });
        gsap.set(".photo-card-3", { opacity: 0, scale: 1.6, rotation: -1.5 });
        gsap.set(".photo-card-4", { opacity: 0, scale: 1.6, rotation: 3 });
        gsap.set(".photo-card-5", { opacity: 0, scale: 1.6, rotation: -2 });
        tl.restart();
    });
};
