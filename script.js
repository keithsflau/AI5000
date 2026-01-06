const card = document.getElementById('tilt-card');

card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation based on cursor position
    // Center of card is (width/2, height/2)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Limit rotation to +/- 10 degrees
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener('mouseleave', () => {
    // Reset position when mouse leaves
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
});
