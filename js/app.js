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
    var btn = document.getElementById('scrollTop');

    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });

    btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initProjects() {
    var grid = document.getElementById('projectsGrid');
    if (!grid) return;

    var projects = [
      {
        title: 'SQL Dashboard',
        desc: 'A professional SQL management library for Node.js admin panels.',
        tags: ['TypeScript', 'Node.js', 'SQL'],
        category: 'backend',
        link: 'https://github.com/Karan-Safaie-Qadi/sql-dashboard'
      },
      {
        title: 'SafaRouter',
        desc: 'A complete frontend router inspired by Next.js App Router for vanilla JS.',
        tags: ['JavaScript', 'Router', 'Frontend'],
        category: 'frontend',
        link: 'https://github.com/Karan-Safaie-Qadi/SafaRouter'
      },
      {
        title: 'Admin Panel',
        desc: 'A modern SPA admin panel for digital products stores with charts and CRUD.',
        tags: ['JavaScript', 'CSS', 'HTML'],
        category: 'frontend',
        link: 'https://github.com/Karan-Safaie-Qadi/admin-panel'
      },
      {
        title: 'Link Shortener',
        desc: 'A lightweight URL shortener built with Node.js, Express, and JSON storage.',
        tags: ['Node.js', 'Express', 'API'],