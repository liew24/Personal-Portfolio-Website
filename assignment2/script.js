document.addEventListener("DOMContentLoaded", function () {
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');

    // Toggle menu visibility
    menuIcon.addEventListener('click', () => {
        navbar.classList.toggle('active');
        
    });

    // Hide the menu if clicking outside
    document.addEventListener('click', (event) => {
        if (!navbar.contains(event.target) && !menuIcon.contains(event.target)) {
            navbar.classList.remove('active');
  
        }
    });

    // Set the current year if you have an element with ID #current-year
    document.querySelectorAll('#current-year').forEach(el => {
        el.textContent = new Date().getFullYear();
    });
});

