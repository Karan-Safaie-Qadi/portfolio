# Portfolio Website

[![GitHub Pages](https://img.shields.io/badge/demo-online-brightgreen?style=flat&logo=github)](https://karan-safaie-qadi.github.io/portfolio/) [![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md) [![GitHub last commit](https://img.shields.io/github/last-commit/Karan-Safaie-Qadi/portfolio)](https://github.com/Karan-Safaie-Qadi/portfolio/commits/main)

**A modern, responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript.**  
**یک وب‌سایت پورتفولیو شخصی مدرن و واکنش‌گرا ساخته شده با HTML، CSS و JavaScript خالص.**

---

## ✨ Features | ویژگی‌ها

| English | فارسی |
|---------|-------|
| Typing animation on hero section | انیمیشن تایپینگ در بخش قهرمان |
| Dark/Light theme toggle | تغییر تم تیره/روشن |
| Persian/English language support | پشتیبانی از زبان فارسی و انگلیسی |
| Responsive design (mobile-first) | طراحی واکنش‌گرا (موبایل-اول) |
| Project filtering by category | فیلتر پروژه‌ها بر اساس دسته‌بندی |
| Blog section with search | بخش وبلاگ با قابلیت جستجو |
| Animated skill bars | نوارهای مهارت متحرک |
| Stat counters animation | شمارنده‌های آمار متحرک |
| Scroll animations (Intersection Observer) | انیمیشن اسکرول |
| Contact form with validation | فرم تماس با اعتبارسنجی |
| Mobile hamburger menu | منوی همبرگری موبایل |
| Smooth scroll navigation | ناوبری اسکرول نرم |
| Page loader | لودر صفحه |
| SEO optimized | بهینه‌سازی شده برای SEO |

---

## 🛠 Tech Stack | تکنولوژی‌ها

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox, Grid, Animations
- **JavaScript (ES6+)** — Vanilla JS, Intersection Observer, DOM manipulation
- **JSON** — Data-driven content (projects, blog posts)
- **GitHub Pages** — Deployment

---

## 🚀 Quick Start | شروع سریع

```bash
# Clone the repository
git clone https://github.com/Karan-Safaie-Qadi/portfolio.git

# Navigate to project
cd portfolio

# Open index.html in your browser
# Or use a local server:
python -m http.server 8000
# Then open http://localhost:8000
```

---

## 📁 Project Structure | ساختار پروژه

```
portfolio/
├── index.html            # Main HTML file
├── 404.html              # Custom 404 page
├── css/
│   └── style.css         # Complete stylesheet
├── js/
│   ├── app.js            # Main application logic
│   ├── blog.js           # Blog module
│   └── theme.js          # Theme toggle
├── data/
│   ├── projects.json     # Projects data
│   └── posts.json        # Blog posts data
├── .github/workflows/    # GitHub Actions
├── CHANGELOG.md          # Version history
├── CONTRIBUTING.md       # Contribution guide
├── LICENSE               # MIT License
├── SECURITY.md           # Security policy
└── README.md             # This file
```

---

## 🎨 Customization | سفارشی‌سازی

### Adding Projects | اضافه کردن پروژه

Edit `data/projects.json`:

```json
{
  "title": "Your Project",
  "desc": "Project description",
  "tags": ["HTML", "CSS", "JS"],
  "category": "frontend",
  "link": "https://github.com/your-repo"
}
```

### Adding Blog Posts | اضافه کردن نوشته

Edit `data/posts.json`:

```json
{
  "title": "Post Title",
  "titleFa": "عنوان نوشته",
  "excerpt": "English excerpt",
  "excerptFa": "خلاصه فارسی",
  "category": "JavaScript",
  "categoryFa": "جاوااسکریپت",
  "date": "June 26, 2026"
}
```

---

## 📄 License | مجوز

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

این پروژه تحت مجوز MIT منتشر شده است — برای جزئیات بیشتر فایل LICENSE را مشاهده کنید.

---

## 🤝 Contributing | مشارکت

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

مشارکت شما خوش‌آمد است! لطفاً برای شروع راهنمای CONTRIBUTING.md را مطالعه کنید.

---

Made with ❤️ for the portfolio
