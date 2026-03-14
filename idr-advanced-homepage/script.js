
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('navMenu');

hamburger.addEventListener('click', ()=>{
nav.classList.toggle('active');
});

document.querySelectorAll('nav a').forEach(anchor => {
anchor.addEventListener('click', function(e){

e.preventDefault();

nav.classList.remove('active');

document.querySelector(this.getAttribute('href'))
.scrollIntoView({
behavior:'smooth'
});

});
});
