// Toggle the hamburger menu
function toggleMenu() {
    document.getElementById("nav").classList.toggle("open");
    document.getElementById("btn").classList.toggle("open");
}

// Add event listener to the button
document.getElementById("btn").onclick = toggleMenu;


// Initialize Swiper
const swiper = new Swiper('.swiper', {
    // Optional parameters
    autoplay: {
        delay: 3000,
    },
    speed: 2000,
    effect: 'slide',

    // Pagination
    pagination: {
        el: '.swiper-pagination',
    },
});
