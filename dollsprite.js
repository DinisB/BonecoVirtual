const doll = document.getElementById("doll");

const animations = {
    idle: [
        "img/deuce idle1.png",
        "img/deuce idle2.png"
    ],
    surprised: [
        "img/deuce surprise.png"
    ]
};

let currentAnimation = "idle";
let currentFrame = 0;
let animationInterval;
let animationSpeed = 500;

window.startAnimation = function(name) {
    if (!animations[name]) return;

    currentAnimation = name;
    currentFrame = 0;

    if (typeof window.onAnimationStart === "function") {
        window.onAnimationStart(name);
    }

    clearInterval(animationInterval);

    animationInterval = setInterval(() => {
        const frames = animations[currentAnimation];
        doll.src = frames[currentFrame];

        currentFrame++;
        if (currentFrame >= frames.length) {
            currentFrame = 0;
        }
    }, animationSpeed);
};

startAnimation("idle");
