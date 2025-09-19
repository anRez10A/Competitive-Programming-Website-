const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu'); //for naming the class

const navLogo = document.querySelector('#navbar__logo')
//display mobile menu
const mobileMenu = () =>{
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
};

menu.addEventListener('click',mobileMenu);


// const scroll = new SmoothScroll('.navbar a[href*="#"]',{
// speed:500
// });
//change navbar styles on scroll

window.addEventListener('scroll',()=>{ //scroll korle change navbar color...
    document.querySelector('nav').classList.toggle
    ('window-scroll',window.scrollY>0)
})

// $('.navbar a').on('click', function(e) {
//     if(this.hash != ''){
//         e.preventDefault();

//     const hash = this.hash;
//     $('html, body').animate(
//         {
//             scrollTop: $(hash).offset().top
//         },
//         800
//     );
//     }
// });

//Show active menu when scrolling

// const highlightMenu = () =>{
//     const elem = document.querySelector('.highlight')
//     const homeMenu = document.querySelector('#home-page')
//     const elem = document.querySelector('#contest-page')
//     const elem = document.querySelector('.practice-page')
//     let scrollPos = window.scrollY

//     if(window.innerWidth>960 && scrollPos <600)
// }



