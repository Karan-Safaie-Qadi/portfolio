(function() {

  var currentLang = 'en';

  document.addEventListener('DOMContentLoaded', function() {
    initLoader();
    initMobileMenu();
    initNavScroll();
    initScrollTop();
    initProjects();
    initContactForm();
    initScrollAnimations();
    initCounters();
    initSkillBars();
    initBlog();
    initLangToggle();
    initFilterButtons();

    setTimeout(function() {
      var loader = document.getElementById('loader');
      if (loader) loader.classList.add('hidden');
    }, 500);
  });

  function initLoader() {
    window.addEventListener('load', function() {
      var loader = document.getElementById('loader');
      if (loader) loader.classList.add('hidden');
    });
  }

  function initMobileMenu() {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('nav');

    if (hamburger && nav) {
      hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
      });

      nav.querySelectorAll('.nav-link').forEach(function(link) {
        link.addEventListener('click', function() {
          hamburger.classList.remove('active');
          nav.classList.remove('active');
        });
      });
    }
  }

  function initNavScroll() {
    var header = document.getElementById('header');
    var navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }

      var current = '';
      var sections = document.querySelectorAll('section');
      sections.forEach(function(section) {
        var top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(function(link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    });
  }

  function initScrollTop() {