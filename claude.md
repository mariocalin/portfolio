# Claude Tips for Mario's Portfolio

This document provides helpful context and tips for Claude to work effectively with this portfolio project.

## 🎯 Project Overview

This is a **Node.js-based static site generator** for Mario's personal portfolio and blog. It uses Nunjucks for templating, Marked for Markdown parsing, and generates a complete static site to the `dist/` folder.

**Key Stack:**
- Node.js (runtime)
- Nunjucks (template engine)
- Marked (Markdown parser)
- ESLint + Prettier (code quality)
- Yarn PnP (package manager)

## 📁 Critical File Locations

### Core Files
- **`main.js`** - Main build orchestrator. Copies assets, renders pages, generates sitemap
- **`site.config.json`** - Site configuration (name, baseUrl, author, sitemap priorities)
- **`package.json`** - Dependencies and build scripts
- **`eslint.config.mjs`** - ESLint configuration
- **`nodemon.json`** - Auto-reload configuration

### Source Directory (`src/`)
- **`src/pages/`** - Page templates using Nunjucks
  - `base.njk` - Base layout template (likely extends to all pages)
  - `home/` - Home page (index.html equivalent)
  - `blog/` - Blog system with post list and individual post templates
  - `curriculum/` - Resume/CV page

- **`src/utils/`** - Utility modules
  - `markdown.js` - Parses Markdown with YAML frontmatter → `parseMarkdownWithFrontmatter()`
  - `nunjucks.js` - Nunjucks environment setup with custom filters and globals
  - `sitemap.js` - XML sitemap generation

- **`src/styles/`** - CSS (copied to `dist/assets/styles/`)
- **`src/assets/`** - Static files (images, JS, etc.)

### Blog System
- **`src/pages/blog/posts/`** - Markdown files for blog posts
- **`src/pages/blog/render.js`** - BlogRenderer class for rendering blog pages
- **`src/pages/blog/index.njk`** - Blog index template
- **`src/pages/blog/post.njk`** - Individual post template

### Scripts
- **`scripts/dev-server.js`** - Development server with auto-reload
- **`scripts/new-post.js`** - CLI tool to create new blog posts

## 🔧 Build Process

Run `yarn build` (or `node main.js`) to:

1. Create `dist/` folder if needed
2. Copy static assets from `src/assets/` → `dist/assets/`
3. Copy styles from `src/styles/` → `dist/`
4. Render all pages using the render.js modules in each page folder
5. Generate XML sitemap from `site.config.json`

**Output:** Static HTML site in `dist/` ready for deployment.

## 💡 Key Patterns & Conventions

### Markdown Frontmatter Format
```yaml
---
title: Post Title
date: 2024-01-15
tags: javascript, tutorial
---
Your markdown content here...
```

Parsed by `markdown.js` → Returns `{ metadata: {...}, content: <html> }`

### Page Rendering Pattern
Each page folder has a `render.js` that exports:
```javascript
class PageRenderer {
  renderPage(data) {
    return this.renderer.render('template.njk', {
      title: '...',
      currentPage: 'identifier',
      // other context data
    });
  }
  
  getPosts() { /* load data */ }
}
```

### Nunjucks Custom Filters
- `dateFormat(date, format)` - Formats dates (supports 'readable' and 'YYYY-MM-DD')
- Others may exist - check `src/utils/nunjucks.js`

### Tags Handling in Blog
- Blog post tags can be comma-separated string or array
- `BlogRenderer.extractAllTags()` normalizes and counts tags
- Used to generate tag cloud on blog index

## 🚀 Common Development Tasks

### Add a New Blog Post
```bash
yarn new-post "My Post Title" javascript,tutorial
```
This creates a new file in `src/pages/blog/posts/` with frontmatter template.

### Local Development
```bash
yarn dev           # Start dev server with auto-reload
yarn serve:reload  # Alternative: nodemon with auto-rebuild
yarn build         # Build the site once
yarn serve         # Build and serve at http://localhost:3000
```

### Code Quality
```bash
yarn lint          # Check for ESLint errors
yarn lint:fix      # Auto-fix ESLint errors
yarn format        # Format with Prettier
```

## 🛠️ When Making Changes

### Adding a New Page Section
1. Create folder: `src/pages/newsection/`
2. Create `render.js` with a renderer class
3. Create `index.njk` (or multiple templates)
4. Create `content.njk` or data file (e.g., `data.json`)
5. Import and call in `main.js`'s `generatePages()` function

### Adding a New Data File
- JSON data files (e.g., `src/pages/home/profile-data.json`) are loaded via `require()` in render.js
- They provide context to templates

### Modifying Templates
- Base layout is likely in `src/pages/base.njk`
- Use Nunjucks syntax: `{{ variable }}`, `{% for item in items %}`
- Custom filters available (e.g., `{{ post.date | dateFormat('readable') }}`)

### Updating Sitemap Priority
- Edit `site.config.json` under `sitemap.priority` and `sitemap.changefreq`
- Regenerated on each build

## 📝 Project Notes

- **No database:** Pure static generation - all data from JSON/Markdown
- **No .html extensions:** Uses directory structure (e.g., `/blog/` not `/blog.html`)
- **Markdown parsing:** Uses `marked` library - supports standard GitHub Flavored Markdown
- **YAML frontmatter:** Custom parser in `markdown.js` (not using gray-matter)
- **Auto-reload:** Uses Nodemon to watch files and rebuild during development
- **Git-friendly:** ESLint and Prettier keep code consistent

## 🎨 Code Style

- **Formatting:** Prettier 3.6.2
- **Linting:** ESLint with modern JS config
- **Comments:** JSDoc-style documentation for functions
- **Structure:** Modular render.js files, centralized utilities

## ❓ Quick Reference

| Task            | Command                      |
| --------------- | ---------------------------- |
| Build site      | `yarn build`                 |
| Dev with reload | `yarn dev`                   |
| Create post     | `yarn new-post "Title" tags` |
| Serve locally   | `yarn serve`                 |
| Check syntax    | `yarn lint`                  |
| Auto-fix lint   | `yarn lint:fix`              |
| Format code     | `yarn format`                |
| Clean dist      | `yarn clean`                 |

---

**Last Updated:** 2026-09-13

Use this file as context when working on portfolio improvements, bug fixes, or new features!
