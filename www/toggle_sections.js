document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.section-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            if (targetContent) {
                if (targetContent.classList.contains('open')) {
                    targetContent.classList.remove('open');
                    this.setAttribute('aria-expanded', 'false');
                    targetContent.style.display = 'none'; // Hide immediately
                } else {
                    targetContent.style.display = 'block'; // Make visible first
                    targetContent.classList.add('open'); // Then add open class for opacity transition
                    this.setAttribute('aria-expanded', 'true');
                }
            }
        });
    });
});