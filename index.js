const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle && menuToggle.addEventListener('click', ()=>{
    const showing = !mobileNav.hidden;
    mobileNav.hidden = showing;
});

const searchBtn = document.getElementById('searchBtn');
searchBtn && searchBtn.addEventListener('click', ()=>{
    const q = prompt('Search the docs or site — enter a query:');
    if(q) alert('Searching for: ' + q + ' (this is a demo stub)');
});

const footerForm = document.getElementById('footer-sub');
if(footerForm){
    footerForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const em = footerForm.querySelector('input[type="email"]').value;
        if(!em || !em.includes('@')){ alert('Enter a valid email'); return }
        alert('Thanks — we\'ll keep you updated (demo)');
        footerForm.reset();
    });
}

const revealOnScroll = () => {
    document.querySelectorAll('section').forEach(sec=>{
        const rect = sec.getBoundingClientRect();
        if(rect.top < window.innerHeight - 80){
            sec.classList.add('revealed');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);