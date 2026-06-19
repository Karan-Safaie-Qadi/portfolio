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
        category: 'backend',
        link: 'https://github.com/Karan-Safaie-Qadi/link-shortener'
      },
      {
        title: 'Backend System',
        desc: 'A ready-made PHP library for e-commerce site backends with OOP architecture.',
        tags: ['PHP', 'MySQL', 'OOP'],
        category: 'backend',
        link: 'https://github.com/Karan-Safaie-Qadi/Backend-System'
      },
      {
        title: 'Portfolio Website',
        desc: 'This personal portfolio website built with vanilla HTML, CSS, and JavaScript.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        category: 'frontend',
        link: 'https://github.com/Karan-Safaie-Qadi/portfolio'
      }
    ];

    function renderProjects(projectsArray) {
      var html = '';
      projectsArray.forEach(function(project) {
        html += '<div class="project-card fade-in">';
        html += '<h3 class="project-card-title">' + project.title + '</h3>';
        html += '<p class="project-card-desc">' + project.desc + '</p>';
        html += '<div class="project-card-tags">';
        project.tags.forEach(function(tag) {
          html += '<span class="project-tag">' + tag + '</span>';
        });
        html += '</div>';
        html += '<a href="' + project.link + '" target="_blank" rel="noopener" class="project-card-link">View Project â†’</a>';
        html += '</div>';
      });
      grid.innerHTML = html;
      observeElements();
    }

    window.projectData = projects;
    renderProjects(projects);

    window.filterProjects = function(category) {
      if (category === 'all') {
        renderProjects(projects);
      } else {
        renderProjects(projects.filter(function(p) { return p.category === category; }));
      }
    };
  }

  function initFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');
        if (window.filterProjects) {
          window.filterProjects(this.getAttribute('data-filter'));
        }
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      var name = document.getElementById('formName').value.trim();
      var email = document.getElementById('formEmail').value.trim();
      var subject = document.getElementById('formSubject').value.trim();
      var message = document.getElementById('formMessage').value.trim();

      if (!name || !email || !message) {
        alert(currentLang === 'fa' ? 'Ù„Ø·ÙØ§Ù‹ ØªÙ…Ø§Ù… ÙÛŒÙ„Ø¯Ù‡Ø§ÛŒ Ø§Ù„Ø²Ø§Ù…ÛŒ Ø±Ø§ Ù¾Ø± Ú©Ù†ÛŒØ¯.' : 'Please fill in all required fields.');
        return;
      }

      if (!isValidEmail(email)) {
        alert(currentLang === 'fa' ? 'Ù„Ø·ÙØ§Ù‹ ÛŒÚ© Ø§ÛŒÙ…ÛŒÙ„ Ù…Ø¹ØªØ¨Ø± ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯.' : 'Please enter a valid email address.');
        return;
      }

      var mailto = 'mailto:karensefaie@gmail.com?subject=' + encodeURIComponent(subject || 'Portfolio Contact') + '&body=' + encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      window.location.href = mailto;

      form.reset();
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function initScrollAnimations() {
    observeElements();
  }

  function observeElements() {
    var elements = document.querySelectorAll('.fade-in');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      elements.forEach(function(el) {
        observer.observe(el);
      });
    } else {
      elements.forEach(function(el) { el.classList.add('visible'); });
    }
  }

  function initCounters() {
    var counters = document.querySelectorAll('.stat-number');

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(function(counter) {
        observer.observe(counter);
      });
    } else {
      counters.forEach(function(counter) { animateCounter(counter); });
    }
  }

  function animateCounter(element) {
    var target = parseInt(element.getAttribute('data-target'));
    if (isNaN(target)) return;

    var current = 0;
    var increment = Math.ceil(target / 40);
    var timer = setInterval(function() {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = current;
    }, 30);
  }

  function initSkillBars() {
    var bars = document.querySelectorAll('.skill-progress');

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var width = entry.target.getAttribute('data-width');
            entry.target.style.width = width + '%';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });

      bars.forEach(function(bar) { observer.observe(bar); });
    } else {
      bars.forEach(function(bar) {
        bar.style.width = bar.getAttribute('data-width') + '%';
      });
    }
  }

  function initBlog() {
    BlogApp.init(currentLang);

    var searchInput = document.getElementById('blogSearch');
    if (searchInput) {
      var debounceTimer;
      searchInput.addEventListener('input', function() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function() {
          BlogApp.filterPosts(searchInput.value);
        }, 300);
      });
    }
  }

  function initLangToggle() {
    var toggle = document.getElementById('langToggle');
    if (!toggle) return;

    toggle.addEventListener('click', function() {
      currentLang = currentLang === 'en' ? 'fa' : 'en';
      toggle.textContent = currentLang === 'en' ? 'EN' : 'FA';
      updateLanguage(currentLang);
    });
  }

  function updateLanguage(lang) {
    var isRtl = lang === 'fa';

    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-' + lang + ']').forEach(function(el) {
      var key = 'data-' + lang;
      var placeholderKey = key + '-placeholder';
      if (el.hasAttribute(key)) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.setAttribute('placeholder', el.getAttribute(placeholderKey) || el.getAttribute(key));
        } else {
          el.innerHTML = el.getAttribute(key);
        }
      }
    });

    BlogApp.setLanguage(lang);

    if (window.filterProjects) {
      window.filterProjects(document.querySelector('.filter-btn.active').getAttribute('data-filter'));
    }
  }

})();