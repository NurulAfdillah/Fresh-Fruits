const humburger = document.getElementById('humburger');
const navMenu = document.querySelector('#nav-menu');
const overlay = document.getElementById("overlay");

humburger.addEventListener('click', function(){
    navMenu.classList.toggle('translate-x-full');
    overlay.classList.toggle("hidden");
})

overlay.addEventListener("click", () => {
    navMenu.classList.add("translate-x-full");
    overlay.classList.add("hidden");
});

