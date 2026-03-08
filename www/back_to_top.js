document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.getElementById('back-to-top');
    const navigation = document.getElementById('navigation-placeholder');

    if (!backToTopButton) return;

    // Show button when scrolled past navigation
    window.addEventListener('scroll', function() {
        // Get navigation height to determine when to show button
        const navHeight = navigation ? navigation.offsetHeight + navigation.offsetTop : 200;

        if (window.scrollY > navHeight) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    // Scroll to top when clicked
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
