const moodCounter = document.getElementById("moodCounter");
let mood = parseInt(localStorage.getItem("mood")) || 0;
moodCounter.textContent = mood;

window.onAnimationStart = function(name) {
    if (name === "surprised") {
        mood += 5;
        moodCounter.textContent = mood;
    }
};

setInterval(() => {
    mood = Math.max(0, mood - 1);
    moodCounter.textContent = mood;
}, 10000);

setInterval(() => {
    localStorage.setItem("mood", mood);
}, 20000);
