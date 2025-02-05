import './style.css';
import $ from 'jquery';
import AOS from 'aos';
import 'aos/dist/aos.css';

window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  setTimeout(() => {
    loader.style.display = 'none';
  }, 1000);
});

window.onscroll = function () {
  var header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('fixed', 'animate-slideDown', 'drop-shadow-md');
    logo.classList.add('lg:w-2/5', 'w-2/5');
    logo.classList.remove('lg:w-2/4', 'w-3/5');
  } else {
    header.classList.remove('fixed', 'animate-slideDown', 'drop-shadow-md');
    logo.classList.add('lg:w-2/4', 'w-3/5');
    logo.classList.remove('lg:w-2/5', 'w-2/5');
  }
};

const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

menuButton.addEventListener('click', () => {
  // Toggle mobile menu visibility
  mobileMenu.classList.toggle('hidden');

  // Toggle between menu and close icons
  menuIcon.classList.toggle('hidden');
  closeIcon.classList.toggle('hidden');
});

document.addEventListener('DOMContentLoaded', function () {
  $('.carousel-item').eq(0).addClass('active');
  let total = $('.carousel-item').length;
  let current = 0;

  $('#moveRight').on('click', function () {
    let next = current;
    current = current + 1;
    setSlide(next, current);
  });

  $('#moveLeft').on('click', function () {
    let prev = current;
    current = current - 1;
    setSlide(prev, current);
  });

  function setSlide(prev, next) {
    let slide = current;
    if (next > total - 1) {
      slide = 0;
      current = 0;
    }
    if (next < 0) {
      slide = total - 1;
      current = total - 1;
    }
    $('.carousel-item').eq(prev).removeClass('active');
    $('.carousel-item').eq(slide).addClass('active');

    console.log('current ' + current);
    console.log('prev ' + prev);
  }
});

AOS.init({
  disable: false,
  startEvent: 'DOMContentLoaded',
  initClassName: 'aos-init',
  animatedClassName: 'aos-animate',
  useClassNames: false,
  disableMutationObserver: false,
  debounceDelay: 50,
  throttleDelay: 99,
  offset: 120,
  delay: 0,
  duration: 700,
  easing: 'ease',
  once: false,
  mirror: false,
  anchorPlacement: 'top-bottom',
});

history.scrollRestoration = 'manual';

$(window).on('beforeunload', function () {
  $(window).scrollTop(0);
});

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach((section) => {
    // Get section top position relative to the viewport
    const sectionTop = section.getBoundingClientRect().top;
    // Check if the section is within the viewport
    if (
      sectionTop <= window.innerHeight / 2 &&
      sectionTop >= -section.offsetHeight / 2
    ) {
      currentSection = section.id;
    }
  });

  // Remove active class from all links and add to the current one
  navLinks.forEach((link) => {
    link.classList.remove('text-white');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('text-white');
    }
  });
});

document.querySelectorAll('#mobile-menu .menu-item').forEach((item) => {
  item.addEventListener('click', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.add('hidden'); // Hide the menu
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
  });
});
