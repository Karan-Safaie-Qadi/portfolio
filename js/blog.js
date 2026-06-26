const BlogApp = (function() {

  let posts = [];
  let currentLang = 'en';

  function init(lang) {
    currentLang = lang;
    loadPosts();
  }

  function loadPosts() {
    fetch('data/posts.json')
      .then(function(res) {
        if (!res.ok) throw new Error('Failed to load posts');
        return res.json();
      })
      .then(function(data) {
        posts = data.posts;
        renderPosts(posts);
      })
      .catch(function(err) {
        console.error('Error loading blog posts:', err);
        const grid = document.getElementById('blogGrid');
        if (grid) {
          grid.innerHTML = '<p class="error-message">Failed to load posts. Please try again later.</p>';
        }
      });
  }

  function renderPosts(postsArray) {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;

    if (!postsArray || postsArray.length === 0) {
      grid.innerHTML = '<p class="no-results">No posts found.</p>';
      return;
    }

    var html = '';
    postsArray.forEach(function(post) {
      var title = currentLang === 'fa' && post.titleFa ? post.titleFa : post.title;
      var excerpt = currentLang === 'fa' && post.excerptFa ? post.excerptFa : post.excerpt;
      var category = currentLang === 'fa' && post.categoryFa ? post.categoryFa : post.category;

      html += '<article class="blog-card fade-in">';
      html += '<span class="blog-card-category">' + escapeHtml(category) + '</span>';
      html += '<h3 class="blog-card-title">' + escapeHtml(title) + '</h3>';
      html += '<p class="blog-card-excerpt">' + escapeHtml(excerpt) + '</p>';
      html += '<span class="blog-card-date">' + escapeHtml(post.date) + '</span>';
      html += '</article>';
    });

    grid.innerHTML = html;
    observeElements();
  }

  function filterPosts(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      renderPosts(posts);
      return;
    }

    var filtered = posts.filter(function(post) {
      var title = (post.title + ' ' + post.titleFa).toLowerCase();
      var excerpt = (post.excerpt + ' ' + post.excerptFa).toLowerCase();
      var category = (post.category + ' ' + (post.categoryFa || '')).toLowerCase();
      return title.indexOf(q) !== -1 || excerpt.indexOf(q) !== -1 || category.indexOf(q) !== -1;
    });

    renderPosts(filtered);
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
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
      elements.forEach(function(el) {
        el.classList.add('visible');
      });
    }
  }

  function setLanguage(lang) {
    currentLang = lang;
    if (posts.length > 0) {
      renderPosts(posts);
    }
  }

  return {
    init: init,
    filterPosts: filterPosts,
    setLanguage: setLanguage
  };
})();
