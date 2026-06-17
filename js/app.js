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