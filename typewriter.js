document.addEventListener('DOMContentLoaded', function() {
    const typewriterElements = document.querySelectorAll('.typewriter');
    
    typewriterElements.forEach(element => {
        const text = element.getAttribute('data-text');
        element.textContent = ''; // Clear the initial content
        
        let i = 0;
        const speed = 50; // The speed/duration of the effect in milliseconds
        
        function typeWriter() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            } else {
                // Animation complete, keep blinking cursor
                element.style.borderRight = '3px solid var(--primary-color)';
                setInterval(() => {
                    element.style.borderRightColor = element.style.borderRightColor === 'transparent' ? 
                        'var(--primary-color)' : 'transparent';
                }, 750);
            }
        }
        
        // Start the animation
        typeWriter();
    });
});