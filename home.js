const navLinks = document.querySelectorAll('nav a');

document.addEventListener('mousemove', e => {
    navLinks.forEach(link => {
        const rect = link.getBoundingClientRect();
        const linkX = rect.left + rect.width / 2;
        const linkY = rect.top + rect.height / 2;

        const distanceX = e.clientX - linkX;
        const distanceY = e.clientY - linkY;

        const distance = Math.sqrt(distanceX**2 + distanceY**2);

        // Move if cursor is within 100px
        if(distance < 100) {
            const moveX = -distanceX / 5;  // inverse movement
            const moveY = -distanceY / 5;
            link.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            link.style.transform = `translate(0, 0)`;  // reset
        }
    });
});
