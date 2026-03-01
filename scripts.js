const cards = document.querySelectorAll(".card"); const friction = 0.98;
const bounce = 0.8; cards.forEach((card, index) => {
    let posX = 100 + index * 220; let posY = 150;
    let velocityX = 0; let velocityY = 0;
    let isDragging = false; let prevX = 0; let prevY = 0;
    card.style.left = posX + "px"; card.style.top = posY + "px";
    function animate() {if (!isDragging) {posX += velocityX; posY += velocityY;
        velocityX *= friction; velocityY *= friction;
        if (posX <= 0 || posX + card.offsetWidth >= window.innerWidth) {
            velocityX *= -bounce;}
        if (posY <= 0 || posY + card.offsetHeight >= window.innerHeight) {
            velocityY *= -bounce;}
        card.style.left = posX + "px"; card.style.top = posY + "px";}
        requestAnimationFrame(animate);}
    animate();
    card.addEventListener("mousedown", e => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        velocityX = 0;
        velocityY = 0;});
    window.addEventListener("mousemove", e => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        posX += dx;
        posY += dy;
        velocityX = dx;
        velocityY = dy;
        prevX = e.clientX;
        prevY = e.clientY;
        card.style.left = posX + "px";
        card.style.top = posY + "px";});
    window.addEventListener("mouseup", () => {
        isDragging = false;});});