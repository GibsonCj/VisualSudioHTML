const textElement = document.getElementById('sliding-text');

textElement.animate(
    [
        // Starting state (off-screen to the left)
        { transform: 'translateX(-100vw)', opacity: 0 },
        // Ending state (natural position)
        { transform: 'translateX(0)', opacity: 1 }
    ],
    {
        duration: 1000,      // Animation length in milliseconds (1 second)
        easing: 'ease-out',  // Starts fast and slows down smoothly
        fill: 'forwards'     // Keeps the text at its final position
    }
);