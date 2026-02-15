const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", () => {
    surpriseBtn.disabled = true;

    startAnimation("surprised");

    setTimeout(() => {
        startAnimation("idle");
        surpriseBtn.disabled = false;
    }, 2000);
});
