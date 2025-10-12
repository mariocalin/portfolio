# Portfolio Static Site Generator

Simple static site generator built with Node.js, Nunjucks, and Markdown for my personal portfolio.

## 🚀 Features

- **Static pages**: Home, Blog, and Resume
- **Markdown posts**: Complete blog system with YAML frontmatter
- **Template engine**: Nunjucks for dynamic HTML
- **Automatic generation**: Scripts to create and build the site
- **SEO optimized**: Automatic XML sitemap generation
- **Clean URLs**: Directory-based structure (no .html extensions)
- **Modern development**: ESLint, Prettier, Yarn PnP, Auto-reload dev server

## 📁 Project structure

```
portfolio/
├── src/
│   ├── pages/
│   │   ├── home/         # Home page
│   │   ├── blog/         # Blog system
│   │   │   └── posts/    # Markdown posts
│   │   └── curriculum/   # Resume page
│   ├── styles/           # Site CSS
│   └── utils/            # Utilities (Markdown parser, Nunjucks)
├── scripts/              # Automation scripts
├── dist/                 # Generated site (output)
└── main.js              # Main generator
```

## 🛠️ Available commands

```bash
# Build the site
yarn build

# Development mode with auto-reload
yarn dev

# Create new post
yarn new-post "Post title" javascript,tutorial

# Serve locally (build once)
yarn serve

# Auto-rebuild on file changes (alternative)
yarn serve:reload

# Linting and formatting
yarn lint
yarn format
```

## ✍️ Creating a post

Posts are written in Markdown with YAML frontmatter:

````markdown
---
title: 'My new post'
slug: 'my-new-post'
date: '2024-10-10'
excerpt: 'Short description of the post'
readingTime: '5'
tags: ['javascript', 'tutorial']
---

# My new post

Post content in **Markdown**...

## Subtitle

- List of elements
- Another element

```javascript
// Code with syntax highlighting
function example() {
  return 'Hello world!';
}
```
````

````

## 🏃‍♂️ Quick usage

1. **Configure your site** in `site.config.json`:
   ```bash
   # Update baseUrl to your domain
   "baseUrl": "https://yourportfolio.com"
````

2. **Create a new post:**

   ```bash
   yarn new-post "My experience with React" react,frontend,javascript
   ```

3. **Edit the generated post** in `src/pages/blog/posts/`

4. **Build the site:**

   ```bash
   yarn build
   ```

5. **View the result** in `dist/` (includes sitemap.xml)

## � Development workflow

### Auto-reload development server

For the best development experience, use the auto-reload server:

```bash
yarn dev
```

This will:

- Build the site initially
- Start an HTTP server on port 3000
- Watch for changes in `src/`, `main.js`, and `scripts/`
- Automatically rebuild when files change
- Open your browser automatically

### Manual development

If you prefer manual control:

```bash
# Build and serve once
yarn serve

# Or use nodemon directly for auto-rebuild only
yarn serve:reload
```

## �🔧 Architecture

### Utilities

- **`src/utils/markdown.js`**: Markdown parser with frontmatter support
- **`src/utils/nunjucks.js`**: Centralized Nunjucks rendering with custom filters

### Nunjucks Features

The Nunjucks utility provides several custom filters and global variables:

**Filters:**

- `dateFormat('readable')`: "October 10, 2024"
- `truncate(150)`: Truncate text to specified length
- `slug`: Generate URL-friendly slugs
- `html`: Render HTML without escaping

**Globals:**

- `currentYear`: Automatically updated current year
- `isDevelopment`/`isProduction`: Environment detection

**Example usage:**

```nunjucks
<time>{{ post.date | dateFormat('readable') }}</time>
<p>{{ post.excerpt | truncate(200) }}</p>
<footer>&copy; {{ currentYear }} My Portfolio</footer>
```

## 🌐 Clean URLs

The generator creates clean URLs without `.html` extensions:

**URL Structure:**

- Home: `/` → `dist/index.html`
- Blog index: `/blog/` → `dist/blog/index.html`
- Blog posts: `/blog/post-slug/` → `dist/blog/post-slug/index.html`
- Resume: `/curriculum/` → `dist/curriculum/index.html`

**Benefits:**

- Better SEO and user experience
- Professional-looking URLs
- Easy to remember and share
- Works with most static hosting providers

**Hosting compatibility:**

- ✅ Netlify (automatic support)
- ✅ Vercel (automatic support)
- ✅ GitHub Pages (with proper configuration)
- ✅ Any server with directory index support

## 🗺️ XML Sitemap Generation

The generator automatically creates an XML sitemap for better SEO:

**Features:**

- Automatically includes all pages and blog posts
- Configurable priorities and update frequencies
- Uses real post dates for `lastmod` values
- Follows XML sitemap protocol standards

**Configuration:**
The sitemap settings can be customized in `site.config.json`:

```json
{
  "site": {
    "baseUrl": "https://yourportfolio.com"
  },
  "sitemap": {
    "changefreq": {
      "home": "weekly",
      "blog": "daily",
      "curriculum": "monthly",
      "posts": "monthly"
    },
    "priority": {
      "home": "1.0",
      "blog": "0.8",
      "curriculum": "0.8",
      "posts": "0.7"
    }
  }
}
```

**Generated sitemap includes:**

- Home page (`/`) - Highest priority (1.0)
- Blog index (`/blog/`) - High priority (0.8)
- Resume page (`/curriculum/`) - High priority (0.8)
- Individual blog posts (`/blog/slug/`) - Medium priority (0.7)

**SEO Benefits:**

- Helps search engines discover all your content
- Provides structured information about page importance
- Indicates how frequently content is updated
- Improves indexing speed for new content

## 🎯 Future improvements

- [ ] Syntax highlighting for code
- [ ] Image optimization
- [ ] RSS feed for the blog
- [ ] PWA support
